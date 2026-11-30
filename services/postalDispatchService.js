const STATUS = new Set(['submitted', 'printed', 'sent', 'delivered', 'cancelled']);
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
const RETENTION = "interval '90 days'";
const MONTH = "(date_trunc('month', submitted_at AT TIME ZONE 'Europe/Berlin'))::date";
const COUNTS = `
  count(*)::bigint AS orders,
  count(*) FILTER (WHERE status IN ('printed', 'sent', 'delivered'))::bigint AS sent,
  coalesce(sum(cost_cents), 0)::bigint AS costs,
  count(*) FILTER (WHERE replied)::bigint AS replies,
  count(*) FILTER (WHERE won)::bigint AS deals
`;

export function validatePostalBatch(body, now = Date.now()) {
  if (!Array.isArray(body) || !body.length || body.length > 100) return null;
  const seen = new Set();
  const rows = [];
  for (const entry of body) {
    const { id, company, submittedAt, sentAt, costCents, status } = entry || {};
    const submitted = typeof submittedAt === 'string' ? Date.parse(submittedAt) : NaN;
    const sent = typeof sentAt === 'string' ? Date.parse(sentAt) : null;
    if (typeof id !== 'string' || !UUID.test(id) || seen.has(id) ||
        typeof company !== 'string' || !company.trim() || company.length > 240 ||
        !Number.isFinite(submitted) || submitted > now + 60_000 ||
        (sentAt != null && (!Number.isFinite(sent) || sent < submitted || sent > now + 60_000)) ||
        !Number.isInteger(costCents) || costCents < 0 || costCents > 100_000 || !STATUS.has(status)) {
      return null;
    }
    seen.add(id);
    rows.push({
      id, company: company.trim(), submitted_at: new Date(submitted).toISOString(),
      sent_at: sent == null ? null : new Date(sent).toISOString(), cost_cents: costCents, status,
    });
  }
  return rows;
}

export async function ensurePostalDispatchSchema(db) {
  await db.query(`
    CREATE TABLE IF NOT EXISTS postal_dispatch_admin (
      id uuid PRIMARY KEY,
      company text NOT NULL,
      submitted_at timestamptz NOT NULL,
      sent_at timestamptz,
      cost_cents integer NOT NULL CHECK (cost_cents >= 0),
      status text NOT NULL CHECK (status IN ('submitted','printed','sent','delivered','cancelled')),
      replied boolean NOT NULL DEFAULT false,
      won boolean NOT NULL DEFAULT false
    );
    CREATE INDEX IF NOT EXISTS postal_dispatch_admin_submitted_idx ON postal_dispatch_admin (submitted_at);
    CREATE TABLE IF NOT EXISTS postal_dispatch_monthly (
      month date PRIMARY KEY,
      orders bigint NOT NULL,
      sent bigint NOT NULL,
      costs bigint NOT NULL,
      replies bigint NOT NULL,
      deals bigint NOT NULL
    );
  `);
}

export async function syncPostalDispatches(db, rows) {
  await db.query(`
    INSERT INTO postal_dispatch_admin AS current (id, company, submitted_at, sent_at, cost_cents, status)
    SELECT id, company, submitted_at, sent_at, cost_cents, status
    FROM jsonb_to_recordset($1::jsonb) AS incoming(
      id uuid, company text, submitted_at timestamptz, sent_at timestamptz, cost_cents integer, status text
    )
    WHERE submitted_at > now() - ${RETENTION}
    ORDER BY id
    ON CONFLICT (id) DO UPDATE SET
      status = EXCLUDED.status, sent_at = coalesce(current.sent_at, EXCLUDED.sent_at), cost_cents = EXCLUDED.cost_cents
    WHERE current.submitted_at = EXCLUDED.submitted_at
      AND ROW(current.status, current.sent_at, current.cost_cents) IS DISTINCT FROM
          ROW(EXCLUDED.status, coalesce(current.sent_at, EXCLUDED.sent_at), EXCLUDED.cost_cents)
  `, [JSON.stringify(rows)]);
}

export async function archiveExpiredPostalDispatches(db) {
  await db.query(`
    WITH expired AS (
      DELETE FROM postal_dispatch_admin WHERE submitted_at <= now() - ${RETENTION}
      RETURNING submitted_at, status, cost_cents, replied, won
    )
    INSERT INTO postal_dispatch_monthly AS archive (month, orders, sent, costs, replies, deals)
    SELECT ${MONTH}, ${COUNTS}
    FROM expired WHERE status <> 'cancelled' GROUP BY 1 ORDER BY 1
    ON CONFLICT (month) DO UPDATE SET
      orders = archive.orders + EXCLUDED.orders, sent = archive.sent + EXCLUDED.sent,
      costs = archive.costs + EXCLUDED.costs, replies = archive.replies + EXCLUDED.replies,
      deals = archive.deals + EXCLUDED.deals
  `);
}

export async function getPostalOverview(db) {
  const [detail, monthly] = await Promise.all([
    db.query(`
      SELECT id, company, submitted_at, sent_at, cost_cents, status, replied, won
      FROM postal_dispatch_admin WHERE submitted_at > now() - ${RETENTION}
      ORDER BY submitted_at DESC, id
    `),
    db.query(`
      SELECT to_char(month, 'YYYY-MM') AS month,
        sum(orders)::bigint AS orders, sum(sent)::bigint AS sent, sum(costs)::bigint AS costs,
        sum(replies)::bigint AS replies, sum(deals)::bigint AS deals
      FROM (
        SELECT month, orders, sent, costs, replies, deals FROM postal_dispatch_monthly
        UNION ALL
        SELECT ${MONTH}, ${COUNTS} FROM postal_dispatch_admin
        WHERE status <> 'cancelled' GROUP BY 1
      ) AS all_months GROUP BY month ORDER BY month DESC
    `),
  ]);
  return { details: detail.rows, months: monthly.rows };
}

export async function updatePostalOutcome(db, { id, replied, won }) {
  if (typeof id !== 'string' || !UUID.test(id)) return false;
  const result = await db.query(`
    UPDATE postal_dispatch_admin SET replied = $2, won = $3
    WHERE id = $1 AND submitted_at > now() - ${RETENTION} AND status <> 'cancelled'
  `, [id, replied, won]);
  return result.rowCount === 1;
}

import { timingSafeEqual } from 'node:crypto';
import express from 'express';
import { isAdmin } from '../middleware/auth.js';
import { verifyCsrfToken } from '../middleware/csrf.js';
import {
  getPostalOverview, syncPostalDispatches, updatePostalOutcome, validatePostalBatch,
} from '../services/postalDispatchService.js';

const DAY = new Intl.DateTimeFormat('de-DE', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'Europe/Berlin' });
const MONTH = new Intl.DateTimeFormat('de-DE', { month: 'long', year: 'numeric', timeZone: 'UTC' });
const EURO = new Intl.NumberFormat('de-DE', { style: 'currency', currency: 'EUR' });
const LABELS = { submitted: 'Übermittelt', printed: 'An die Post übergeben', sent: 'Versandt', delivered: 'Zugestellt', cancelled: 'Storniert' };

export function createPostalDispatchRouter({ db, ready, token }) {
  const router = express.Router();
  const base = '/admin/briefversand';

  router.post('/api/internal/briefversand', async (req, res) => {
    res.set('Cache-Control', 'no-store');
    const received = req.get('authorization')?.match(/^Bearer ([0-9a-f]{64})$/)?.[1];
    if (!/^[0-9a-f]{64}$/.test(token || '') || !received ||
        !timingSafeEqual(Buffer.from(received, 'hex'), Buffer.from(token, 'hex'))) {
      return res.sendStatus(401);
    }
    const rows = validatePostalBatch(req.body);
    if (!rows) return res.sendStatus(400);
    await ready();
    await syncPostalDispatches(db, rows);
    return res.sendStatus(204);
  });

  router.get(base, isAdmin, async (_req, res) => {
    res.set('Cache-Control', 'no-store');
    await ready();
    const { details, months } = await getPostalOverview(db);
    res.render('admin/postalDispatches', {
      details: details.map(row => ({
        ...row, date: DAY.format(new Date(row.submitted_at)),
        sent: row.sent_at && DAY.format(new Date(row.sent_at)),
        amount: EURO.format(row.cost_cents / 100), statusLabel: LABELS[row.status],
      })),
      months: months.map(row => ({
        ...row, label: MONTH.format(new Date(row.month + '-01T00:00:00Z')),
        amount: EURO.format(Number(row.costs) / 100),
      })),
    });
  });

  router.post(base, isAdmin, verifyCsrfToken, async (req, res) => {
    res.set('Cache-Control', 'no-store');
    await ready();
    const saved = await updatePostalOutcome(db, {
      id: req.body.id, replied: req.body.replied === '1', won: req.body.won === '1',
    });
    if (!saved) return res.status(404).send('Der Briefauftrag ist nicht mehr bearbeitbar.');
    res.redirect(303, base);
  });

  return router;
}

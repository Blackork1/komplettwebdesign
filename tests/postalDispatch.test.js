import assert from 'node:assert/strict';
import { once } from 'node:events';
import test from 'node:test';
import express from 'express';
import { createPostalDispatchRouter } from '../routes/adminPostalDispatchRoutes.js';
import { validatePostalBatch } from '../services/postalDispatchService.js';

const token = '5'.repeat(64);
const entry = { id: 'a510bf5b-4f80-4931-869f-d2e0cdc2bf01', company: ' Testfirma ',
  submittedAt: '2026-11-21T08:00:00Z', sentAt: null, costCents: 119, status: 'submitted' };

test('Briefversand: Batch übernimmt nur die benötigten Felder und verwirft Dubletten', () => {
  const now = Date.parse('2026-11-30T08:00:00Z');
  const rows = validatePostalBatch([{ ...entry, street: 'Teststraße', providerJobId: '123' }], now);
  assert.deepEqual(rows, [{ id: entry.id, company: 'Testfirma', submitted_at: '2026-11-21T08:00:00.000Z',
    sent_at: null, cost_cents: 119, status: 'submitted' }]);
  assert.equal(validatePostalBatch([entry, entry], now), null);
  assert.equal(validatePostalBatch([{ ...entry, status: 'draft' }], now), null);
  assert.equal(validatePostalBatch([{ ...entry, sentAt: '2026-11-20T08:00:00Z' }], now), null);
});

test('Briefversand: Nur signierte Batches erreichen die Datenbank. Ergebnisstatus benötigt CSRF.', async () => {
  const queries = [];
  const db = { query: async (...args) => { queries.push(args); return { rowCount: 1 }; } };
  const app = express();
  app.use(express.json());
  app.use((req, _res, next) => {
    req.session = { user: { isAdmin: true }, csrfToken: 'csrf-test' };
    next();
  });
  app.use(createPostalDispatchRouter({ db, ready: async () => {}, token }));
  const server = app.listen(0, '127.0.0.1');
  await once(server, 'listening');
  try {
    const base = 'http://127.0.0.1:' + server.address().port;
    const post = (path, body, headers = {}) => fetch(base + path, {
      method: 'POST', headers: { 'Content-Type': 'application/json', ...headers },
      body: JSON.stringify(body), redirect: 'manual',
    });
    assert.equal((await post('/api/internal/briefversand', [entry])).status, 401);
    assert.equal(queries.length, 0);
    assert.equal((await post('/api/internal/briefversand', [entry], { authorization: 'Bearer ' + token })).status, 204);
    assert.equal((await post('/admin/briefversand', { id: entry.id })).status, 403);
    assert.equal((await post('/admin/briefversand', { id: entry.id, _csrf: 'csrf-test', replied: '1', won: '1' })).status, 303);
    assert.deepEqual(queries[1][1], [entry.id, true, true]);
  } finally {
    const closed = once(server, 'close');
    server.close();
    await closed;
  }
});

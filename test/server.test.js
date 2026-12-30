const test = require('node:test');
const assert = require('node:assert/strict');
const http = require('node:http');
const app = require('../server');

test('HTTP API responds with health status and safe headers', async t => {
  const server = http.createServer(app);
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  t.after(() => new Promise(resolve => server.close(resolve)));
  const base = 'http://127.0.0.1:' + server.address().port;
  const health = await fetch(base + '/api/health');
  assert.equal(health.status, 200);
  assert.deepEqual(await health.json(), { status: 'ok', app: 'TrustMarty', mode: 'foundation' });
  assert.ok(health.headers.get('x-content-type-options'));
  const page = await fetch(base + '/');
  assert.equal(page.status, 200);
  assert.match(await page.text(), /TrustMarty/);
});

test('listing API blocks used goods and does not claim valid listings are published', async t => {
  const server = http.createServer(app);
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  t.after(() => new Promise(resolve => server.close(resolve)));
  const base = 'http://127.0.0.1:' + server.address().port;
  const blocked = await fetch(base + '/api/listings', {
    method: 'POST', headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ condition: 'used', packagePhotos: ['https://images.example.test/item.jpg'] })
  });
  assert.equal(blocked.status, 422);
  assert.equal((await blocked.json()).error, 'USED_ITEM_PROHIBITED');
  const valid = await fetch(base + '/api/listings', {
    method: 'POST', headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ condition: 'brand new', packagePhotos: ['https://images.example.test/item.jpg'] })
  });
  assert.equal(valid.status, 501);
  assert.equal((await valid.json()).error, 'LISTING_SUBMISSION_NOT_READY');
});

test('malformed JSON receives a controlled 400 response', async t => {
  const server = http.createServer(app);
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  t.after(() => new Promise(resolve => server.close(resolve)));
  const response = await fetch('http://127.0.0.1:' + server.address().port + '/api/listings', {
    method: 'POST', headers: { 'content-type': 'application/json' }, body: '{bad json'
  });
  assert.equal(response.status, 400);
});

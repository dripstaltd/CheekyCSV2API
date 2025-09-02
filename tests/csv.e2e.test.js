// E2E tests for the CSV API using Supertest (ESM-friendly).
// This assumes server.js exports the Express `app` AND only starts
// listening when NODE_ENV !== 'test'.

import request from 'supertest';
import fs from 'fs';
import path from 'path';

// Use a temp directory for test CSVs
const TMP_DIR = path.join(process.cwd(), 'tests/__tmp_data__');

describe('CSV API (streamed) - single-file server.js', () => {
  /** @type {import('express').Express} */
  let app;

  beforeAll(async () => {
    // Ensure test env so server.js doesn't call app.listen()
    process.env.NODE_ENV = 'test';

    // Point API to our temp data dir
    process.env.DATA_DIR = TMP_DIR;

    // Prepare temp CSV data
    if (!fs.existsSync(TMP_DIR)) fs.mkdirSync(TMP_DIR, { recursive: true });
    fs.writeFileSync(
      path.join(TMP_DIR, 'users.csv'),
      'name,age,city\nAlice,30,London\nBob,25,Paris\n',
      'utf8'
    );

    // Import AFTER env vars are set so server.js picks them up
    const mod = await import('../src/server.js');
    app = mod.default; // server.js should `export default app;`
  });

  afterAll(() => {
    // Clean up temp data
    fs.rmSync(TMP_DIR, { recursive: true, force: true });
  });

  it('returns health check', async () => {
    const res = await request(app).get('/health').expect(200);
    expect(res.body).toEqual({ ok: true });
  });

  it('streams CSV as JSON array', async () => {
    const res = await request(app).get('/api/csv/users').expect(200);
    expect(res.headers['content-type']).toMatch(/application\/json/);
    const data = JSON.parse(res.text);
    expect(Array.isArray(data)).toBe(true);
    expect(data).toEqual([
      { name: 'Alice', age: '30', city: 'London' },
      { name: 'Bob', age: '25', city: 'Paris' }
    ]);
  });

  it('404s for missing file', async () => {
    const res = await request(app).get('/api/csv/does-not-exist').expect(404);
    expect(res.body.error).toBe('File not found');
  });
});

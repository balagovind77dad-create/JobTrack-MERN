process.env.NODE_ENV = 'test';
const request = require('supertest');
const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');
const app = require('../src/app');
const Application = require('../src/models/Application');

let mongod;
const valid = { company: 'Acme', role: 'Software Developer Intern' };

beforeAll(async () => {
  mongod = await MongoMemoryServer.create();
  await mongoose.connect(mongod.getUri());
});
afterEach(async () => { await Application.deleteMany({}); });
afterAll(async () => { await mongoose.disconnect(); await mongod.stop(); });

describe('POST /api/applications', () => {
  it('creates an application with defaults', async () => {
    const res = await request(app).post('/api/applications').send(valid);
    expect(res.status).toBe(201);
    expect(res.body.status).toBe('Applied');
    expect(await Application.countDocuments()).toBe(1);
  });
  it('rejects missing required fields', async () => {
    const res = await request(app).post('/api/applications').send({ company: 'Acme' });
    expect(res.status).toBe(400);
    expect(res.body.details).toContain('Role is required');
  });
  it('rejects invalid status and invalid link', async () => {
    const a = await request(app).post('/api/applications').send({ ...valid, status: 'Ghosted' });
    const b = await request(app).post('/api/applications').send({ ...valid, link: 'not-a-url' });
    expect(a.status).toBe(400);
    expect(b.status).toBe(400);
  });
  it('rejects malformed JSON', async () => {
    const res = await request(app).post('/api/applications').set('Content-Type', 'application/json').send('{bad');
    expect(res.status).toBe(400);
  });
});

describe('GET /api/applications', () => {
  beforeEach(async () => {
    await Application.create([
      { ...valid, status: 'Interview' },
      { company: 'Globex', role: 'QA Intern', status: 'Rejected' },
    ]);
  });
  it('lists all', async () => {
    const res = await request(app).get('/api/applications');
    expect(res.body).toHaveLength(2);
  });
  it('filters by status', async () => {
    const res = await request(app).get('/api/applications?status=Rejected');
    expect(res.body).toHaveLength(1);
    expect(res.body[0].company).toBe('Globex');
  });
  it('searches by company/role and is safe with regex characters', async () => {
    const r1 = await request(app).get('/api/applications?q=acme');
    expect(r1.body).toHaveLength(1);
    const r2 = await request(app).get('/api/applications?q=' + encodeURIComponent('(['));
    expect(r2.status).toBe(200);
  });
  it('rejects an invalid status filter', async () => {
    expect((await request(app).get('/api/applications?status=Nope')).status).toBe(400);
  });
  it('returns stats', async () => {
    const res = await request(app).get('/api/applications/stats');
    expect(res.body).toMatchObject({ total: 2, Interview: 1, Rejected: 1, Applied: 0, Offer: 0 });
  });
});

describe('PUT/DELETE /api/applications/:id', () => {
  it('updates and validates', async () => {
    const doc = await Application.create(valid);
    const ok = await request(app).put(`/api/applications/${doc._id}`).send({ status: 'Offer' });
    expect(ok.status).toBe(200);
    expect(ok.body.status).toBe('Offer');
    const bad = await request(app).put(`/api/applications/${doc._id}`).send({ status: 'Nope' });
    expect(bad.status).toBe(400);
  });
  it('deletes', async () => {
    const doc = await Application.create(valid);
    expect((await request(app).delete(`/api/applications/${doc._id}`)).status).toBe(204);
    expect(await Application.countDocuments()).toBe(0);
  });
  it('returns 400 for bad id and 404 for missing', async () => {
    expect((await request(app).get('/api/applications/123')).status).toBe(400);
    const missing = new mongoose.Types.ObjectId();
    expect((await request(app).get(`/api/applications/${missing}`)).status).toBe(404);
    expect((await request(app).delete(`/api/applications/${missing}`)).status).toBe(404);
  });
  it('returns 404 for unknown routes', async () => {
    expect((await request(app).get('/api/nope')).status).toBe(404);
  });
});

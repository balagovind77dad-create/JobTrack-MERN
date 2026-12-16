const mongoose = require('mongoose');
const Application = require('../models/Application');
const { STATUSES } = require('../models/Application');
const asyncHandler = require('../middleware/asyncHandler');

const ALLOWED = ['company', 'role', 'status', 'appliedDate', 'location', 'link', 'notes'];
const pick = (body) => Object.fromEntries(ALLOWED.filter((k) => body[k] !== undefined).map((k) => [k, body[k]]));
const escapeRegex = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

function assertValidId(id) {
  if (!mongoose.isValidObjectId(id)) {
    const err = new Error('Invalid application id');
    err.status = 400;
    throw err;
  }
}

function notFoundError() {
  const err = new Error('Application not found');
  err.status = 404;
  return err;
}

// GET /api/applications?status=&q=
exports.list = asyncHandler(async (req, res) => {
  const filter = {};
  if (req.query.status) {
    if (!STATUSES.includes(req.query.status)) {
      const err = new Error('Invalid status filter');
      err.status = 400;
      throw err;
    }
    filter.status = req.query.status;
  }
  if (req.query.q) {
    const rx = new RegExp(escapeRegex(String(req.query.q)), 'i');
    filter.$or = [{ company: rx }, { role: rx }];
  }
  const items = await Application.find(filter).sort({ appliedDate: -1, createdAt: -1 });
  res.json(items);
});

// GET /api/applications/stats
exports.stats = asyncHandler(async (req, res) => {
  const rows = await Application.aggregate([{ $group: { _id: '$status', count: { $sum: 1 } } }]);
  const stats = Object.fromEntries(STATUSES.map((s) => [s, 0]));
  rows.forEach((r) => { stats[r._id] = r.count; });
  stats.total = Object.values(stats).reduce((a, b) => a + b, 0);
  res.json(stats);
});

exports.getOne = asyncHandler(async (req, res) => {
  assertValidId(req.params.id);
  const doc = await Application.findById(req.params.id);
  if (!doc) throw notFoundError();
  res.json(doc);
});

exports.create = asyncHandler(async (req, res) => {
  const doc = await Application.create(pick(req.body));
  res.status(201).json(doc);
});

exports.update = asyncHandler(async (req, res) => {
  assertValidId(req.params.id);
  const doc = await Application.findByIdAndUpdate(req.params.id, pick(req.body), { new: true, runValidators: true });
  if (!doc) throw notFoundError();
  res.json(doc);
});

exports.remove = asyncHandler(async (req, res) => {
  assertValidId(req.params.id);
  const doc = await Application.findByIdAndDelete(req.params.id);
  if (!doc) throw notFoundError();
  res.status(204).send();
});

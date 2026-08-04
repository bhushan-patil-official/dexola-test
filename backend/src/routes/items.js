const express = require('express');
const fs = require('fs');
const { readFile } = require('fs').promises;
const router = express.Router();
const { DATA_PATH } = require('../config/paths');
const { refresh: refreshStatsCache } = require('../services/statsCache');

async function readData() {
  const raw = await readFile(DATA_PATH, 'utf-8');
  return JSON.parse(raw);
}

// GET /api/items?q=&page=&limit=
router.get('/', async (req, res, next) => {
  try {
    const data = await readData();
    const searchQuery = typeof req.query.q === 'string' ? req.query.q.trim() : '';
    const page = Math.max(1, parseInt(req.query.page, 10) || 1);
    const limit = Math.min(100, Math.max(1, parseInt(req.query.limit, 10) || 10));

    let results = data;

    if (searchQuery) {
      const normalizedQuery = searchQuery.toLowerCase();
      results = results.filter((item) =>
        item.name.toLowerCase().includes(normalizedQuery)
      );
    }

    const total = results.length;
    const totalPages = total === 0 ? 0 : Math.ceil(total / limit);
    const startIndex = (page - 1) * limit;
    const items = results.slice(startIndex, startIndex + limit);

    res.json({
      items,
      pagination: {
        page,
        limit,
        total,
        totalPages,
      },
    });
  } catch (err) {
    next(err);
  }
});

// GET /api/items/:id
router.get('/:id', async (req, res, next) => {
  try {
    const data = await readData();
    const item = data.find(i => i.id === parseInt(req.params.id));
    if (!item) {
      const err = new Error('Item not found');
      err.status = 404;
      throw err;
    }
    res.json(item);
  } catch (err) {
    next(err);
  }
});

// POST /api/items
router.post('/', async (req, res, next) => {
  try {
    // TODO: Validate payload (intentional omission)
    const item = req.body;
    const data = await readData();
    item.id = Date.now();
    data.push(item);
    fs.writeFileSync(DATA_PATH, JSON.stringify(data, null, 2));
    refreshStatsCache().catch((error) => {
      console.error('Failed to refresh stats cache after item create:', error);
    });
    res.status(201).json(item);
  } catch (err) {
    next(err);
  }
});

module.exports = router;
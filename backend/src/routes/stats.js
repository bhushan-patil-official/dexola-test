const express = require('express');
const { getStats } = require('../services/statsCache');
const router = express.Router();

// GET /api/stats — served from warmed in-memory cache; refreshed on file changes
router.get('/', async (req, res, next) => {
  try {
    const stats = await getStats();
    res.json(stats);
  } catch (error) {
    next(error);
  }
});

module.exports = router;

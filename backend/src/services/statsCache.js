const fs = require('fs');
const { DATA_PATH } = require('../config/paths');
const { mean } = require('../utils/stats');

const WATCH_DEBOUNCE_MS = 100;

let cachedStats = null;
let watcher = null;
let refreshPromise = null;
let debounceTimer = null;

function computeStats(items) {
  const total = items.length;
  const averagePrice = total === 0 ? 0 : mean(items.map((item) => item.price));
  return { total, averagePrice };
}

/**
 * Re-reads items.json and updates the in-memory cache.
 * Concurrent callers share one in-flight refresh.
 */
async function refresh() {
  if (refreshPromise) {
    return refreshPromise;
  }

  refreshPromise = fs.promises
    .readFile(DATA_PATH, 'utf8')
    .then((raw) => {
      const items = JSON.parse(raw);
      cachedStats = computeStats(items);
      return cachedStats;
    })
    .finally(() => {
      refreshPromise = null;
    });

  return refreshPromise;
}

async function getStats() {
  if (cachedStats) {
    return cachedStats;
  }
  return refresh();
}

function scheduleRefresh() {
  clearTimeout(debounceTimer);
  debounceTimer = setTimeout(() => {
    refresh().catch((error) => {
      console.error('Failed to refresh stats cache:', error);
    });
  }, WATCH_DEBOUNCE_MS);
}

function startWatching() {
  if (watcher) {
    return;
  }

  watcher = fs.watch(DATA_PATH, scheduleRefresh);
  watcher.on('error', (error) => {
    console.error('Stats file watcher error:', error);
    watcher = null;
  });
}

function stopWatching() {
  clearTimeout(debounceTimer);
  if (watcher) {
    watcher.close();
    watcher = null;
  }
}

module.exports = { getStats, refresh, startWatching, stopWatching };

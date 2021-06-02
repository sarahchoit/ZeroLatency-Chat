const entries = [];

/**
 * Record a quick thought to the in-memory ledger.
 */
function addEntry(text, tag = 'draft') {
  const entry = {
    id: Date.now()
      .toString(36)
      .slice(-6),
    text,
    tag,
    recordedAt: new Date().toISOString()
  };
  entries.unshift(entry);
  return entry;
}

/**
 * Return the last `count` entries, mirroring a reversed timeline view.
 */
function timeline(count = 5) {
  return entries.slice(0, count);
}

/**
 * Get a lightweight summary of how many entries live in the ledger.
 */
function stats() {
  return {
    total: entries.length,
    mostRecent: entries[0]
  };
}

module.exports = {
  addEntry,
  timeline,
  stats
};

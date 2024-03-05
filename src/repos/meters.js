'use strict';

// Repository for `meters`.
function create(store, data) {
  return store.insert('meters', {
    source_id: data.source_id,
    serial: data.serial,
    unit: data.unit,
    createdAt: data.createdAt || new Date().toISOString(),
  });
}

function get(store, id) {
  return store.get('meters', id);
}

function list(store) {
  return store.all('meters');
}

function bySource(store, sourceId) {
  return store.find('meters', (m) => m.source_id === sourceId);
}

function update(store, id, patch) {
  return store.update('meters', id, patch);
}

module.exports = { create, get, list, bySource, update };

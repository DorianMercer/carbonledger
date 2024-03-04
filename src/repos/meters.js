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

module.exports = { create, get };

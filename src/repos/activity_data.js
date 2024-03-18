'use strict';

// Repository for `activity_data`.
function create(store, data) {
  return store.insert('activity_data', {
    source_id: data.source_id,
    period_id: data.period_id,
    fuel_id: data.fuel_id,
    quantity: data.quantity,
    unit: data.unit,
    recorded_at: data.recorded_at,
    ingestion_run_id: data.ingestion_run_id,
    createdAt: data.createdAt || new Date().toISOString(),
  });
}

function get(store, id) {
  return store.get('activity_data', id);
}

function list(store) {
  return store.all('activity_data');
}

module.exports = { create, get, list };

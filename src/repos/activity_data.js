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

function byPeriod(store, periodId) {
  return store.find('activity_data', (a) => a.period_id === periodId);
}

function bySource(store, sourceId) {
  return store.find('activity_data', (a) => a.source_id === sourceId);
}

function update(store, id, patch) {
  return store.update('activity_data', id, patch);
}

function remove(store, id) {
  return store.remove('activity_data', id);
}

module.exports = { create, get, list, byPeriod, bySource, update, remove };

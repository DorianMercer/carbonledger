'use strict';

// Repository for `calculations`.
function create(store, data) {
  return store.insert('calculations', {
    period_id: data.period_id,
    source_id: data.source_id,
    fuel_id: data.fuel_id,
    activity_qty: data.activity_qty,
    co2e_kg: data.co2e_kg,
    method: data.method,
    createdAt: data.createdAt || new Date().toISOString(),
  });
}

function get(store, id) {
  return store.get('calculations', id);
}

function list(store) {
  return store.all('calculations');
}

function byPeriod(store, periodId) {
  return store.find('calculations', (c) => c.period_id === periodId);
}

function update(store, id, patch) {
  return store.update('calculations', id, patch);
}

function remove(store, id) {
  return store.remove('calculations', id);
}

module.exports = { create, get, list, byPeriod, update, remove };

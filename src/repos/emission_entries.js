'use strict';

// Repository for `emission_entries`.
function create(store, data) {
  return store.insert('emission_entries', {
    period_id: data.period_id,
    category_id: data.category_id,
    facility_id: data.facility_id,
    co2e_kg: data.co2e_kg,
    createdAt: data.createdAt || new Date().toISOString(),
  });
}

function get(store, id) {
  return store.get('emission_entries', id);
}

function list(store) {
  return store.all('emission_entries');
}

function byPeriod(store, periodId) {
  return store.find('emission_entries', (e) => e.period_id === periodId);
}

function update(store, id, patch) {
  return store.update('emission_entries', id, patch);
}

function remove(store, id) {
  return store.remove('emission_entries', id);
}

module.exports = { create, get, list, byPeriod, update, remove };

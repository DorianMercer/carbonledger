'use strict';

// Repository for `targets`.
function create(store, data) {
  return store.insert('targets', {
    org_id: data.org_id,
    name: data.name,
    base_year: data.base_year,
    target_year: data.target_year,
    reduction_pct: data.reduction_pct,
    baseline_co2e_kg: data.baseline_co2e_kg,
    createdAt: data.createdAt || new Date().toISOString(),
  });
}

function get(store, id) {
  return store.get('targets', id);
}

function list(store) {
  return store.all('targets');
}

function byOrg(store, orgId) {
  return store.find('targets', (t) => t.org_id === orgId);
}

function update(store, id, patch) {
  return store.update('targets', id, patch);
}

function remove(store, id) {
  return store.remove('targets', id);
}

module.exports = { create, get, list, byOrg, update, remove };

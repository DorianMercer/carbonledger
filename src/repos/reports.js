'use strict';

// Repository for `reports`.
function create(store, data) {
  return store.insert('reports', {
    org_id: data.org_id,
    period_id: data.period_id,
    title: data.title,
    total_co2e_kg: data.total_co2e_kg,
    status: data.status,
    createdAt: data.createdAt || new Date().toISOString(),
  });
}

function get(store, id) {
  return store.get('reports', id);
}

function list(store) {
  return store.all('reports');
}

function byOrg(store, orgId) {
  return store.find('reports', (r) => r.org_id === orgId);
}

function update(store, id, patch) {
  return store.update('reports', id, patch);
}

function remove(store, id) {
  return store.remove('reports', id);
}

module.exports = { create, get, list, byOrg, update, remove };

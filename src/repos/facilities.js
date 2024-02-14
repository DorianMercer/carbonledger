'use strict';

// Repository for `facilities`.
function create(store, data) {
  return store.insert('facilities', {
    org_id: data.org_id,
    name: data.name,
    country: data.country,
    region: data.region,
    createdAt: data.createdAt || new Date().toISOString(),
  });
}

function get(store, id) {
  return store.get('facilities', id);
}

function list(store) {
  return store.all('facilities');
}

function byOrg(store, orgId) {
  return store.find('facilities', (f) => f.org_id === orgId);
}

function update(store, id, patch) {
  return store.update('facilities', id, patch);
}

module.exports = { create, get, list, byOrg, update };

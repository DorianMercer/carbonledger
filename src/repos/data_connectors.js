'use strict';

// Repository for `data_connectors`.
function create(store, data) {
  return store.insert('data_connectors', {
    org_id: data.org_id,
    kind: data.kind,
    name: data.name,
    config: data.config,
    active: data.active,
    createdAt: data.createdAt || new Date().toISOString(),
  });
}

function get(store, id) {
  return store.get('data_connectors', id);
}

function list(store) {
  return store.all('data_connectors');
}

function byOrg(store, orgId) {
  return store.find('data_connectors', (c) => c.org_id === orgId && c.active);
}

function update(store, id, patch) {
  return store.update('data_connectors', id, patch);
}

function remove(store, id) {
  return store.remove('data_connectors', id);
}

module.exports = { create, get, list, byOrg, update, remove };

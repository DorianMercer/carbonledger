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

module.exports = { create, get };

'use strict';

// Repository for `source_categories`.
function create(store, data) {
  return store.insert('source_categories', {
    code: data.code,
    name: data.name,
    scope: data.scope,
    createdAt: data.createdAt || new Date().toISOString(),
  });
}

function get(store, id) {
  return store.get('source_categories', id);
}

module.exports = { create, get };

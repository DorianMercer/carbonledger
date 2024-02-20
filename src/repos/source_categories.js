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

function list(store) {
  return store.all('source_categories');
}

function byCode(store, code) {
  return store.findOne('source_categories', (c) => c.code === code);
}

function update(store, id, patch) {
  return store.update('source_categories', id, patch);
}

function remove(store, id) {
  return store.remove('source_categories', id);
}

module.exports = { create, get, list, byCode, update, remove };

'use strict';

// Repository for `factor_sources`.
function create(store, data) {
  return store.insert('factor_sources', {
    code: data.code,
    name: data.name,
    year: data.year,
    url: data.url,
    createdAt: data.createdAt || new Date().toISOString(),
  });
}

function get(store, id) {
  return store.get('factor_sources', id);
}

function list(store) {
  return store.all('factor_sources');
}

function byCode(store, code) {
  return store.findOne('factor_sources', (s) => s.code === code);
}

function update(store, id, patch) {
  return store.update('factor_sources', id, patch);
}

function remove(store, id) {
  return store.remove('factor_sources', id);
}

module.exports = { create, get, list, byCode, update, remove };

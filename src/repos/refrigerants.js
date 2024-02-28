'use strict';

// Repository for `refrigerants`.
function create(store, data) {
  return store.insert('refrigerants', {
    code: data.code,
    name: data.name,
    gwp: data.gwp,
    createdAt: data.createdAt || new Date().toISOString(),
  });
}

function get(store, id) {
  return store.get('refrigerants', id);
}

function list(store) {
  return store.all('refrigerants');
}

function byCode(store, code) {
  return store.findOne('refrigerants', (r) => r.code === code);
}

function update(store, id, patch) {
  return store.update('refrigerants', id, patch);
}

function remove(store, id) {
  return store.remove('refrigerants', id);
}

module.exports = { create, get, list, byCode, update, remove };

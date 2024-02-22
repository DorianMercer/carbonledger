'use strict';

// Repository for `gwp_sets`.
function create(store, data) {
  return store.insert('gwp_sets', {
    name: data.name,
    co2: data.co2,
    ch4: data.ch4,
    n2o: data.n2o,
    createdAt: data.createdAt || new Date().toISOString(),
  });
}

function get(store, id) {
  return store.get('gwp_sets', id);
}

function list(store) {
  return store.all('gwp_sets');
}

function byName(store, name) {
  return store.findOne('gwp_sets', (g) => g.name === name);
}

module.exports = { create, get, list, byName };

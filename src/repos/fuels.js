'use strict';

// Repository for `fuels`.
function create(store, data) {
  return store.insert('fuels', {
    code: data.code,
    name: data.name,
    unit: data.unit,
    ncv_mj_per_unit: data.ncv_mj_per_unit,
    density: data.density,
    createdAt: data.createdAt || new Date().toISOString(),
  });
}

function get(store, id) {
  return store.get('fuels', id);
}

function list(store) {
  return store.all('fuels');
}

function byCode(store, code) {
  return store.findOne('fuels', (f) => f.code === code);
}

module.exports = { create, get, list, byCode };

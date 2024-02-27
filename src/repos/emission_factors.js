'use strict';

// Repository for `emission_factors`.
function create(store, data) {
  return store.insert('emission_factors', {
    fuel_id: data.fuel_id,
    category_id: data.category_id,
    co2_kg_per_unit: data.co2_kg_per_unit,
    ch4_kg_per_unit: data.ch4_kg_per_unit,
    n2o_kg_per_unit: data.n2o_kg_per_unit,
    source_ref: data.source_ref,
    createdAt: data.createdAt || new Date().toISOString(),
  });
}

function get(store, id) {
  return store.get('emission_factors', id);
}

function list(store) {
  return store.all('emission_factors');
}

function byFuel(store, fuelId) {
  return store.find('emission_factors', (e) => e.fuel_id === fuelId);
}

function update(store, id, patch) {
  return store.update('emission_factors', id, patch);
}

function remove(store, id) {
  return store.remove('emission_factors', id);
}

module.exports = { create, get, list, byFuel, update, remove };

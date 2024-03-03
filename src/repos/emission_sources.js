'use strict';

// Repository for `emission_sources`.
function create(store, data) {
  return store.insert('emission_sources', {
    facility_id: data.facility_id,
    category_id: data.category_id,
    name: data.name,
    unit: data.unit,
    createdAt: data.createdAt || new Date().toISOString(),
  });
}

function get(store, id) {
  return store.get('emission_sources', id);
}

function list(store) {
  return store.all('emission_sources');
}

function byFacility(store, facilityId) {
  return store.find('emission_sources', (s) => s.facility_id === facilityId);
}

function update(store, id, patch) {
  return store.update('emission_sources', id, patch);
}

function remove(store, id) {
  return store.remove('emission_sources', id);
}

module.exports = { create, get, list, byFacility, update, remove };

'use strict';

// Repository for `vehicles`.
function create(store, data) {
  return store.insert('vehicles', {
    facility_id: data.facility_id,
    plate: data.plate,
    fuel_id: data.fuel_id,
    kind: data.kind,
    createdAt: data.createdAt || new Date().toISOString(),
  });
}

function get(store, id) {
  return store.get('vehicles', id);
}

function list(store) {
  return store.all('vehicles');
}

function byFacility(store, facilityId) {
  return store.find('vehicles', (v) => v.facility_id === facilityId);
}

function update(store, id, patch) {
  return store.update('vehicles', id, patch);
}

function remove(store, id) {
  return store.remove('vehicles', id);
}

module.exports = { create, get, list, byFacility, update, remove };

'use strict';

// Repository for `facilities`.
function create(store, data) {
  return store.insert('facilities', {
    org_id: data.org_id,
    name: data.name,
    country: data.country,
    region: data.region,
    createdAt: data.createdAt || new Date().toISOString(),
  });
}

function get(store, id) {
  return store.get('facilities', id);
}

module.exports = { create, get };

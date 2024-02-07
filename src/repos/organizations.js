'use strict';

// Repository for `organizations`.
function create(store, data) {
  return store.insert('organizations', {
    name: data.name,
    slug: data.slug,
    base_year: data.base_year,
    createdAt: data.createdAt || new Date().toISOString(),
  });
}

function get(store, id) {
  return store.get('organizations', id);
}

function list(store) {
  return store.all('organizations');
}

module.exports = { create, get, list };

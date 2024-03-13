'use strict';

// Repository for `ingestion_records`.
function create(store, data) {
  return store.insert('ingestion_records', {
    run_id: data.run_id,
    raw: data.raw,
    normalized: data.normalized,
    status: data.status,
    fingerprint: data.fingerprint,
    createdAt: data.createdAt || new Date().toISOString(),
  });
}

function get(store, id) {
  return store.get('ingestion_records', id);
}

function list(store) {
  return store.all('ingestion_records');
}

module.exports = { create, get, list };

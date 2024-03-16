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

function byRun(store, runId) {
  return store.find('ingestion_records', (r) => r.run_id === runId);
}

function byFingerprint(store, fp) {
  return store.findOne('ingestion_records', (r) => r.fingerprint === fp);
}

function update(store, id, patch) {
  return store.update('ingestion_records', id, patch);
}

function remove(store, id) {
  return store.remove('ingestion_records', id);
}

module.exports = { create, get, list, byRun, byFingerprint, update, remove };

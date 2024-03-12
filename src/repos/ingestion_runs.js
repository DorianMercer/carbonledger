'use strict';

// Repository for `ingestion_runs`.
function create(store, data) {
  return store.insert('ingestion_runs', {
    connector_id: data.connector_id,
    started_at: data.started_at,
    status: data.status,
    rows_in: data.rows_in,
    rows_ok: data.rows_ok,
    rows_dup: data.rows_dup,
    createdAt: data.createdAt || new Date().toISOString(),
  });
}

function get(store, id) {
  return store.get('ingestion_runs', id);
}

function list(store) {
  return store.all('ingestion_runs');
}

function byConnector(store, connectorId) {
  return store.find('ingestion_runs', (r) => r.connector_id === connectorId);
}

function update(store, id, patch) {
  return store.update('ingestion_runs', id, patch);
}

function remove(store, id) {
  return store.remove('ingestion_runs', id);
}

module.exports = { create, get, list, byConnector, update, remove };

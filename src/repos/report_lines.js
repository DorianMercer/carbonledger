'use strict';

// Repository for `report_lines`.
function create(store, data) {
  return store.insert('report_lines', {
    report_id: data.report_id,
    label: data.label,
    co2e_kg: data.co2e_kg,
    pct: data.pct,
    createdAt: data.createdAt || new Date().toISOString(),
  });
}

function get(store, id) {
  return store.get('report_lines', id);
}

function list(store) {
  return store.all('report_lines');
}

function byReport(store, reportId) {
  return store.find('report_lines', (l) => l.report_id === reportId);
}

function update(store, id, patch) {
  return store.update('report_lines', id, patch);
}

function remove(store, id) {
  return store.remove('report_lines', id);
}

module.exports = { create, get, list, byReport, update, remove };

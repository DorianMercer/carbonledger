'use strict';

// Repository for `reporting_periods`.
function create(store, data) {
  return store.insert('reporting_periods', {
    org_id: data.org_id,
    label: data.label,
    kind: data.kind,
    starts: data.starts,
    ends: data.ends,
    status: data.status,
    createdAt: data.createdAt || new Date().toISOString(),
  });
}

function get(store, id) {
  return store.get('reporting_periods', id);
}

function list(store) {
  return store.all('reporting_periods');
}

function byOrg(store, orgId) {
  return store.find('reporting_periods', (p) => p.org_id === orgId);
}

function byLabel(store, label) {
  return store.findOne('reporting_periods', (p) => p.label === label);
}

function update(store, id, patch) {
  return store.update('reporting_periods', id, patch);
}

function remove(store, id) {
  return store.remove('reporting_periods', id);
}

module.exports = { create, get, list, byOrg, byLabel, update, remove };

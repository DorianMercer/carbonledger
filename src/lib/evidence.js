'use strict';
// Attach evidence references (invoices, meter photos) to activity data for audit.
const _store = {};
function attach(activityId, ref) {
  (_store[activityId] = _store[activityId] || []).push(ref);
  return _store[activityId];
}
function evidenceFor(activityId) {
  return _store[activityId] || [];
}
module.exports = { attach, evidenceFor };

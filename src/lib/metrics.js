'use strict';
const _c = {};
function inc(name, by) { _c[name] = (_c[name] || 0) + (by || 1); }
function snapshot() { return Object.assign({}, _c); }
module.exports = { inc, snapshot };

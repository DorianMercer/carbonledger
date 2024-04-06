'use strict';
// Unit conversions used when normalising scraped activity data.
const TO_BASE = { L: 1, mL: 0.001, m3: 1000, kWh: 1, MWh: 1000, kg: 1, t: 1000 };
function toBase(value, unit) {
  if (!(unit in TO_BASE)) throw new Error('unknown unit: ' + unit);
  return Number(value) * TO_BASE[unit];
}
function fromBase(value, unit) {
  if (!(unit in TO_BASE)) throw new Error('unknown unit: ' + unit);
  return Number(value) / TO_BASE[unit];
}
module.exports = { toBase, fromBase, TO_BASE };

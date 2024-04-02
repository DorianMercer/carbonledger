'use strict';

// Run the calculation for every activity record in a period, storing a
// calculation row per record and rolling them up into emission_entries by
// category and facility.
const activity = require('../repos/activity_data');
const sources = require('../repos/emission_sources');
const calcs = require('../repos/calculations');
const entries = require('../repos/emission_entries');
const { combustion } = require('./ghg');

function calculatePeriod(store, period, gwpName) {
  const rollup = {};
  for (const record of activity.byPeriod(store, period.id)) {
    const source = sources.get(store, record.source_id);
    const category = categoryCodeFor(store, source);
    const co2e = combustion(store, Number(record.quantity), record.fuel_id, category.code, gwpName);
    calcs.create(store, {
      period_id: period.id,
      source_id: source.id,
      fuel_id: record.fuel_id,
      activity_qty: record.quantity,
      co2e_kg: co2e,
      method: 'combustion',
    });
    const key = category.id + ':' + source.facility_id;
    if (!rollup[key]) rollup[key] = { category_id: category.id, facility_id: source.facility_id, co2e_kg: 0 };
    rollup[key].co2e_kg += co2e;
  }
  for (const key of Object.keys(rollup)) {
    entries.create(store, Object.assign({ period_id: period.id }, rollup[key]));
  }
  return entries.byPeriod(store, period.id);
}

function categoryCodeFor(store, source) {
  const categories = require('../repos/source_categories');
  return categories.get(store, source.category_id);
}

module.exports = { calculatePeriod };

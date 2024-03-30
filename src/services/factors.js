'use strict';

const factors = require('../repos/emission_factors');
const gwpSets = require('../repos/gwp_sets');
const categories = require('../repos/source_categories');

// Resolve the emission factor for a fuel within a source category.
function factorFor(store, fuelId, categoryCode) {
  const category = categories.byCode(store, categoryCode);
  if (!category) throw new Error('unknown category: ' + categoryCode);
  const match = factors.byFuel(store, fuelId).find((f) => f.category_id === category.id);
  if (!match) throw new Error('no emission factor for fuel ' + fuelId + ' / ' + categoryCode);
  return match;
}

function gwp(store, name) {
  const set = gwpSets.byName(store, name || 'AR5');
  if (!set) throw new Error('unknown GWP set: ' + name);
  return set;
}

module.exports = { factorFor, gwp };

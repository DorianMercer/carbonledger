'use strict';
// Seed reference data: GWP sets, source categories and the factor library.
const { Store } = require('../src/store');
const gwp = require('../src/repos/gwp_sets');
const cats = require('../src/repos/source_categories');
const fuels = require('../src/repos/fuels');
const ef = require('../src/repos/emission_factors');
const { LIBRARY } = require('../src/lib/factor_library');

function seed(store) {
  store = store || new Store();
  gwp.create(store, { name: 'AR5', co2: 1, ch4: 28, n2o: 265 });
  const categories = ['stationary_combustion', 'mobile_combustion', 'fugitive', 'process'];
  const catRows = categories.map((code) => cats.create(store, { code, name: code.replace('_', ' '), scope: 1 }));
  for (const code of Object.keys(LIBRARY)) {
    const lib = LIBRARY[code];
    const fuel = fuels.create(store, { code, name: code, unit: lib.unit, ncv_mj_per_unit: null, density: null });
    ef.create(store, { fuel_id: fuel.id, category_id: catRows[0].id, co2_kg_per_unit: lib.co2, ch4_kg_per_unit: lib.ch4, n2o_kg_per_unit: lib.n2o, source_ref: lib.source });
  }
  return store;
}
module.exports = { seed };
if (require.main === module) { seed(); console.log('seeded reference data'); }

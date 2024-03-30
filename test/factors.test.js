'use strict';
const { Store } = require('../src/store');
const fuels = require('../src/repos/fuels');
const cats = require('../src/repos/source_categories');
const gwp = require('../src/repos/gwp_sets');
const ef = require('../src/repos/emission_factors');
const { factorFor, gwp: gwpFn } = require('../src/services/factors');

const store = new Store();
gwp.create(store, { name: 'AR5', co2: 1, ch4: 28, n2o: 265 });
const f = fuels.create(store, { code: 'diesel', name: 'Diesel', unit: 'L', ncv_mj_per_unit: 36, density: 0.84 });
const c = cats.create(store, { code: 'mobile_combustion', name: 'Mobile', scope: 1 });
ef.create(store, { fuel_id: f.id, category_id: c.id, co2_kg_per_unit: 2.51, ch4_kg_per_unit: 0, n2o_kg_per_unit: 0, source_ref: 'DEFRA' });
check(Number(factorFor(store, f.id, 'mobile_combustion').co2_kg_per_unit) === 2.51, 'factor resolved by fuel + category');
check(Number(gwpFn(store, 'AR5').ch4) === 28, 'gwp set resolved');

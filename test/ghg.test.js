'use strict';
const { Store } = require('../src/store');
const fuels = require('../src/repos/fuels');
const cats = require('../src/repos/source_categories');
const gwp = require('../src/repos/gwp_sets');
const ef = require('../src/repos/emission_factors');
const refr = require('../src/repos/refrigerants');
const { combustion, fugitive } = require('../src/services/ghg');

const store = new Store();
gwp.create(store, { name: 'AR5', co2: 1, ch4: 28, n2o: 265 });
const gas = fuels.create(store, { code: 'natural_gas', name: 'Natural gas', unit: 'm3', ncv_mj_per_unit: 38, density: null });
const cat = cats.create(store, { code: 'stationary_combustion', name: 'Stationary combustion', scope: 1 });
ef.create(store, { fuel_id: gas.id, category_id: cat.id, co2_kg_per_unit: 1.9, ch4_kg_per_unit: 0.0001, n2o_kg_per_unit: 0.00001, source_ref: 'DEFRA 2024' });
const co2e = combustion(store, 1000, gas.id, 'stationary_combustion', 'AR5');
check(Math.abs(co2e - (1.9 + 0.0001 * 28 + 0.00001 * 265) * 1000) < 0.001, 'combustion CO2e includes CH4/N2O via GWP');
refr.create(store, { code: 'R410A', name: 'R-410A', gwp: 2088 });
check(fugitive(store, 5, 'R410A') === 5 * 2088, 'fugitive emissions use refrigerant GWP');

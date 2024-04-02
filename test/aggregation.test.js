'use strict';
const { Store } = require('../src/store');
const entries = require('../src/repos/emission_entries');
const { totalForPeriod, byCategory } = require('../src/services/aggregation');

const store = new Store();
entries.create(store, { period_id: 1, category_id: 10, facility_id: 1, co2e_kg: 1000 });
entries.create(store, { period_id: 1, category_id: 10, facility_id: 2, co2e_kg: 500 });
entries.create(store, { period_id: 1, category_id: 20, facility_id: 1, co2e_kg: 250 });
check(totalForPeriod(store, 1) === 1750, 'period total sums entries');
check(byCategory(store, 1)[10] === 1500, 'category roll-up');

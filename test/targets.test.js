'use strict';
const { Store } = require('../src/store');
const targets = require('../src/repos/targets');
const { targetForYear } = require('../src/services/targets');

const store = new Store();
const t = targets.create(store, { org_id: 1, name: 'Net zero pathway', base_year: 2020, target_year: 2030, reduction_pct: 50, baseline_co2e_kg: 100000 });
check(targetForYear(t, 2020) === 100000, 'baseline at base year');
check(targetForYear(t, 2030) === 50000, 'half by target year');
check(targetForYear(t, 2025) === 75000, 'linear midpoint');

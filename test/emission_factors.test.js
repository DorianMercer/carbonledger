'use strict';
const { Store } = require('../src/store');
const repo = require('../src/repos/emission_factors');

const store = new Store();
const row = repo.create(store, { fuel_id: 1, category_id: 1, co2_kg_per_unit: 'sample', ch4_kg_per_unit: 'sample', n2o_kg_per_unit: 'sample', source_ref: 'sample' });
check(repo.get(store, row.id).id === row.id, 'emission_factors create/get');
check(repo.list(store).length === 1, 'emission_factors list');

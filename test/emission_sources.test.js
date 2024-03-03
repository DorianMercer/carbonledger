'use strict';
const { Store } = require('../src/store');
const repo = require('../src/repos/emission_sources');

const store = new Store();
const row = repo.create(store, { facility_id: 1, category_id: 1, name: 'sample', unit: 'sample' });
check(repo.get(store, row.id).id === row.id, 'emission_sources create/get');
check(repo.list(store).length === 1, 'emission_sources list');

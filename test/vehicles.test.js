'use strict';
const { Store } = require('../src/store');
const repo = require('../src/repos/vehicles');

const store = new Store();
const row = repo.create(store, { facility_id: 1, plate: 'sample', fuel_id: 1, kind: 'sample' });
check(repo.get(store, row.id).id === row.id, 'vehicles create/get');
check(repo.list(store).length === 1, 'vehicles list');

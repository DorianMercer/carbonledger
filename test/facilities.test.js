'use strict';
const { Store } = require('../src/store');
const repo = require('../src/repos/facilities');

const store = new Store();
const row = repo.create(store, { org_id: 1, name: 'sample', country: 'sample', region: 'sample' });
check(repo.get(store, row.id).id === row.id, 'facilities create/get');
check(repo.list(store).length === 1, 'facilities list');

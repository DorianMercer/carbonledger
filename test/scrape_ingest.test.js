'use strict';
const { Store } = require('../src/store');
const connectors = require('../src/repos/data_connectors');
const activity = require('../src/repos/activity_data');
const { ingestCsv } = require('../src/services/scrape_ingest');

const store = new Store();
const connector = connectors.create(store, { org_id: 1, kind: 'csv', name: 'Fuel card export', active: true,
  config: { map: { source: 'source_id', period: 'period_id', fuel: 'fuel_id', quantity: 'litres', unit: 'unit', date: 'date' } } });
const csv = 'source_id,period_id,fuel_id,litres,unit,date\n5,1,2,300,L,2024-01-31\n5,1,2,300,L,2024-01-31\n6,1,2,150,L,2024-01-31';
const run = ingestCsv(store, connector, csv);
check(run.rows_in === 3, 'three raw rows read');
check(run.rows_ok === 2, 'two unique rows ingested');
check(run.rows_dup === 1, 'the duplicate row was skipped');
check(activity.byPeriod(store, 1).length === 2, 'activity data created from the scrape');

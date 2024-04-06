'use strict';
const { Store } = require('../src/store');
const orgs = require('../src/repos/organizations');
const periods = require('../src/repos/reporting_periods');
const cats = require('../src/repos/source_categories');
const entries = require('../src/repos/emission_entries');
const reportLines = require('../src/repos/report_lines');
const { buildReport, tonnes } = require('../src/services/reporting');

const store = new Store();
const org = orgs.create(store, { name: 'X Co', slug: 'x', base_year: 2020 });
const period = periods.create(store, { org_id: org.id, label: '2024-01', kind: 'month', starts: '2024-01-01', ends: '2024-01-31', status: 'open' });
const cat = cats.create(store, { code: 'stationary_combustion', name: 'Stationary', scope: 1 });
entries.create(store, { period_id: period.id, category_id: cat.id, facility_id: 1, co2e_kg: 2000 });
const report = buildReport(store, org, period);
check(report.total_co2e_kg === 2000, 'report total');
check(reportLines.byReport(store, report.id)[0].pct === 100, 'single category is 100%');
check(tonnes(2000) === 2, 'kg to tonnes');

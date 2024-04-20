'use strict';
// End-to-end: seed factors + sources, record activity, calculate, aggregate,
// build the periodic report and compare with the reduction target.
const { Store } = require('../src/store');
const orgs = require('../src/repos/organizations');
const facilities = require('../src/repos/facilities');
const periods = require('../src/repos/reporting_periods');
const cats = require('../src/repos/source_categories');
const fuels = require('../src/repos/fuels');
const gwp = require('../src/repos/gwp_sets');
const ef = require('../src/repos/emission_factors');
const sources = require('../src/repos/emission_sources');
const activity = require('../src/repos/activity_data');
const targets = require('../src/repos/targets');
const reportLines = require('../src/repos/report_lines');
const { calculatePeriod } = require('../src/services/calc');
const { totalForPeriod } = require('../src/services/aggregation');
const { buildReport, tonnes } = require('../src/services/reporting');
const { progress } = require('../src/services/targets');

const store = new Store();
const org = orgs.create(store, { name: 'Acme Manufacturing', slug: 'acme', base_year: 2020 });
const fac = facilities.create(store, { org_id: org.id, name: 'Plant A', country: 'US', region: 'TX' });
const period = periods.create(store, { org_id: org.id, label: '2024-Q1', kind: 'quarter', starts: '2024-01-01', ends: '2024-03-31', status: 'open' });
gwp.create(store, { name: 'AR5', co2: 1, ch4: 28, n2o: 265 });
const cat = cats.create(store, { code: 'stationary_combustion', name: 'Stationary combustion', scope: 1 });
const gas = fuels.create(store, { code: 'natural_gas', name: 'Natural gas', unit: 'm3', ncv_mj_per_unit: 38, density: null });
ef.create(store, { fuel_id: gas.id, category_id: cat.id, co2_kg_per_unit: 1.9, ch4_kg_per_unit: 0, n2o_kg_per_unit: 0, source_ref: 'EPA' });
const boiler = sources.create(store, { facility_id: fac.id, category_id: cat.id, name: 'Boiler 1', unit: 'm3' });
activity.create(store, { source_id: boiler.id, period_id: period.id, fuel_id: gas.id, quantity: 10000, unit: 'm3', recorded_at: '2024-01-31', ingestion_run_id: null });
activity.create(store, { source_id: boiler.id, period_id: period.id, fuel_id: gas.id, quantity: 5000, unit: 'm3', recorded_at: '2024-02-28', ingestion_run_id: null });

calculatePeriod(store, period, 'AR5');
check(Math.abs(totalForPeriod(store, period.id) - 15000 * 1.9) < 0.001, 'period total is activity x factor');

const report = buildReport(store, org, period);
check(report.status === 'final', 'report finalised');
check(reportLines.byReport(store, report.id).length === 1, 'one category line');
check(tonnes(report.total_co2e_kg) === 28.5, 'total in tonnes');

const target = targets.create(store, { org_id: org.id, name: 'Path', base_year: 2020, target_year: 2030, reduction_pct: 50, baseline_co2e_kg: 40000 });
const p = progress(store, target.id, period.id, 2024);
check(typeof p.on_track === 'boolean', 'target progress computed');

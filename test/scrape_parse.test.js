'use strict';
const { parseCsv, parseHtmlTable } = require('../src/services/scrape_parse');

const rows = parseCsv('source_id,quantity,unit\n10,"1,200",m3\n11,800,m3');
check(rows.length === 2, 'csv parses two rows');
check(rows[0].quantity === '1,200', 'quoted comma preserved');
check(rows[1].unit === 'm3', 'columns mapped to header');
const html = '<table><tr><th>meter</th><th>kwh</th></tr><tr><td>M1</td><td>420</td></tr></table>';
const t = parseHtmlTable(html);
check(t.length === 1 && t[0].kwh === '420', 'html table extracted');

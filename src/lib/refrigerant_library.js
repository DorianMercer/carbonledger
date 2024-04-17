'use strict';
// Common refrigerant GWPs (AR5) for fugitive-emission estimates.
const REFRIGERANTS = { 'R-410A': 2088, 'R-134a': 1430, 'R-404A': 3922, 'R-32': 675, 'R-22': 1810 };
function gwpOf(code) { return REFRIGERANTS[code] || null; }
module.exports = { REFRIGERANTS, gwpOf };

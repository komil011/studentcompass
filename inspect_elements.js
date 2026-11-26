const fs = require('fs');
const dataJs = fs.readFileSync('js/data.js', 'utf8');
const uhtml = fs.readFileSync('universities.html', 'utf8');
const phtml = fs.readFileSync('prognosis.html', 'utf8');

// Extract all regions from data.js
const regionsInData = new Set();
const regMatches = dataJs.matchAll(/region:\s*['"]([^'"]+)['"]/g);
for (const m of regMatches) {
  regionsInData.add(m[1]);
}
console.log('Regions in data.js:', Array.from(regionsInData));

// Extract all options in regionSelect
const regOpts = uhtml.match(/<select[^>]*id="regionSelect"[^>]*>([\s\S]*?)<\/select>/);
const uOpts = [];
if (regOpts) {
  for (const m of regOpts[1].matchAll(/value="([^"]*)"/g)) uOpts.push(m[1]);
}
console.log('Options in universities.html regionSelect:', uOpts);

// Extract all options in progRegionFilter
const pRegOpts = phtml.match(/<select[^>]*id="progRegionFilter"[^>]*>([\s\S]*?)<\/select>/);
const pOpts = [];
if (pRegOpts) {
  for (const m of pRegOpts[1].matchAll(/value="([^"]*)"/g)) pOpts.push(m[1]);
}
console.log('Options in prognosis.html progRegionFilter:', pOpts);

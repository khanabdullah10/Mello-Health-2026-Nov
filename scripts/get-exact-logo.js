const fs = require('fs');
const html = fs.readFileSync('webflow-home.html', 'utf8');

const pos = html.indexOf('brand-logo');
if (pos !== -1) {
  const start = html.indexOf('<svg', pos);
  const end = html.indexOf('</svg>', start);
  const svg = html.slice(start, end + 6);
  fs.writeFileSync('exact-logo.svg', svg);
  console.log('Saved exact-logo.svg, length:', svg.length);
}

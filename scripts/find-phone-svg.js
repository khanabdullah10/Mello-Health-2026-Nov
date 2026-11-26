const fs = require('fs');
const html = fs.readFileSync('webflow-home.html', 'utf8');

const idx = html.indexOf('Call Us: +2389 0045 8873');
console.log(html.substring(idx - 600, idx + 100));

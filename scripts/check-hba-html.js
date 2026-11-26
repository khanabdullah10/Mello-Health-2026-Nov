const fs = require('fs');
const html = fs.readFileSync('webflow-home.html', 'utf8');
const idx = html.indexOf('class="section hba"');
console.log(html.substring(idx, idx + 1000));

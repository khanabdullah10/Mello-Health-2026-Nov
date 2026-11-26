const fs = require('fs');
const html = fs.readFileSync('webflow-home.html', 'utf8');
const idx = html.indexOf('class="blog-card');
console.log(html.substring(idx, idx + 2500));

const fs = require('fs');
const html = fs.readFileSync('webflow-home.html', 'utf8');

const idx = html.indexOf('home-hero-marquee-wrapper');
console.log(html.substring(idx, idx + 3000));

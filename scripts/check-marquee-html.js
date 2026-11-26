const fs = require('fs');
const html = fs.readFileSync('webflow-home.html', 'utf8');

const marqueeIdx = html.indexOf('home-hero-marquee-wrapper');
console.log('marqueeIdx:', marqueeIdx);
if (marqueeIdx !== -1) {
  console.log(html.substring(marqueeIdx - 200, marqueeIdx + 1200));
}

const fs = require('fs');
const html = fs.readFileSync('webflow-home.html', 'utf8');

const pos = html.indexOf('home-hero-cards-wrap');
if (pos !== -1) {
  console.log(html.slice(pos, pos + 4000));
}

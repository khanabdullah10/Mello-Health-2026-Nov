const fs = require('fs');
const html = fs.readFileSync('webflow-home.html', 'utf8');

const sPos = html.indexOf('home-services-card-wrapper');
if (sPos !== -1) {
  console.log(html.slice(sPos, sPos + 3500));
}

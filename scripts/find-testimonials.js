const fs = require('fs');
const html = fs.readFileSync('webflow-home.html', 'utf8');

const tPos = html.indexOf('testimonial-card-contents');
if (tPos !== -1) {
  console.log(html.slice(tPos, tPos + 1200));
}

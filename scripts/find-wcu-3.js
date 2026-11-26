const fs = require('fs');
const html = fs.readFileSync('webflow-home.html', 'utf8');

const wcuPos = html.indexOf('wcu-contents');
if (wcuPos !== -1) {
  console.log(html.slice(wcuPos + 1800, wcuPos + 3800));
}

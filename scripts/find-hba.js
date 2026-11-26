const fs = require('fs');
const html = fs.readFileSync('webflow-home.html', 'utf8');

const hbaPos = html.indexOf('section hba');
if (hbaPos !== -1) {
  console.log(html.slice(hbaPos, hbaPos + 3000));
}

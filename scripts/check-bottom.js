const fs = require('fs');
const html = fs.readFileSync('webflow-home.html', 'utf8');

const bodyEnd = html.indexOf('</body>');
const bottomPart = html.substring(Math.max(0, bodyEnd - 4000), bodyEnd + 50);
console.log('--- BOTTOM PART OF HTML ---');
console.log(bottomPart);

const fs = require('fs');
const html = fs.readFileSync('webflow-home.html', 'utf8');

// Look for data-w-id definitions in the webflow interaction json
const ixMatch = html.match(/data-automation-id="[^"]*"[^>]*data-wf-page-id="([^"]+)"/);
// Search for json containing 17852273-496b-2517-fe9b-95883d70ed61
const idx = html.indexOf('17852273-496b-2517-fe9b-95883d70ed61');
console.log('Found 17852273 at pos:', idx);

// Check if there are other occurrences
let pos = 0;
while ((pos = html.indexOf('17852273-496b-2517-fe9b-95883d70ed61', pos)) !== -1) {
  console.log('Occurence at:', pos);
  console.log(html.slice(pos - 100, pos + 200));
  pos += 30;
}

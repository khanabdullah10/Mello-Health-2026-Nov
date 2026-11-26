const fs = require('fs');
const html = fs.readFileSync('webflow-home.html', 'utf8');

const styleMatch = html.match(/<style>([\s\S]*?)<\/style>/);
if (styleMatch) {
  console.log('=== INITIAL INTERACTION STYLES ===');
  console.log(styleMatch[1]);
}

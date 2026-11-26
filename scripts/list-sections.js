const fs = require('fs');
const html = fs.readFileSync('webflow-home.html', 'utf8');

// Find all sections or main layout blocks
const sectionRegex = /<section[^>]*class=["']([^"']+)["'][^>]*>|<div[^>]*class=["']([^"']*section[^"']*)["'][^>]*>/gi;
let m;
while ((m = sectionRegex.exec(html)) !== null) {
  console.log('Section class:', m[1] || m[2]);
}

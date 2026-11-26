const fs = require('fs');
const html = fs.readFileSync('webflow-home.html', 'utf8');

const inlineScripts = [...html.matchAll(/<script(?![^>]*src=)[^>]*>([\s\S]*?)<\/script>/gi)].map(m => m[1]);
console.log('Total inline scripts:', inlineScripts.length);
inlineScripts.forEach((s, i) => {
  console.log(`=== Inline script #${i} ===`);
  console.log(s.slice(0, 1000));
});

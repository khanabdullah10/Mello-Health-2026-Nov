const fs = require('fs');
const html = fs.readFileSync('webflow-home.html', 'utf8');

const svgs = [...html.matchAll(/<svg[\s\S]*?<\/svg>/gi)].map(m => m[0]);
console.log('Total SVGs found:', svgs.length);

const uniqueSvgs = [];
svgs.forEach((svg, i) => {
  // Extract a snippet to identify what it is
  const preview = svg.replace(/\s+/g, ' ').slice(0, 150);
  console.log(`SVG #${i}: ${preview}...`);
});

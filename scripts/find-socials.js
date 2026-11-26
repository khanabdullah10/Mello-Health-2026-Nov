const fs = require('fs');
const html = fs.readFileSync('webflow-home.html', 'utf8');

const matches = [...html.matchAll(/href="[^"]*(instagram|linkedin|facebook|twitter)[^"]*"/gi)];
matches.forEach(m => console.log(m[0]));

const starMatch = html.match(/<svg[^>]*>[\s\S]*?<\/svg>/gi).filter(s => s.includes('star') || s.includes('rating'));
console.log('Star svgs count:', starMatch.length);

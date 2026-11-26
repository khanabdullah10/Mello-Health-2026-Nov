const fs = require('fs');
const html = fs.readFileSync('webflow-home.html', 'utf8');

const regex = /<section[^>]*class="([^"]*)"[^>]*>/g;
let match;
const sections = [];
while ((match = regex.exec(html)) !== null) {
  sections.push({ class: match[1], index: match.index });
}
console.log('Sections found:');
sections.forEach((s, i) => console.log(i, s.class));

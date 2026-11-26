const fs = require('fs');
const html = fs.readFileSync('webflow-home.html', 'utf8');

const sections = [...html.matchAll(/<(section|div)[^>]*class="([^"]*section[^"]*)"[^>]*>/gi)].map(m => m[2]);
console.log('Sections in home HTML:\n', sections);

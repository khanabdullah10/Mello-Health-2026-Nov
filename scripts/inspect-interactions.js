const fs = require('fs');
const html = fs.readFileSync('webflow-home.html', 'utf8');

// Find all data-w-id attributes
const wIds = [...html.matchAll(/data-w-id="([^"]+)"/g)].map(m => m[1]);
console.log('Total data-w-id found:', wIds.length);
console.log('Sample data-w-ids:', wIds.slice(0, 10));

// Find script tags with interaction data or site JS
const scripts = [...html.matchAll(/<script[^>]*src="([^"]+)"[^>]*>/g)].map(m => m[1]);
console.log('Scripts:', scripts);

// Let's also search in html for webflow JS file
const wfJs = scripts.find(s => s.includes('reliacare.webflow'));
console.log('Webflow JS file:', wfJs);

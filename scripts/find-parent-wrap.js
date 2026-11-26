const fs = require('fs');
const html = fs.readFileSync('webflow-home.html', 'utf8');

// Search for interaction json in scripts
const siteJsonMatch = html.match(/data-wf-site="([^"]+)"/);
console.log('Site ID:', siteJsonMatch);

// Look for data-w-id="d5832444-e32a-1d94-4eaa-a92151e69f13"
const pPos = html.indexOf('d5832444-e32a-1d94-4eaa-a92151e69f13');
console.log('Parent wrap pos:', pPos);
if (pPos !== -1) {
  console.log(html.slice(pPos - 200, pPos + 300));
}

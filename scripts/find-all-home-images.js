const fs = require('fs');
const html = fs.readFileSync('webflow-home.html', 'utf8');
const regex = /<img[^>]+src="([^"]+)"[^>]*alt="([^"]*)"/g;
let match;
let i = 0;
while ((match = regex.exec(html)) !== null) {
  console.log(i++, match[1], 'alt:', match[2]);
}

const https = require('https');

https.get('https://cdn.prod.website-files.com/687dbda1698c0a7c3f05d5ad/js/webflow.schunk.1f82bd0c8f06355b.js', res => {
  let data = '';
  res.on('data', chunk => data += chunk);
  res.on('end', () => {
    // Search for a-43 as key or value
    let regex = /"a-43":\s*\{[^}]+\}/g;
    let match = regex.exec(data);
    if (match) {
      console.log('Direct match:', match[0]);
    } else {
      // Find all matches of a-43
      let pos = 0;
      while ((pos = data.indexOf('a-43', pos)) !== -1) {
        console.log('Occurence at:', pos);
        console.log(data.slice(Math.max(0, pos - 100), pos + 300));
        pos += 10;
      }
    }
  });
});

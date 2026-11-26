const https = require('https');

https.get('https://cdn.prod.website-files.com/687dbda1698c0a7c3f05d5ad/js/webflow.schunk.1f82bd0c8f06355b.js', res => {
  let data = '';
  res.on('data', chunk => data += chunk);
  res.on('end', () => {
    const idx = data.indexOf('17852273');
    console.log(data.slice(Math.max(0, idx - 1500), idx + 2500));
  });
});

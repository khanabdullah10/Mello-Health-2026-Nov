const https = require('https');

https.get('https://cdn.prod.website-files.com/687dbda1698c0a7c3f05d5ad/js/webflow.schunk.1f82bd0c8f06355b.js', res => {
  let data = '';
  res.on('data', chunk => data += chunk);
  res.on('end', () => {
    const idx = data.indexOf('"id":"a-43"');
    console.log('Index of "id":"a-43":', idx);
    if (idx !== -1) {
      console.log(data.slice(idx, idx + 3000));
    }
  });
});

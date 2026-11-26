const https = require('https');

https.get('https://cdn.prod.website-files.com/687dbda1698c0a7c3f05d5ad/js/webflow.schunk.c79f6de1775533b0.js', res => {
  let data = '';
  res.on('data', chunk => data += chunk);
  res.on('end', () => {
    const idx = data.indexOf('"a-43"');
    console.log('Index of "a-43" in c79f6de1775533b0:', idx);
    if (idx !== -1) {
      console.log(data.slice(idx, idx + 3000));
    }
  });
});

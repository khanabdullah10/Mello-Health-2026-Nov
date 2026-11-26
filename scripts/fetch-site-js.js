const https = require('https');
const fs = require('fs');

https.get('https://cdn.prod.website-files.com/687dbda1698c0a7c3f05d5ad/js/webflow.334b2011.97c7af99555c03fa.js', res => {
  let data = '';
  res.on('data', chunk => data += chunk);
  res.on('end', () => {
    fs.writeFileSync('webflow-site.js', data);
    console.log('Saved webflow-site.js, size:', data.length);

    // Search for 17852273
    const idx = data.indexOf('17852273-496b-2517-fe9b-95883d70ed61');
    console.log('Index of card 1 in site JS:', idx);
    if (idx !== -1) {
      console.log(data.slice(Math.max(0, idx - 500), idx + 2000));
    }
  });
});

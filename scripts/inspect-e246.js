const https = require('https');

https.get('https://cdn.prod.website-files.com/687dbda1698c0a7c3f05d5ad/js/webflow.schunk.1f82bd0c8f06355b.js', res => {
  let data = '';
  res.on('data', chunk => data += chunk);
  res.on('end', () => {
    // Look for e-246
    const e246Idx = data.indexOf('"e-246":');
    console.log('e-246:');
    console.log(data.slice(e246Idx, e246Idx + 800));

    // Look for e-247
    const e247Idx = data.indexOf('"e-247":');
    console.log('e-247:');
    console.log(data.slice(e247Idx, e247Idx + 800));
  });
});

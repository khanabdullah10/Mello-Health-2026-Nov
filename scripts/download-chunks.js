const https = require('https');
const fs = require('fs');

const urls = [
  'https://cdn.prod.website-files.com/687dbda1698c0a7c3f05d5ad/js/webflow.schunk.c79f6de1775533b0.js',
  'https://cdn.prod.website-files.com/687dbda1698c0a7c3f05d5ad/js/webflow.schunk.1f82bd0c8f06355b.js',
  'https://cdn.prod.website-files.com/687dbda1698c0a7c3f05d5ad/js/webflow.334b2011.97c7af99555c03fa.js'
];

urls.forEach((url, i) => {
  const filename = `scripts/wf-chunk-${i}.js`;
  const file = fs.createWriteStream(filename);
  https.get(url, res => {
    res.pipe(file);
    file.on('finish', () => {
      file.close();
      console.log(`Downloaded ${filename}, size: ${fs.statSync(filename).size}`);
    });
  });
});

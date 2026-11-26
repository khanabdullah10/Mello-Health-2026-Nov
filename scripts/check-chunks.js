const https = require('https');

function checkChunk(url) {
  https.get(url, res => {
    let data = '';
    res.on('data', chunk => data += chunk);
    res.on('end', () => {
      console.log('Chunk length:', url, data.length);
      const idx = data.indexOf('17852273');
      if (idx !== -1) {
        console.log('FOUND 17852273 in', url);
        console.log(data.slice(Math.max(0, idx - 200), idx + 1000));
      }
    });
  });
}

checkChunk('https://cdn.prod.website-files.com/687dbda1698c0a7c3f05d5ad/js/webflow.schunk.c79f6de1775533b0.js');
checkChunk('https://cdn.prod.website-files.com/687dbda1698c0a7c3f05d5ad/js/webflow.schunk.1f82bd0c8f06355b.js');

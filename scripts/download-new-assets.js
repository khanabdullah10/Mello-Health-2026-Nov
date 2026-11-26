const fs = require('fs');
const path = require('path');
const https = require('https');

const newAssets = [
  { name: 'hba-bg.webp', url: 'https://cdn.prod.website-files.com/687dbda1698c0a7c3f05d5ad/69107504b8993aa7b6a2f89b_hba-bg.webp' },
  { name: 'wcu-section-bg.webp', url: 'https://cdn.prod.website-files.com/687dbda1698c0a7c3f05d5ad/6889e2335231109c0af24240_wcu-section-bg.webp' }
];

const targetDir = path.join(__dirname, '..', 'public', 'images');

for (const a of newAssets) {
  const dest = path.join(targetDir, a.name);
  const file = fs.createWriteStream(dest);
  https.get(a.url, res => {
    res.pipe(file);
    file.on('finish', () => {
      file.close(() => console.log('Downloaded', a.name));
    });
  });
}

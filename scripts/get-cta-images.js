const fs = require('fs');
const https = require('https');
const path = require('path');

const html = fs.readFileSync('webflow-home.html', 'utf8');
const regex = /https:\/\/cdn\.prod\.website-files\.com\/[^\s"'>]+\/([^\s"'>]+cta-img-[^\s"'>]+\.webp)/g;
let match;
const urls = [];
while ((match = regex.exec(html)) !== null) {
  urls.push(match[0]);
}

console.log('Unique CTA image URLs:', [...new Set(urls)]);

// Download each to public/images/
const uniqueUrls = [...new Set(urls)];
uniqueUrls.forEach((url, i) => {
  const filename = `cta-img-${i + 1}.webp`;
  const dest = path.join('public', 'images', filename);
  https.get(url, res => {
    const file = fs.createWriteStream(dest);
    res.pipe(file);
    file.on('finish', () => {
      file.close();
      console.log('Saved', dest);
    });
  });
});

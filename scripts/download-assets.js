const fs = require('fs');
const path = require('path');
const https = require('https');

const assets = [
  { name: 'hero-bg.webp', url: 'https://cdn.prod.website-files.com/687dbda1698c0a7c3f05d5ad/6889ae8a0e47d6ed77b67239_home-hero-bg.webp' },
  { name: 'hero-card-1.webp', url: 'https://cdn.prod.website-files.com/687dbda1698c0a7c3f05d5ad/691433b5adf3cdf316cc109a_home-hero-card-img-1.webp' },
  { name: 'hero-card-2.webp', url: 'https://cdn.prod.website-files.com/687dbda1698c0a7c3f05d5ad/691edfd0e85611e265dc5a2f_hero-img-1.webp' },
  { name: 'hero-card-3.webp', url: 'https://cdn.prod.website-files.com/687dbda1698c0a7c3f05d5ad/691edfd0b7eebb120b981452_hero-img-2.webp' },
  { name: 'hero-avatar-1.png', url: 'https://cdn.prod.website-files.com/687dbda1698c0a7c3f05d5ad/6914277941fac33d284b0027_home-hero-svg-1.png' },
  { name: 'hero-avatar-2.png', url: 'https://cdn.prod.website-files.com/687dbda1698c0a7c3f05d5ad/6914277923b95e423858e681_home-hero-svg-2.png' },
  { name: 'hero-avatar-3.png', url: 'https://cdn.prod.website-files.com/687dbda1698c0a7c3f05d5ad/69142779b5c880b42dc1d669_home-hero-svg-3.png' },
  { name: 'service-card-bg.webp', url: 'https://cdn.prod.website-files.com/687dbda1698c0a7c3f05d5ad/6889e06de3bfb0c3dbfdb9aa_home-service-card-bg.webp' },
  { name: 'service-1.webp', url: 'https://cdn.prod.website-files.com/6880583fbb7096b0e87e8307/68849d93aeeb36360cd11294_service-image-1.webp' },
  { name: 'service-2.webp', url: 'https://cdn.prod.website-files.com/6880583fbb7096b0e87e8307/68849e5745dc217b102b00ec_service-image-2.webp' },
  { name: 'service-3.webp', url: 'https://cdn.prod.website-files.com/6880583fbb7096b0e87e8307/68849e927aae78d41d0f1054_service-image-3.webp' },
  { name: 'service-4.webp', url: 'https://cdn.prod.website-files.com/6880583fbb7096b0e87e8307/68849eb6e7dac3ffdc313f67_service-image-4.webp' },
  { name: 'author-1.webp', url: 'https://cdn.prod.website-files.com/687dbda1698c0a7c3f05d5ad/687f6a42f9f9425714543d06_author-image-1.webp' },
  { name: 'author-2.webp', url: 'https://cdn.prod.website-files.com/687dbda1698c0a7c3f05d5ad/687f6a410d6823fd52b5a0c6_author-image-2.webp' },
  { name: 'author-3.webp', url: 'https://cdn.prod.website-files.com/687dbda1698c0a7c3f05d5ad/687f6a4dfaa59c26a211eb64_author-image-3.webp' },
  { name: 'author-4.webp', url: 'https://cdn.prod.website-files.com/687dbda1698c0a7c3f05d5ad/687f6a41e28b1603ffd39edd_author-image-4.webp' },
  { name: 'author-5.webp', url: 'https://cdn.prod.website-files.com/687dbda1698c0a7c3f05d5ad/687f6a410c11b0888992937c_author-image-5.webp' },
  { name: 'doctor-1.webp', url: 'https://cdn.prod.website-files.com/6880583fbb7096b0e87e8307/69101c104111b4c3f74e3d4d_doctor-img-1.webp' },
  { name: 'doctor-2.webp', url: 'https://cdn.prod.website-files.com/6880583fbb7096b0e87e8307/69101c1d5a78f136b7ea8453_doctor-img-2.webp' },
  { name: 'doctor-3.webp', url: 'https://cdn.prod.website-files.com/6880583fbb7096b0e87e8307/69101c29e4f0373e90e9036d_doctor-img-3.webp' },
  { name: 'doctor-4.webp', url: 'https://cdn.prod.website-files.com/6880583fbb7096b0e87e8307/69101c349e2a349a1f32d3f0_doctor-img-4.webp' },
  { name: 'doctor-5.webp', url: 'https://cdn.prod.website-files.com/6880583fbb7096b0e87e8307/69101c42e219bb4e9fffe744_doctor-img-5.webp' },
  { name: 'doctor-6.webp', url: 'https://cdn.prod.website-files.com/6880583fbb7096b0e87e8307/69101c4d10eac58b7b96af97_doctor-img-6.webp' },
  { name: 'blog-1.webp', url: 'https://cdn.prod.website-files.com/6880583fbb7096b0e87e8307/69101440988f8da745cdf878_blog-img-1.webp' },
  { name: 'blog-2.webp', url: 'https://cdn.prod.website-files.com/6880583fbb7096b0e87e8307/6910144c464ab0371802fa85_blog-img-2.webp' },
  { name: 'blog-3.webp', url: 'https://cdn.prod.website-files.com/6880583fbb7096b0e87e8307/69101457f59be5ae3a19615c_blog-img-3.webp' },
  { name: 'team-bg.webp', url: 'https://cdn.prod.website-files.com/687dbda1698c0a7c3f05d5ad/688ae80d73913a4a478a8583_home-team-bg.webp' },
  { name: 'cta-bg.webp', url: 'https://cdn.prod.website-files.com/687dbda1698c0a7c3f05d5ad/687deee934e61d8abfe789a9_cta-bg.webp' },
  { name: 'footer-brand.svg', url: 'https://cdn.prod.website-files.com/687dbda1698c0a7c3f05d5ad/691ee0522563a8f78dfe6133_footer-img.svg' },
  { name: 'footer-vector.svg', url: 'https://cdn.prod.website-files.com/687dbda1698c0a7c3f05d5ad/687dfc94de0052822690df0d_footer-bottom-vector.svg' },
  { name: 'cart.svg', url: 'https://cdn.prod.website-files.com/687dbda1698c0a7c3f05d5ad/6880fb1048f872828fa409dd_cart.svg' }
];

const targetDir = path.join(__dirname, 'public', 'images');
if (!fs.existsSync(targetDir)) {
  fs.mkdirSync(targetDir, { recursive: true });
}

function download(asset) {
  return new Promise((resolve) => {
    const dest = path.join(targetDir, asset.name);
    const file = fs.createWriteStream(dest);
    https.get(asset.url, (response) => {
      if (response.statusCode === 200) {
        response.pipe(file);
        file.on('finish', () => {
          file.close(() => {
            console.log(`Downloaded ${asset.name}`);
            resolve(true);
          });
        });
      } else {
        console.warn(`Failed ${asset.name}: status ${response.statusCode}`);
        file.close();
        fs.unlink(dest, () => {});
        resolve(false);
      }
    }).on('error', (err) => {
      console.error(`Error downloading ${asset.name}:`, err.message);
      file.close();
      fs.unlink(dest, () => {});
      resolve(false);
    });
  });
}

async function run() {
  console.log(`Downloading ${assets.length} assets...`);
  for (const asset of assets) {
    await download(asset);
  }
  console.log('All downloads finished.');
}

run();

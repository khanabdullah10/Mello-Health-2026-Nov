const fs = require('fs');
const html = fs.readFileSync('webflow-home.html', 'utf8');

function findSvgAround(keyword) {
  let pos = 0;
  let count = 0;
  while ((pos = html.indexOf(keyword, pos)) !== -1 && count < 2) {
    const start = html.indexOf('<svg', pos);
    const end = html.indexOf('</svg>', start);
    if (start !== -1 && end !== -1 && start - pos < 500) {
      console.log(`=== SVG near "${keyword}" (pos ${pos}) ===`);
      console.log(html.slice(start, end + 6));
      count++;
    }
    pos += keyword.length;
  }
}

findSvgAround('button-arrow-icon');
findSvgAround('nav-dropdown-icon');
findSvgAround('home-hero-marquee-icon');
findSvgAround('faq-dropdown-icon-wrap');
findSvgAround('doctor-card-twitter-link');
findSvgAround('footer_social-media-link');
findSvgAround('cart');

const fs = require('fs');
const css = fs.readFileSync('webflow.css', 'utf8');

function findCss(sel) {
  const idx = css.indexOf(sel);
  if (idx !== -1) {
    console.log(`=== CSS for ${sel} ===`);
    console.log(css.substring(idx, idx + 500));
  } else {
    console.log(`Selector not found: ${sel}`);
  }
}

findCss('.home-hero-marquee-wrapper');
findCss('.marquee-row');
findCss('.home-hero-marquee-item');

const fs = require('fs');
const css = fs.readFileSync('webflow.css', 'utf8');

function findCss(sel) {
  const idx = css.indexOf(sel);
  if (idx !== -1) {
    console.log(`=== CSS for ${sel} ===`);
    console.log(css.substring(idx, idx + 400));
  }
}

findCss('.heading-h6');
findCss('.marquee-link');

const fs = require('fs');
const css = fs.readFileSync('scripts/reliacare.css', 'utf8');
const idx = css.indexOf('.testimonial-card-wrapper {');
console.log(css.substring(idx, idx + 400));

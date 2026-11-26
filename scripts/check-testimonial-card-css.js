const fs = require('fs');
const css = fs.readFileSync('scripts/reliacare.css', 'utf8');
const idx = css.indexOf('.testimonial-card {');
console.log(css.substring(idx, idx + 800));

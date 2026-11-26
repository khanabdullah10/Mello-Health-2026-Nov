const fs = require('fs');
const html = fs.readFileSync('webflow-home.html', 'utf8');
const css = fs.readFileSync('scripts/reliacare.css', 'utf8');

const regex = /class="testimonial-card-wrapper\s+([^"]+)"/g;
let match;
while ((match = regex.exec(html)) !== null) {
  const cls = match[1];
  console.log('Wrapper class:', cls);
  const re = new RegExp('\\.' + cls + '[^{]*\\{[^}]*\\}', 'g');
  console.log('CSS:', css.match(re));
}

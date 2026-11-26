const fs = require('fs');
const css = fs.readFileSync('webflow.css', 'utf8');

function findRules(pattern) {
  const regex = new RegExp('([^{}]*' + pattern + '[^{}]*)\\{([^}]+)\\}', 'g');
  let match;
  while ((match = regex.exec(css)) !== null) {
    console.log('SELECTOR:', match[1].trim());
    console.log(match[2].trim());
    console.log('-------------------------');
  }
}

console.log('=== SECTION BACKGROUNDS ===');
findRules('section');
console.log('=== HERO CARDS & FLOATING BADGES ===');
findRules('home-hero-card');
console.log('=== TEAM MARQUEE / CARDS ===');
findRules('home-team');
console.log('=== TESTIMONIAL ===');
findRules('testimonial-row');

const fs = require('fs');
const css = fs.readFileSync('scripts/reliacare.css', 'utf8');

function findClassCSS(className) {
  console.log(`\n=================== .${className} ===================`);
  const regex = new RegExp(`\\.${className}[^{]*\\{[^}]*\\}`, 'g');
  const matches = css.match(regex);
  if (matches) {
    matches.forEach(m => console.log(m));
  } else {
    console.log('Not found');
  }
}

[
  'hba',
  'hba-section-wrap',
  'hba-contents-wrap',
  'hba-container',
  'cta-section-wrapper',
  'cta-container',
  'wcu-section',
  'footer_section-wrapper',
  'footer_marquee-wrapper',
  'testimonial-card',
  'testimonial-row'
].forEach(findClassCSS);

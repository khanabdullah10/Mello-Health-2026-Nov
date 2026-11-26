const fs = require('fs');
const html = fs.readFileSync('webflow-home.html', 'utf8');

// Find all script tags
const scriptRegex = /<script[^>]*>([\s\S]*?)<\/script>/gi;
let match;
let scriptIndex = 0;
while ((match = scriptRegex.exec(html)) !== null) {
  const content = match[1];
  const tag = match[0];
  if (content.includes('actionList') || content.includes('events') || content.includes('interactions') || tag.includes('webflow')) {
    console.log(`Script ${scriptIndex} matches keyword. Length: ${content.length}. Tag start: ${tag.substring(0, 100)}`);
    fs.writeFileSync(`scripts/script-${scriptIndex}.js`, content);
  }
  scriptIndex++;
}

// Also check external script src
const srcRegex = /<script[^>]+src=["']([^"']+)["']/gi;
while ((match = srcRegex.exec(html)) !== null) {
  console.log('Script src:', match[1]);
}

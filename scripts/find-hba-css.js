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

findRules('hba');
findRules('wcu');

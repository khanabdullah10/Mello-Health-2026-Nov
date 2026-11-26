const fs = require('fs');

const f1 = fs.readFileSync('scripts/wf-chunk-1.js', 'utf8');

// Find Webflow.require("ix2").init(
const initStr = 'Webflow.require("ix2").init(';
const initPos = f1.indexOf(initStr);
console.log('initPos:', initPos);

// The argument to init is an object { events: {...}, actionLists: {...} }
// Let's parse it using Function or regex
const sub = f1.substring(initPos + initStr.length);
// Find matching closing paren
let depth = 0;
let endPos = -1;
for (let i = 0; i < sub.length; i++) {
  if (sub[i] === '(') depth++;
  else if (sub[i] === ')') {
    if (depth === 0) {
      endPos = i;
      break;
    }
    depth--;
  }
}

console.log('endPos:', endPos);
const jsonCode = sub.substring(0, endPos);
// Save full ix2 definition
fs.writeFileSync('scripts/full-ix2.js', 'const ix2Data = ' + jsonCode + ';\nmodule.exports = ix2Data;\n');
console.log('Saved full-ix2.js, size:', fs.statSync('scripts/full-ix2.js').size);

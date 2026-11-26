const fs = require('fs');

const f1 = fs.readFileSync('scripts/wf-chunk-1.js', 'utf8');

// Find the whole site interactions object
// It looks like: site:{...} or events:{...} or actionLists:{...}
// Let's locate where events and actionLists are defined.
const heroIndex = f1.indexOf('"687dbda1698c0a7c3f05d5b3|d5832444-e32a-1d94-4eaa-a92151e69f13"');
console.log('Hero index:', heroIndex);

// Let's find the start of the object containing this
// Search backwards for e.exports = or similar
let start = f1.lastIndexOf('site:{', heroIndex);
if (start === -1) start = f1.lastIndexOf('events:{', heroIndex);
console.log('Start index:', start);

// Let's dump 50,000 characters from start to inspect all events and actionLists
fs.writeFileSync('scripts/ix-dump.js', f1.substring(start - 100, start + 60000));
console.log('Dumped to scripts/ix-dump.js');

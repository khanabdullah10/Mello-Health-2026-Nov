const fs = require('fs');

const f0 = fs.readFileSync('scripts/wf-chunk-0.js', 'utf8');
const f1 = fs.readFileSync('scripts/wf-chunk-1.js', 'utf8');

console.log('Searching for interaction data...');

// Look for siteId or ix2 or actionLists
function searchInteractions(src, name) {
  // Webflow IX2 data usually contains "actionLists" and "events"
  const idx = src.indexOf('"actionLists"');
  if (idx !== -1) {
    console.log(`Found "actionLists" in ${name} at index ${idx}`);
    // extract surrounding text
    const start = Math.max(0, idx - 200);
    const end = Math.min(src.length, idx + 1000);
    console.log(src.substring(start, end));
  } else {
    console.log(`"actionLists" not found in ${name}`);
  }

  // Check for "events"
  const idxEvents = src.indexOf('"events":{');
  if (idxEvents !== -1) {
    console.log(`Found "events":{ in ${name} at index ${idxEvents}`);
  }
}

searchInteractions(f0, 'wf-chunk-0.js');
searchInteractions(f1, 'wf-chunk-1.js');

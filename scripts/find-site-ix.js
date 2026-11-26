const fs = require('fs');

const f0 = fs.readFileSync('scripts/wf-chunk-0.js', 'utf8');

// Look for IX2 site data
// Search for data-w-id IDs that we know exist, for example:
// "d5832444-e32a-1d94-4eaa-a92151e69f13" (home hero cards wrap)
const testWid = "d5832444-e32a-1d94-4eaa-a92151e69f13";
const idx = f0.indexOf(testWid);
console.log('Index of hero wrap wid in chunk 0:', idx);

if (idx !== -1) {
  console.log('FOUND IT in chunk 0!');
  console.log(f0.substring(Math.max(0, idx - 200), idx + 2000));
} else {
  // Try chunk 1
  const f1 = fs.readFileSync('scripts/wf-chunk-1.js', 'utf8');
  const idx1 = f1.indexOf(testWid);
  console.log('Index of hero wrap wid in chunk 1:', idx1);
  if (idx1 !== -1) {
    console.log('FOUND IT in chunk 1!');
    console.log(f1.substring(Math.max(0, idx1 - 200), idx1 + 2000));
  }
}

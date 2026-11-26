const fs = require('fs');
const html = fs.readFileSync('webflow-home.html', 'utf8');

const wids = [
  'e9277aff-18e0-e464-cc66-ce3eeebe18fb',
  'af77e76d-29a5-93f6-0413-698875f61ef5',
  '17b116c5-683e-6188-988c-42568fca647e',
  '47ddb960-c15d-58e4-bc76-90446a0aad9c',
  '133cf11b-2933-2b13-9882-89f267121602',
  '6680f070-29d1-b44e-f501-1a35382226f7',
  '90f8caf0-58ed-c0a2-540e-1d346e3ca009',
  'f5c49198-517f-9c2e-0fe4-dc4c3441a8e9',
  '81d6c82b-ac0e-e433-d391-c18207d95506',
  '2f15e4a3-7bdb-3c64-30c2-e11968e028e7',
  'a60f572a-a142-bbea-7d1a-6516aa8d29c1',
  'cb7cc603-9177-f5fb-177a-33f0985b899d',
  '294715e0-cddf-61f1-dff9-3d123e966e39'
];

wids.forEach(wid => {
  const idx = html.indexOf(wid);
  if (idx !== -1) {
    const start = Math.max(0, idx - 100);
    const end = Math.min(html.length, idx + 250);
    console.log(`\n=== WID ${wid} ===`);
    console.log(html.substring(start, end).replace(/\n/g, ' '));
  } else {
    console.log(`WID not found: ${wid}`);
  }
});

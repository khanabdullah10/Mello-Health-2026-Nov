const fs = require('fs');
const ix = require('./full-ix2.js');

console.log('=== ALL ACTION LISTS ===');
for (const [id, a] of Object.entries(ix.actionLists)) {
  console.log(`${id}: "${a.title || a.id}" (useFirstGroupAsInitialState=${a.useFirstGroupAsInitialState})`);
  if (a.continuousParameterGroups) {
    console.log(`   [Continuous Scroll Action]`);
  }
}

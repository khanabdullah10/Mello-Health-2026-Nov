const fs = require('fs');
const ix = require('./full-ix2.js');

const homePageId = '687dbda1698c0a7c3f05d5b3';

console.log('=== HOME PAGE SCROLL INTERACTIONS ===');
for (const [id, ev] of Object.entries(ix.events)) {
  const targetStr = JSON.stringify(ev.targets || ev.target);
  if (targetStr.includes(homePageId) || ev.target.selector) {
    if (ev.eventTypeId.includes('SCROLL')) {
      console.log(`Event ${id}: type=${ev.eventTypeId}, target=${ev.target.selector || ev.target.id}`);
      console.log(`   action=${JSON.stringify(ev.action)}`);
      console.log(`   config=${JSON.stringify(ev.config)}`);
      const actionListId = ev.action?.config?.actionListId || ev.action?.actionListId;
      if (actionListId && ix.actionLists[actionListId]) {
        console.log(`   ActionList ${actionListId}:`, JSON.stringify(ix.actionLists[actionListId], null, 2));
      }
    }
  }
}

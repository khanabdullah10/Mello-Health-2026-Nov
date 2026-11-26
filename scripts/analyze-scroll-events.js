const fs = require('fs');
const ix = require('./full-ix2.js');

console.log('Total events:', Object.keys(ix.events).length);
console.log('Total actionLists:', Object.keys(ix.actionLists).length);

// Let's filter for scroll events (SCROLL_INTO_VIEW, SCROLLING_IN_VIEW)
const scrollEvents = [];
for (const [key, ev] of Object.entries(ix.events)) {
  if (ev.eventTypeId === 'SCROLL_INTO_VIEW' || ev.eventTypeId === 'SCROLLING_IN_VIEW') {
    scrollEvents.push({
      id: key,
      eventTypeId: ev.eventTypeId,
      animationType: ev.animationType,
      actionTypeId: ev.action?.actionTypeId,
      actionListId: ev.action?.config?.actionListId,
      target: ev.target,
      config: ev.config
    });
  }
}

console.log('Total scroll events:', scrollEvents.length);
fs.writeFileSync('scripts/scroll-events.json', JSON.stringify(scrollEvents, null, 2));

// Also let's inspect the actionLists that are referenced by these scroll events
const relevantActions = {};
scrollEvents.forEach(e => {
  if (e.actionListId && ix.actionLists[e.actionListId]) {
    relevantActions[e.actionListId] = ix.actionLists[e.actionListId];
  }
});
fs.writeFileSync('scripts/relevant-actions.json', JSON.stringify(relevantActions, null, 2));

console.log('Scroll events summary:');
scrollEvents.forEach(e => {
  console.log(`[${e.eventTypeId}] ID: ${e.id}, Target: ${e.target.selector || e.target.id}, ActionList: ${e.actionListId}, delay: ${e.config?.delay}`);
});

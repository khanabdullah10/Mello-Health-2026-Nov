const fs = require('fs');
const html = fs.readFileSync('webflow-home.html', 'utf8');
const ix = require('./full-ix2.js');

// Map of data-w-id to html tags
const widRegex = /data-w-id="([^"]+)"/g;
let m;
const widsOnHomePage = new Set();
while ((m = widRegex.exec(html)) !== null) {
  widsOnHomePage.add(m[1]);
}
console.log('Total data-w-ids on home page:', widsOnHomePage.size);

// For each event, see if its target matches a wid on home page or a class in html
const homeEvents = [];
for (const [id, ev] of Object.entries(ix.events)) {
  const targetId = ev.target.id;
  const selector = ev.target.selector;

  let matched = false;
  let matchInfo = '';

  if (targetId) {
    const rawId = targetId.includes('|') ? targetId.split('|')[1] : targetId;
    if (widsOnHomePage.has(rawId)) {
      matched = true;
      matchInfo = `WID match: ${rawId}`;
    }
  }

  if (selector && html.includes(selector.replace('.', ''))) {
    matched = true;
    matchInfo = `Selector match: ${selector}`;
  }

  if (matched) {
    homeEvents.push({
      eventId: id,
      eventTypeId: ev.eventTypeId,
      animationType: ev.animationType,
      matchInfo,
      action: ev.action,
      config: ev.config
    });
  }
}

console.log('Total home events found:', homeEvents.length);
homeEvents.forEach(e => {
  console.log(`\n--- ${e.eventId} (${e.eventTypeId}) ---`);
  console.log('Match:', e.matchInfo);
  console.log('Action:', JSON.stringify(e.action));
  console.log('Config:', JSON.stringify(e.config));
  const actionListId = e.action?.config?.actionListId || e.action?.actionListId;
  if (actionListId && ix.actionLists[actionListId]) {
    console.log('ActionList title:', ix.actionLists[actionListId].title || actionListId);
    console.log('ActionList groups:', JSON.stringify(ix.actionLists[actionListId].actionItemGroups));
  }
});

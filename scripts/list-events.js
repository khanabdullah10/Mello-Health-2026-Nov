const fs = require('fs');
const f1 = fs.readFileSync('scripts/wf-chunk-1.js', 'utf8');

// Find all events
const eventRegex = /"e-\d+":\s*(\{[^}]*?"eventTypeId":"([^"]+)"[^}]*?\})/g;
// Actually events have nested objects. Let's find all event IDs e-\d+
const eventsMatches = f1.match(/"e-\d+":\s*\{[\s\S]*?"eventTypeId":"[^"]+"[\s\S]*?"actionListId":"([^"]+)"/g);
console.log('Total event matches:', eventsMatches ? eventsMatches.length : 0);

// Let's write a script to find all actionLists and their human names or action types
const actionListRegex = /"(a-\d+)":\s*\{[^}]*?"title":"([^"]*)"/g;
let m;
const actionLists = {};
while ((m = actionListRegex.exec(f1)) !== null) {
  actionLists[m[1]] = m[2];
}
console.log('ActionLists found:', Object.keys(actionLists).length);
console.log(actionLists);

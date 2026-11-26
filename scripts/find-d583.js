const fs = require('fs');
const html = fs.readFileSync('webflow-home.html', 'utf8');

let pos = 0;
while ((pos = html.indexOf('d5832444-e32a-1d94-4eaa-a92151e69f13', pos)) !== -1) {
  console.log('Occurence at:', pos);
  console.log(html.slice(Math.max(0, pos - 200), pos + 400));
  pos += 30;
}

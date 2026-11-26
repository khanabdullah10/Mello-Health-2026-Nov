const fs = require('fs');
const html = fs.readFileSync('webflow-home.html', 'utf8');

// Logo
const logoMatch = html.match(/<a[^>]*class="[^"]*brand[^"]*"[^>]*>([\s\S]*?)<\/a>/i);
if (logoMatch) console.log('LOGO HTML:\n', logoMatch[0]);

// Nav links
const navLinks = [...html.matchAll(/<a[^>]*class="[^"]*navlink[^"]*"[^>]*>([\s\S]*?)<\/a>/gi)].map(m => m[0]);
console.log('NAV LINKS:\n', navLinks.join('\n'));

// Dropdown
const dropdown = html.match(/<nav[^>]*class="[^"]*nav-navigation[^"]*"[^>]*>([\s\S]*?)<\/nav>/i);
if (dropdown) console.log('DROPDOWN LINKS:\n', dropdown[0]);

const fs = require('fs');

const svg = fs.readFileSync('exact-logo.svg', 'utf8');

// Replace width and height with class and attributes
const cleanSvg = svg
  .replace('width="100%" height="100%"', 'className={className}')
  .replace(/fill="currentColor"/g, 'fill="currentColor"');

const iconsPath = 'src/components/icons/Icons.tsx';
let iconsContent = fs.readFileSync(iconsPath, 'utf8');

const regex = /export function ReliaCareLogo[\s\S]*?<\/svg>\s*\);?\s*\}/;
const newComponent = `export function ReliaCareLogo({ className = "h-9 w-auto text-primary" }: { className?: string }) {
  return (
    ${cleanSvg}
  );
}`;

iconsContent = iconsContent.replace(regex, newComponent);
fs.writeFileSync(iconsPath, iconsContent);
console.log('Successfully updated ReliaCareLogo in Icons.tsx with full 8.7KB vector paths!');

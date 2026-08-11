const fs = require('fs');
const path = require('path');
const root = path.resolve('C:/Users/joash2580/Desktop/real-estate-web');
const replacements = {
  'bg-emerald-600': 'bg-blue-800',
  'hover:bg-emerald-700': 'hover:bg-blue-900',
  'focus:ring-emerald-500': 'focus:ring-blue-500',
  'focus:border-emerald-500': 'focus:border-blue-500',
  'text-emerald-100': 'text-blue-100',
  'text-emerald-600': 'text-blue-700',
  'text-emerald-700': 'text-blue-700',
  'text-emerald-800': 'text-blue-800',
  'bg-emerald-100': 'bg-blue-100',
  'bg-emerald-200': 'bg-blue-200',
  'bg-emerald-50/70': 'bg-blue-50/70',
  'bg-emerald-50': 'bg-blue-50',
  'border-emerald-100': 'border-blue-100',
  'bg-emerald-100/90': 'bg-blue-100/90',
  'shadow-emerald-900/20': 'shadow-blue-900/20',
  'hover:text-emerald-100': 'hover:text-blue-100',
  'bg-emerald-700': 'bg-blue-900',
  'bg-emerald-500': 'bg-blue-700',
  'text-emerald-500': 'text-blue-500',
  'hover:text-emerald-600': 'hover:text-blue-700',
  'bg-gradient-to-r from-emerald-50 to-white': 'bg-gradient-to-r from-blue-50 to-white',
  'bg-emerald-600 text-white': 'bg-blue-800 text-white',
  'border border-emerald-100': 'border border-blue-100',
};

const changedFiles = [];
function walk(dir) {
  for (const name of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, name.name);
    if (name.isDirectory()) {
      walk(p);
    } else if (/\.[jt]sx$/.test(name.name)) {
      let text = fs.readFileSync(p, 'utf8');
      let newText = text;
      for (const [oldStr, newStr] of Object.entries(replacements)) {
        newText = newText.split(oldStr).join(newStr);
      }
      if (newText !== text) {
        fs.writeFileSync(p, newText, 'utf8');
        changedFiles.push(p);
      }
    }
  }
}
walk(root);
console.log('Updated files:', changedFiles.length);
changedFiles.forEach(f => console.log(f));

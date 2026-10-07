const fs = require('fs');
const path = require('path');

const jsFiles = ['dashboard.js', 'youtube.js'];
const jsDir = path.join(__dirname, '..', 'frontend', 'js');

const REPLACEMENTS = [
  { from: /#0F172A/gi, to: '#2B2A27' },
  { from: /#1E293B/gi, to: '#2B2A27' },
  { from: /#334155/gi, to: '#5D5A53' },
  { from: /#475569/gi, to: '#5D5A53' },
  { from: /#64748B/gi, to: '#8A867D' },
  { from: /#94A3B8/gi, to: '#A39E93' },
  { from: /#CBD5E1/gi, to: '#D2CBBD' },
  { from: /#E2E8F0/gi, to: '#E2DBCF' },
  { from: /#F1F5F9/gi, to: '#F1F4EA' },
  { from: /#F8FAFC/gi, to: '#FAF6F0' },
  { from: /#4F46E5/gi, to: '#8B9A6E' },
  { from: /#6366F1/gi, to: '#8B9A6E' },
  { from: /#E0E7FF/gi, to: '#E2DBCF' },
];

for (const f of jsFiles) {
  const filePath = path.join(jsDir, f);
  let content = fs.readFileSync(filePath, 'utf8');
  let count = 0;
  for (const r of REPLACEMENTS) {
    const matches = content.match(r.from);
    if (matches) {
      count += matches.length;
      content = content.replace(r.from, r.to);
    }
  }
  fs.writeFileSync(filePath, content, 'utf8');
  console.log(`Updated ${f} with ${count} replacements.`);
}

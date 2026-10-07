const fs = require('fs');
const path = require('path');

const cssDir = path.join(__dirname, '..', 'frontend', 'css');

const COLOR_REPLACEMENTS = [
  // Dark Slates -> Warm Charcoal / Ink
  { from: /#0F172A/gi, to: '#2B2A27' },
  { from: /#1E293B/gi, to: '#2B2A27' },

  // Mid Slates -> Warm Charcoal / Ink-2
  { from: /#334155/gi, to: '#5D5A53' },
  { from: /#475569/gi, to: '#5D5A53' },

  // Muted Slates -> Warm Sand Gray / Ink-3
  { from: /#64748B/gi, to: '#8A867D' },
  { from: /#94A3B8/gi, to: '#A39E93' },

  // Slate Borders -> Warm Linen Line & Dark Border
  { from: /#CBD5E1/gi, to: '#D2CBBD' },
  { from: /#E2E8F0/gi, to: '#E2DBCF' },
  { from: /#E5E7EB/gi, to: '#E2DBCF' },

  // Cool Backgrounds -> Warm Sage Soft / Warm Sand / Linen
  { from: /#F1F5F9/gi, to: '#F1F4EA' },
  { from: /#F8FAFC/gi, to: '#FAF6F0' },
  { from: /#F9FAFB/gi, to: '#FAF6F0' },

  // Cool Emerald/Green Tints -> Sage Warm Greens
  { from: /#ECFDF5/gi, to: '#F1F4EA' },
  { from: /#D1FAE5/gi, to: '#E3E8D8' },
  { from: /#A7F3D0/gi, to: '#C8D3BA' },
  { from: /#10B981/gi, to: '#657D4A' },
  { from: /#059669/gi, to: '#56623F' },
  { from: /#065F46/gi, to: '#3D472B' },

  // Cool Shadows -> Warm Charcoal Shadows
  { from: /rgba\(\s*15\s*,\s*23\s*,\s*42\s*,/gi, to: 'rgba(43, 42, 39,' },
];

const YOUTUBE_REPLACEMENTS = [
  { from: /#E11D48/gi, to: '#8B9A6E' },
  { from: /#BE123C/gi, to: '#6F7D55' },
  { from: /#FFE4E6/gi, to: '#F1F4EA' },
  { from: /#FECDD3/gi, to: '#E2DBCF' },
  { from: /rgba\(\s*225\s*,\s*29\s*,\s*72\s*,/gi, to: 'rgba(139, 154, 110,' },
];

const filesToUpdate = [
  'assignments.css',
  'auth.css',
  'chat.css',
  'dashboard.css',
  'goals.css',
  'layout.css',
  'modals.css',
  'progress.css',
  'subjects.css',
  'youtube.css'
];

let totalReplacements = 0;

for (const fileName of filesToUpdate) {
  const filePath = path.join(cssDir, fileName);
  if (!fs.existsSync(filePath)) continue;

  let content = fs.readFileSync(filePath, 'utf8');
  let fileReplacements = 0;

  for (const rep of COLOR_REPLACEMENTS) {
    const matches = content.match(rep.from);
    if (matches) {
      fileReplacements += matches.length;
      content = content.replace(rep.from, rep.to);
    }
  }

  if (fileName === 'youtube.css') {
    for (const rep of YOUTUBE_REPLACEMENTS) {
      const matches = content.match(rep.from);
      if (matches) {
        fileReplacements += matches.length;
        content = content.replace(rep.from, rep.to);
      }
    }
  }

  if (fileReplacements > 0) {
    fs.writeFileSync(filePath, content, 'utf8');
    console.log(`[Updated] ${fileName}: ${fileReplacements} replacements made.`);
    totalReplacements += fileReplacements;
  } else {
    console.log(`[No changes] ${fileName}`);
  }
}

console.log(`\nDone! Total replacements across all files: ${totalReplacements}`);

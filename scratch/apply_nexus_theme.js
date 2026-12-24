/**
 * Script: apply_nexus_theme.js
 * Purpose: Applies the Nexus Minimal Editorial SaaS Theme:
 * Palette: White (#FFFFFF), Warm Grey (#F8F8FA, #F2F2F5), Charcoal (#18181B, #52525B), Muted Accent (#2563EB)
 * Thin neutral borders (#E4E4E7), solid backgrounds, no gradients, subtle shadows.
 */

const fs = require('fs');
const path = require('path');

const rootDir = path.resolve(__dirname, '..');
const cssDir = path.join(rootDir, 'frontend', 'css');
const cssFiles = fs.readdirSync(cssDir).filter(f => f.endsWith('.css'));

let totalReplacements = 0;

const replacements = [
    // Gradients -> Solid clean colors
    [/linear-gradient\(135deg,\s*#287A74\s+0%,\s*#55A9A0\s+100%\)/gi, '#18181B'],
    [/linear-gradient\(135deg,\s*#1E615C\s+0%,\s*#154541\s+100%\)/gi, '#18181B'],
    [/linear-gradient\(135deg,\s*#EAF7F2\s+0%,\s*#FFF8B0\s+100%\)/gi, '#F2F2F5'],
    [/linear-gradient\(180deg,\s*#287A74\s+0%,\s*#287A74\s+100%\)/gi, '#18181B'],
    [/linear-gradient\(135deg,\s*#FFFFFF\s+0%,\s*#EDF6F3\s+100%\)/gi, '#FFFFFF'],

    // RGBA shadow values -> Clean neutral shadows
    [/rgba\(40,\s*122,\s*116,\s*0\.[0-9]+\)/gi, 'rgba(0, 0, 0, 0.05)'],
    [/rgba\(22,\s*48,\s*46,\s*0\.[0-9]+\)/gi, 'rgba(0, 0, 0, 0.05)'],
    [/rgba\(30,\s*97,\s*92,\s*0\.[0-9]+\)/gi, 'rgba(0, 0, 0, 0.04)'],
    [/rgba\(246,\s*250,\s*248,\s*0\.[0-9]+\)/gi, 'rgba(248, 248, 250, 1)'],

    // Hex colors: Teal / Pine -> Charcoal & Muted Accent
    [/#287A74/gi, '#18181B'],
    [/#1E615C/gi, '#27272A'],
    [/#154541/gi, '#18181B'],
    [/#55A9A0/gi, '#2563EB'],

    // Mint / Soft greens -> Warm neutrals / Accent light
    [/#AEEED3/gi, '#F4F4F6'],
    [/#EAF7F2/gi, '#F4F4F6'],

    // Canvas / Surfaces -> Warm grey / White
    [/#F6FAF8/gi, '#F8F8FA'],
    [/#EDF6F3/gi, '#F2F2F5'],
    [/#F8FBF9/gi, '#F8F8FA'],

    // Butter yellow -> Warm neutral
    [/#FFF8B0/gi, '#F4F4F6'],
    [/#ECD87A/gi, '#E4E4E7'],
    [/#735D00/gi, '#52525B'],

    // Borders -> Thin neutral borders
    [/#D0E5DF/gi, '#E4E4E7'],
    [/#A8D0C5/gi, '#E4E4E7'],

    // Inks / Text -> Charcoal hierarchy
    [/#16302E/gi, '#18181B'],
    [/#375451/gi, '#52525B'],
    [/#658481/gi, '#71717A'],
    [/#7E9D99/gi, '#71717A']
];

for (const f of cssFiles) {
    const filePath = path.join(cssDir, f);
    let content = fs.readFileSync(filePath, 'utf8');
    let countBefore = totalReplacements;

    for (const [pattern, replacement] of replacements) {
        content = content.replace(pattern, () => {
            totalReplacements++;
            return replacement;
        });
    }

    fs.writeFileSync(filePath, content, 'utf8');
    console.log(`Processed ${f} (${totalReplacements - countBefore} replacements)`);
}

console.log(`\nTotal theme color replacements across CSS: ${totalReplacements}`);

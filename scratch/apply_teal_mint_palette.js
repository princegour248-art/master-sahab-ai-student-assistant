/**
 * Script: apply_teal_mint_palette.js
 * Purpose: Systematically replaces the sage green palette with the ColorHunt Teal & Mint & Butter palette
 * Palette URL: https://colorhunt.co/palette/287a7455a9a0aeeed3fff8b0
 * 
 * 1. #287A74 - Deep Pine Teal
 * 2. #55A9A0 - Medium Sea Teal
 * 3. #AEEED3 - Soft Mint / Seafoam
 * 4. #FFF8B0 - Pastel Butter Yellow
 */

const fs = require('fs');
const path = require('path');

const rootDir = path.resolve(__dirname, '..');
const cssDir = path.join(rootDir, 'frontend', 'css');
const jsDir = path.join(rootDir, 'frontend', 'js');
const sectionsDir = path.join(rootDir, 'frontend', 'sections');
const buildJsPath = path.join(rootDir, 'frontend', 'build.js');

// 1. Color Replacements Map (Specific to general)
const colorReplacements = [
    // Gradients
    [/linear-gradient\(135deg,\s*#8B9A6E\s+0%,\s*#6F7D55\s+100%\)/gi, 'linear-gradient(135deg, #287A74 0%, #55A9A0 100%)'],
    [/linear-gradient\(135deg,\s*#6F7D55\s+0%,\s*#56623F\s+100%\)/gi, 'linear-gradient(135deg, #1E615C 0%, #154541 100%)'],
    [/linear-gradient\(135deg,\s*#F1F4EA\s+0%,\s*#EAE2D6\s+100%\)/gi, 'linear-gradient(135deg, #EAF7F2 0%, #FFF8B0 100%)'],
    [/linear-gradient\(180deg,\s*#8B9A6E\s+0%,\s*#8B9A6E\s+100%\)/gi, 'linear-gradient(180deg, #287A74 0%, #287A74 100%)'],
    [/linear-gradient\(135deg,\s*#FFFFFF\s+0%,\s*#FAF6F0\s+100%\)/gi, 'linear-gradient(135deg, #FFFFFF 0%, #EDF6F3 100%)'],

    // RGBA values
    [/rgba\(139,\s*154,\s*110/gi, 'rgba(40, 122, 116'],
    [/rgba\(43,\s*42,\s*39/gi, 'rgba(22, 48, 46'],
    [/rgba\(111,\s*125,\s*85/gi, 'rgba(30, 97, 92'],
    [/rgba\(247,\s*242,\s*235/gi, 'rgba(246, 250, 248'],

    // Hex colors
    [/#[8B9A6E]{6}/gi, (match) => match.toUpperCase() === '#8B9A6E' ? '#287A74' : match],
    [/#[6F7D55]{6}/gi, (match) => match.toUpperCase() === '#6F7D55' ? '#1E615C' : match],
    [/#[56623F]{6}/gi, (match) => match.toUpperCase() === '#56623F' ? '#154541' : match],
    [/#[E3E8D8]{6}/gi, (match) => match.toUpperCase() === '#E3E8D8' ? '#AEEED3' : match],
    [/#[F1F4EA]{6}/gi, (match) => match.toUpperCase() === '#F1F4EA' ? '#EAF7F2' : match],
    [/#[F7F2EB]{6}/gi, (match) => match.toUpperCase() === '#F7F2EB' ? '#F6FAF8' : match],
    [/#[EAE2D6]{6}/gi, (match) => match.toUpperCase() === '#EAE2D6' ? '#FFF8B0' : match],
    [/#[FAF6F0]{6}/gi, (match) => match.toUpperCase() === '#FAF6F0' ? '#EDF6F3' : match],
    [/#[E2DBCF]{6}/gi, (match) => match.toUpperCase() === '#E2DBCF' ? '#D0E5DF' : match],
    [/#[D2CBBD]{6}/gi, (match) => match.toUpperCase() === '#D2CBBD' ? '#A8D0C5' : match],
    [/#[2B2A27]{6}/gi, (match) => match.toUpperCase() === '#2B2A27' ? '#16302E' : match],
    [/#[5D5A53]{6}/gi, (match) => match.toUpperCase() === '#5D5A53' ? '#375451' : match],
    [/#[8A867D]{6}/gi, (match) => match.toUpperCase() === '#8A867D' ? '#658481' : match],
    [/#[A39E93]{6}/gi, (match) => match.toUpperCase() === '#A39E93' ? '#7E9D99' : match],
    [/#[C8D3BA]{6}/gi, (match) => match.toUpperCase() === '#C8D3BA' ? '#AEEED3' : match],
    [/#[C5CFAF]{6}/gi, (match) => match.toUpperCase() === '#C5CFAF' ? '#AEEED3' : match],
    [/#[47543C]{6}/gi, (match) => match.toUpperCase() === '#47543C' ? '#154541' : match],
    [/#[586541]{6}/gi, (match) => match.toUpperCase() === '#586541' ? '#1E615C' : match],
    [/#[77855C]{6}/gi, (match) => match.toUpperCase() === '#77855C' ? '#55A9A0' : match],
    [/#[A4B287]{6}/gi, (match) => match.toUpperCase() === '#A4B287' ? '#55A9A0' : match],
    [/#[3D472B]{6}/gi, (match) => match.toUpperCase() === '#3D472B' ? '#154541' : match],
    [/#[657D4A]{6}/gi, (match) => match.toUpperCase() === '#657D4A' ? '#287A74' : match],
    [/#[FBF9F5]{6}/gi, (match) => match.toUpperCase() === '#FBF9F5' ? '#F8FBF9' : match],
    [/#[CFC7B8]{6}/gi, (match) => match.toUpperCase() === '#CFC7B8' ? '#D0E5DF' : match],
    [/#[CDC3B2]{6}/gi, (match) => match.toUpperCase() === '#CDC3B2' ? '#A8D0C5' : match],
    [/#[F3EDE4]{6}/gi, (match) => match.toUpperCase() === '#F3EDE4' ? '#EDF6F3' : match],
    [/#[B0ABA1]{6}/gi, (match) => match.toUpperCase() === '#B0ABA1' ? '#7E9D99' : match]
];

// Direct hex replacements for exact hex patterns
const directHexPairs = [
    ['#8B9A6E', '#287A74'],
    ['#8b9a6e', '#287A74'],
    ['#6F7D55', '#1E615C'],
    ['#6f7d55', '#1E615C'],
    ['#56623F', '#154541'],
    ['#56623f', '#154541'],
    ['#E3E8D8', '#AEEED3'],
    ['#e3e8d8', '#AEEED3'],
    ['#F1F4EA', '#EAF7F2'],
    ['#f1f4ea', '#EAF7F2'],
    ['#F7F2EB', '#F6FAF8'],
    ['#f7f2eb', '#F6FAF8'],
    ['#EAE2D6', '#FFF8B0'],
    ['#eae2d6', '#FFF8B0'],
    ['#FAF6F0', '#EDF6F3'],
    ['#faf6f0', '#EDF6F3'],
    ['#E2DBCF', '#D0E5DF'],
    ['#e2dbcf', '#D0E5DF'],
    ['#D2CBBD', '#A8D0C5'],
    ['#d2cbbd', '#A8D0C5'],
    ['#2B2A27', '#16302E'],
    ['#2b2a27', '#16302E'],
    ['#5D5A53', '#375451'],
    ['#5d5a53', '#375451'],
    ['#8A867D', '#658481'],
    ['#8a867d', '#658481'],
    ['#A39E93', '#7E9D99'],
    ['#a39e93', '#7E9D99'],
    ['#C8D3BA', '#AEEED3'],
    ['#c8d3ba', '#AEEED3'],
    ['#C5CFAF', '#AEEED3'],
    ['#c5cfaf', '#AEEED3'],
    ['#47543C', '#154541'],
    ['#47543c', '#154541'],
    ['#586541', '#1E615C'],
    ['#586541', '#1E615C'],
    ['#77855C', '#55A9A0'],
    ['#77855c', '#55A9A0'],
    ['#A4B287', '#55A9A0'],
    ['#a4b287', '#55A9A0'],
    ['#3D472B', '#154541'],
    ['#3d472b', '#154541'],
    ['#657D4A', '#287A74'],
    ['#657d4a', '#287A74'],
    ['#FBF9F5', '#F8FBF9'],
    ['#fbf9f5', '#F8FBF9'],
    ['#CFC7B8', '#D0E5DF'],
    ['#cfc7b8', '#D0E5DF'],
    ['#CDC3B2', '#A8D0C5'],
    ['#cdc3b2', '#A8D0C5'],
    ['#F3EDE4', '#EDF6F3'],
    ['#f3ede4', '#EDF6F3'],
    ['#B0ABA1', '#7E9D99'],
    ['#b0aba1', '#7E9D99']
];

function applyTransformations(content) {
    let result = content;

    // First do RGBA & Gradients
    result = result.replace(/linear-gradient\(135deg,\s*#8B9A6E\s+0%,\s*#6F7D55\s+100%\)/gi, 'linear-gradient(135deg, #287A74 0%, #55A9A0 100%)');
    result = result.replace(/linear-gradient\(135deg,\s*#6F7D55\s+0%,\s*#56623F\s+100%\)/gi, 'linear-gradient(135deg, #1E615C 0%, #154541 100%)');
    result = result.replace(/linear-gradient\(135deg,\s*#F1F4EA\s+0%,\s*#EAE2D6\s+100%\)/gi, 'linear-gradient(135deg, #EAF7F2 0%, #FFF8B0 100%)');
    result = result.replace(/linear-gradient\(180deg,\s*#8B9A6E\s+0%,\s*#8B9A6E\s+100%\)/gi, 'linear-gradient(180deg, #287A74 0%, #287A74 100%)');
    result = result.replace(/linear-gradient\(135deg,\s*#FFFFFF\s+0%,\s*#FAF6F0\s+100%\)/gi, 'linear-gradient(135deg, #FFFFFF 0%, #EDF6F3 100%)');

    result = result.replace(/rgba\(139,\s*154,\s*110/gi, 'rgba(40, 122, 116');
    result = result.replace(/rgba\(43,\s*42,\s*39/gi, 'rgba(22, 48, 46');
    result = result.replace(/rgba\(111,\s*125,\s*85/gi, 'rgba(30, 97, 92');
    result = result.replace(/rgba\(247,\s*242,\s*235/gi, 'rgba(246, 250, 248');

    // Direct hex replacements
    for (const [oldHex, newHex] of directHexPairs) {
        result = result.split(oldHex).join(newHex);
    }

    return result;
}

// 2. Process all CSS files
console.log('--- Processing CSS files ---');
fs.readdirSync(cssDir).forEach(f => {
    if (!f.endsWith('.css')) return;
    const filePath = path.join(cssDir, f);
    const original = fs.readFileSync(filePath, 'utf8');
    let updated = applyTransformations(original);

    // File-specific refinements:
    if (f === 'landing.css') {
        // Ensure tokens explicitly specify Teal, Mint, and Butter
        updated = updated.replace(/--primary:\s*#[0-9a-fA-F]{3,6};/i, '--primary: #287A74;');
        updated = updated.replace(/--primary-dark:\s*#[0-9a-fA-F]{3,6};/i, '--primary-dark: #1E615C;');
        updated = updated.replace(/--primary-darker:\s*#[0-9a-fA-F]{3,6};/i, '--primary-darker: #154541;');
        updated = updated.replace(/--primary-light:\s*#[0-9a-fA-F]{3,6};/i, '--primary-light: #AEEED3;');
        updated = updated.replace(/--primary-soft:\s*#[0-9a-fA-F]{3,6};/i, '--primary-soft: #EAF7F2;');
        updated = updated.replace(/--bg:\s*#[0-9a-fA-F]{3,6};/i, '--bg: #F6FAF8;');
        updated = updated.replace(/--secondary:\s*#[0-9a-fA-F]{3,6};/i, '--secondary: #FFF8B0;');
        updated = updated.replace(/--neutral:\s*#[0-9a-fA-F]{3,6};/i, '--neutral: #EDF6F3;');
        updated = updated.replace(/--surface:\s*#[0-9a-fA-F]{3,6};/i, '--surface: #FFFFFF;');
        updated = updated.replace(/--ink:\s*#[0-9a-fA-F]{3,6};/i, '--ink: #16302E;');
        updated = updated.replace(/--ink-2:\s*#[0-9a-fA-F]{3,6};/i, '--ink-2: #375451;');
        updated = updated.replace(/--ink-3:\s*#[0-9a-fA-F]{3,6};/i, '--ink-3: #658481;');
        updated = updated.replace(/--line:\s*#[0-9a-fA-F]{3,6};/i, '--line: #D0E5DF;');

        // Backgrounds of .how and .benefits should be soft mint so white cards pop
        updated = updated.replace(/\.how\s*\{\s*background:\s*var\(--secondary\);/g, '.how {\n  background: #EDF6F3;');
        updated = updated.replace(/\.benefits\s*\{\s*background:\s*var\(--secondary\);/g, '.benefits {\n  background: #EDF6F3;');
    }

    if (f === 'dashboard.css') {
        // Add new class support for stat icons:
        if (!updated.includes('.stat-icon.bg-teal-subtle')) {
            updated = updated.replace(
                /\.stat-icon\.bg-sage-subtle,\s*\.stat-icon\.bg-blue-subtle\s*\{/g,
                '.stat-icon.bg-teal-subtle,\n.stat-icon.bg-sage-subtle,\n.stat-icon.bg-blue-subtle {'
            );
            updated = updated.replace(
                /\.stat-icon\.bg-olive-subtle,\s*\.stat-icon\.bg-violet-subtle\s*\{/g,
                '.stat-icon.bg-mint-subtle,\n.stat-icon.bg-olive-subtle,\n.stat-icon.bg-violet-subtle {'
            );
            updated = updated.replace(
                /\.stat-icon\.bg-linen-subtle,\s*\.stat-icon\.bg-emerald-subtle\s*\{/g,
                '.stat-icon.bg-seaglass-subtle,\n.stat-icon.bg-linen-subtle,\n.stat-icon.bg-emerald-subtle {'
            );
            updated = updated.replace(
                /\.stat-icon\.bg-oat-subtle,\s*\.stat-icon\.bg-amber-subtle\s*\{/g,
                '.stat-icon.bg-butter-subtle,\n.stat-icon.bg-oat-subtle,\n.stat-icon.bg-amber-subtle {'
            );
        }
    }

    fs.writeFileSync(filePath, updated, 'utf8');
    console.log(`Updated CSS: ${f}`);
});

// 3. Process sections HTML
console.log('--- Processing Sections ---');
fs.readdirSync(sectionsDir).forEach(f => {
    if (!f.endsWith('.html')) return;
    const filePath = path.join(sectionsDir, f);
    const original = fs.readFileSync(filePath, 'utf8');
    let updated = applyTransformations(original);

    if (f === 'dashboard.html') {
        updated = updated.replace(/bg-sage-subtle/g, 'bg-teal-subtle');
        updated = updated.replace(/bg-olive-subtle/g, 'bg-mint-subtle');
        updated = updated.replace(/bg-linen-subtle/g, 'bg-seaglass-subtle');
        updated = updated.replace(/bg-oat-subtle/g, 'bg-butter-subtle');
    }

    if (f === 'landing.html') {
        // Highlight floating badges with mint & butter
        updated = updated.replace(
            /<div class="float-card float-tl">([\s\S]*?)<span class="icon-box">/m,
            '<div class="float-card float-tl">$1<span class="icon-box" style="background: #AEEED3; color: #154541;">'
        );
        updated = updated.replace(
            /<div class="float-card float-br">([\s\S]*?)<span class="icon-box">/m,
            '<div class="float-card float-br">$1<span class="icon-box" style="background: #FFF8B0; color: #735D00;">'
        );
        // Progress ring stroke in hero preview
        updated = updated.replace(/stroke="#8B9A6E"/g, 'stroke="#287A74"');
    }

    fs.writeFileSync(filePath, updated, 'utf8');
    console.log(`Updated Section: ${f}`);
});

// 4. Process JS files (modals.js, dashboard.js, youtube.js)
console.log('--- Processing JS files ---');
fs.readdirSync(jsDir).forEach(f => {
    if (!f.endsWith('.js')) return;
    const filePath = path.join(jsDir, f);
    const original = fs.readFileSync(filePath, 'utf8');
    let updated = applyTransformations(original);

    if (f === 'modals.js') {
        updated = updated.replace(/const MASTER_SAHAB_THEME =\s*"sage";/g, 'const MASTER_SAHAB_THEME = "teal-mint";');
        updated = updated.replace(/"sage"/g, '"teal-mint"');
        updated = updated.replace(/'sage'/g, "'teal-mint'");
    }

    fs.writeFileSync(filePath, updated, 'utf8');
    console.log(`Updated JS: ${f}`);
});

console.log('--- Palette update completed successfully! ---');

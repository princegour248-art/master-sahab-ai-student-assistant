const fs = require('fs');
const path = require('path');

const rootDir = path.resolve(__dirname, '..');

// 1. Update JS files (dashboard.js, youtube.js)
const jsFiles = ['dashboard.js', 'youtube.js'];
for (const jf of jsFiles) {
    const filePath = path.join(rootDir, 'frontend', 'js', jf);
    if (!fs.existsSync(filePath)) continue;
    let content = fs.readFileSync(filePath, 'utf8');

    content = content.replace(/#16302E/gi, '#18181B');
    content = content.replace(/#375451/gi, '#52525B');
    content = content.replace(/#658481/gi, '#71717A');
    content = content.replace(/#7E9D99/gi, '#71717A');
    content = content.replace(/#287A74/gi, '#18181B');
    content = content.replace(/#1E615C/gi, '#27272A');
    content = content.replace(/#154541/gi, '#18181B');
    content = content.replace(/#55A9A0/gi, '#2563EB');
    content = content.replace(/#D0E5DF/gi, '#E4E4E7');
    content = content.replace(/#A8D0C5/gi, '#E4E4E7');
    content = content.replace(/#E1EFEA/gi, '#E4E4E7');
    content = content.replace(/#F6FAF8/gi, '#F8F8FA');
    content = content.replace(/#EDF6F3/gi, '#F2F2F5');
    content = content.replace(/#EAF7F2/gi, '#F4F4F6');
    content = content.replace(/#AEEED3/gi, '#F4F4F6');
    content = content.replace(/#FFF8B0/gi, '#F4F4F6');

    fs.writeFileSync(filePath, content, 'utf8');
    console.log(`Updated colors in frontend/js/${jf}`);
}

// 2. Update sections (landing.html, modals.html)
const landingPath = path.join(rootDir, 'frontend', 'sections', 'landing.html');
if (fs.existsSync(landingPath)) {
    let landing = fs.readFileSync(landingPath, 'utf8');
    landing = landing.replace(/#287A74/gi, '#18181B');
    landing = landing.replace(/#154541/gi, '#18181B');
    landing = landing.replace(/#AEEED3/gi, '#F4F4F6');
    landing = landing.replace(/#FFF8B0/gi, '#F4F4F6');
    landing = landing.replace(/#F6FAF8/gi, '#F8F8FA');
    landing = landing.replace(/#735D00/gi, '#52525B');
    fs.writeFileSync(landingPath, landing, 'utf8');
    console.log('Updated colors in frontend/sections/landing.html');
}

const modalsPath = path.join(rootDir, 'frontend', 'sections', 'modals.html');
if (fs.existsSync(modalsPath)) {
    let modals = fs.readFileSync(modalsPath, 'utf8');
    modals = modals.replace(/#7C3AED/gi, '#2563EB');
    modals = modals.replace(/#287A74/gi, '#18181B');
    modals = modals.replace(/#16302E/gi, '#18181B');
    modals = modals.replace(/#D0E5DF/gi, '#E4E4E7');
    modals = modals.replace(/#A8D0C5/gi, '#E4E4E7');
    modals = modals.replace(/#EDF6F3/gi, '#F2F2F5');
    modals = modals.replace(/#EAF7F2/gi, '#F4F4F6');
    // Replace inline gradients with clean solid background
    modals = modals.replace(/background:\s*linear-gradient\([^;)]+\)/gi, 'background: #18181B');
    fs.writeFileSync(modalsPath, modals, 'utf8');
    console.log('Updated colors and gradients in frontend/sections/modals.html');
}

// 3. Update CSS files to remove remaining gradients and secondary purples
const cssDir = path.join(rootDir, 'frontend', 'css');
for (const f of fs.readdirSync(cssDir)) {
    if (!f.endsWith('.css')) continue;
    const p = path.join(cssDir, f);
    let c = fs.readFileSync(p, 'utf8');
    // Unify purple accents to the single muted accent #2563EB
    c = c.replace(/#7C3AED/gi, '#2563EB');
    // Replace remaining multi-color gradients
    c = c.replace(/linear-gradient\(\s*135deg\s*,\s*#2563EB\s+0%,\s*#[a-zA-Z0-9]+\s+100%\s*\)/gi, '#18181B');
    c = c.replace(/linear-gradient\(\s*135deg\s*,\s*#18181B\s+0%,\s*#[a-zA-Z0-9]+\s+100%\s*\)/gi, '#18181B');
    fs.writeFileSync(p, c, 'utf8');
    console.log(`Checked CSS: ${f}`);
}

console.log('Color theme cleanup completed!');

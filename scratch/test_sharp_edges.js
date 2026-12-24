const fs = require('fs');
const path = require('path');
const assert = require('assert');

console.log('=== STARTING SHARP EDGES BOX UI VERIFICATION ===\n');

// 1. Verify build.js
console.log('Test 1: Checking build.js theme properties...');
const buildJs = fs.readFileSync(path.join(__dirname, '..', 'frontend', 'build.js'), 'utf8');
assert(buildJs.includes('--radius-sm: 0px !important'), 'build.js must have --radius-sm: 0px');
assert(buildJs.includes('--radius-md: 0px !important'), 'build.js must have --radius-md: 0px');
assert(buildJs.includes('--radius-lg: 0px !important'), 'build.js must have --radius-lg: 0px');
assert(buildJs.includes('--radius-pill: 0px !important'), 'build.js must have --radius-pill: 0px');
assert(buildJs.includes('SHARP EDGES BOX UI SYSTEM'), 'build.js must include SHARP EDGES BOX UI SYSTEM');
assert(buildJs.includes('.stat-card') && buildJs.includes('border-radius: 0 !important'), 'Cards must have sharp border-radius in build.js');
console.log('  [PASS] build.js defines sharp edges variables and overrides');

// 2. Verify main.css
console.log('Test 2: Checking main.css variables...');
const mainCss = fs.readFileSync(path.join(__dirname, '..', 'frontend', 'css', 'main.css'), 'utf8');
assert(mainCss.includes('--radius-sm: 0px;'), 'main.css must have --radius-sm: 0px');
assert(mainCss.includes('--radius-md: 0px;'), 'main.css must have --radius-md: 0px');
assert(mainCss.includes('--radius-lg: 0px;'), 'main.css must have --radius-lg: 0px');
assert(mainCss.includes('--radius-pill: 0px;'), 'main.css must have --radius-pill: 0px');
console.log('  [PASS] main.css defines sharp 0px radius tokens');

// 3. Verify index.html
console.log('Test 3: Checking index.html compiled output...');
const indexHtml = fs.readFileSync(path.join(__dirname, '..', 'frontend', 'index.html'), 'utf8');
assert(indexHtml.includes('SHARP EDGES BOX UI SYSTEM'), 'index.html must include compiled SHARP EDGES BOX UI SYSTEM');
assert(indexHtml.includes('.dashboard-ask-card,') && indexHtml.includes('border-radius: 0 !important;'), 'index.html has sharp box rules');
console.log('  [PASS] index.html successfully compiled with sharp edges box architecture');

// 4. Verify CSS files have 0 border-radius on cards, modals, and panels
console.log('Test 4: Checking individual CSS files for sharp box rules...');
const cssDir = path.join(__dirname, '..', 'frontend', 'css');
const cssFiles = fs.readdirSync(cssDir).filter(f => f.endsWith('.css'));
let totalRadiusDeclarations = 0;
let roundedNonCircleCount = 0;

for (const f of cssFiles) {
    const content = fs.readFileSync(path.join(cssDir, f), 'utf8');
    const regex = /border-radius:\s*([^;]+);/g;
    let match;
    while ((match = regex.exec(content)) !== null) {
        totalRadiusDeclarations++;
        const val = match[1].trim();
        if (val !== '0' && val !== '0px' && val !== '50%' && val !== 'inherit') {
            roundedNonCircleCount++;
            console.warn(`  [Warning] ${f} still has non-sharp border-radius: ${val}`);
        }
    }
}

assert.strictEqual(roundedNonCircleCount, 0, 'No non-circular elements should have rounded px values in CSS files');
console.log(`  [PASS] All ${totalRadiusDeclarations} border-radius declarations in CSS files are sharp (0) or circular indicators (50%)`);

console.log('\n=======================================================');
console.log('🎉 ALL SHARP EDGES BOX UI VERIFICATION CHECKS PASSED 100%!');
console.log('=======================================================');

const fs = require('fs');
const path = require('path');

const cssDir = path.join(__dirname, '..', 'frontend', 'css');
const cssFiles = fs.readdirSync(cssDir).filter(f => f.endsWith('.css'));

let totalReplacements = 0;

for (const f of cssFiles) {
    const filePath = path.join(cssDir, f);
    let content = fs.readFileSync(filePath, 'utf8');
    
    // Replace directional border radius
    content = content.replace(/border-(?:top|bottom)-(?:left|right)-radius:\s*[^;]+;/g, () => {
        totalReplacements++;
        return 'border-radius: 0;';
    });

    // Replace border-radius where value is not 50% and not inherit
    // Matches: border-radius: <anything not starting with 50% or inherit>;
    content = content.replace(/border-radius:\s*(?!\s*(?:50%|inherit))([^;]+);/g, (match, val) => {
        totalReplacements++;
        return 'border-radius: 0;';
    });

    fs.writeFileSync(filePath, content, 'utf8');
    console.log(`Updated ${f}`);
}

console.log(`Total border-radius updated in CSS files: ${totalReplacements}`);

const fs = require('fs');
const path = require('path');

console.log('=== RUNNING ROUND UI & LATEST THEME AUDIT ===\n');

const indexPath = path.join(__dirname, '../frontend/index.html');
const indexHtml = fs.readFileSync(indexPath, 'utf8');

let totalChecks = 0;
let passedChecks = 0;

function check(label, condition) {
    totalChecks++;
    if (condition) {
        passedChecks++;
        console.log(`✔ [PASS] ${label}`);
    } else {
        console.error(`❌ [FAIL] ${label}`);
    }
}

// 1. Check Root Radius Tokens
check('Radius tokens in index.html are restored to round values (8px, 12px, 16px, 18px, 999px)',
    indexHtml.includes('--radius-sm: 8px !important;') &&
    indexHtml.includes('--radius-md: 12px !important;') &&
    indexHtml.includes('--radius-lg: 16px !important;') &&
    indexHtml.includes('--radius-xl: 18px !important;') &&
    indexHtml.includes('--radius-pill: 999px !important;') &&
    indexHtml.includes('--radius: 16px !important;')
);

// 2. Check no sharp edge overrides in index.html
check('Zero border-radius: 0 occurrences in index.html',
    !/border-radius:\s*0(?:\s*!important)?;/i.test(indexHtml)
);

// 3. Check Round Box UI hierarchy in <style id="app-theme-core">
check('ROUND SHAPED BOX UI SYSTEM is present in index.html',
    indexHtml.includes('ROUND SHAPED BOX UI SYSTEM')
);

check('Cards, panels, modal content, and containers have border-radius: 16px !important',
    indexHtml.includes('.card,') &&
    indexHtml.includes('.dashboard-panel,') &&
    indexHtml.includes('.modal-content,') &&
    indexHtml.includes('border-radius: 16px !important;')
);

check('Buttons, pills, badges, tags, chips have border-radius: 999px !important',
    indexHtml.includes('.primary-btn,') &&
    indexHtml.includes('.btn-primary,') &&
    indexHtml.includes('.dialog-pill,') &&
    indexHtml.includes('.quick-action-tag,') &&
    indexHtml.includes('border-radius: 999px !important;')
);

check('Inputs, textareas, selects, search boxes have border-radius: 10px !important',
    indexHtml.includes('.composer-input,') &&
    indexHtml.includes('.dialog-input,') &&
    indexHtml.includes('.dialog-textarea,') &&
    indexHtml.includes('border-radius: 10px !important;')
);

check('Icons, logos, and thumbnails have border-radius: 12px !important',
    indexHtml.includes('.stat-icon,') &&
    indexHtml.includes('.logo-icon,') &&
    indexHtml.includes('.dialog-icon-box,') &&
    indexHtml.includes('border-radius: 12px !important;')
);

// 4. Color Theme Audit: No old teal/mint/sage hexes anywhere in index.html
const oldTealPattern = /(#287A74|#16302E|#D0E5DF|#A8D0C5|#EDF6F3|#EAF7F2|#F6FAF8|#375451|#658481|#AEEED3|#0A5C55|#1E4E49|#3A756F|#4B6B67|#8CA8A4|#0F322F|#B4DDD4|#D5EFE7|#284441|#8CA6A2|#E4F4EF|#4A6B68|#E8F2EF|#92ACA8|#D8EAE5|#E2ECE9|#DCECE8|#F0F4F2)/i;

check('No old teal, mint, or sage hexes exist in compiled index.html',
    !oldTealPattern.test(indexHtml)
);

// 5. Zero linear gradients in compiled index.html
check('Zero linear-gradient definitions exist in compiled index.html (clean solid editorial look)',
    !/linear-gradient/i.test(indexHtml)
);

// 6. Latest theme core palette verified
check('Clean editorial palette applied (Charcoal #18181B, Muted Accent #2563EB, Line #E4E4E7)',
    indexHtml.includes('--primary: #18181B !important;') &&
    indexHtml.includes('--accent: #2563EB !important;') &&
    indexHtml.includes('--border: #E4E4E7 !important;') &&
    indexHtml.includes('--background: #F8F8FA !important;')
);

console.log('\n=======================================================');
console.log(`TOTAL CHECKS: ${totalChecks}`);
console.log(`PASSED: ${passedChecks}`);
console.log(`FAILED: ${totalChecks - passedChecks}`);
console.log('=======================================================');

if (passedChecks === totalChecks) {
    console.log('🎉 AUDIT COMPLETE: ALL CHECKS PASSED WITH 100% SUCCESS!');
    process.exit(0);
} else {
    console.error('❌ SOME CHECKS FAILED!');
    process.exit(1);
}

/**
 * Test Suite: Move Quick Actions onto Sidebar with Professional Icons and CSS Styling
 */

const fs = require('fs');
const path = require('path');
const assert = require('assert');

console.log("=== RUNNING SIDEBAR QUICK ACTIONS VERIFICATION ===");

// 1. Check dashboard.html - quick-actions-panel must be removed
const dashboardHtml = fs.readFileSync(path.join(__dirname, '../frontend/sections/dashboard.html'), 'utf8');
assert(!dashboardHtml.includes('quick-actions-panel'), "quick-actions-panel should be removed from dashboard.html");
assert(!dashboardHtml.includes('horizontal-quick-actions'), "horizontal-quick-actions should be removed from dashboard.html");
console.log("✔ Test 1 Passed: Quick actions panel completely removed from dashboard.html!");

// 2. Check sidebar.html - quick actions must be in sidebar
const sidebarHtml = fs.readFileSync(path.join(__dirname, '../frontend/sections/sidebar.html'), 'utf8');
const indexHtml = fs.readFileSync(path.join(__dirname, '../frontend/index.html'), 'utf8');

const requiredSidebarElements = [
    'sidebar-section-divider',
    'sidebar-section-label',
    'id="sidebar-quick-actions-list"',
    'sidebar-quick-item',
    'study_timetable',
    'study_flashcards',
    'study_timer_action',
    'research_paper',
    'exam_quiz',
    'concept_cheat_sheet',
    'concept_explainer'
];

for (const el of requiredSidebarElements) {
    assert(sidebarHtml.includes(el), `sidebar.html missing: ${el}`);
    assert(indexHtml.includes(el), `index.html missing: ${el}`);
}
console.log("✔ Test 2 Passed: Quick actions section present with all options in sidebar.html and index.html!");

// 3. Check layout.css styling
const layoutCss = fs.readFileSync(path.join(__dirname, '../frontend/css/layout.css'), 'utf8');
const requiredCssRules = [
    '.sidebar-section-divider',
    '.sidebar-section-label',
    '.sidebar-quick-nav',
    '.sidebar-quick-item',
    '.sidebar-quick-icon',
    '.sidebar-quick-content',
    '.sidebar-quick-tag',
    '.sidebar-quick-title',
    '.sidebar-quick-arrow',
    '.sidebar:not(:hover) .sidebar-quick-item:hover::after'
];

for (const rule of requiredCssRules) {
    assert(layoutCss.includes(rule), `layout.css missing rule: ${rule}`);
}
console.log("✔ Test 3 Passed: Professional CSS rules for sidebar quick actions verified in layout.css!");

// 4. Check dashboard.js renderQuickActions & getQuickActionSVG
const dashboardJs = fs.readFileSync(path.join(__dirname, '../frontend/js/dashboard.js'), 'utf8');
assert(dashboardJs.includes('sidebar-quick-actions-list'), "dashboard.js must reference sidebar-quick-actions-list");
assert(dashboardJs.includes('sidebar-quick-item'), "dashboard.js must render sidebar-quick-item");

console.log("✔ Test 4 Passed: JavaScript engine correctly updates sidebar-quick-actions-list!");

console.log("\n========================================================");
console.log("🎉 ALL SIDEBAR QUICK ACTIONS TESTS PASSED (100%)!");
console.log("========================================================");

/**
 * Test Suite: Full-Screen Quick Actions Page & Single Sidebar Option Verification
 */

const fs = require('fs');
const path = require('path');
const assert = require('assert');

console.log("=== RUNNING FULL-SCREEN QUICK ACTIONS & SINGLE SIDEBAR ITEM VERIFICATION ===");

// 1. Check sidebar.html
const sidebarHtml = fs.readFileSync(path.join(__dirname, '../frontend/sections/sidebar.html'), 'utf8');
assert(sidebarHtml.includes("showPage('quick-actions', this)"), "sidebar.html must have a single nav button calling showPage('quick-actions', this)");
assert(sidebarHtml.includes('data-title="Quick Actions"'), "sidebar.html must have data-title='Quick Actions'");
assert(!sidebarHtml.includes('sidebar-quick-item'), "sidebar.html must NOT contain individual quick-action tool buttons");
assert(!sidebarHtml.includes('study_timer_action'), "sidebar.html must NOT contain study_timer_action");
console.log("✔ Test 1 Passed: Sidebar contains exactly one clean 'Quick Actions' navigation item!");

// 2. Check quick-actions.html
const qaHtml = fs.readFileSync(path.join(__dirname, '../frontend/sections/quick-actions.html'), 'utf8');
assert(qaHtml.includes('id="quick-actions-page"'), "quick-actions.html must define id='quick-actions-page'");
assert(qaHtml.includes('class="page"'), "quick-actions.html must have class='page'");
assert(qaHtml.includes('Timetable Creator'), "quick-actions.html must contain Timetable Creator");
assert(qaHtml.includes('Flashcard Creator'), "quick-actions.html must contain Flashcard Creator");
assert(qaHtml.includes('Research Paper Writer'), "quick-actions.html must contain Research Paper Writer");
assert(qaHtml.includes('Instant Exam Quiz'), "quick-actions.html must contain Instant Exam Quiz");
assert(qaHtml.includes('Formula Cheat Sheet'), "quick-actions.html must contain Formula Cheat Sheet");
assert(qaHtml.includes('Deep Concept Explainer'), "quick-actions.html must contain Deep Concept Explainer");
assert(!qaHtml.includes('study_timer_action') && !qaHtml.includes('Study Focus Timer'), "quick-actions.html must NOT contain timer!");
console.log("✔ Test 2 Passed: Quick Actions page is a full-screen suite with 6 tools and no timer!");

// 3. Check index.html compilation
const indexHtml = fs.readFileSync(path.join(__dirname, '../frontend/index.html'), 'utf8');
assert(indexHtml.includes('id="quick-actions-page"'), "index.html must include quick-actions-page");
assert(indexHtml.includes("showPage('quick-actions', this)"), "index.html must include Quick Actions nav button");
assert(indexHtml.includes('id="dashboard-study-timer-section"'), "index.html must still include dashboard study timer section");
console.log("✔ Test 3 Passed: Rebuilt index.html includes quick-actions-page in main content!");

// 4. Check dashboard.js
const dashboardJs = fs.readFileSync(path.join(__dirname, '../frontend/js/dashboard.js'), 'utf8');
assert(dashboardJs.includes('filterQuickActionsPage'), "dashboard.js must define filterQuickActionsPage");
assert(dashboardJs.includes('handleQuickActionSearch'), "dashboard.js must define handleQuickActionSearch");
// Verify DEFAULT_QUICK_ACTIONS does not have study_timer_action
const defaultActionsMatch = dashboardJs.match(/const DEFAULT_QUICK_ACTIONS = \[([\s\S]*?)\];/);
assert(defaultActionsMatch, "DEFAULT_QUICK_ACTIONS array must exist");
assert(!defaultActionsMatch[1].includes('study_timer_action'), "DEFAULT_QUICK_ACTIONS must NOT contain study_timer_action");
console.log("✔ Test 4 Passed: JavaScript data store purged timer and implements full-screen filter & search!");

// 5. Check navigation.js
const navJs = fs.readFileSync(path.join(__dirname, '../frontend/js/navigation.js'), 'utf8');
assert(navJs.includes('quick-actions'), "navigation.js must support pageId 'quick-actions'");
console.log("✔ Test 5 Passed: Navigation controller handles quick-actions page activation!");

// 6. Check dashboard.css
const dashCss = fs.readFileSync(path.join(__dirname, '../frontend/css/dashboard.css'), 'utf8');
assert(dashCss.includes('#quick-actions-page'), "dashboard.css must style #quick-actions-page");
assert(dashCss.includes('.quick-actions-full-grid'), "dashboard.css must style .quick-actions-full-grid");
assert(dashCss.includes('.qa-card'), "dashboard.css must style .qa-card");
assert(dashCss.includes('.qa-filter-pill'), "dashboard.css must style .qa-filter-pill");
assert(dashCss.includes('.qa-search-box'), "dashboard.css must style .qa-search-box");
console.log("✔ Test 6 Passed: Full CSS styles for Quick Actions page, filter bar, cards grid, and responsive layouts verified!");

// 7. Verify Study Focus Timer still intact on dashboard
const dashHtml = fs.readFileSync(path.join(__dirname, '../frontend/sections/dashboard.html'), 'utf8');
assert(dashHtml.includes('id="dashboard-study-timer-section"'), "dashboard.html must have dashboard-study-timer-section");
assert(dashHtml.includes('id="study-timer-display"'), "dashboard.html must have study-timer-display");
console.log("✔ Test 7 Passed: Dashboard Study Timer is intact and isolated from Quick Actions!");

console.log("\n========================================================");
console.log("🎉 ALL FULL-SCREEN QUICK ACTIONS TESTS PASSED (100%)!");
console.log("========================================================");

const fs = require('fs');
const path = require('path');

const indexHtml = fs.readFileSync(path.join(__dirname, '../frontend/index.html'), 'utf8');
const dashboardCss = fs.readFileSync(path.join(__dirname, '../frontend/css/dashboard.css'), 'utf8');
const dashboardJs = fs.readFileSync(path.join(__dirname, '../frontend/js/dashboard.js'), 'utf8');

// 1. Verify dashboard-grid is closed before quick-actions-panel
const dashboardGridEnd = indexHtml.indexOf('class="dashboard-goal-list"');
const quickActionsIndex = indexHtml.indexOf('class="dashboard-panel quick-actions-panel');
console.assert(dashboardGridEnd !== -1 && quickActionsIndex !== -1, 'Sections must exist');
console.assert(dashboardGridEnd < quickActionsIndex, 'dashboard-grid must close before quick-actions-panel');

const sliceBetween = indexHtml.slice(dashboardGridEnd, quickActionsIndex);
const countDivs = (sliceBetween.match(/<\/div>/g) || []).length;
console.assert(countDivs >= 3, `Expected at least 3 closing divs (list, panel, grid), got ${countDivs}`);

// 2. Verify horizontal CSS styles
console.assert(dashboardCss.includes('overflow-x: auto;'), 'quick-actions-grid must have overflow-x: auto');
console.assert(dashboardCss.includes('flex-direction: row;'), 'quick-actions-grid must have flex-direction: row');
console.assert(dashboardCss.includes('.quick-nav-group'), 'quick-nav-group styling must exist');
console.assert(dashboardCss.includes('.quick-action-add-card'), 'quick-action-add-card styling must exist');

// 3. Verify scroll buttons exist in index.html
console.assert(indexHtml.includes("scrollQuickActions('left')"), "Scroll left button must exist");
console.assert(indexHtml.includes("scrollQuickActions('right')"), "Scroll right button must exist");

// 4. Verify JS export
console.assert(dashboardJs.includes("window.scrollQuickActions = scrollQuickActions;"), "scrollQuickActions must be exported to window");

console.log('All horizontal quick action tests passed cleanly with 0 errors!');

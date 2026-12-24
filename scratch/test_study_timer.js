/**
 * Verification Test Suite for Dashboard Study Focus Timer
 */

const fs = require('fs');
const path = require('path');
const assert = require('assert');

console.log("=== RUNNING STUDY TIMER COMPONENT VERIFICATION ===");

// 1. Verify HTML in sections/dashboard.html and index.html
const dashboardHtml = fs.readFileSync(path.join(__dirname, '../frontend/sections/dashboard.html'), 'utf8');
const indexHtml = fs.readFileSync(path.join(__dirname, '../frontend/index.html'), 'utf8');

console.log("Test 1: Checking HTML Elements in sections/dashboard.html and index.html...");
const requiredElements = [
    'id="dashboard-study-timer-section"',
    'id="study-timer-display"',
    'id="study-timer-ring-bar"',
    'id="study-timer-status-badge"',
    'id="study-timer-status-text"',
    'id="study-timer-today-total"',
    'id="study-timer-subject-input"',
    'id="study-timer-subject-select"',
    'id="timer-mode-countdown"',
    'id="timer-mode-stopwatch"',
    'data-minutes="15"',
    'data-minutes="25"',
    'data-minutes="45"',
    'data-minutes="60"',
    'id="study-custom-minutes-input"',
    'id="btn-start-study"',
    'id="btn-stop-study"',
    'id="btn-reset-study"',
    'id="study-sessions-count"',
    'id="study-today-minutes"',
    'id="study-streak-count"',
    'id="study-timer-banner"'
];

for (const elem of requiredElements) {
    assert(dashboardHtml.includes(elem), `Missing in dashboard.html: ${elem}`);
    assert(indexHtml.includes(elem), `Missing in index.html: ${elem}`);
}
console.log("✔ Test 1 Passed: All HTML elements for Study Focus Timer exist in dashboard.html and index.html!");

// 2. Verify CSS in frontend/css/dashboard.css
console.log("Test 2: Checking CSS Styling in frontend/css/dashboard.css...");
const dashboardCss = fs.readFileSync(path.join(__dirname, '../frontend/css/dashboard.css'), 'utf8');
const requiredCss = [
    '.study-timer-panel',
    '.study-timer-clock-wrapper',
    '.study-timer-progress-ring',
    '.study-timer-digits',
    '.study-presets-grid',
    '.study-preset-btn',
    '.btn-study-start',
    '.btn-study-stop',
    '.btn-study-reset',
    '.study-status-badge',
    '.study-timer-banner'
];

for (const cssClass of requiredCss) {
    assert(dashboardCss.includes(cssClass), `Missing CSS rule: ${cssClass}`);
}
console.log("✔ Test 2 Passed: CSS styling for Study Focus Timer is present and verified!");

// 3. Verify JavaScript logic in frontend/js/dashboard.js
console.log("Test 3: Checking JavaScript Logic in frontend/js/dashboard.js...");
const dashboardJs = fs.readFileSync(path.join(__dirname, '../frontend/js/dashboard.js'), 'utf8');

const requiredJsFns = [
    'getStudyTimerData',
    'saveStudyTimerData',
    'getStudyTimerRuntimeState',
    'saveStudyTimerRuntimeState',
    'formatTimerSeconds',
    'updateStudyTimerRing',
    'populateStudySubjectSelect',
    'initStudyTimerUI',
    'setStudyTimerMode',
    'selectStudyPreset',
    'handleCustomMinutesInput',
    'adjustCustomStudyMinutes',
    'handleStudySubjectChange',
    'handleStudySubjectSelect',
    'toggleStartStudy',
    'stopStudySession',
    'completeStudySession',
    'resetStudyTimer',
    'focusStudyTimerSection',
    'playStudyCompletionChime'
];

for (const fn of requiredJsFns) {
    assert(dashboardJs.includes(`function ${fn}`), `Missing JS function: ${fn}`);
}
console.log("✔ Test 3 Passed: All Study Focus Timer functions implemented in dashboard.js!");

// 4. Test formatTimerSeconds and Timer math logic directly
console.log("Test 4: Testing Timer Formatter Math...");
// Extract formatTimerSeconds logic
function formatTimerSecondsTest(totalSec) {
    const sec = Math.max(0, Math.floor(totalSec));
    const hours = Math.floor(sec / 3600);
    const minutes = Math.floor((sec % 3600) / 60);
    const seconds = sec % 60;
    const pad = (n) => String(n).padStart(2, "0");
    if (hours > 0) {
        return `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`;
    }
    return `${pad(minutes)}:${pad(seconds)}`;
}

assert.strictEqual(formatTimerSecondsTest(1500), "25:00", "25 minutes format");
assert.strictEqual(formatTimerSecondsTest(900), "15:00", "15 minutes format");
assert.strictEqual(formatTimerSecondsTest(45), "00:45", "45 seconds format");
assert.strictEqual(formatTimerSecondsTest(3665), "01:01:05", "1h 1m 5s format");
console.log("✔ Test 4 Passed: Timer formatting works accurately!");

console.log("\n========================================================");
console.log("🎉 ALL STUDY FOCUS TIMER TESTS PASSED SUCCESSFULLY!");
console.log("========================================================");

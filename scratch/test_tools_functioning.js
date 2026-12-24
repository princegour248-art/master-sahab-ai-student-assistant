/**
 * Automated Verification Suite for Academic Tools, Full-Screen Modal Tab Mode, Top Corner Close Buttons,
 * and Tools Renaming.
 */

const fs = require('fs');
const path = require('path');
const assert = require('assert');

console.log("=== STARTING ACADEMIC TOOLS & FULL-SCREEN MODALS VERIFICATION ===");

const indexPath = path.join(__dirname, '../frontend/index.html');
const indexHtml = fs.readFileSync(indexPath, 'utf8').replace(/\r\n/g, '\n');

const sidebarHtml = fs.readFileSync(path.join(__dirname, '../frontend/sections/sidebar.html'), 'utf8').replace(/\r\n/g, '\n');
const quickActionsHtml = fs.readFileSync(path.join(__dirname, '../frontend/sections/quick-actions.html'), 'utf8').replace(/\r\n/g, '\n');
const modalsHtml = fs.readFileSync(path.join(__dirname, '../frontend/sections/modals.html'), 'utf8').replace(/\r\n/g, '\n');
const navJs = fs.readFileSync(path.join(__dirname, '../frontend/js/navigation.js'), 'utf8').replace(/\r\n/g, '\n');
const dashJs = fs.readFileSync(path.join(__dirname, '../frontend/js/dashboard.js'), 'utf8').replace(/\r\n/g, '\n');
const modalsCss = fs.readFileSync(path.join(__dirname, '../frontend/css/modals.css'), 'utf8').replace(/\r\n/g, '\n');

let passCount = 0;
let failCount = 0;

function check(desc, fn) {
    try {
        fn();
        console.log(`  [PASS] ${desc}`);
        passCount++;
    } catch (err) {
        console.error(`  [FAIL] ${desc} -> ${err.message}`);
        failCount++;
    }
}

// -------------------------------------------------------------
// TEST SUITE 1: RENAMING TO "TOOLS"
// -------------------------------------------------------------
console.log("\n--- TEST SUITE 1: Navigation and Page Renaming to 'Tools' ---");

check("Sidebar contains nav item with data-title='Tools' and showPage('tools', this)", () => {
    assert(sidebarHtml.includes('data-title="Tools"'), "data-title='Tools' missing in sidebar.html");
    assert(sidebarHtml.includes("showPage('tools', this)"), "showPage('tools', this) missing in sidebar.html");
    assert(sidebarHtml.includes('<span class="nav-label">Tools</span>'), "nav-label 'Tools' missing in sidebar.html");
    assert(indexHtml.includes('data-title="Tools"'), "data-title='Tools' missing in index.html");
});

check("Tools page section has id='tools-page' and '⚡ Academic Tools' title", () => {
    assert(quickActionsHtml.includes('id="tools-page"'), "id='tools-page' missing in quick-actions.html");
    assert(quickActionsHtml.includes("⚡ Academic Tools"), "'⚡ Academic Tools' title missing in quick-actions.html");
    assert(quickActionsHtml.includes("Search academic tools..."), "'Search academic tools...' placeholder missing");
    assert(indexHtml.includes('id="tools-page"'), "id='tools-page' missing in index.html");
});

check("navigation.js handles 'tools' and 'quick-actions' alias correctly", () => {
    assert(navJs.includes('if (pageId === "quick-actions") {\n        pageId = "tools";\n    }'), "quick-actions mapping missing in navigation.js");
    assert(navJs.includes('pageId === "tools"'), "tools page check missing in navigation.js");
    assert(navJs.includes('document.querySelector(`.nav-item[data-title="Tools"]`)'), "Tools nav item selector missing in navigation.js");
});

// -------------------------------------------------------------
// TEST SUITE 2: TOP-CORNER CLOSE BUTTONS & FULLSCREEN MODALS
// -------------------------------------------------------------
console.log("\n--- TEST SUITE 2: Top Corner Close Buttons & Full-Screen Dialogs ---");

check("modals.css defines .fullscreen-tool-dialog and .top-corner-close", () => {
    assert(modalsCss.includes(".modal-content.fullscreen-tool-dialog"), ".fullscreen-tool-dialog missing in modals.css");
    assert(modalsCss.includes("width: min(1160px, 96vw)"), "Full screen width missing in modals.css");
    assert(modalsCss.includes("height: 92vh"), "Full screen height missing in modals.css");
    assert(modalsCss.includes(".dialog-close-btn.top-corner-close"), ".top-corner-close missing in modals.css");
    assert(modalsCss.includes("width: 38px"), "38px width missing in top-corner-close");
});

const tools = [
    { id: "timetable-modal", name: "Timetable Creator", closeBtn: "closeTimetableModal()" },
    { id: "flashcard-modal", name: "Flashcard Studio", closeBtn: "closeFlashcardModal()" },
    { id: "research-paper-modal", name: "Research Paper Writer", closeBtn: "closeResearchPaperModal()" },
    { id: "quiz-modal", name: "Instant Exam Quiz", closeBtn: "closeQuizModal()" },
    { id: "formula-modal", name: "Formula Cheat Sheet", closeBtn: "closeFormulaModal()" },
    { id: "concept-modal", name: "Deep Concept Explainer", closeBtn: "closeConceptModal()" }
];

tools.forEach(t => {
    check(`${t.name} (#${t.id}) has .fullscreen-tool-dialog and .top-corner-close in modals.html & index.html`, () => {
        assert(modalsHtml.includes(`id="${t.id}"`), `id="${t.id}" not found in modals.html`);
        assert(indexHtml.includes(`id="${t.id}"`), `id="${t.id}" not found in index.html`);
        
        // Extract section from modals.html for this modal
        const idIdx = modalsHtml.indexOf(`id="${t.id}"`);
        const block = modalsHtml.substring(idIdx, idIdx + 3000);
        
        assert(block.includes("fullscreen-tool-dialog"), `fullscreen-tool-dialog missing in #${t.id}`);
        assert(block.includes("top-corner-close"), `top-corner-close missing in #${t.id}`);
        assert(block.includes(t.closeBtn), `${t.closeBtn} handler missing in #${t.id}`);
    });
});

// -------------------------------------------------------------
// TEST SUITE 3: JAVASCRIPT LOGIC & ENGINE EXECUTION
// -------------------------------------------------------------
console.log("\n--- TEST SUITE 3: Functioning Engines in dashboard.js ---");

// Set up minimal DOM mock
const fakeElements = {};
function createFakeElem(id) {
    return {
        id,
        value: "",
        textContent: "",
        innerHTML: "",
        style: {},
        classList: {
            classes: new Set(),
            add(c) { this.classes.add(c); },
            remove(c) { this.classes.delete(c); },
            contains(c) { return this.classes.has(c); }
        },
        querySelectorAll(sel) {
            return [];
        },
        querySelector(sel) {
            return null;
        },
        scrollIntoView() {},
        focus() {}
    };
}

global.document = {
    getElementById(id) {
        if (!fakeElements[id]) fakeElements[id] = createFakeElem(id);
        return fakeElements[id];
    },
    querySelectorAll(sel) {
        return [];
    },
    querySelector(sel) {
        return null;
    }
};

global.window = global;
global.window.scrollTo = () => {};
global.Blob = class Blob { constructor(data) { this.data = data; } };
global.URL = { createObjectURL: () => "blob:fake-url", revokeObjectURL: () => {} };
global.localStorage = {
    _data: {},
    getItem(k) { return this._data[k] || null; },
    setItem(k, v) { this._data[k] = String(v); },
    removeItem(k) { delete this._data[k]; }
};

// Evaluate dashboard.js
eval(dashJs);

check("Timetable Generator executes and populates structured slots & weekly matrix", () => {
    assert(typeof global.handleGenerateTimetable === "function", "handleGenerateTimetable is a function");
    assert(typeof global.showTimetableConfig === "function", "showTimetableConfig is a function");
    assert(typeof global.copyTimetable === "function", "copyTimetable is a function");
    assert(typeof global.downloadTimetable === "function", "downloadTimetable is a function");
    assert(typeof global.discussTimetableInChat === "function", "discussTimetableInChat is a function");

    document.getElementById("timetable-exam-name").value = "JEE Advanced";
    document.getElementById("timetable-subjects").value = "Physics, Chemistry, Mathematics";
    document.getElementById("timetable-daily-hours").value = "6+ hours";
    document.getElementById("timetable-routine-style").value = "Early morning deep work slots";

    global.handleGenerateTimetable({ preventDefault: () => {} });

    assert(global.currentTimetableData !== null, "currentTimetableData is populated");
    assert(global.currentTimetableData.exam === "JEE Advanced", "Timetable exam matches input");
    assert(global.currentTimetableData.slots.length >= 4, "Timetable generates at least 4 slots");
    assert(global.currentTimetableData.weeklyDays.length === 7, "Timetable generates 7-day schedule");
    assert(global.currentTimetableData.fullMarkdown.includes("## 📅 Daily Routine Slots"), "Markdown routine included");

    const viewerPanel = document.getElementById("timetable-viewer-panel");
    const configPanel = document.getElementById("timetable-config-panel");
    assert(viewerPanel.style.display === "flex", "Viewer panel displays");
    assert(configPanel.style.display === "none", "Config panel hides");
});

check("Instant Exam Quiz generates questions and manages quiz state", () => {
    assert(typeof global.handleGenerateQuiz === "function", "handleGenerateQuiz is a function");
    assert(typeof global.selectQuizOption === "function", "selectQuizOption is a function");
    assert(typeof global.nextQuizQuestion === "function", "nextQuizQuestion is a function");
    assert(typeof global.retakeQuiz === "function", "retakeQuiz is a function");
    assert(typeof global.discussQuizInChat === "function", "discussQuizInChat is a function");

    document.getElementById("quiz-topic-input").value = "Physics: Wave Optics";
    document.getElementById("quiz-count").value = "5 Questions";
    document.getElementById("quiz-difficulty").value = "Standard / Medium";

    global.handleGenerateQuiz({ preventDefault: () => {} });

    assert(global.activeQuizState !== null, "activeQuizState is initialized");
    assert(global.activeQuizState.questions.length === 5, "5 questions generated");
    assert(global.activeQuizState.questions[0].options.length === 4, "4 MCQ options per question");
    assert(typeof global.activeQuizState.questions[0].correct === "number", "correct answer index provided");
    assert(global.activeQuizState.questions[0].explanation.length > 10, "detailed explanation provided");
});

check("Formula Cheat Sheet generates equations, variable tables & mnemonics", () => {
    assert(typeof global.handleGenerateFormula === "function", "handleGenerateFormula is a function");
    assert(typeof global.showFormulaConfig === "function", "showFormulaConfig is a function");
    assert(typeof global.copyFormulaSheet === "function", "copyFormulaSheet is a function");
    assert(typeof global.downloadFormulaSheet === "function", "downloadFormulaSheet is a function");
    assert(typeof global.discussFormulaInChat === "function", "discussFormulaInChat is a function");

    document.getElementById("formula-topic-input").value = "Thermodynamics";
    document.getElementById("formula-scope").value = "Core High-Yield Formulas";

    global.handleGenerateFormula({ preventDefault: () => {} });

    assert(global.currentFormulaData !== null, "currentFormulaData is populated");
    assert(global.currentFormulaData.formulas.length >= 4, "At least 4 formula cards generated");
    assert(global.currentFormulaData.formulas[0].equation.length > 5, "Equation formula generated");
    assert(global.currentFormulaData.formulas[0].variables.length >= 1, "Variables table included");
    assert(global.currentFormulaData.formulas[0].trap.length > 5, "Exam trap included");
    assert(global.currentFormulaData.formulas[0].mnemonic.length > 5, "Mnemonic included");
});

check("Deep Concept Explainer generates analogy, first-principles and checklist", () => {
    assert(typeof global.handleGenerateConcept === "function", "handleGenerateConcept is a function");
    assert(typeof global.showConceptConfig === "function", "showConceptConfig is a function");
    assert(typeof global.copyConceptExplanation === "function", "copyConceptExplanation is a function");
    assert(typeof global.downloadConceptExplanation === "function", "downloadConceptExplanation is a function");
    assert(typeof global.discussConceptInChat === "function", "discussConceptInChat is a function");

    document.getElementById("concept-topic-input").value = "Photoelectric Effect";
    document.getElementById("concept-approach").value = "Intuitive Real-World Analogy";

    global.handleGenerateConcept({ preventDefault: () => {} });

    assert(global.currentConceptData !== null, "currentConceptData is populated");
    assert(global.currentConceptData.fullMarkdown.includes("## 1. 💡 The Big Picture"), "Big Picture section included");
    assert(global.currentConceptData.fullMarkdown.includes("## 2. 🔬 First-Principles"), "First principles included");
    assert(global.currentConceptData.fullMarkdown.includes("## 3. ⚠️ Common Misconception"), "Misconceptions included");
    assert(global.currentConceptData.fullMarkdown.includes("## 4. 📋 Exam Checklist"), "Exam checklist included");
});

// -------------------------------------------------------------
// SUMMARY
// -------------------------------------------------------------
console.log("\n=======================================================");
console.log(`TOTAL CHECKS: ${passCount + failCount}`);
console.log(`PASSED: ${passCount}`);
console.log(`FAILED: ${failCount}`);
console.log("=======================================================");

if (failCount > 0) {
    process.exit(1);
} else {
    console.log("ALL TESTS PASSED WITH 100% SUCCESS!");
}

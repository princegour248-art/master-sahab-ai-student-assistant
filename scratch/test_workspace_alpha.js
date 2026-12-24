/**
 * Automated Verification Test for Assignment Dialogue Box & Subject Popups
 * File: scratch/test_workspace_alpha.js
 */

const fs = require('fs');
const path = require('path');
const assert = require('assert');

console.log("=== RUNNING ASSIGNMENT MODAL & SUBJECT DIALOGUE TESTS ===");

const indexHtmlPath = path.join(__dirname, '../frontend/index.html');
const assignmentsJsPath = path.join(__dirname, '../frontend/js/assignments.js');
const assignmentsCssPath = path.join(__dirname, '../frontend/css/assignments.css');
const modalsCssPath = path.join(__dirname, '../frontend/css/modals.css');
const backendMainPath = path.join(__dirname, '../backend/main.py');
const subjectsJsPath = path.join(__dirname, '../frontend/js/subjects.js');

// 1. Verify index.html content
console.log("Test 1: Verifying index.html content...");
const indexHtml = fs.readFileSync(indexHtmlPath, 'utf8');

// The on-page pre-appearing box should NOT be present on the page
assert(!indexHtml.includes('id="workspace-add-assignment-panel"'), "Error: #workspace-add-assignment-panel should be removed from page!");

// The Add Assignment button should open the assignment modal
assert(indexHtml.includes('openAssignmentModal()'), "Missing openAssignmentModal() trigger in index.html");

// Modal must contain all requested interactive elements
assert(indexHtml.includes('id="assignment-modal"'), "Missing #assignment-modal in index.html");
assert(indexHtml.includes('id="modal-assign-subject-pills"'), "Missing #modal-assign-subject-pills in index.html");
assert(indexHtml.includes('openModalSelectedSubjectInDialogueBox'), "Missing openModalSelectedSubjectInDialogueBox trigger in index.html");
assert(indexHtml.includes('id="assignment-title-input"'), "Missing #assignment-title-input in index.html");
assert(indexHtml.includes('id="assignment-type-select"'), "Missing #assignment-type-select in index.html");
assert(indexHtml.includes('id="assignment-questions-input"'), "Missing #assignment-questions-input in index.html");
assert(indexHtml.includes('id="assign-file-dropzone"'), "Missing #assign-file-dropzone in index.html");
assert(indexHtml.includes('id="assignment-file-input"'), "Missing #assignment-file-input in index.html");
assert(indexHtml.includes('id="assignment-attached-files-list"'), "Missing #assignment-attached-files-list in index.html");
assert(indexHtml.includes('id="assignment-do-alpha-btn"'), "Missing #assignment-do-alpha-btn in index.html");
assert(indexHtml.includes('handleModalDoWithAlpha()'), "Missing handleModalDoWithAlpha() trigger in index.html");

// Check Dialogue Box modals
assert(indexHtml.includes('id="alpha-workspace-solution-modal"'), "Missing #alpha-workspace-solution-modal in index.html");
assert(indexHtml.includes('id="subject-details-modal"'), "Missing #subject-details-modal in index.html");
assert(indexHtml.includes('id="alpha-sol-context-ribbon"'), "Missing #alpha-sol-context-ribbon in index.html");
assert(indexHtml.includes('id="alpha-sol-output-container"'), "Missing #alpha-sol-output-container in index.html");
assert(indexHtml.includes('onclick="copyAlphaWorkspaceSolution()"'), "Missing copy button in index.html");
assert(indexHtml.includes('onclick="saveSolutionToAssignmentNotes()"'), "Missing save notes button in index.html");

console.log("✔ Test 1 Passed: On-page pre-appearing box removed; all interactive features live in dialogue box modal!");

// 2. Verify backend endpoint
console.log("Test 2: Verifying backend /workspace/solve endpoint...");
const backendMain = fs.readFileSync(backendMainPath, 'utf8');
assert(backendMain.includes('@app.post("/workspace/solve")'), "Missing @app.post('/workspace/solve') in backend/main.py");
assert(backendMain.includes('detect_language'), "Missing detect_language call in backend/main.py");
console.log("✔ Test 2 Passed: Backend has /workspace/solve route!");

// 3. Verify CSS rules exist
console.log("Test 3: Verifying CSS stylesheets...");
const assignCss = fs.readFileSync(assignmentsCssPath, 'utf8');
const modalsCss = fs.readFileSync(modalsCssPath, 'utf8');

assert(assignCss.includes('.assign-file-dropzone'), "Missing .assign-file-dropzone in assignments.css");
assert(assignCss.includes('.modal-sub-pill'), "Missing .modal-sub-pill in assignments.css");
assert(assignCss.includes('.clickable-subject-btn'), "Missing .clickable-subject-btn in assignments.css");
assert(assignCss.includes('.subject-pop-icon'), "Missing .subject-pop-icon in assignments.css");
assert(assignCss.includes('.btn-modal-do-alpha'), "Missing .btn-modal-do-alpha in assignments.css");

assert(modalsCss.includes('.alpha-solution-dialog-content'), "Missing .alpha-solution-dialog-content in modals.css");
assert(modalsCss.includes('.sol-step-card'), "Missing .sol-step-card in modals.css");
assert(modalsCss.includes('.sol-formula-vault-card'), "Missing .sol-formula-vault-card in modals.css");
assert(modalsCss.includes('.alpha-sol-followup-bar'), "Missing .alpha-sol-followup-bar in modals.css");
console.log("✔ Test 3 Passed: All required CSS styling rules verified!");

// 4. Test client-side solution generation logic and subject dialogue handler
console.log("Test 4: Verifying client-side academic solution & subject dialogue logic...");
const assignmentsJs = fs.readFileSync(assignmentsJsPath, 'utf8');
const subjectsJs = fs.readFileSync(subjectsJsPath, 'utf8');

const mockData = {
    subjects: [
        { id: "sub_1", name: "Physics", icon: "🔬", topics: [], materials: [] }
    ],
    assignments: []
};

let capturedSubjectDetailsId = null;

const sandbox = {
    window: {},
    document: {
        getElementById: (id) => {
            if (id === 'assignment-edit-id') return { value: '' };
            if (id === 'assignment-title-input') return { value: 'Electromagnetism Lab' };
            if (id === 'assignment-type-select') return { value: 'Homework' };
            if (id === 'assignment-questions-input') return { value: 'Derive Maxwell equations for free space' };
            if (id === 'assignment-due-date-input') return { value: '2026-10-15' };
            if (id === 'assignment-priority-select') return { value: 'high' };
            if (id === 'assignment-notes-input') return { value: '' };
            if (id === 'assignment-progress-slider') return { value: '0' };
            if (id === 'assignment-custom-subject-input') return { value: '' };
            if (id === 'assignment-subject-select') return { value: 'Physics', innerHTML: '' };
            if (id === 'modal-assign-subject-pills') return { innerHTML: '' };
            if (id === 'assignment-attached-files-list') return { innerHTML: '', style: {} };
            if (id === 'assign-file-dropzone') return { addEventListener: () => {}, classList: { add: () => {}, remove: () => {} } };
            if (id === 'alpha-workspace-solution-modal') return { classList: { add: () => {} } };
            if (id === 'subject-details-modal') return { classList: { add: () => {} }, style: {} };
            return { innerHTML: '', textContent: '', classList: { add: () => {}, remove: () => {} }, style: {} };
        },
        addEventListener: () => {},
        body: { style: {} }
    },
    escapeSubjectHTML: (str) => str,
    getSubjectIconSVG: (name, icon, size) => `<svg width="${size}"></svg>`,
    getMasterData: () => mockData,
    saveMasterData: (newData) => { Object.assign(mockData, newData); },
    showToast: () => {},
    setTimeout: (fn) => fn(),
    API_URL: "http://127.0.0.1:8000"
};

const vm = require('vm');
vm.createContext(sandbox);

// Run subjects.js in sandbox
sandbox.calculateSubjectProgress = () => 0;
vm.runInContext(subjectsJs, sandbox);

// Spy on openSubjectDetails
sandbox.openSubjectDetails = (id) => { capturedSubjectDetailsId = id; };

// Test openSubjectDetail by subject name (existing)
sandbox.window.openSubjectDetail("Physics");
assert(capturedSubjectDetailsId === "sub_1", "openSubjectDetail failed to match existing subject by name");
console.log("✔ openSubjectDetail successfully opened existing subject 'Physics' in dialogue box!");

// Test openSubjectDetail with new/custom subject (auto-provision)
sandbox.window.openSubjectDetail("Organic Chemistry");
assert(mockData.subjects.some(s => s.name === "Organic Chemistry"), "openSubjectDetail failed to auto-provision custom subject");
assert(capturedSubjectDetailsId, "openSubjectDetail failed to open dialogue box for auto-provisioned subject");
console.log("✔ openSubjectDetail successfully auto-provisioned and opened new subject 'Organic Chemistry' in dialogue box!");

// Run assignments.js in sandbox
vm.runInContext(assignmentsJs, sandbox);

// Verify modal controls exist on window
assert(typeof sandbox.window.openAssignmentModal === 'function', "Missing openAssignmentModal on window");
assert(typeof sandbox.window.handleSaveAssignment === 'function', "Missing handleSaveAssignment on window");
assert(typeof sandbox.window.handleModalDoWithAlpha === 'function', "Missing handleModalDoWithAlpha on window");
assert(typeof sandbox.window.openModalSelectedSubjectInDialogueBox === 'function', "Missing openModalSelectedSubjectInDialogueBox on window");
assert(typeof sandbox.window.selectModalSubject === 'function', "Missing selectModalSubject on window");
assert(typeof sandbox.window.renderModalSubjectPills === 'function', "Missing renderModalSubjectPills on window");

// Save an assignment via handleSaveAssignment
const savedId = sandbox.window.handleSaveAssignment();
assert(savedId, "handleSaveAssignment failed to return saved ID");
assert(mockData.assignments.some(a => a.id === savedId), "Saved assignment not found in master data");
console.log("✔ handleSaveAssignment saved new assignment to workspace data!");

// Test Topic Management & Suggestions
assert(typeof sandbox.window.renderModalTopicSuggestions === 'function', "Missing renderModalTopicSuggestions on window");
assert(typeof sandbox.window.selectModalTopicSuggestion === 'function', "Missing selectModalTopicSuggestion on window");
assert(typeof sandbox.window.addCustomTopicToSubjectFromInput === 'function', "Missing addCustomTopicToSubjectFromInput on window");

// Test addCustomTopicToSubjectFromInput
sandbox.window.addCustomTopicToSubjectFromInput();
const physSub = mockData.subjects.find(s => s.name === "Physics");
assert(physSub && physSub.topics.some(t => (t.name || t) === 'Electromagnetism Lab'), "Custom topic was not added to Physics subject topics list");
console.log("✔ addCustomTopicToSubjectFromInput successfully registered topic into subject topics list!");

// Test English solution generation
const samplePhysics = {
    id: "test_1",
    subject: "Physics",
    title: "Newton's Second Law & Friction Incline",
    question: "Calculate the acceleration of a 5kg block on a 30 degree incline with friction coefficient 0.2",
    attachments: [{ name: "Physics_Incline_Lab.pdf", type: "pdf", size: "1.2 MB" }]
};

const solEnglish = sandbox.window.generateWorkspaceAcademicSolution ? sandbox.window.generateWorkspaceAcademicSolution(samplePhysics) : null;
assert(solEnglish, "generateWorkspaceAcademicSolution failed to produce output");
assert(solEnglish.executiveAnswer, "Missing executiveAnswer in solution");
assert(Array.isArray(solEnglish.steps) && solEnglish.steps.length >= 3, "Missing steps in solution");
assert(Array.isArray(solEnglish.formulas) && solEnglish.formulas.length >= 1, "Missing formulas in solution");

console.log("✔ English Physics Solution Verified: " + solEnglish.steps.length + " steps generated.");

console.log("\n========================================================");
console.log("🎉 ALL TESTS PASSED SUCCESSFULLY (100%)!");
console.log("Add Assignment only appears on button click,");
console.log("All interactive controls, uploads & Do With Alpha verified!");
console.log("========================================================");

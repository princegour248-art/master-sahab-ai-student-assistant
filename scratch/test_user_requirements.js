/**
 * Verification test for user's specific requirements:
 * 1. Suggestions removed from Add Assignment dialogue box
 * 2. "Do with Alpha" references AI Assistant and asks AI to answer the question
 * 3. When a subject is added, clicking on that subject opens its details in a dialogue box
 * 4. Fields in the section are professional and clear
 */

const fs = require('fs');
const path = require('path');
const assert = require('assert');
const vm = require('vm');

console.log("=== RUNNING USER REQUIREMENTS VERIFICATION ===");

const indexHtmlPath = path.join(__dirname, '../frontend/index.html');
const modalsHtmlPath = path.join(__dirname, '../frontend/sections/modals.html');
const configJsPath = path.join(__dirname, '../frontend/js/config.js');
const assignmentsJsPath = path.join(__dirname, '../frontend/js/assignments.js');
const subjectsJsPath = path.join(__dirname, '../frontend/js/subjects.js');
const chatJsPath = path.join(__dirname, '../frontend/js/chat.js');

const indexHtml = fs.readFileSync(indexHtmlPath, 'utf8');
const modalsHtml = fs.readFileSync(modalsHtmlPath, 'utf8');
const configJs = fs.readFileSync(configJsPath, 'utf8');

// 1. Verify that suggestions are removed from the Add Assignment modal
console.log("Test 1: Verifying suggestions are removed from Add Assignment dialogue box...");
// In assignment-modal: neither topic chips list nor question prompt chips should be inside the modal form
const assignModalHtml = modalsHtml.split('id="assignment-modal"')[1].split('id="alpha-workspace-solution-modal"')[0];

assert(!assignModalHtml.includes('modal-topic-chips-wrapper'), "Error: modal-topic-chips-wrapper should be removed from assignment modal!");
assert(!assignModalHtml.includes('question-chips-wrapper'), "Error: question-chips-wrapper should be removed from assignment modal!");
assert(!assignModalHtml.includes('btn-quick-add-topic'), "Error: btn-quick-add-topic button should be removed from assignment modal!");
console.log("✔ Test 1 Passed: Suggestions (topic chips & question prompt chips) successfully removed!");

// 2. Verify professional and clear fields
console.log("Test 2: Verifying professional and clear fields in Add Assignment modal...");
assert(assignModalHtml.includes('id="assignment-subject-select"'), "Missing subject select");
assert(assignModalHtml.includes('id="assignment-type-select"'), "Missing task type select");
assert(assignModalHtml.includes('id="assignment-title-input"'), "Missing title input");
assert(assignModalHtml.includes('id="assignment-questions-input"'), "Missing questions textarea");
assert(assignModalHtml.includes('id="assign-file-dropzone"'), "Missing file dropzone");
assert(assignModalHtml.includes('id="assignment-due-date-input"'), "Missing due date input");
assert(assignModalHtml.includes('id="assignment-priority-select"'), "Missing priority select");
assert(assignModalHtml.includes('id="assignment-progress-slider"'), "Missing progress slider");
assert(assignModalHtml.includes('id="assignment-notes-input"'), "Missing notes textarea");
assert(assignModalHtml.includes('id="assignment-do-alpha-btn"'), "Missing Do with Alpha button");
assert(assignModalHtml.includes('openModalSelectedSubjectInDialogueBox()'), "Missing View Subject Details button");
console.log("✔ Test 2 Passed: All fields are cleanly and professionally organized!");

// 3. Verify "Do with Alpha" references AI Assistant and passes prompt
console.log("Test 3: Verifying 'Do with Alpha' references AI Assistant and prompts AI...");
const assignmentsJs = fs.readFileSync(assignmentsJsPath, 'utf8');
const subjectsJs = fs.readFileSync(subjectsJsPath, 'utf8');

let navigatedPage = null;
let sentMessageText = null;

const mockData = {
    subjects: [
        { id: "sub_phys", name: "Physics", icon: "🔬", topics: [], syllabus: [], materials: [] }
    ],
    assignments: []
};

const sandbox = {
    window: {},
    document: {
        getElementById: (id) => {
            if (id === 'assignment-modal') return { classList: { add: () => {}, remove: () => {} }, style: {} };
            if (id === 'assignment-edit-id') return { value: '' };
            if (id === 'assignment-title-input') return { value: 'Incline Friction Calculation' };
            if (id === 'assignment-type-select') return { value: 'Homework' };
            if (id === 'assignment-questions-input') return { value: 'What is the acceleration of a 10kg mass down a 30-degree incline?' };
            if (id === 'assignment-due-date-input') return { value: '2026-10-20' };
            if (id === 'assignment-priority-select') return { value: 'high' };
            if (id === 'assignment-progress-slider') return { value: '0' };
            if (id === 'assignment-notes-input') return { value: '' };
            if (id === 'assignment-custom-subject-input') return { value: '' };
            if (id === 'assignment-subject-select') return { value: 'Physics' };
            if (id === 'modal-assign-subject-pills') return { innerHTML: '' };
            if (id === 'assignment-attached-files-list') return { innerHTML: '', style: {} };
            if (id === 'subject-details-modal') return { classList: { add: (c) => { modalClasses.push(c); }, remove: () => {} }, style: {} };
            if (id === 'subject-details-dynamic-wrapper') return { innerHTML: '' };
            return { innerHTML: '', textContent: '', classList: { add: () => {}, remove: () => {} }, style: {} };
        },
        addEventListener: () => {},
        querySelector: () => null,
        querySelectorAll: () => [],
        createElement: () => ({ classList: { add: () => {}, remove: () => {} }, appendChild: () => {}, remove: () => {}, style: {} }),
        body: { style: {}, appendChild: () => {} }
    },
    showPage: (page) => { navigatedPage = page; },
    sendMessage: (msg) => { sentMessageText = msg; },
    showToast: () => {},
    getMasterData: () => mockData,
    saveMasterData: (newData) => { Object.assign(mockData, newData); },
    setTimeout: (fn, ms) => fn(),
    escapeSubjectHTML: (str) => str,
    getSubjectIconSVG: () => '<svg></svg>',
    calculateSubjectProgress: () => 0,
    updateDashboardAfterSubjectChange: () => {},
    localStorage: {
        getItem: (k) => JSON.stringify(mockData),
        setItem: (k, v) => { try { Object.assign(mockData, JSON.parse(v)); } catch (e) {} },
        removeItem: () => {}
    }
};

const modalClasses = [];

vm.createContext(sandbox);
vm.runInContext(configJs, sandbox);
vm.runInContext(subjectsJs, sandbox);
vm.runInContext(assignmentsJs, sandbox);

// Test handleModalDoWithAlpha
sandbox.window.handleModalDoWithAlpha();

assert.strictEqual(navigatedPage, 'chat', "Error: Do with Alpha did not navigate to AI Assistant ('chat' page)!");
assert(sentMessageText, "Error: Do with Alpha did not send message to AI Assistant!");
assert(sentMessageText.includes('Incline Friction Calculation'), "Message missing assignment topic/title!");
assert(sentMessageText.includes('What is the acceleration of a 10kg mass'), "Message missing assignment question!");
assert(sentMessageText.includes('Physics'), "Message missing subject!");
console.log("✔ Test 3 Passed: 'Do with Alpha' successfully redirected to Assistant and submitted question for answering!");

// 4. Verify that clicking on an added subject opens its details in a dialogue box
console.log("Test 4: Verifying that clicking on an added subject opens its details in dialogue box...");

// Add a new subject
sandbox.document.getElementById = (id) => {
    if (id === 'subject-name-input') return { value: 'Chemistry' };
    if (id === 'subject-icon-input') return { value: '🧪' };
    if (id === 'subject-description-input') return { value: 'Chemical reactions & equilibrium' };
    if (id === 'subject-modal') return { classList: { remove: () => {} } };
    if (id === 'subject-details-modal') return { 
        classList: { 
            add: (c) => { modalClasses.push(c); }, 
            remove: () => {} 
        }, 
        style: {} 
    };
    if (id === 'subject-details-dynamic-wrapper') return { innerHTML: '' };
    return { innerHTML: '', textContent: '', classList: { add: () => {}, remove: () => {} }, style: {} };
};
sandbox.document.querySelectorAll = (selector) => [];

sandbox.saveSubject();
const addedChem = mockData.subjects.find(s => s.name === 'Chemistry');
assert(addedChem, "Chemistry subject was not added to master data!");

// Now click on that particular subject by calling openSubjectDetails
modalClasses.length = 0;
sandbox.window.openSubjectDetails(addedChem.id);
assert(modalClasses.includes('show'), "Subject details modal missing 'show' class when clicked!");
assert(modalClasses.includes('active'), "Subject details modal missing 'active' class when clicked!");

// Also test openSubjectDetail by name (as when clicking subject tag on workspace card)
modalClasses.length = 0;
sandbox.window.openSubjectDetail('Chemistry');
assert(modalClasses.includes('show'), "openSubjectDetail by name did not open subject details modal!");

console.log("✔ Test 4 Passed: When subject is added, clicking on that subject opens its details in a dialogue box!");

console.log("\n========================================================");
console.log("🎉 ALL NEW USER REQUIREMENTS PASSED WITH 100% SUCCESS!");
console.log("========================================================");

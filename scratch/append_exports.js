const fs = require('fs');
const path = require('path');

const file = path.join(__dirname, '../frontend/js/dashboard.js');
const content = fs.readFileSync(file, 'utf8');

const extra = `

// Academic Tools & Modals Global Window Bindings
window.openTimetableModal = openTimetableModal;
window.closeTimetableModal = closeTimetableModal;
window.showTimetableConfig = showTimetableConfig;
window.selectTimetablePill = selectTimetablePill;
window.handleGenerateTimetable = handleGenerateTimetable;
window.copyTimetable = copyTimetable;
window.downloadTimetable = downloadTimetable;
window.discussTimetableInChat = discussTimetableInChat;

window.openQuizModal = openQuizModal;
window.closeQuizModal = closeQuizModal;
window.showQuizConfig = showQuizConfig;
window.handleGenerateQuiz = handleGenerateQuiz;
window.selectQuizOption = selectQuizOption;
window.nextQuizQuestion = nextQuizQuestion;
window.retakeQuiz = retakeQuiz;
window.discussQuizInChat = discussQuizInChat;

window.openFormulaModal = openFormulaModal;
window.closeFormulaModal = closeFormulaModal;
window.showFormulaConfig = showFormulaConfig;
window.handleGenerateFormula = handleGenerateFormula;
window.copyFormulaSheet = copyFormulaSheet;
window.downloadFormulaSheet = downloadFormulaSheet;
window.discussFormulaInChat = discussFormulaInChat;

window.openConceptModal = openConceptModal;
window.closeConceptModal = closeConceptModal;
window.showConceptConfig = showConceptConfig;
window.handleGenerateConcept = handleGenerateConcept;
window.copyConceptExplanation = copyConceptExplanation;
window.downloadConceptExplanation = downloadConceptExplanation;
window.discussConceptInChat = discussConceptInChat;

window.filterToolsPage = filterQuickActionsPage;
window.handleToolSearch = handleQuickActionSearch;
`;

fs.writeFileSync(file, content.trimEnd() + extra, 'utf8');
console.log('Successfully appended window exports!');

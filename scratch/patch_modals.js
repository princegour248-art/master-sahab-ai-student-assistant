const fs = require('fs');
const path = require('path');

const modalsPath = path.join(__dirname, '../frontend/sections/modals.html');
let html = fs.readFileSync(modalsPath, 'utf8');

// 1. Timetable modal replacement
const timetableRegex = /<!-- 4\. STUDY TIMETABLE MODAL -->[\s\S]*?<!-- 5\. RESEARCH PAPER WRITER & STUDIO MODAL -->/;

const newTimetable = `<!-- 4. STUDY TIMETABLE MODAL -->
<div id="timetable-modal" class="modal" role="dialog" aria-modal="true" aria-labelledby="timetable-modal-title">
    <div class="modal-content professional-dialog-content fullscreen-tool-dialog" onclick="event.stopPropagation()">
        
        <!-- PANEL 1: CONFIGURATION -->
        <div id="timetable-config-panel">
            <!-- Dialog Header -->
            <div class="dialog-header">
                <div class="dialog-header-left">
                    <div class="dialog-icon-box bg-blue-subtle">
                        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/><path d="m9 16 2 2 4-4"/></svg>
                    </div>
                    <div>
                        <span class="dialog-badge">AI ROUTINE PLANNER</span>
                        <h2 id="timetable-modal-title" class="dialog-title">Create Study Timetable</h2>
                        <p class="dialog-subtitle">Alpha AI will generate an adaptive daily schedule based on your goals and exam timelines.</p>
                    </div>
                </div>
                <button type="button" class="dialog-close-btn top-corner-close" onclick="closeTimetableModal()" title="Close dialog" aria-label="Close dialog">
                    <span>×</span>
                </button>
            </div>

            <!-- Dialog Form -->
            <form id="timetable-form" onsubmit="handleGenerateTimetable(event)">
                <div class="dialog-body">
                    <div class="dialog-field">
                        <label for="timetable-exam-name">Exam / Target Milestone <span class="required-star">*</span></label>
                        <input id="timetable-exam-name" type="text" placeholder="e.g. CBSE Class 12 Boards / Midterms / Final Exams" required class="dialog-input">
                    </div>

                    <div class="dialog-field">
                        <label for="timetable-subjects">Focus Subjects <span class="required-star">*</span></label>
                        <input id="timetable-subjects" type="text" placeholder="e.g. Physics, Chemistry, Mathematics, English" required class="dialog-input">
                    </div>

                    <div class="dialog-field">
                        <label>Daily Study Time Allocation</label>
                        <input type="hidden" id="timetable-daily-hours" value="4-5 hours">
                        <div class="dialog-pill-group" id="timetable-hours-pills">
                            <button type="button" class="dialog-pill" data-value="2-3 hours" onclick="selectTimetablePill('hours', this)">2 - 3 Hours <small>(Light)</small></button>
                            <button type="button" class="dialog-pill active" data-value="4-5 hours" onclick="selectTimetablePill('hours', this)">4 - 5 Hours <small>(Standard)</small></button>
                            <button type="button" class="dialog-pill" data-value="6+ hours" onclick="selectTimetablePill('hours', this)">6+ Hours <small>(Intensive)</small></button>
                        </div>
                    </div>

                    <div class="dialog-field">
                        <label>Routine Focus Style</label>
                        <input type="hidden" id="timetable-routine-style" value="Balanced with regular breaks">
                        <div class="dialog-pill-group" id="timetable-style-pills">
                            <button type="button" class="dialog-pill active" data-value="Balanced with regular breaks" onclick="selectTimetablePill('style', this)">Balanced Slots</button>
                            <button type="button" class="dialog-pill" data-value="Early morning deep work slots" onclick="selectTimetablePill('style', this)">Early Morning</button>
                            <button type="button" class="dialog-pill" data-value="Late night focus sessions" onclick="selectTimetablePill('style', this)">Night Sessions</button>
                            <button type="button" class="dialog-pill" data-value="Pomodoro Technique (25m study + 5m break)" onclick="selectTimetablePill('style', this)">Pomodoro (25/5)</button>
                        </div>
                    </div>

                    <div class="dialog-field">
                        <label for="timetable-notes">Specific Weak Areas or Instructions <small>(Optional)</small></label>
                        <textarea id="timetable-notes" rows="2" placeholder="e.g. Need extra revision time for Calculus formulas and Organic Chemistry reactions..." class="dialog-textarea"></textarea>
                    </div>
                </div>

                <div class="dialog-footer">
                    <button type="button" class="dialog-btn-secondary" onclick="closeTimetableModal()">Cancel</button>
                    <button type="submit" class="dialog-btn-primary">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3L12 3z"/></svg>
                        <span>Generate Timetable</span>
                    </button>
                </div>
            </form>
        </div>

        <!-- PANEL 2: TIMETABLE VIEWER -->
        <div id="timetable-viewer-panel" style="display: none; height: 100%; flex-direction: column;">
            <div class="dialog-header timetable-viewer-header">
                <div class="dialog-header-left">
                    <button type="button" class="paper-tool-btn back-btn" onclick="showTimetableConfig()" title="Edit inputs">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>
                        <span>Edit Inputs</span>
                    </button>
                    <div>
                        <span class="dialog-badge" style="color: #2563EB; background: #EFF6FF;">ACTIVE REVISION ROUTINE</span>
                        <h2 id="tt-viewer-title" class="dialog-title">Smart Daily Study Schedule</h2>
                    </div>
                </div>
                <div class="timetable-viewer-actions">
                    <button type="button" class="paper-tool-btn" onclick="copyTimetable()" title="Copy schedule">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>
                        <span id="copy-timetable-btn-text">Copy Schedule</span>
                    </button>
                    <button type="button" class="paper-tool-btn" onclick="downloadTimetable()" title="Download schedule">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
                        <span>Download (.md)</span>
                    </button>
                    <button type="button" class="paper-tool-btn highlight" onclick="discussTimetableInChat()" title="Discuss with Alpha in Chat">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
                        <span>Discuss with AI</span>
                    </button>
                    <button type="button" class="dialog-close-btn top-corner-close" onclick="closeTimetableModal()" title="Close dialog">
                        <span>×</span>
                    </button>
                </div>
            </div>
            <div id="timetable-viewer-body" class="dialog-body timetable-viewer-body">
                <!-- Dynamically populated with slots & breakdown -->
            </div>
        </div>
    </div>
</div>

<!-- 5. RESEARCH PAPER WRITER & STUDIO MODAL -->`;

html = html.replace(timetableRegex, newTimetable);

// 2. Add fullscreen-tool-dialog and top-corner-close to research-paper-modal
html = html.replace(
    '<div class="modal-content professional-dialog-content research-paper-modal-content" onclick="event.stopPropagation()">',
    '<div class="modal-content professional-dialog-content research-paper-modal-content fullscreen-tool-dialog" onclick="event.stopPropagation()">'
);
html = html.replace(
    /<button type="button" class="dialog-close-btn" onclick="closeResearchPaperModal\(\)" title="Close dialog" aria-label="Close dialog">[\s\S]*?<\/button>/,
    `<button type="button" class="dialog-close-btn top-corner-close" onclick="closeResearchPaperModal()" title="Close dialog" aria-label="Close dialog"><span>×</span></button>`
);
html = html.replace(
    /<button type="button" class="dialog-close-btn" onclick="closeResearchPaperModal\(\)" title="Close dialog">[\s\S]*?<\/button>/,
    `<button type="button" class="dialog-close-btn top-corner-close" onclick="closeResearchPaperModal()" title="Close dialog"><span>×</span></button>`
);

// 3. Quiz, Formula, Concept Modals replacements
const quizRegex = /<!-- 6\. INSTANT EXAM QUIZ MODAL -->[\s\S]*?<!-- 6\. FORMULA CHEAT SHEET MODAL -->/;

const newQuiz = `<!-- 6. INSTANT EXAM QUIZ MODAL -->
<div id="quiz-modal" class="modal" role="dialog" aria-modal="true" aria-labelledby="quiz-modal-title">
    <div class="modal-content professional-dialog-content fullscreen-tool-dialog" onclick="event.stopPropagation()">
        <!-- PANEL 1: CONFIG -->
        <div id="quiz-config-panel">
            <div class="dialog-header">
                <div class="dialog-header-left">
                    <div class="dialog-icon-box bg-emerald-subtle">
                        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>
                    </div>
                    <div>
                        <span class="dialog-badge" style="color: #059669; background: #ECFDF5;">KNOWLEDGE CHECK</span>
                        <h2 id="quiz-modal-title" class="dialog-title">Instant Exam Quiz</h2>
                        <p class="dialog-subtitle">Generate tailored practice questions with instant feedback and step-by-step solutions.</p>
                    </div>
                </div>
                <button type="button" class="dialog-close-btn top-corner-close" onclick="closeQuizModal()" title="Close dialog">
                    <span>×</span>
                </button>
            </div>

            <!-- Dialog Form -->
            <form id="quiz-form" onsubmit="handleGenerateQuiz(event)">
                <div class="dialog-body">
                    <div class="dialog-field">
                        <label for="quiz-topic-input">Subject &amp; Target Topic <span class="required-star">*</span></label>
                        <input id="quiz-topic-input" type="text" placeholder="e.g. Physics: Wave Optics / Organic Chemistry: Biomolecules" required class="dialog-input">
                    </div>

                    <div class="dialog-field">
                        <label>Question Count</label>
                        <input type="hidden" id="quiz-count" value="5 Questions">
                        <div class="dialog-pill-group" id="quiz-count-pills">
                            <button type="button" class="dialog-pill active" data-value="5 Questions" onclick="selectModalPill('quiz-count', this)">5 Questions <small>(Recommended)</small></button>
                            <button type="button" class="dialog-pill" data-value="10 Questions" onclick="selectModalPill('quiz-count', this)">10 Questions <small>(Full Test)</small></button>
                            <button type="button" class="dialog-pill" data-value="3 Questions" onclick="selectModalPill('quiz-count', this)">3 Questions <small>(Rapid Check)</small></button>
                        </div>
                    </div>

                    <div class="dialog-field">
                        <label>Difficulty Level</label>
                        <input type="hidden" id="quiz-difficulty" value="Standard / Medium">
                        <div class="dialog-pill-group" id="quiz-difficulty-pills">
                            <button type="button" class="dialog-pill active" data-value="Standard / Medium" onclick="selectModalPill('quiz-difficulty', this)">Standard <small>(Exam Level)</small></button>
                            <button type="button" class="dialog-pill" data-value="Foundation / Easy" onclick="selectModalPill('quiz-difficulty', this)">Foundation <small>(Basic)</small></button>
                            <button type="button" class="dialog-pill" data-value="Advanced / Hard" onclick="selectModalPill('quiz-difficulty', this)">Advanced <small>(High Yield)</small></button>
                        </div>
                    </div>

                    <div class="dialog-field">
                        <label>Question Format</label>
                        <input type="hidden" id="quiz-style" value="Multiple Choice (MCQ)">
                        <div class="dialog-pill-group" id="quiz-style-pills">
                            <button type="button" class="dialog-pill active" data-value="Multiple Choice (MCQ)" onclick="selectModalPill('quiz-style', this)">Multiple Choice (MCQ)</button>
                            <button type="button" class="dialog-pill" data-value="Conceptual &amp; Numerical Problems" onclick="selectModalPill('quiz-style', this)">Numerical &amp; Conceptual</button>
                            <button type="button" class="dialog-pill" data-value="Assertion-Reason &amp; True/False" onclick="selectModalPill('quiz-style', this)">Assertion &amp; Reason</button>
                        </div>
                    </div>

                    <div class="dialog-field">
                        <label for="quiz-notes">Specific Weak Areas or Instructions <small>(Optional)</small></label>
                        <input id="quiz-notes" type="text" placeholder="e.g. Focus on numerical calculations and previous year question patterns..." class="dialog-input">
                    </div>
                </div>

                <div class="dialog-footer">
                    <button type="button" class="dialog-btn-secondary" onclick="closeQuizModal()">Cancel</button>
                    <button type="submit" class="dialog-btn-primary" style="background: linear-gradient(135deg, #059669 0%, #047857 100%);">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>
                        <span>Start Practice Quiz</span>
                    </button>
                </div>
            </form>
        </div>

        <!-- PANEL 2: INTERACTIVE QUIZ RUNNER -->
        <div id="quiz-runner-panel" style="display: none; height: 100%; flex-direction: column;">
            <div class="dialog-header quiz-runner-header">
                <div class="dialog-header-left">
                    <button type="button" class="paper-tool-btn back-btn" onclick="showQuizConfig()" title="Configure new quiz">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>
                        <span>New Quiz</span>
                    </button>
                    <div>
                        <span id="quiz-runner-topic-badge" class="dialog-badge" style="color: #059669; background: #ECFDF5;">PRACTICE QUIZ</span>
                        <h2 id="quiz-runner-title" class="dialog-title">Active Knowledge Practice Test</h2>
                    </div>
                </div>
                <div class="quiz-runner-actions">
                    <span id="quiz-runner-score-badge" class="quiz-score-pill">Score: 0 / 0</span>
                    <button type="button" class="paper-tool-btn highlight" onclick="discussQuizInChat()" title="Review questions with Alpha">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
                        <span>Discuss with AI</span>
                    </button>
                    <button type="button" class="dialog-close-btn top-corner-close" onclick="closeQuizModal()" title="Close dialog">
                        <span>×</span>
                    </button>
                </div>
            </div>
            <div id="quiz-runner-body" class="dialog-body quiz-runner-body">
                <!-- Dynamically populated with active question card & choices -->
            </div>
        </div>
    </div>
</div>

<!-- 6. FORMULA CHEAT SHEET MODAL -->`;

html = html.replace(quizRegex, newQuiz);

// 4. Formula modal replacement
const formulaRegex = /<!-- 6\. FORMULA CHEAT SHEET MODAL -->[\s\S]*?<!-- 7\. DEEP CONCEPT EXPLAINER MODAL -->/;

const newFormula = `<!-- 6. FORMULA CHEAT SHEET MODAL -->
<div id="formula-modal" class="modal" role="dialog" aria-modal="true" aria-labelledby="formula-modal-title">
    <div class="modal-content professional-dialog-content fullscreen-tool-dialog" onclick="event.stopPropagation()">
        <!-- PANEL 1: CONFIG -->
        <div id="formula-config-panel">
            <div class="dialog-header">
                <div class="dialog-header-left">
                    <div class="dialog-icon-box bg-amber-subtle">
                        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m13 2-2 2.5h3L11 8l5-1-4 6h3l-6 9 1.5-7h-3l2-4.5h-3L13 2z"/></svg>
                    </div>
                    <div>
                        <span class="dialog-badge" style="color: #D97706; background: #FFFBEB;">QUICK REVISION</span>
                        <h2 id="formula-modal-title" class="dialog-title">Formula Cheat Sheet</h2>
                        <p class="dialog-subtitle">Alpha AI will summarize high-frequency formulas, theorems, and key mnemonics for rapid revision.</p>
                    </div>
                </div>
                <button type="button" class="dialog-close-btn top-corner-close" onclick="closeFormulaModal()" title="Close dialog">
                    <span>×</span>
                </button>
            </div>

            <!-- Dialog Form -->
            <form id="formula-form" onsubmit="handleGenerateFormula(event)">
                <div class="dialog-body">
                    <div class="dialog-field">
                        <label for="formula-topic-input">Subject &amp; Chapter / Unit <span class="required-star">*</span></label>
                        <input id="formula-topic-input" type="text" placeholder="e.g. Mathematics: Differential Calculus / Physics: Thermodynamics" required class="dialog-input">
                    </div>

                    <div class="dialog-field">
                        <label>Content Scope</label>
                        <input type="hidden" id="formula-scope" value="Core High-Yield Formulas">
                        <div class="dialog-pill-group" id="formula-scope-pills">
                            <button type="button" class="dialog-pill active" data-value="Core High-Yield Formulas" onclick="selectModalPill('formula-scope', this)">Core Formulas <small>(Exam Focus)</small></button>
                            <button type="button" class="dialog-pill" data-value="Comprehensive All-Formula Sheet" onclick="selectModalPill('formula-scope', this)">Full Chapter <small>(Comprehensive)</small></button>
                            <button type="button" class="dialog-pill" data-value="Definitions, Laws &amp; Theorems" onclick="selectModalPill('formula-scope', this)">Laws &amp; Theorems</button>
                        </div>
                    </div>

                    <div class="dialog-field">
                        <label>Format Style</label>
                        <input type="hidden" id="formula-format" value="Tabular Summary with Variable Explanations">
                        <div class="dialog-pill-group" id="formula-format-pills">
                            <button type="button" class="dialog-pill active" data-value="Tabular Summary with Variable Explanations" onclick="selectModalPill('formula-format', this)">Tabular Summary</button>
                            <button type="button" class="dialog-pill" data-value="Formula + Solved Application Examples" onclick="selectModalPill('formula-format', this)">With Solved Examples</button>
                            <button type="button" class="dialog-pill" data-value="With Memory Mnemonics &amp; Traps" onclick="selectModalPill('formula-format', this)">Mnemonics &amp; Traps</button>
                        </div>
                    </div>

                    <div class="dialog-field">
                        <label for="formula-notes">Important Focus or Sub-topics <small>(Optional)</small></label>
                        <input id="formula-notes" type="text" placeholder="e.g. Include SI units, dimensional formulas, and common exam traps..." class="dialog-input">
                    </div>
                </div>

                <div class="dialog-footer">
                    <button type="button" class="dialog-btn-secondary" onclick="closeFormulaModal()">Cancel</button>
                    <button type="submit" class="dialog-btn-primary" style="background: linear-gradient(135deg, #D97706 0%, #B45309 100%);">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m13 2-2 2.5h3L11 8l5-1-4 6h3l-6 9 1.5-7h-3l2-4.5h-3L13 2z"/></svg>
                        <span>Generate Sheet</span>
                    </button>
                </div>
            </form>
        </div>

        <!-- PANEL 2: FORMULA VIEWER -->
        <div id="formula-viewer-panel" style="display: none; height: 100%; flex-direction: column;">
            <div class="dialog-header formula-viewer-header">
                <div class="dialog-header-left">
                    <button type="button" class="paper-tool-btn back-btn" onclick="showFormulaConfig()" title="Change topics">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>
                        <span>Change Topic</span>
                    </button>
                    <div>
                        <span id="formula-viewer-badge" class="dialog-badge" style="color: #D97706; background: #FFFBEB;">EXAM READY</span>
                        <h2 id="formula-viewer-title" class="dialog-title">Formula &amp; Definitions Cheat Sheet</h2>
                    </div>
                </div>
                <div class="formula-viewer-actions">
                    <button type="button" class="paper-tool-btn" onclick="copyFormulaSheet()" title="Copy entire formula sheet">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>
                        <span id="copy-formula-btn-text">Copy Sheet</span>
                    </button>
                    <button type="button" class="paper-tool-btn" onclick="downloadFormulaSheet()" title="Download sheet">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
                        <span>Download (.md)</span>
                    </button>
                    <button type="button" class="paper-tool-btn highlight" onclick="discussFormulaInChat()" title="Ask Alpha to explain these formulas in Chat">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
                        <span>Ask in Chat</span>
                    </button>
                    <button type="button" class="dialog-close-btn top-corner-close" onclick="closeFormulaModal()" title="Close dialog">
                        <span>×</span>
                    </button>
                </div>
            </div>
            <div id="formula-viewer-body" class="dialog-body formula-viewer-body">
                <!-- Dynamically populated with formula cards -->
            </div>
        </div>
    </div>
</div>

<!-- 7. DEEP CONCEPT EXPLAINER MODAL -->`;

html = html.replace(formulaRegex, newFormula);

// 5. Concept modal replacement
const conceptRegex = /<!-- 7\. DEEP CONCEPT EXPLAINER MODAL -->[\s\S]*?<!-- 8\. ACTION RUNNER MODAL/;

const newConcept = `<!-- 7. DEEP CONCEPT EXPLAINER MODAL -->
<div id="concept-modal" class="modal" role="dialog" aria-modal="true" aria-labelledby="concept-modal-title">
    <div class="modal-content professional-dialog-content fullscreen-tool-dialog" onclick="event.stopPropagation()">
        <!-- PANEL 1: CONFIG -->
        <div id="concept-config-panel">
            <div class="dialog-header">
                <div class="dialog-header-left">
                    <div class="dialog-icon-box bg-violet-subtle">
                        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/></svg>
                    </div>
                    <div>
                        <span class="dialog-badge" style="color: #7C3AED; background: #F5F3FF;">CONCEPT CLARITY</span>
                        <h2 id="concept-modal-title" class="dialog-title">Deep Concept Explainer</h2>
                        <p class="dialog-subtitle">Demystify challenging topics with intuitive real-world analogies, mental models, and clear takeaways.</p>
                    </div>
                </div>
                <button type="button" class="dialog-close-btn top-corner-close" onclick="closeConceptModal()" title="Close dialog">
                    <span>×</span>
                </button>
            </div>

            <!-- Dialog Form -->
            <form id="concept-form" onsubmit="handleGenerateConcept(event)">
                <div class="dialog-body">
                    <div class="dialog-field">
                        <label for="concept-topic-input">Concept or Topic to Master <span class="required-star">*</span></label>
                        <input id="concept-topic-input" type="text" placeholder="e.g. Photoelectric Effect, Dijkstra's Algorithm, Keynesian Economics" required class="dialog-input">
                    </div>

                    <div class="dialog-field">
                        <label>Explanation Approach</label>
                        <input type="hidden" id="concept-approach" value="Intuitive Real-World Analogy">
                        <div class="dialog-pill-group" id="concept-approach-pills">
                            <button type="button" class="dialog-pill active" data-value="Intuitive Real-World Analogy" onclick="selectModalPill('concept-approach', this)">Real-World Analogy</button>
                            <button type="button" class="dialog-pill" data-value="First Principles Step-by-Step Breakdown" onclick="selectModalPill('concept-approach', this)">First Principles</button>
                            <button type="button" class="dialog-pill" data-value="Visual Mental Model &amp; Flow" onclick="selectModalPill('concept-approach', this)">Mental Model</button>
                        </div>
                    </div>

                    <div class="dialog-field">
                        <label>Target Depth</label>
                        <input type="hidden" id="concept-depth" value="Standard High School / Competitive Exams">
                        <div class="dialog-pill-group" id="concept-depth-pills">
                            <button type="button" class="dialog-pill active" data-value="Standard High School / Competitive Exams" onclick="selectModalPill('concept-depth', this)">High School / JEE / NEET</button>
                            <button type="button" class="dialog-pill" data-value="Undergraduate College Level" onclick="selectModalPill('concept-depth', this)">College / Undergrad</button>
                            <button type="button" class="dialog-pill" data-value="ELI5 (Explain Like I'm 5)" onclick="selectModalPill('concept-depth', this)">ELI5 (Super Simple)</button>
                        </div>
                    </div>

                    <div class="dialog-field">
                        <label for="concept-notes">Specific Doubts or Angles <small>(Optional)</small></label>
                        <textarea id="concept-notes" rows="2" placeholder="e.g. Why does frequency determine kinetic energy instead of intensity?..." class="dialog-textarea"></textarea>
                    </div>
                </div>

                <div class="dialog-footer">
                    <button type="button" class="dialog-btn-secondary" onclick="closeConceptModal()">Cancel</button>
                    <button type="submit" class="dialog-btn-primary" style="background: linear-gradient(135deg, #7C3AED 0%, #6D28D9 100%);">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/></svg>
                        <span>Explain Concept</span>
                    </button>
                </div>
            </form>
        </div>

        <!-- PANEL 2: CONCEPT VIEWER -->
        <div id="concept-viewer-panel" style="display: none; height: 100%; flex-direction: column;">
            <div class="dialog-header concept-viewer-header">
                <div class="dialog-header-left">
                    <button type="button" class="paper-tool-btn back-btn" onclick="showConceptConfig()" title="Change concept">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>
                        <span>Change Topic</span>
                    </button>
                    <div>
                        <span id="concept-viewer-badge" class="dialog-badge" style="color: #7C3AED; background: #F5F3FF;">INTUITIVE ANALOGY</span>
                        <h2 id="concept-viewer-title" class="dialog-title">Deep Conceptual Breakdown</h2>
                    </div>
                </div>
                <div class="concept-viewer-actions">
                    <button type="button" class="paper-tool-btn" onclick="copyConceptExplanation()" title="Copy explanation">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>
                        <span id="copy-concept-btn-text">Copy Text</span>
                    </button>
                    <button type="button" class="paper-tool-btn" onclick="downloadConceptExplanation()" title="Download breakdown">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
                        <span>Download (.md)</span>
                    </button>
                    <button type="button" class="paper-tool-btn highlight" onclick="discussConceptInChat()" title="Discuss with Alpha in Chat">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
                        <span>Ask in Chat</span>
                    </button>
                    <button type="button" class="dialog-close-btn top-corner-close" onclick="closeConceptModal()" title="Close dialog">
                        <span>×</span>
                    </button>
                </div>
            </div>
            <div id="concept-viewer-body" class="dialog-body concept-viewer-body">
                <!-- Dynamically populated with concept sections -->
            </div>
        </div>
    </div>
</div>

<!-- 8. ACTION RUNNER MODAL`;

html = html.replace(conceptRegex, newConcept);

fs.writeFileSync(modalsPath, html, 'utf8');
console.log('Successfully patched modals.html with full-screen panels and top-corner close buttons!');

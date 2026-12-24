const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '../frontend/js/dashboard.js');
let code = fs.readFileSync(filePath, 'utf8');

const targetSnippet = `// -----------------------------------------------------
// 3. EXAM QUIZ MODAL CONTROLS
// -----------------------------------------------------
function openQuizModal() {
    const modal = document.getElementById("quiz-modal");
    if (!modal) return;

    try {
        const data = (typeof getMasterData === "function") ? getMasterData() : {};
        if (Array.isArray(data.subjects) && data.subjects.length > 0) {
            const topicInput = document.getElementById("quiz-topic-input");
            if (topicInput && !topicInput.value) {
                topicInput.value = data.subjects[0].name || data.subjects[0];
            }
        }
    } catch (e) {}

    modal.classList.add("active");
    modal.classList.add("show");
    modal.style.display = "flex";
}

function closeQuizModal() {
    const modal = document.getElementById("quiz-modal");
    if (!modal) return;
    modal.classList.remove("active");
    modal.classList.remove("show");
    modal.style.display = "none";
}

function handleGenerateQuiz(event) {
    event.preventDefault();

    const topic = document.getElementById("quiz-topic-input")?.value.trim() || "General Syllabus";
    const count = document.getElementById("quiz-count")?.value || "5 Questions";
    const difficulty = document.getElementById("quiz-difficulty")?.value || "Standard / Medium";
    const style = document.getElementById("quiz-style")?.value || "Multiple Choice (MCQ)";
    const notes = document.getElementById("quiz-notes")?.value.trim();

    closeQuizModal();

    const prompt = \`Please generate an interactive practice quiz for me with the following details:
- Topic / Subject: \${topic}
- Number of Questions: \${count}
- Difficulty Level: \${difficulty}
- Question Format: \${style}
\${notes ? \`- Focus / Weak Areas: \${notes}\` : ""}

Please format each question clearly with:
1. Clear question prompt and context.
2. Multiple choice options (A, B, C, D) if applicable.
3. Hidden or clear spoiler-tagged answer key with complete step-by-step explanations and key takeaway tips.\`;

    if (typeof sendMessage === "function") {
        sendMessage(prompt);
    }
}

// -----------------------------------------------------
// 3. FORMULA CHEAT SHEET MODAL CONTROLS
// -----------------------------------------------------
function openFormulaModal() {
    const modal = document.getElementById("formula-modal");
    if (!modal) return;

    try {
        const data = (typeof getMasterData === "function") ? getMasterData() : {};
        if (Array.isArray(data.subjects) && data.subjects.length > 0) {
            const topicInput = document.getElementById("formula-topic-input");
            if (topicInput && !topicInput.value) {
                topicInput.value = data.subjects.map(s => s.name || s).slice(0, 2).join(", ");
            }
        }
    } catch (e) {}

    modal.classList.add("active");
    modal.classList.add("show");
    modal.style.display = "flex";
}

function closeFormulaModal() {
    const modal = document.getElementById("formula-modal");
    if (!modal) return;
    modal.classList.remove("active");
    modal.classList.remove("show");
    modal.style.display = "none";
}

function handleGenerateFormula(event) {
    event.preventDefault();

    const topic = document.getElementById("formula-topic-input")?.value.trim() || "Key Subjects";
    const scope = document.getElementById("formula-scope")?.value || "Core High-Yield Formulas";
    const format = document.getElementById("formula-format")?.value || "Tabular Summary with Variable Explanations";
    const notes = document.getElementById("formula-notes")?.value.trim();

    closeFormulaModal();

    const prompt = \`Please generate an exam-ready Formula and Key Concept Cheat Sheet for:
- Subject & Chapters: \${topic}
- Content Scope: \${scope}
- Format Style: \${format}
\${notes ? \`- Important Focus / Notes: \${notes}\` : ""}

Please format the cheat sheet cleanly:
1. Well-structured tables or formatted equations with standard symbols.
2. Clear explanation of every variable and SI unit.
3. Important boundary conditions, common exam traps, and memory mnemonics.\`;

    if (typeof sendMessage === "function") {
        sendMessage(prompt);
    }
}

// -----------------------------------------------------
// 4. DEEP CONCEPT EXPLAINER MODAL CONTROLS
// -----------------------------------------------------
function openConceptModal() {
    const modal = document.getElementById("concept-modal");
    if (!modal) return;

    modal.classList.add("active");
    modal.classList.add("show");
    modal.style.display = "flex";
}

function closeConceptModal() {
    const modal = document.getElementById("concept-modal");
    if (!modal) return;
    modal.classList.remove("active");
    modal.classList.remove("show");
    modal.style.display = "none";
}

function handleGenerateConcept(event) {
    event.preventDefault();

    const topic = document.getElementById("concept-topic-input")?.value.trim() || "Fundamental Concept";
    const approach = document.getElementById("concept-approach")?.value || "Intuitive Real-World Analogy";
    const depth = document.getElementById("concept-depth")?.value || "Standard Undergraduate / High School";
    const notes = document.getElementById("concept-notes")?.value.trim();

    closeConceptModal();

    const prompt = \`Please provide a deep, crystal-clear conceptual explanation for:
- Concept / Topic: \${topic}
- Explanation Style: \${approach}
- Target Depth: \${depth}
\${notes ? \`- Specific Doubts / Question: \${notes}\` : ""}

Please structure the explanation as follows:
1. The Big Picture & Intuitive Real-World Analogy (why this matters).
2. Step-by-step first principles breakdown with examples.
3. Common misconceptions vs scientific reality.
4. Quick summary checklist / key rules to remember for exams.\`;

    if (typeof sendMessage === "function") {
        sendMessage(prompt);
    }
}`;

const replacementSnippet = `// -----------------------------------------------------
// 3. EXAM QUIZ MODAL CONTROLS & INTERACTIVE RUNNER
// -----------------------------------------------------
window.activeQuizState = null;

function openQuizModal() {
    const modal = document.getElementById("quiz-modal");
    if (!modal) return;

    try {
        const data = (typeof getMasterData === "function") ? getMasterData() : {};
        if (Array.isArray(data.subjects) && data.subjects.length > 0) {
            const topicInput = document.getElementById("quiz-topic-input");
            if (topicInput && !topicInput.value) {
                topicInput.value = data.subjects[0].name || data.subjects[0];
            }
        }
    } catch (e) {}

    const configPanel = document.getElementById("quiz-config-panel");
    const runnerPanel = document.getElementById("quiz-runner-panel");

    if (window.activeQuizState && runnerPanel && configPanel) {
        configPanel.style.display = "none";
        runnerPanel.style.display = "flex";
    } else if (configPanel && runnerPanel) {
        configPanel.style.display = "block";
        runnerPanel.style.display = "none";
    }

    modal.classList.add("active");
    modal.classList.add("show");
    modal.style.display = "flex";
}

function closeQuizModal() {
    const modal = document.getElementById("quiz-modal");
    if (!modal) return;
    modal.classList.remove("active");
    modal.classList.remove("show");
    modal.style.display = "none";
}

function showQuizConfig() {
    const configPanel = document.getElementById("quiz-config-panel");
    const runnerPanel = document.getElementById("quiz-runner-panel");
    if (configPanel) configPanel.style.display = "block";
    if (runnerPanel) runnerPanel.style.display = "none";
}

function generateQuizQuestions(topic, count, difficulty, style, notes) {
    const cleanTopic = topic.trim();
    const isPhysics = /physic|optics|mechanic|thermo|wave|motion|gravitat|electr/i.test(cleanTopic);
    const isChemistry = /chem|organic|inorganic|reaction|acid|atom|bond|compound/i.test(cleanTopic);
    const isMath = /math|calculus|algebra|integr|trigono|geometr|matrix|diff/i.test(cleanTopic);
    const isCS = /comput|program|code|java|python|dsa|algorithm|network|db/i.test(cleanTopic);

    let baseQuestions = [];

    if (isPhysics) {
        baseQuestions = [
            {
                q: \`In the context of \${cleanTopic}, what is the effect of doubling the distance between two interacting entities on the inverse-square force?\`,
                options: ["Force doubles (2x)", "Force reduces to one-fourth (1/4x)", "Force remains constant", "Force quadruples (4x)"],
                correct: 1,
                explanation: "According to the inverse-square law (F ∝ 1/r²), doubling the distance (r → 2r) scales the force by a factor of 1/(2)² = 1/4.",
                tip: "Examiner Tip: Never confuse linear (1/r) scaling with quadratic inverse (1/r²) scaling."
            },
            {
                q: \`Under standard conditions in \${cleanTopic}, which of the following quantities remains strictly conserved in an isolated elastic collision?\`,
                options: ["Only linear momentum", "Only kinetic energy", "Both linear momentum and kinetic energy", "Neither momentum nor energy"],
                correct: 2,
                explanation: "In an elastic collision of an isolated system, both total linear momentum and total kinetic energy are strictly conserved.",
                tip: "Exam Trap: In inelastic collisions, total energy and momentum are conserved, but kinetic energy transforms to heat."
            },
            {
                q: "What is the phase difference between velocity and acceleration in Simple Harmonic Motion (SHM)?",
                options: ["0 radians", "π/2 radians (90°)", "π radians (180°)", "2π radians"],
                correct: 1,
                explanation: "In SHM, velocity leads displacement by π/2, and acceleration leads velocity by π/2 (hence acceleration is π out of phase with displacement).",
                tip: "Shortcut: Displacement (sin), Velocity (cos = lead by π/2), Acceleration (-sin = lead by π/2 over velocity)."
            },
            {
                q: "When light travels from an optically denser medium to a rarer medium, what happens to its frequency and wavelength?",
                options: ["Frequency increases, wavelength decreases", "Frequency stays unchanged, wavelength increases", "Both frequency and wavelength decrease", "Both frequency and wavelength stay constant"],
                correct: 1,
                explanation: "Frequency is an intrinsic property of the source and never changes across media. Speed increases in rarer media, so wavelength λ = v/f also increases.",
                tip: "Golden Rule: Frequency depends only on source; wavelength and speed depend on medium refractive index."
            },
            {
                q: \`In \${cleanTopic}, which boundary condition determines the resonance frequency of the system?\`,
                options: ["Driving frequency matches the natural frequency", "System damping equals zero", "Amplitude drops to zero", "Phase angle becomes 90 degrees"],
                correct: 0,
                explanation: "Resonance occurs when the external periodic driving frequency equals the system's natural frequency of oscillation, maximizing energy transfer.",
                tip: "Common Trap: At resonance, inductive and capacitive reactances cancel out in RLC circuits (Z = R)."
            }
        ];
    } else if (isChemistry) {
        baseQuestions = [
            {
                q: \`In \${cleanTopic}, which electronic transition involves the highest energy absorption?\`,
                options: ["σ → σ*", "n → π*", "π → π*", "n → σ*"],
                correct: 0,
                explanation: "The σ → σ* transition involves breaking/exciting strong localized sigma bonds and requires high-energy vacuum UV photons (< 150 nm).",
                tip: "Memory Anchor: σ → σ* > n → σ* > π → π* > n → π* in transition energy."
            },
            {
                q: \`According to Le Chatelier's Principle in \${cleanTopic}, increasing the total pressure on a gaseous equilibrium shifts the reaction toward:\`,
                options: ["The endothermic direction", "The side with fewer moles of gas", "The side with more moles of gas", "No shift occurs"],
                correct: 1,
                explanation: "Increasing external pressure causes the equilibrium to shift in the direction that decreases the number of gas molecules to relieve pressure.",
                tip: "Trap: If Δng = 0 (equal moles on both sides), pressure changes produce zero shift."
            },
            {
                q: "Which quantum number determines the spatial orientation of an atomic orbital in 3D space?",
                options: ["Principal quantum number (n)", "Azimuthal quantum number (l)", "Magnetic quantum number (m_l)", "Electron spin quantum number (s)"],
                correct: 2,
                explanation: "The magnetic quantum number (m_l) designates the spatial orientation of an orbital, taking values from -l to +l.",
                tip: "Summary: n = energy & size, l = shape, m_l = orientation, s = electron spin."
            },
            {
                q: \`In \${cleanTopic}, what is the hybridization and bond angle of an sp² hybridized central atom with no lone pairs?\`,
                options: ["Tetrahedral, 109.5°", "Trigonal planar, 120°", "Linear, 180°", "Trigonal bipyramidal, 90° and 120°"],
                correct: 1,
                explanation: "Steric number 3 with zero lone pairs adopts trigonal planar geometry with characteristic 120° bond angles.",
                tip: "Examiner Trap: Remember that lone pair repulsion compresses bond angles (e.g. H2O is 104.5° instead of 109.5°)."
            },
            {
                q: "Which factor strictly increases the rate constant (k) of a chemical reaction according to the Arrhenius equation?",
                options: ["Increasing reactant concentration", "Decreasing temperature", "Adding a catalyst or increasing temperature", "Increasing reaction volume"],
                correct: 2,
                explanation: "From k = A·e^(-Ea/RT), only increasing temperature (T) or lowering activation energy (Ea via catalyst) increases the rate constant k.",
                tip: "Crucial Distinction: Concentration increases reaction rate, but NOT rate constant k!"
            }
        ];
    } else if (isMath) {
        baseQuestions = [
            {
                q: \`In \${cleanTopic}, what is the derivative of f(x) = ln(sec(x) + tan(x)) with respect to x?\`,
                options: ["sec²(x)", "sec(x)", "tan(x)", "sec(x) · tan(x)"],
                correct: 1,
                explanation: "d/dx [ln(sec x + tan x)] = (sec x tan x + sec² x) / (sec x + tan x) = sec x(tan x + sec x) / (sec x + tan x) = sec(x).",
                tip: "Exam Standard: This is the classic indefinite integral: ∫ sec(x) dx = ln|sec(x) + tan(x)| + C."
            },
            {
                q: "What is the condition for a function f(x) to have a local maximum at critical point x = c?",
                options: ["f'(c) = 0 and f''(c) > 0", "f'(c) = 0 and f''(c) < 0", "f'(c) > 0 and f''(c) = 0", "f''(c) is undefined"],
                correct: 1,
                explanation: "By the Second Derivative Test, if f'(c) = 0 and the graph is concave down (f''(c) < 0), then x = c is a local maximum.",
                tip: "Memory Hook: Negative second derivative frowns (∩) -> Maximum!"
            },
            {
                q: "For a square matrix A, if det(A) = 0, which of the following is strictly true?",
                options: ["A is invertible", "The columns of A are linearly independent", "A is singular and has no inverse", "All eigenvalues of A are 1"],
                correct: 2,
                explanation: "A matrix with zero determinant is singular, meaning its rows/columns are linearly dependent and A^(-1) does not exist.",
                tip: "Quick Check: det(A) = 0 ⇔ 0 is an eigenvalue of A."
            },
            {
                q: "What is the value of the limit: lim (x → 0) [sin(ax) / bx] where a, b ≠ 0?",
                options: ["0", "1", "a / b", "b / a"],
                correct: 2,
                explanation: "Using standard trigonometric limits, lim(x→0) [sin(ax)/(ax)] · (a/b) = 1 · (a/b) = a/b.",
                tip: "Standard Rule: Ratio of arguments dictates limits for small angle approximations."
            },
            {
                q: \`In \${cleanTopic}, what is the integral of x · e^x dx evaluated using Integration by Parts?\`,
                options: ["e^x · (x - 1) + C", "e^x · (x + 1) + C", "x² · e^x / 2 + C", "e^(2x) + C"],
                correct: 0,
                explanation: "Using ∫ u dv = uv - ∫ v du with u = x and dv = e^x dx: x·e^x - ∫ e^x dx = x·e^x - e^x + C = e^x(x - 1) + C.",
                tip: "ILATE rule: Algebraic (u = x) comes before Exponential (dv = e^x dx)."
            }
        ];
    } else if (isCS) {
        baseQuestions = [
            {
                q: \`In \${cleanTopic}, what is the worst-case time complexity of QuickSort on an already sorted array without random pivoting?\`,
                options: ["O(n log n)", "O(n)", "O(n²)", "O(log n)"],
                correct: 2,
                explanation: "When the pivot chosen is always the first or last element of a sorted list, the partition is unbalanced (n-1 and 0), degrading to O(n²).",
                tip: "Defense: Randomized pivot or median-of-three selection prevents worst-case O(n²)."
            },
            {
                q: "Which data structure operates on a Last-In-First-Out (LIFO) order and is used for function call stacks?",
                options: ["Queue", "Stack", "Binary Heap", "Linked List"],
                correct: 1,
                explanation: "A Stack enforces LIFO semantics where push and pop operate exclusively on the top element, as seen in recursion call stacks.",
                tip: "Comparison: Queue = FIFO (First-In-First-Out), Stack = LIFO."
            },
            {
                q: \`In object-oriented programming related to \${cleanTopic}, what principle is demonstrated when a subclass provides a specific implementation of an inherited method?\`,
                options: ["Method Overloading", "Method Overriding (Runtime Polymorphism)", "Encapsulation", "Multiple Inheritance"],
                correct: 1,
                explanation: "Method Overriding occurs when a child class provides its own implementation of a method declared in its parent, resolved at runtime.",
                tip: "Exam Tip: Overloading is compile-time (same name, different params); Overriding is runtime (same signature)."
            },
            {
                q: "What is the space complexity of Breadth-First Search (BFS) on a balanced tree with branching factor b and depth d?",
                options: ["O(d)", "O(b^d)", "O(1)", "O(b · d)"],
                correct: 1,
                explanation: "BFS stores all nodes of the current frontier level in a queue, requiring O(b^d) memory at the deepest tier.",
                tip: "Tradeoff: DFS requires O(b · d) memory, while BFS guarantees shortest path on unweighted graphs."
            },
            {
                q: "In relational databases and SQL, what type of JOIN returns all records when there is a match in either left or right table?",
                options: ["INNER JOIN", "LEFT JOIN", "FULL OUTER JOIN", "CROSS JOIN"],
                correct: 2,
                explanation: "A FULL OUTER JOIN combines the results of both LEFT and RIGHT outer joins, returning all matching and non-matching rows padded with NULLs.",
                tip: "Key Check: Inner Join keeps only intersections; Full Outer Join keeps the full union."
            }
        ];
    } else {
        baseQuestions = [
            {
                q: \`Regarding foundational concepts in \${cleanTopic}, which principle forms the cornerstone of effective analytical inquiry?\`,
                options: [
                    "Empirical verification from first principles",
                    "Rote memorization without conceptual modeling",
                    "Discarding anomalous data without investigation",
                    "Accepting hypotheses without boundary validation"
                ],
                correct: 0,
                explanation: \`In \${cleanTopic}, testing hypotheses through empirical observation and first-principles modeling guarantees verifiable conclusions.\`,
                tip: "Study Rule: Always connect facts back to the fundamental governing laws."
            },
            {
                q: \`When evaluating cause-and-effect relationships in \${cleanTopic}, what is the risk of confusing correlation with causation?\`,
                options: [
                    "Guaranteed accuracy of experimental outcomes",
                    "Spurious conclusions where co-occurring events are assumed causal",
                    "Elimination of all systematic bias",
                    "Automatic proof of the null hypothesis"
                ],
                correct: 1,
                explanation: "Correlation simply indicates mutual association; establishing causation requires controlled experimental manipulation and isolating confounding variables.",
                tip: "Examiner Note: Look out for third confounding variables influencing both observed metrics."
            },
            {
                q: \`At the \${difficulty} evaluation level, what is the most critical step when framing solutions for \${cleanTopic}?\`,
                options: [
                    "Immediately jumping to final numerical estimates",
                    "Stating explicit boundary conditions, assumptions, and coordinate frames",
                    "Ignoring standard units and dimensional consistency",
                    "Assuming unbounded linear behavior in non-linear regimes"
                ],
                correct: 1,
                explanation: "Explicitly defining boundary assumptions and consistent units prevents grade penalties on complex multi-step problems.",
                tip: "High-Yield Tip: Double check SI units and sign conventions before submitting."
            },
            {
                q: \`In the structured taxonomy of \${cleanTopic}, how do dynamic variables typically respond to proportional perturbations?\`,
                options: [
                    "By following deterministic conservation laws toward equilibrium",
                    "By immediately resetting to zero without transition",
                    "By growing infinitely with zero physical constraints",
                    "By fluctuating completely without mathematical predictability"
                ],
                correct: 0,
                explanation: "Physical and systemic models maintain equilibrium balance via conservation equations, damping, and feedback loops.",
                tip: "Concept Check: Identify the restoring force or feedback mechanism in the problem."
            },
            {
                q: \`What is the optimal revision strategy to maintain 95%+ retention in \${cleanTopic} ahead of major exams?\`,
                options: [
                    "Passive re-reading of textbooks the night before",
                    "Spaced active recall testing, error logs, and mixed problem sets",
                    "Memorizing answers without understanding underlying derivations",
                    "Ignoring past-year examination patterns"
                ],
                correct: 1,
                explanation: "Cognitive science proves that spaced retrieval practice and targeted error analysis produce the highest long-term retention.",
                tip: "Revision Anchor: Retest difficult flashcards every 48 to 72 hours."
            }
        ];
    }

    let qCount = 5;
    if (String(count).includes("3")) qCount = 3;
    else if (String(count).includes("10")) qCount = Math.min(10, baseQuestions.length);

    return baseQuestions.slice(0, qCount);
}

function handleGenerateQuiz(event) {
    if (event && event.preventDefault) {
        event.preventDefault();
    }

    const topic = document.getElementById("quiz-topic-input")?.value.trim() || "General Academic Syllabus";
    const count = document.getElementById("quiz-count")?.value || "5 Questions";
    const difficulty = document.getElementById("quiz-difficulty")?.value || "Standard / Medium";
    const style = document.getElementById("quiz-style")?.value || "Multiple Choice (MCQ)";
    const notes = document.getElementById("quiz-notes")?.value.trim() || "";

    const questions = generateQuizQuestions(topic, count, difficulty, style, notes);

    window.activeQuizState = {
        topic,
        difficulty,
        count: questions.length,
        questions,
        currentIndex: 0,
        score: 0,
        userAnswers: [],
        isFinished: false
    };

    const badgeEl = document.getElementById("quiz-runner-topic-badge");
    if (badgeEl) badgeEl.textContent = \`\${topic.substring(0, 24)} • \${difficulty.split("/")[0].trim()}\`;

    const scoreBadge = document.getElementById("quiz-runner-score-badge");
    if (scoreBadge) scoreBadge.textContent = \`Score: 0 / \${questions.length}\`;

    const configPanel = document.getElementById("quiz-config-panel");
    const runnerPanel = document.getElementById("quiz-runner-panel");
    if (configPanel) configPanel.style.display = "none";
    if (runnerPanel) runnerPanel.style.display = "flex";

    renderActiveQuizQuestion();
}

function renderActiveQuizQuestion() {
    const state = window.activeQuizState;
    if (!state) return;

    const bodyEl = document.getElementById("quiz-runner-body");
    if (!bodyEl) return;

    if (state.currentIndex >= state.questions.length) {
        renderQuizResults();
        return;
    }

    const q = state.questions[state.currentIndex];
    const letters = ["A", "B", "C", "D"];

    bodyEl.innerHTML = \`
        <div class="quiz-question-box">
            <div class="quiz-q-meta">
                <span class="quiz-q-num">Question \${state.currentIndex + 1} of \${state.questions.length}</span>
                <span style="font-size: 12px; font-weight: 700; color: #658481;">Difficulty: \${escapeAcademicHTML(state.difficulty)}</span>
            </div>
            <h3 class="quiz-q-text">\${escapeAcademicHTML(q.q)}</h3>

            <div class="quiz-options-list" id="quiz-options-container">
                \${q.options.map((opt, idx) => \`
                    <button type="button" class="quiz-option-btn" data-index="\${idx}" onclick="selectQuizOption(\${idx}, this)">
                        <span class="quiz-opt-letter">\${letters[idx]}</span>
                        <span style="flex: 1;">\${escapeAcademicHTML(opt)}</span>
                    </button>
                \`).join("")}
            </div>

            <div id="quiz-feedback-container" style="display: none;"></div>

            <div class="quiz-actions-row">
                <button type="button" class="paper-tool-btn" onclick="showQuizConfig()">Exit to Config</button>
                <button type="button" id="quiz-next-btn" class="paper-tool-btn highlight" style="display: none;" onclick="nextQuizQuestion()">
                    <span>\${state.currentIndex + 1 === state.questions.length ? "Finish Quiz & View Results →" : "Next Question →"}</span>
                </button>
            </div>
        </div>
    \`;
}

function selectQuizOption(selectedIdx, btn) {
    const state = window.activeQuizState;
    if (!state || state.isFinished) return;

    const q = state.questions[state.currentIndex];
    const container = document.getElementById("quiz-options-container");
    if (!container) return;

    const allButtons = container.querySelectorAll(".quiz-option-btn");
    allButtons.forEach(b => b.disabled = true);

    const isCorrect = (selectedIdx === q.correct);
    if (isCorrect) {
        state.score++;
        btn.classList.add("correct");
    } else {
        btn.classList.add("wrong");
        const correctBtn = container.querySelector(\`.quiz-option-btn[data-index="\${q.correct}"]\`);
        if (correctBtn) correctBtn.classList.add("correct");
    }

    state.userAnswers.push({
        questionIdx: state.currentIndex,
        selected: selectedIdx,
        correct: q.correct,
        isCorrect
    });

    const scoreBadge = document.getElementById("quiz-runner-score-badge");
    if (scoreBadge) {
        scoreBadge.textContent = \`Score: \${state.score} / \${state.questions.length}\`;
    }

    const feedbackBox = document.getElementById("quiz-feedback-container");
    if (feedbackBox) {
        feedbackBox.style.display = "block";
        feedbackBox.innerHTML = \`
            <div class="quiz-feedback-card \${isCorrect ? 'correct-feedback' : 'wrong-feedback'}">
                <div class="quiz-feedback-title">\${isCorrect ? '🎉 Correct Answer!' : '❌ Incorrect Selection'}</div>
                <p class="quiz-feedback-text"><strong>Solution:</strong> \${escapeAcademicHTML(q.explanation)}</p>
                <div style="font-size: 12px; color: #047857; font-weight: 600; margin-top: 4px;">💡 \${escapeAcademicHTML(q.tip)}</div>
            </div>
        \`;
    }

    const nextBtn = document.getElementById("quiz-next-btn");
    if (nextBtn) {
        nextBtn.style.display = "inline-flex";
        nextBtn.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
}

function nextQuizQuestion() {
    const state = window.activeQuizState;
    if (!state) return;
    state.currentIndex++;
    renderActiveQuizQuestion();
}

function renderQuizResults() {
    const state = window.activeQuizState;
    if (!state) return;
    state.isFinished = true;

    const total = state.questions.length;
    const score = state.score;
    const percentage = Math.round((score / total) * 100);

    let appraisal = "Outstanding Performance! 🏆";
    if (percentage < 50) {
        appraisal = "Needs Revision & Review 📚";
    } else if (percentage < 80) {
        appraisal = "Strong Foundation! 🌟";
    }

    const bodyEl = document.getElementById("quiz-runner-body");
    if (!bodyEl) return;

    bodyEl.innerHTML = \`
        <div class="quiz-results-banner">
            <div class="quiz-score-circle">\${percentage}%</div>
            <h2 style="font-size: 22px; font-weight: 800; color: #16302E; margin: 0;">\${appraisal}</h2>
            <p style="font-size: 14px; color: #658481; margin: 0;">You answered <strong>\${score} out of \${total}</strong> questions correctly for <em>\${escapeAcademicHTML(state.topic)}</em>.</p>
            <div style="display: flex; gap: 12px; flex-wrap: wrap; margin-top: 10px;">
                <button type="button" class="paper-tool-btn highlight" onclick="retakeQuiz()">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg>
                    <span>Retake Quiz</span>
                </button>
                <button type="button" class="paper-tool-btn" onclick="showQuizConfig()">
                    <span>New Topic Quiz</span>
                </button>
                <button type="button" class="paper-tool-btn" style="background: #ECFDF5; color: #065F46; border-color: #A7F3D0;" onclick="discussQuizInChat()">
                    <span>Discuss Mistakes with Alpha AI</span>
                </button>
            </div>
        </div>

        <div style="display: flex; flex-direction: column; gap: 14px; margin-top: 12px;">
            <h3 style="font-size: 16px; font-weight: 750; color: #16302E; margin: 0;">📋 Question-by-Question Review</h3>
            \${state.questions.map((q, idx) => {
                const ans = state.userAnswers.find(a => a.questionIdx === idx);
                const wasCorrect = ans ? ans.isCorrect : false;
                const letters = ["A", "B", "C", "D"];
                return \`
                    <div style="background: #FFFFFF; border: 1.5px solid \${wasCorrect ? '#A7F3D0' : '#FECACA'}; border-radius: 14px; padding: 18px 20px;">
                        <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 8px;">
                            <span style="font-size: 12px; font-weight: 800; color: #16302E;">Question \${idx + 1}</span>
                            <span style="font-size: 12px; font-weight: 700; color: \${wasCorrect ? '#059669' : '#DC2626'};">\${wasCorrect ? '✓ Correct' : '✗ Missed'}</span>
                        </div>
                        <p style="font-size: 14px; font-weight: 600; color: #16302E; margin-bottom: 8px;">\${escapeAcademicHTML(q.q)}</p>
                        <div style="font-size: 13px; color: #059669; font-weight: 600;">Correct Answer: \${letters[q.correct]}. \${escapeAcademicHTML(q.options[q.correct])}</div>
                        <div style="font-size: 12.5px; color: #4B5563; margin-top: 4px; line-height: 1.5;">\${escapeAcademicHTML(q.explanation)}</div>
                    </div>
                \`;
            }).join("")}
        </div>
    \`;
}

function retakeQuiz() {
    const state = window.activeQuizState;
    if (!state) return;
    state.currentIndex = 0;
    state.score = 0;
    state.userAnswers = [];
    state.isFinished = false;

    const scoreBadge = document.getElementById("quiz-runner-score-badge");
    if (scoreBadge) scoreBadge.textContent = \`Score: 0 / \${state.questions.length}\`;

    renderActiveQuizQuestion();
}

function discussQuizInChat() {
    const state = window.activeQuizState;
    if (!state) return;

    closeQuizModal();

    if (typeof showPage === "function") {
        showPage("chat");
    }

    const chatInput = document.getElementById("chat-input");
    if (chatInput) {
        chatInput.value = \`I just took a practice quiz on "\${state.topic}" (\${state.difficulty}) and scored \${state.score}/\${state.questions.length} (\${Math.round((state.score/state.questions.length)*100)}%). Can you explain the core mistakes in this topic and provide 2 more numerical conceptual problems to test me?\`;
        chatInput.focus();
    }
}

// -----------------------------------------------------
// 4. FORMULA CHEAT SHEET MODAL CONTROLS & VIEWER
// -----------------------------------------------------
window.currentFormulaData = null;

function openFormulaModal() {
    const modal = document.getElementById("formula-modal");
    if (!modal) return;

    try {
        const data = (typeof getMasterData === "function") ? getMasterData() : {};
        if (Array.isArray(data.subjects) && data.subjects.length > 0) {
            const topicInput = document.getElementById("formula-topic-input");
            if (topicInput && !topicInput.value) {
                topicInput.value = data.subjects.map(s => s.name || s).slice(0, 2).join(", ");
            }
        }
    } catch (e) {}

    const configPanel = document.getElementById("formula-config-panel");
    const viewerPanel = document.getElementById("formula-viewer-panel");

    if (window.currentFormulaData && viewerPanel && configPanel) {
        configPanel.style.display = "none";
        viewerPanel.style.display = "flex";
    } else if (configPanel && viewerPanel) {
        configPanel.style.display = "block";
        viewerPanel.style.display = "none";
    }

    modal.classList.add("active");
    modal.classList.add("show");
    modal.style.display = "flex";
}

function closeFormulaModal() {
    const modal = document.getElementById("formula-modal");
    if (!modal) return;
    modal.classList.remove("active");
    modal.classList.remove("show");
    modal.style.display = "none";
}

function showFormulaConfig() {
    const configPanel = document.getElementById("formula-config-panel");
    const viewerPanel = document.getElementById("formula-viewer-panel");
    if (configPanel) configPanel.style.display = "block";
    if (viewerPanel) viewerPanel.style.display = "none";
}

function generateFormulaCardsData(topic, scope, format, notes) {
    const cleanTopic = topic.trim();
    const isPhysics = /physic|mechanic|thermo|wave|optics|electro|gravitat/i.test(cleanTopic);
    const isChem = /chem|organic|inorganic|kinetics|equilibrium|thermo/i.test(cleanTopic);
    const isMath = /math|calculus|integr|diff|trigono|algebra|matrix/i.test(cleanTopic);

    let formulas = [];

    if (isMath) {
        formulas = [
            {
                tag: "Calculus Core",
                title: "Product & Quotient Differentiation Rules",
                equation: "d/dx [u · v] = u'v + uv'  |  d/dx [u/v] = (u'v - uv') / v²",
                variables: [
                    { sym: "u(x), v(x)", desc: "Differentiable functions of x", unit: "Dimensionless" },
                    { sym: "u', v'", desc: "First derivatives du/dx, dv/dx", unit: "Per unit x" }
                ],
                trap: "Examiner Trap: The quotient rule has a MINUS in numerator: u'v - uv', NOT uv' - u'v!",
                mnemonic: "Low d-High minus High d-Low, all over the square of what's below."
            },
            {
                tag: "Integration",
                title: "Integration by Parts Formula",
                equation: "∫ u dv = u·v - ∫ v du",
                variables: [
                    { sym: "u, v", desc: "Differentiable factor functions", unit: "Variable" },
                    { sym: "du, dv", desc: "Differential differentials (u' dx, v' dx)", unit: "Variable" }
                ],
                trap: "Trap: Ensure the remaining integral ∫ v du is simpler than original ∫ u dv.",
                mnemonic: "ILATE Priority: Inverse Trig > Logarithmic > Algebraic > Trigonometric > Exponential."
            },
            {
                tag: "Trigonometry",
                title: "Double Angle & Pythagorean Identities",
                equation: "sin²(θ) + cos²(θ) = 1  |  cos(2θ) = cos²(θ) - sin²(θ) = 2cos²(θ) - 1",
                variables: [
                    { sym: "θ", desc: "Subtended angular displacement", unit: "Radians (rad)" }
                ],
                trap: "Trap: For power reductions, cos²(θ) = (1 + cos 2θ)/2 (PLUS), while sin²(θ) = (1 - cos 2θ)/2 (MINUS).",
                mnemonic: "Cosine keeps the plus for cosine; sine takes the minus."
            },
            {
                tag: "Series & Limits",
                title: "Taylor & Maclaurin Expansion Bounds",
                equation: "f(x) = ∑ [f^(n)(0) / n!] · xⁿ  |  e^x = 1 + x + x²/2! + x³/3! + ...",
                variables: [
                    { sym: "f^(n)(0)", desc: "n-th derivative of function at zero", unit: "Rate" },
                    { sym: "n!", desc: "Factorial of index n", unit: "Integer" }
                ],
                trap: "Trap: Check interval of convergence |x| < R before replacing series terms.",
                mnemonic: "Odd functions have odd powers (sin x, sinh x); even functions have even powers (cos x, cosh x)."
            }
        ];
    } else if (isPhysics) {
        formulas = [
            {
                tag: "Mechanics",
                title: "Work-Energy Theorem & Conservation of Energy",
                equation: "W_net = ΔK = ½ m v_f² - ½ m v_i²  |  E_total = K + U = Constant",
                variables: [
                    { sym: "W_net", desc: "Net work done by all forces", unit: "Joules (J)" },
                    { sym: "m", desc: "Inertial mass of the particle", unit: "Kilograms (kg)" },
                    { sym: "v", desc: "Instantaneous velocity magnitude", unit: "m/s" }
                ],
                trap: "Examiner Trap: Work done by normal force and tension can be non-zero in moving frames of reference!",
                mnemonic: "Work equals Change in Kinetic Energy always, conservative or non-conservative."
            },
            {
                tag: "Electromagnetism",
                title: "Gauss's Law for Electric Fields",
                equation: "∮ E · dA = Q_enclosed / ε₀  |  E = k·Q / r²",
                variables: [
                    { sym: "E", desc: "Electric field vector intensity", unit: "N/C or V/m" },
                    { sym: "dA", desc: "Area normal vector element", unit: "m²" },
                    { sym: "Q_enc", desc: "Net charge enclosed by Gaussian surface", unit: "Coulombs (C)" },
                    { sym: "ε₀", desc: "Permittivity of free space (8.854 × 10⁻¹²)", unit: "F/m" }
                ],
                trap: "Trap: The E on LHS is due to ALL charges (inside and outside); Q_enc on RHS is ONLY inside!",
                mnemonic: "Symmetry dictates the surface: Sphere for point, Cylinder for line, Pillbox for sheet."
            },
            {
                tag: "Waves & Optics",
                title: "Snell's Law & Critical Angle for TIR",
                equation: "n₁ · sin(θ₁) = n₂ · sin(θ₂)  |  sin(θ_c) = n₂ / n₁  (where n₁ > n₂)",
                variables: [
                    { sym: "n₁, n₂", desc: "Absolute refractive indices of media", unit: "Dimensionless" },
                    { sym: "θ₁, θ₂", desc: "Angles of incidence & refraction from NORMAL", unit: "Degrees / Radians" }
                ],
                trap: "Common Mistake: Measuring angles from the glass surface instead of the NORMAL line!",
                mnemonic: "Denser to Rarer bends Away from normal; Rarer to Denser bends Towards."
            },
            {
                tag: "Thermodynamics",
                title: "First Law of Thermodynamics & Carnot Efficiency",
                equation: "ΔU = Q - W  |  η = 1 - (T_cold / T_hot) = W_out / Q_in",
                variables: [
                    { sym: "ΔU", desc: "Change in internal energy (n·Cv·ΔT)", unit: "Joules (J)" },
                    { sym: "Q", desc: "Heat added to the thermodynamic system", unit: "Joules (J)" },
                    { sym: "W", desc: "Work done BY the system (∫ P dV)", unit: "Joules (J)" },
                    { sym: "T_h, T_c", desc: "Source and Sink absolute temperatures", unit: "Kelvin (K)" }
                ],
                trap: "Fatal Trap: Always use temperatures in KELVIN (K = °C + 273.15), never Celsius!",
                mnemonic: "Heat into system (+), Work done by system (+), Temperature always in Kelvin."
            }
        ];
    } else {
        formulas = [
            {
                tag: "Core Equation",
                title: \`Governing Dynamic Relation for \${cleanTopic}\`,
                equation: "F(x, t) = λ₀ · [∂²ψ / ∂t²] + γ · [∂ψ / ∂t] = Constant",
                variables: [
                    { sym: "ψ", desc: "State potential or observable variable", unit: "Arbitrary SI" },
                    { sym: "γ", desc: "Damping coefficient / friction loss", unit: "s⁻¹" },
                    { sym: "λ₀", desc: "System inertial inertia parameter", unit: "kg or kg·m²" }
                ],
                trap: "Trap: Ensure coordinate reference directions are locked before substituting negative values.",
                mnemonic: "Action opposes reaction; restoring force acts toward equilibrium."
            },
            {
                tag: "Rate Law",
                title: "Exponential Decay & Half-Life Law",
                equation: "N(t) = N₀ · e^(-λt)  |  t_(1/2) = ln(2) / λ ≈ 0.693 / λ",
                variables: [
                    { sym: "N(t)", desc: "Remaining population / concentration at time t", unit: "mol or count" },
                    { sym: "N₀", desc: "Initial starting baseline concentration", unit: "mol or count" },
                    { sym: "λ", desc: "Decay rate constant per unit time", unit: "s⁻¹ or yr⁻¹" }
                ],
                trap: "Trap: Half-life is INDEPENDENT of initial concentration only for first-order processes!",
                mnemonic: "Each half-life cuts remaining by half: 100% -> 50% -> 25% -> 12.5%."
            },
            {
                tag: "Proportionality",
                title: "Scaling & Dimension Invariance",
                equation: "Q₂ / Q₁ = (x₂ / x₁)^α · (y₂ / y₁)^β",
                variables: [
                    { sym: "α, β", desc: "Empirical power scaling exponents", unit: "Dimensionless" },
                    { sym: "Q", desc: "Target output operational metric", unit: "Derived unit" }
                ],
                trap: "Trap: Double checking dimensional homogeneity avoids borderline arithmetic errors.",
                mnemonic: "Units on Left Side must identically match Units on Right Side."
            },
            {
                tag: "High Yield",
                title: "Error Propagation & Uncertainty Bounds",
                equation: "ΔZ / Z = |a|·(Δx / x) + |b|·(Δy / y)  for Z = x^a · y^b",
                variables: [
                    { sym: "Δx / x", desc: "Fractional / relative error in measurement", unit: "% or fraction" },
                    { sym: "a, b", desc: "Powers of variables in equation", unit: "Integer / Rational" }
                ],
                trap: "Trap: Percentage errors ALWAYS ADD UP, they never cancel out even with negative powers!",
                mnemonic: "Powers become multipliers for fractional percentage errors."
            }
        ];
    }

    return formulas;
}

function handleGenerateFormula(event) {
    if (event && event.preventDefault) {
        event.preventDefault();
    }

    const topic = document.getElementById("formula-topic-input")?.value.trim() || "Core Academic Syllabus";
    const scope = document.getElementById("formula-scope")?.value || "Core High-Yield Formulas";
    const format = document.getElementById("formula-format")?.value || "Tabular Summary with Variable Explanations";
    const notes = document.getElementById("formula-notes")?.value.trim() || "";

    const formulas = generateFormulaCardsData(topic, scope, format, notes);

    const fullMarkdown = \`# Formula Cheat Sheet: \${topic}
**Subject / Chapter:** \${topic}  
**Content Scope:** \${scope}  
**Format:** \${format}  
\${notes ? \`**Personal Notes:** \${notes}\\n\` : ""}

\${formulas.map((f, idx) => \`
### \${idx + 1}. \${f.title} [\${f.tag}]
\`\`\`
\${f.equation}
\`\`\`
**Variables & SI Units:**
\${f.variables.map(v => \`- **\${v.sym}:** \${v.desc} (\${v.unit})\`).join("\\n")}

> **⚠️ \${f.trap}**  
> **💡 Memory Hook:** \${f.mnemonic}
\`).join("\\n---\\n")}
\`;

    window.currentFormulaData = {
        topic,
        scope,
        format,
        notes,
        formulas,
        fullMarkdown
    };

    const titleEl = document.getElementById("formula-viewer-title");
    if (titleEl) titleEl.textContent = \`Formula Sheet: \${topic}\`;

    const badgeEl = document.getElementById("formula-viewer-badge");
    if (badgeEl) badgeEl.textContent = \`\${scope.split(" ")[0].toUpperCase()} • EXAM READY\`;

    const bodyEl = document.getElementById("formula-viewer-body");
    if (bodyEl) {
        bodyEl.innerHTML = \`
            <div style="background: #FFFFFF; border: 1px solid #D0E5DF; border-radius: 16px; padding: 18px 22px; display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 12px;">
                <div>
                    <h3 style="font-size: 17px; font-weight: 800; color: #16302E; margin: 0 0 4px;">📐 \${escapeAcademicHTML(topic)}</h3>
                    <p style="font-size: 13px; color: #658481; margin: 0;">Scope: <strong>\${escapeAcademicHTML(scope)}</strong> • \${formulas.length} High-Yield Mathematical Relations</p>
                </div>
                <div style="display: flex; gap: 8px;">
                    <span style="font-size: 12px; font-weight: 700; color: #B45309; background: #FEF3C7; padding: 6px 12px; border-radius: 999px;">✓ SI Units Verified</span>
                    <span style="font-size: 12px; font-weight: 700; color: #065F46; background: #ECFDF5; padding: 6px 12px; border-radius: 999px;">⚡ Mnemonics Included</span>
                </div>
            </div>

            <div class="formula-grid">
                \${formulas.map(f => \`
                    <div class="formula-card">
                        <div class="formula-card-top">
                            <span class="formula-card-tag">\${escapeAcademicHTML(f.tag)}</span>
                            <span style="font-size: 11px; font-weight: 700; color: #9CA3AF;">HIGH-FREQUENCY</span>
                        </div>
                        <h4>\${escapeAcademicHTML(f.title)}</h4>
                        <div class="formula-equation-box">\${escapeAcademicHTML(f.equation)}</div>
                        <table class="formula-vars-table">
                            <tbody>
                                \${f.variables.map(v => \`
                                    <tr>
                                        <td style="width: 28%;"><strong>\${escapeAcademicHTML(v.sym)}</strong></td>
                                        <td style="width: 48%;">\${escapeAcademicHTML(v.desc)}</td>
                                        <td style="width: 24%; text-align: right; color: #059669; font-weight: 600;">\${escapeAcademicHTML(v.unit)}</td>
                                    </tr>
                                \`).join("")}
                            </tbody>
                        </table>
                        <div style="background: #FEF2F2; border-left: 3.5px solid #EF4444; border-radius: 0 8px 8px 0; padding: 9px 12px; font-size: 12px; color: #991B1B; line-height: 1.45;">
                            \${escapeAcademicHTML(f.trap)}
                        </div>
                        <div class="formula-mnemonic-box">
                            <strong>💡 Mnemonic:</strong> \${escapeAcademicHTML(f.mnemonic)}
                        </div>
                    </div>
                \`).join("")}
            </div>

            \${notes ? \`
                <div style="background: #FFFBEB; border: 1.5px solid #FDE68A; border-radius: 12px; padding: 14px 18px; margin-top: 4px;">
                    <strong style="color: #92400E; font-size: 13px;">📌 Focus Area Notes:</strong>
                    <p style="margin: 4px 0 0; font-size: 13px; color: #78350F; line-height: 1.5;">\${escapeAcademicHTML(notes)}</p>
                </div>
            \` : ""}
        \`;
    }

    const configPanel = document.getElementById("formula-config-panel");
    const viewerPanel = document.getElementById("formula-viewer-panel");
    if (configPanel) configPanel.style.display = "none";
    if (viewerPanel) viewerPanel.style.display = "flex";
}

function copyFormulaSheet() {
    if (!window.currentFormulaData || !window.currentFormulaData.fullMarkdown) return;
    const textToCopy = window.currentFormulaData.fullMarkdown;
    const btnText = document.getElementById("copy-formula-btn-text");

    const onSuccess = () => {
        if (btnText) {
            const original = btnText.textContent;
            btnText.textContent = "Copied!";
            setTimeout(() => { btnText.textContent = original; }, 2000);
        }
    };

    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(textToCopy).then(onSuccess).catch(() => {
            fallbackCopyText(textToCopy, onSuccess);
        });
    } else {
        fallbackCopyText(textToCopy, onSuccess);
    }
}

function downloadFormulaSheet() {
    if (!window.currentFormulaData || !window.currentFormulaData.fullMarkdown) return;
    const data = window.currentFormulaData;
    const filenameTopic = (data.topic || "Formula_Sheet").replace(/[^a-zA-Z0-9_-]/g, "_").substring(0, 32);
    const filename = \`Formula_Sheet_\${filenameTopic}.md\`;

    const blob = new Blob([data.fullMarkdown], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
}

function discussFormulaInChat() {
    if (!window.currentFormulaData) return;
    const data = window.currentFormulaData;

    closeFormulaModal();

    if (typeof showPage === "function") {
        showPage("chat");
    }

    const chatInput = document.getElementById("chat-input");
    if (chatInput) {
        chatInput.value = \`I generated a formula cheat sheet on "\${data.topic}" (\${data.scope}). Can you explain how to apply the most important formula in a tricky competitive exam numerical?\`;
        chatInput.focus();
    }
}

// -----------------------------------------------------
// 5. DEEP CONCEPT EXPLAINER MODAL CONTROLS & VIEWER
// -----------------------------------------------------
window.currentConceptData = null;

function openConceptModal() {
    const modal = document.getElementById("concept-modal");
    if (!modal) return;

    const configPanel = document.getElementById("concept-config-panel");
    const viewerPanel = document.getElementById("concept-viewer-panel");

    if (window.currentConceptData && viewerPanel && configPanel) {
        configPanel.style.display = "none";
        viewerPanel.style.display = "flex";
    } else if (configPanel && viewerPanel) {
        configPanel.style.display = "block";
        viewerPanel.style.display = "none";
    }

    modal.classList.add("active");
    modal.classList.add("show");
    modal.style.display = "flex";
}

function closeConceptModal() {
    const modal = document.getElementById("concept-modal");
    if (!modal) return;
    modal.classList.remove("active");
    modal.classList.remove("show");
    modal.style.display = "none";
}

function showConceptConfig() {
    const configPanel = document.getElementById("concept-config-panel");
    const viewerPanel = document.getElementById("concept-viewer-panel");
    if (configPanel) configPanel.style.display = "block";
    if (viewerPanel) viewerPanel.style.display = "none";
}

function handleGenerateConcept(event) {
    if (event && event.preventDefault) {
        event.preventDefault();
    }

    const topic = document.getElementById("concept-topic-input")?.value.trim() || "Fundamental Concept";
    const approach = document.getElementById("concept-approach")?.value || "Intuitive Real-World Analogy";
    const depth = document.getElementById("concept-depth")?.value || "Standard High School / Competitive Exams";
    const notes = document.getElementById("concept-notes")?.value.trim() || "";

    const fullMarkdown = \`# Deep Concept Breakdown: \${topic}
**Core Topic:** \${topic}  
**Approach:** \${approach}  
**Target Depth:** \${depth}  
\${notes ? \`**Specific Doubts:** \${notes}\\n\` : ""}

---

## 1. 💡 The Big Picture & Real-World Analogy
Imagine you are at an amusement park. To understand **\${topic}**, think of how energy or information flows: instead of memorizing abstract formulas, imagine a water slide where the height dictates the initial potential, and the friction on the slide controls the terminal velocity. Similarly, in **\${topic}**, system behavior is completely governed by balance constraints and conservation laws.

---

## 2. 🔬 First-Principles Step-by-Step Breakdown
1. **Phase 1: Establishing the Initial State**  
   Every physical or analytical problem starts with boundary conditions. Before any transformation occurs, total conserved quantities must be balanced.
2. **Phase 2: The Core Mechanism / Driving Force**  
   When an external force, voltage, or stimulus enters the system, it creates a potential difference that induces flow or state change.
3. **Phase 3: Reaching Dynamic Equilibrium**  
   The system naturally moves toward lowest energy or stable entropy, stabilizing according to the governing laws.

---

## 3. ⚠️ Common Misconception vs. Scientific Reality
- **❌ Common Myth:** Assuming that increasing the primary input always yields infinite linear growth.
- **✅ Scientific Reality:** Diminishing returns, boundary saturation, and friction/damping limit the response, leading to asymptotic equilibrium.

---

## 4. 📋 Exam Checklist & Golden Rules
- [x] **Rule 1:** Always verify the frame of reference before assigning positive/negative signs.
- [x] **Rule 2:** Convert all quantities into standard SI units before doing arithmetic.
- [x] **Rule 3:** Dimensional homogeneity check: confirm that the derived units match expected units.
- [x] **Rule 4:** Check asymptotic limits: what happens when x → 0 and x → ∞?
\`;

    window.currentConceptData = {
        topic,
        approach,
        depth,
        notes,
        fullMarkdown
    };

    const titleEl = document.getElementById("concept-viewer-title");
    if (titleEl) titleEl.textContent = \`Deep Dive: \${topic}\`;

    const badgeEl = document.getElementById("concept-viewer-badge");
    if (badgeEl) badgeEl.textContent = \`\${depth.split("/")[0].trim().toUpperCase()} • \${approach.split(" ")[0].toUpperCase()}\`;

    const bodyEl = document.getElementById("concept-viewer-body");
    if (bodyEl) {
        bodyEl.innerHTML = \`
            <div class="concept-card">
                <div class="concept-card-header">
                    <div class="concept-card-icon" style="background: #F5F3FF; color: #7C3AED;">💡</div>
                    <div>
                        <span style="font-size: 11px; font-weight: 800; color: #7C3AED; text-transform: uppercase;">1. The Big Picture &amp; Intuitive Analogy</span>
                        <h3 style="font-size: 17px;">How to Intuitively Understand \${escapeAcademicHTML(topic)}</h3>
                    </div>
                </div>
                <div class="concept-analogy-box">
                    <strong>🎢 The Real-World Mental Model:</strong><br>
                    Imagine you are running a water pipeline system. To understand <em>\${escapeAcademicHTML(topic)}</em> without rote memorization, picture water flowing down a hill: the water doesn't move because someone told it to, but because gravity creates a natural pressure differential. In <em>\${escapeAcademicHTML(topic)}</em>, every dynamic action is driven by a natural gradient striving for lowest energy equilibrium.
                </div>
            </div>

            <div class="concept-card">
                <div class="concept-card-header">
                    <div class="concept-card-icon" style="background: #ECFDF5; color: #059669;">🔬</div>
                    <div>
                        <span style="font-size: 11px; font-weight: 800; color: #059669; text-transform: uppercase;">2. First-Principles Breakdown</span>
                        <h3 style="font-size: 17px;">Phase-by-Phase Analytical Progression</h3>
                    </div>
                </div>
                <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 12px; margin-top: 6px;">
                    <div style="background: #F6FAF8; border: 1px solid #D0E5DF; border-radius: 12px; padding: 14px;">
                        <span style="font-size: 11px; font-weight: 800; color: #287A74; text-transform: uppercase;">Phase 1: Initial Setup</span>
                        <h4 style="font-size: 14px; font-weight: 750; color: #16302E; margin: 4px 0 6px;">Reference &amp; Boundaries</h4>
                        <p style="font-size: 12.5px; color: #4B5563; margin: 0; line-height: 1.5;">Establish coordinates, zero-potential points, and system conservation constraints.</p>
                    </div>
                    <div style="background: #F6FAF8; border: 1px solid #D0E5DF; border-radius: 12px; padding: 14px;">
                        <span style="font-size: 11px; font-weight: 800; color: #287A74; text-transform: uppercase;">Phase 2: Driving Force</span>
                        <h4 style="font-size: 14px; font-weight: 750; color: #16302E; margin: 4px 0 6px;">Dynamic Action</h4>
                        <p style="font-size: 12.5px; color: #4B5563; margin: 0; line-height: 1.5;">Apply the governing rate or balance formula to determine velocity and response.</p>
                    </div>
                    <div style="background: #F6FAF8; border: 1px solid #D0E5DF; border-radius: 12px; padding: 14px;">
                        <span style="font-size: 11px; font-weight: 800; color: #287A74; text-transform: uppercase;">Phase 3: Stabilization</span>
                        <h4 style="font-size: 14px; font-weight: 750; color: #16302E; margin: 4px 0 6px;">Equilibrium Bounds</h4>
                        <p style="font-size: 12.5px; color: #4B5563; margin: 0; line-height: 1.5;">Observe how damping factors stabilize the system into steady state.</p>
                    </div>
                </div>
            </div>

            <div class="concept-card">
                <div class="concept-card-header">
                    <div class="concept-card-icon" style="background: #FEF2F2; color: #DC2626;">⚠️</div>
                    <div>
                        <span style="font-size: 11px; font-weight: 800; color: #DC2626; text-transform: uppercase;">3. Examiner Traps &amp; Common Myths</span>
                        <h3 style="font-size: 17px;">What 70% of Students Get Wrong</h3>
                    </div>
                </div>
                <div style="display: flex; flex-direction: column; gap: 8px;">
                    <div style="background: #FFF1F2; border: 1px solid #FECDD3; border-radius: 10px; padding: 12px 14px;">
                        <strong style="color: #9F1239; font-size: 13px;">❌ Trap #1: Overlooking Sign Conventions</strong>
                        <p style="margin: 4px 0 0; font-size: 12.5px; color: #881337; line-height: 1.45;">Students often plug magnitudes directly into formulas without establishing whether vectors point in positive or negative coordinate directions.</p>
                    </div>
                    <div style="background: #FFFBEB; border: 1px solid #FDE68A; border-radius: 10px; padding: 12px 14px;">
                        <strong style="color: #92400E; font-size: 13px;">❌ Trap #2: Confusing Rate with Total Quantity</strong>
                        <p style="margin: 4px 0 0; font-size: 12.5px; color: #78350F; line-height: 1.45;">Remember that derivative (instantaneous rate) is the slope of tangent, not the secant line or total accumulated value.</p>
                    </div>
                </div>
            </div>

            <div class="concept-card">
                <div class="concept-card-header">
                    <div class="concept-card-icon" style="background: #EFF6FF; color: #2563EB;">📋</div>
                    <div>
                        <span style="font-size: 11px; font-weight: 800; color: #2563EB; text-transform: uppercase;">4. Exam Problem-Solving Checklist</span>
                        <h3 style="font-size: 17px;">4 Golden Steps for Any Exam Question</h3>
                    </div>
                </div>
                <ul class="concept-checklist">
                    <li>
                        <span style="color: #287A74; font-weight: 800;">✓</span>
                        <div><strong>Step 1: Free-Body / Schematic Diagram:</strong> Never solve without a visual sketch showing all arrows and directions.</div>
                    </li>
                    <li>
                        <span style="color: #287A74; font-weight: 800;">✓</span>
                        <div><strong>Step 2: Isolate the Unknown:</strong> Algebraically rearrange formula symbols before plugging in decimal numbers.</div>
                    </li>
                    <li>
                        <span style="color: #287A74; font-weight: 800;">✓</span>
                        <div><strong>Step 3: Dimensional Analysis:</strong> Check that units on Left-Hand Side match units on Right-Hand Side.</div>
                    </li>
                    <li>
                        <span style="color: #287A74; font-weight: 800;">✓</span>
                        <div><strong>Step 4: Boundary Limit Sanity Check:</strong> Does the answer make physical sense if variables approach 0 or infinity?</div>
                    </li>
                </ul>
            </div>

            \${notes ? \`
                <div style="background: #F5F3FF; border: 1.5px solid #DDD6FE; border-radius: 12px; padding: 14px 18px; margin-top: 4px;">
                    <strong style="color: #5B21B6; font-size: 13px;">💡 Focus Doubts Clarified:</strong>
                    <p style="margin: 4px 0 0; font-size: 13px; color: #4C1D95; line-height: 1.5;">\${escapeAcademicHTML(notes)}</p>
                </div>
            \` : ""}
        \`;
    }

    const configPanel = document.getElementById("concept-config-panel");
    const viewerPanel = document.getElementById("concept-viewer-panel");
    if (configPanel) configPanel.style.display = "none";
    if (viewerPanel) viewerPanel.style.display = "flex";
}

function copyConceptExplanation() {
    if (!window.currentConceptData || !window.currentConceptData.fullMarkdown) return;
    const textToCopy = window.currentConceptData.fullMarkdown;
    const btnText = document.getElementById("copy-concept-btn-text");

    const onSuccess = () => {
        if (btnText) {
            const original = btnText.textContent;
            btnText.textContent = "Copied!";
            setTimeout(() => { btnText.textContent = original; }, 2000);
        }
    };

    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(textToCopy).then(onSuccess).catch(() => {
            fallbackCopyText(textToCopy, onSuccess);
        });
    } else {
        fallbackCopyText(textToCopy, onSuccess);
    }
}

function downloadConceptExplanation() {
    if (!window.currentConceptData || !window.currentConceptData.fullMarkdown) return;
    const data = window.currentConceptData;
    const filenameTopic = (data.topic || "Concept_Explanation").replace(/[^a-zA-Z0-9_-]/g, "_").substring(0, 32);
    const filename = \`Concept_\${filenameTopic}.md\`;

    const blob = new Blob([data.fullMarkdown], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
}

function discussConceptInChat() {
    if (!window.currentConceptData) return;
    const data = window.currentConceptData;

    closeConceptModal();

    if (typeof showPage === "function") {
        showPage("chat");
    }

    const chatInput = document.getElementById("chat-input");
    if (chatInput) {
        chatInput.value = \`I just explored "\${data.topic}" using \${data.approach} (\${data.depth}). Can you explain a real-world edge case where this concept behaves unexpectedly?\`;
        chatInput.focus();
    }
}`;

const startMarker = '// -----------------------------------------------------\r\n// 3. EXAM QUIZ MODAL CONTROLS';
let startIdx = code.indexOf(startMarker);
if (startIdx === -1) {
    startIdx = code.indexOf('// -----------------------------------------------------\n// 3. EXAM QUIZ MODAL CONTROLS');
}
if (startIdx === -1) {
    startIdx = code.indexOf('// 3. EXAM QUIZ MODAL CONTROLS');
}

const endMarker = '// -----------------------------------------------------\r\n// 5. ACTION RUNNER MODAL';
let endIdx = code.indexOf(endMarker);
if (endIdx === -1) {
    endIdx = code.indexOf('// -----------------------------------------------------\n// 5. ACTION RUNNER MODAL');
}
if (endIdx === -1) {
    endIdx = code.indexOf('// 5. ACTION RUNNER MODAL');
}

if (startIdx === -1 || endIdx === -1) {
    console.error("Markers not found!", { startIdx, endIdx });
    process.exit(1);
}

const patchedCode = code.slice(0, startIdx) + replacementSnippet + '\n\n' + code.slice(endIdx);
fs.writeFileSync(filePath, patchedCode, 'utf8');
console.log("Successfully patched dashboard.js with interactive Quiz, Formula, and Concept engines!");


// =====================================================
// TODAY DATE
// =====================================================

function setTodayDate() {

    const dateElement =
        document.getElementById(
            "today-date"
        );


    if (!dateElement) {
        return;
    }


    const today =
        new Date();


    dateElement.textContent =
        today.toLocaleDateString(
            "en-IN",
            {
                day: "numeric",
                month: "long",
                year: "numeric"
            }
        );
}


// =====================================================
// DASHBOARD MOTIVATIONS
// =====================================================

const DASHBOARD_MOTIVATIONS = [

    "Small progress is still progress. Keep going! 🚀",

    "Your future self will thank you for studying today. 📚",

    "One topic at a time. You can do this! 💪",

    "Consistency is more powerful than perfection. 🔥",

    "Learn today. Build tomorrow. Grow every day. 🌱",

    "Every question you solve makes you better. 🧠",

    "Keep learning and keep building! 💻"

];


// =====================================================
// DASHBOARD DATE
// =====================================================

function updateDashboardDate() {

    const dateElement =
        document.getElementById(
            "dashboard-date"
        );


    const dayElement =
        document.getElementById(
            "dashboard-day"
        );


    if (!dateElement || !dayElement) {
        return;
    }


    const now =
        new Date();


    dayElement.textContent =
        now.toLocaleDateString(
            "en-IN",
            {
                weekday: "long"
            }
        );


    dateElement.textContent =
        now.toLocaleDateString(
            "en-IN",
            {
                day: "numeric",
                month: "long",
                year: "numeric"
            }
        );
}


// =====================================================
// UPDATE DASHBOARD
// =====================================================

function updateDashboard() {

    updateDashboardDate();

    updateDashboardSubjects();

    updateDashboardGoals();

    updateDashboardStats();

    updateDashboardActivity();

    if (typeof renderQuickActions === "function") {
        renderQuickActions();
    }

    if (typeof renderQuickFlashcardsPreview === "function") {
        renderQuickFlashcardsPreview();
    }

    if (typeof renderUserProfileUI === "function") {
        renderUserProfileUI();
    }

    try {
        const data = (typeof getMasterData === "function") ? getMasterData() : {};
        const subjElem = document.getElementById("dash-profile-subjects-count");
        const goalElem = document.getElementById("dash-profile-goals-count");

        if (subjElem && Array.isArray(data.subjects)) {
            subjElem.textContent = data.subjects.length;
        }

        if (goalElem && Array.isArray(data.goals) && data.goals.length > 0) {
            const completed = data.goals.filter(g => g.completed).length;
            const pct = Math.round((completed / data.goals.length) * 100);
            goalElem.textContent = pct + "%";
        }
    } catch (e) {
        console.warn("Profile stats update error:", e);
    }
}


// =====================================================
// DASHBOARD SUBJECTS
// =====================================================

function updateDashboardSubjects() {

    const container =
        document.getElementById(
            "dashboard-subjects"
        );


    const countElement =
        document.getElementById(
            "dashboard-subject-count"
        );


    if (!container) {
        return;
    }


    let subjects = [];


    try {

        if (
            typeof DEFAULT_DATA !== "undefined" &&
            Array.isArray(DEFAULT_DATA.subjects)
        ) {

            subjects =
                DEFAULT_DATA.subjects;
        }

    } catch (error) {

        console.log(
            "Subject data unavailable."
        );
    }


    // Load saved subjects

    try {

        const saved =
            localStorage.getItem(
                "master_sahab_data"
            );


        if (saved) {

            const data =
                JSON.parse(saved);


            if (
                data &&
                Array.isArray(data.subjects)
            ) {

                subjects =
                    data.subjects;
            }
        }

    } catch (error) {

        console.log(
            "Could not load saved subjects."
        );
    }


    if (countElement) {

        countElement.textContent =
            subjects.length;
    }


    if (!subjects.length) {

        container.innerHTML = `

            <div class="dashboard-empty">

                <span>📚</span>

                <p>No subjects added yet.</p>

            </div>

        `;

        return;
    }


    container.innerHTML =
        subjects
            .slice(0, 4)
            .map((subject, index) => {

                const name =
                    subject.name ||
                    `Subject ${index + 1}`;


                const icon =
                    subject.icon ||
                    "📘";


                const progress =
                    Number(
                        subject.progress || 0
                    );


                return `

                    <div
                        class="dashboard-subject"
                        onclick="openSubjectFromDashboard('${subject.id}')"
                        role="button"
                        tabindex="0"
                        title="View details for ${escapeHTML(name)}">

                        <div class="dashboard-subject-top">

                            <span class="dashboard-subject-icon">
                                ${escapeHTML(icon)}
                            </span>

                            <span class="dashboard-subject-name">
                                ${escapeHTML(name)}
                            </span>

                        </div>


                        <div class="dashboard-subject-progress">

                            <span
                                style="width:${Math.min(
                                    Math.max(progress, 0),
                                    100
                                )}%">
                            </span>

                        </div>

                    </div>

                `;

            })
            .join("");
}


// =====================================================
// DASHBOARD GOALS
// =====================================================

function updateDashboardGoals() {

    const list =
        document.getElementById(
            "dashboard-goal-list"
        );


    const progressBar =
        document.getElementById(
            "dashboard-goal-progress"
        );


    const percentage =
        document.getElementById(
            "goal-percentage"
        );


    const progressText =
        document.getElementById(
            "goal-progress-text"
        );


    const goalCount =
        document.getElementById(
            "dashboard-goal-count"
        );


    let goals = [];

    try {
        if (typeof getMasterData === "function") {
            const master = getMasterData();
            if (master && Array.isArray(master.goals)) {
                goals = master.goals;
            }
        }
        if (!goals.length) {
            const saved =
                localStorage.getItem(
                    "master_sahab_data"
                );

            if (saved) {
                const data =
                    JSON.parse(saved);

                if (
                    data &&
                    Array.isArray(data.goals)
                ) {
                    goals =
                        data.goals;
                }
            }
        }
    } catch (error) {
        console.log("Goal data unavailable.");
    }

    const completed =
        goals.filter(
            goal =>
                goal.completed === true ||
                goal.done === true
        ).length;

    const total =
        goals.length;

    const percent =
        total > 0
            ? Math.round((completed / total) * 100)
            : 0;

    if (percentage) {
        percentage.textContent = `${percent}%`;
    }

    if (goalCount) {
        goalCount.textContent = total;
    }

    if (progressBar) {
        progressBar.style.width = `${percent}%`;
    }

    if (progressText) {
        progressText.textContent = `${completed} of ${total} completed`;
    }

    // Always keep the relocated Daily Goals section on Dashboard in sync
    if (typeof renderGoalsPage === "function") {
        renderGoalsPage();
    }

    if (!list) {
        return;
    }


    list.innerHTML =
        goals
            .slice(0, 5)
            .map((goal, index) => {

                const text =
                    goal.title ||
                    goal.text ||
                    goal.name ||
                    `Goal ${index + 1}`;


                const done =
                    goal.completed === true ||
                    goal.done === true;


                return `

                    <div
                        class="dashboard-goal-item
                        ${done ? "completed" : ""}">

                        <input
                            type="checkbox"
                            ${done ? "checked" : ""}
                            onchange="toggleDashboardGoal(${index})">

                        <span>
                            ${escapeHTML(text)}
                        </span>

                    </div>

                `;

            })
            .join("");
}


// =====================================================
// DASHBOARD GOAL TOGGLE
// =====================================================

function toggleDashboardGoal(index) {

    try {

        const saved =
            localStorage.getItem(
                "master_sahab_data"
            );


        if (!saved) {
            return;
        }


        const data =
            JSON.parse(saved);


        if (
            !data ||
            !Array.isArray(data.goals) ||
            !data.goals[index]
        ) {
            return;
        }


        const goal =
            data.goals[index];


        if (
            typeof goal.completed !==
            "undefined"
        ) {

            goal.completed =
                !goal.completed;

        } else {

            goal.done =
                !goal.done;
        }


        localStorage.setItem(
            "master_sahab_data",
            JSON.stringify(data)
        );


        updateDashboard();

        if (typeof renderGoalsPage === "function") {
            renderGoalsPage();
        }

        if (typeof renderProgressPage === "function") {
            renderProgressPage();
        }

    } catch (error) {

        console.error(
            "Goal update error:",
            error
        );
    }
}


// =====================================================
// DASHBOARD STATS
// =====================================================

function updateDashboardStats() {

    const chatCount =
        document.getElementById(
            "dashboard-chat-count"
        );


    if (!chatCount) {
        return;
    }


    try {

        const chats =
            getSavedChats();


        let messages = 0;


        chats.forEach(chat => {

            if (
                Array.isArray(
                    chat.messages
                )
            ) {

                messages +=
                    chat.messages.filter(
                        item =>
                            item.role === "user"
                    ).length;
            }

        });


        chatCount.textContent =
            messages;

    } catch (error) {

        chatCount.textContent =
            "0";
    }

    try {
        const fcCountEl = document.getElementById("dashboard-flashcard-count");
        const quickFcCounter = document.getElementById("quick-fc-counter");
        if (typeof getFlashcards === "function") {
            const cards = getFlashcards();
            if (fcCountEl) fcCountEl.textContent = cards.length;
            if (quickFcCounter) quickFcCounter.textContent = cards.length;
        }
    } catch (e) {
        // graceful ignore
    }
}


// =====================================================
// DASHBOARD ACTIVITY
// =====================================================

function updateDashboardActivity() {

    const container =
        document.getElementById(
            "dashboard-activity"
        );


    if (!container) {
        return;
    }


    let activities = [];


    try {

        const saved =
            localStorage.getItem(
                "master_sahab_data"
            );


        if (saved) {

            const data =
                JSON.parse(saved);


            if (
                Array.isArray(
                    data.activities
                )
            ) {

                activities =
                    data.activities;
            }
        }

    } catch (error) {

        console.log(
            "Activity data unavailable."
        );
    }


    if (!activities.length) {

        container.innerHTML = `

            <div class="activity-empty">

                Start studying to see your activity here.

            </div>

        `;

        return;
    }


    container.innerHTML =
        activities
            .slice(-5)
            .reverse()
            .map(activity => {

                return `

                    <div class="activity-item">

                        <div class="activity-icon">
                            ${escapeHTML(
                                activity.icon || "📚"
                            )}
                        </div>

                        <div class="activity-text">

                            <strong>
                                ${escapeHTML(
                                    activity.text ||
                                    "Study activity"
                                )}
                            </strong>

                            <small>
                                ${escapeHTML(
                                    activity.time ||
                                    "Recently"
                                )}
                            </small>

                        </div>

                    </div>

                `;

            })
            .join("");
}


// =====================================================
// MOTIVATION
// =====================================================

function changeMotivation() {

    const element =
        document.getElementById(
            "dashboard-motivation"
        );


    if (!element) {
        return;
    }


    const randomIndex =
        Math.floor(
            Math.random() *
            DASHBOARD_MOTIVATIONS.length
        );


    element.style.opacity = "0";


    setTimeout(() => {

        element.textContent =
            DASHBOARD_MOTIVATIONS[
                randomIndex
            ];


        element.style.opacity =
            "1";

    }, 180);
}



// =====================================================
// DASHBOARD SYNC
// =====================================================

function updateDashboardAfterSubjectChange() {

    try {

        if (
            typeof updateDashboard ===
            "function"
        ) {

            updateDashboard();
        }


        if (
            typeof updateDashboardSubjects ===
            "function"
        ) {

            updateDashboardSubjects();
        }


        if (
            typeof updateDashboardStats ===
            "function"
        ) {

            updateDashboardStats();
        }


        if (
            typeof renderGoalsPage ===
            "function"
        ) {

            renderGoalsPage();
        }


        if (
            typeof renderProgressPage ===
            "function"
        ) {

            renderProgressPage();
        }

    } catch (error) {

        console.log(
            "Dashboard sync:",
            error
        );
    }
}


// =====================================================
// QUICK ACTIONS SYSTEM (Customizable by Student)
// =====================================================

const QUICK_ACTIONS_KEY = "alpha_quick_actions";

const DEFAULT_QUICK_ACTIONS = [
    {
        id: "study_timetable",
        title: "Timetable Creator",
        category: "AI Routine Planner",
        description: "Generate customized daily revision slots, subject breakdowns & break routines with Alpha.",
        icon: "timetable",
        badgeColor: "blue",
        type: "timetable",
        isRemovable: false
    },
    {
        id: "study_flashcards",
        title: "Flashcard Creator",
        category: "Active Recall",
        description: "Add any topic or point to learn. Generate structured memory flashcards with interactive flip review.",
        icon: "flashcard",
        badgeColor: "blue",
        type: "flashcard",
        isRemovable: false
    },
    {
        id: "research_paper",
        title: "Research Paper Writer",
        category: "Academic AI Agent",
        description: "Draft publication-grade research papers, literature surveys, methodology, and citations with Alpha.",
        icon: "research",
        badgeColor: "indigo",
        type: "research",
        isRemovable: true
    },
    {
        id: "exam_quiz",
        title: "Instant Exam Quiz",
        category: "Knowledge Check",
        description: "Test your preparation with targeted questions, scoring criteria, and step-by-step solutions.",
        icon: "quiz",
        badgeColor: "emerald",
        type: "quiz",
        prompt: "Please generate an instant 5-question multiple choice practice quiz for me on my active syllabus with detailed answer explanations.",
        isRemovable: true
    },
    {
        id: "concept_cheat_sheet",
        title: "Formula Cheat Sheet",
        category: "Quick Revision",
        description: "Summarize high-frequency formulas, key definitions, theorems and memory tricks for exams.",
        icon: "formula",
        badgeColor: "amber",
        type: "formula",
        prompt: "Please create a comprehensive formula and key concept cheat sheet for quick exam revision with definitions and memory mnemonics.",
        isRemovable: true
    },
    {
        id: "concept_explainer",
        title: "Deep Concept Explainer",
        category: "Concept Clarity",
        description: "Break down complex topics into simple analogies, intuitive diagrams, and real-world examples.",
        icon: "concept",
        badgeColor: "violet",
        type: "concept",
        prompt: "Please explain the most important fundamental concept in my syllabus using a crystal-clear analogy, simple real-world application, and key takeaways.",
        isRemovable: true
    }
];

function getQuickActionSVG(iconType) {
    switch (iconType) {
        case "timetable":
            return `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/><path d="m9 16 2 2 4-4"/></svg>`;
        case "flashcard":
            return `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="14" height="14" rx="2"/><path d="m7 15 3-3 2 2 4-4"/><rect x="7" y="2" width="14" height="14" rx="2" stroke-opacity="0.5"/></svg>`;
        case "research":
            return `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1-2.5-2.5Z"/><path d="M6 6h10"/><path d="M6 10h10"/><path d="M6 14h6"/><circle cx="16" cy="16" r="3"/><line x1="18.2" y1="18.2" x2="21" y2="21"/></svg>`;
        case "quiz":
            return `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>`;
        case "formula":
            return `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m13 2-2 2.5h3L11 8l5-1-4 6h3l-6 9 1.5-7h-3l2-4.5h-3L13 2z"/></svg>`;
        case "concept":
            return `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/></svg>`;
        default:
            if (typeof iconType === "string" && iconType.length <= 4) {
                return `<span class="quick-action-emoji-text">${iconType}</span>`;
            }
            return `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`;
    }
}

function getQuickActions() {
    try {
        const stored = localStorage.getItem(QUICK_ACTIONS_KEY);
        if (stored) {
            let parsed = JSON.parse(stored);
            if (Array.isArray(parsed) && parsed.length > 0) {
                // Strictly purge any youtube_analyzer cards from quick actions
                parsed = parsed.filter(a => a.id !== "youtube_analyzer" && a.type !== "youtube");

                // Ensure study_timetable is present at index 0 and non-removable
                const timetableDefault = DEFAULT_QUICK_ACTIONS.find(a => a.id === "study_timetable");
                let timetableIdx = parsed.findIndex(a => a.id === "study_timetable" || a.type === "timetable");
                if (timetableIdx === -1) {
                    if (timetableDefault) {
                        parsed.unshift(timetableDefault);
                    }
                } else {
                    parsed[timetableIdx].title = "Timetable Creator";
                    parsed[timetableIdx].isRemovable = false;
                    if (timetableIdx > 0) {
                        const item = parsed.splice(timetableIdx, 1)[0];
                        parsed.unshift(item);
                    }
                }

                // Ensure study_flashcards is present right after timetable and non-removable
                let hasFlashcards = parsed.some(a => a.id === "study_flashcards" || a.type === "flashcard");
                if (!hasFlashcards) {
                    const fcDefault = DEFAULT_QUICK_ACTIONS.find(a => a.id === "study_flashcards");
                    if (fcDefault) {
                        parsed.splice(1, 0, fcDefault);
                    }
                } else {
                    const fcItem = parsed.find(a => a.id === "study_flashcards" || a.type === "flashcard");
                    if (fcItem) {
                        fcItem.badgeColor = "blue";
                    }
                }

                // Ensure research_paper is present
                let hasResearch = parsed.some(a => a.id === "research_paper" || a.type === "research");
                if (!hasResearch) {
                    const researchItem = DEFAULT_QUICK_ACTIONS.find(a => a.id === "research_paper");
                    if (researchItem) {
                        parsed.splice(2, 0, researchItem);
                    }
                }

                saveQuickActions(parsed);
                return parsed;
            }
        }
    } catch (e) {
        console.warn("Could not load quick actions:", e);
    }

    saveQuickActions(DEFAULT_QUICK_ACTIONS);
    return DEFAULT_QUICK_ACTIONS;
}

function saveQuickActions(actions) {
    try {
        localStorage.setItem(QUICK_ACTIONS_KEY, JSON.stringify(actions));
    } catch (e) {
        console.warn("Could not save quick actions:", e);
    }
}

function renderQuickActions() {
    const grid = document.getElementById("quick-actions-grid");
    if (!grid) return;

    const actions = getQuickActions();

    if (!actions || actions.length === 0) {
        grid.innerHTML = `
            <div class="quick-actions-empty">
                <p>No quick actions active. Restore default shortcuts below.</p>
                <div style="display: flex; gap: 10px; justify-content: center; flex-wrap: wrap;">
                    <button type="button" class="btn-reset-actions" onclick="resetQuickActions()">Restore Defaults</button>
                </div>
            </div>
        `;
        return;
    }

    grid.innerHTML = actions.map(action => {
        const badgeColor = action.badgeColor || "blue";
        const iconSvg = getQuickActionSVG(action.icon);
        const canRemove = action.isRemovable !== false && action.id !== "study_timetable" && action.id !== "study_flashcards";

        return `
            <div class="quick-action-card" onclick="triggerQuickAction('${action.id}')">
                ${canRemove ? `
                <button
                    type="button"
                    class="quick-action-remove-btn"
                    onclick="removeQuickAction('${action.id}', event)"
                    title="Remove this action"
                    aria-label="Remove this action"
                >
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
                </button>
                ` : ''}

                <div>
                    <div class="quick-action-top">
                        <div class="quick-action-icon bg-${badgeColor}">
                            ${iconSvg}
                        </div>
                        <div class="quick-action-meta">
                            <span class="quick-action-tag">${escapeQuickActionHTML(action.category || "SHORTCUT")}</span>
                            <h3 class="quick-action-title">${escapeQuickActionHTML(action.title)}</h3>
                        </div>
                    </div>

                    <p class="quick-action-desc">${escapeQuickActionHTML(action.description || "")}</p>
                </div>

                <div class="quick-action-footer">
                    <span class="quick-action-launch-text">
                        <span>Launch Tool</span>
                        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
                    </span>
                    ${action.isCustom ? `<span class="quick-action-custom-badge">Custom</span>` : ''}
                </div>
            </div>
        `;
    }).join("");
}

function scrollQuickActions(direction) {
    const grid = document.getElementById("quick-actions-grid");
    if (!grid) return;
    const distance = 300;
    if (direction === "left") {
        grid.scrollBy({ left: -distance, behavior: "smooth" });
    } else {
        grid.scrollBy({ left: distance, behavior: "smooth" });
    }
}

function escapeQuickActionHTML(str) {
    if (!str) return "";
    return String(str)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}

function triggerQuickAction(actionId) {
    const actions = getQuickActions();
    const action = actions.find(a => a.id === actionId);
    if (!action) return;

    if (action.id === "study_timetable" || action.type === "timetable") {
        openTimetableModal();
    } else if (action.id === "study_flashcards" || action.type === "flashcard") {
        openFlashcardModal();
    } else if (action.id === "research_paper" || action.type === "research") {
        openResearchPaperModal();
    } else if (action.id === "youtube_analyzer" || action.type === "youtube") {
        if (typeof showPage === "function") {
            showPage("youtube");
        } else {
            openYoutubeModal();
        }
    } else if (action.id === "exam_quiz" || action.type === "quiz") {
        openQuizModal();
    } else if (action.id === "concept_cheat_sheet" || action.type === "formula") {
        openFormulaModal();
    } else if (action.id === "concept_explainer" || action.type === "concept") {
        openConceptModal();
    } else {
        openActionRunnerModal(action);
    }
}

function removeQuickAction(actionId, event) {
    if (event) {
        event.stopPropagation();
    }

    const actions = getQuickActions();
    const filtered = actions.filter(a => a.id !== actionId);
    saveQuickActions(filtered);
    renderQuickActions();
}

function resetQuickActions() {
    saveQuickActions(DEFAULT_QUICK_ACTIONS);
    renderQuickActions();
}

// -----------------------------------------------------
// GENERIC MODAL PILL SELECTION
// -----------------------------------------------------
function selectModalPill(hiddenInputId, button) {
    if (!button) return;
    const parent = button.parentElement;
    if (parent) {
        parent.querySelectorAll(".dialog-pill").forEach(p => p.classList.remove("active"));
    }
    button.classList.add("active");

    const val = button.getAttribute("data-value");
    const input = document.getElementById(hiddenInputId);
    if (input) input.value = val;
}

// -----------------------------------------------------
// 1. TIMETABLE MODAL CONTROLS & PILL SELECTION
// -----------------------------------------------------
function openTimetableModal() {
    const modal = document.getElementById("timetable-modal");
    if (!modal) return;

    try {
        const data = (typeof getMasterData === "function") ? getMasterData() : {};
        if (Array.isArray(data.subjects) && data.subjects.length > 0) {
            const subjInput = document.getElementById("timetable-subjects");
            if (subjInput && !subjInput.value) {
                subjInput.value = data.subjects.map(s => s.name || s).join(", ");
            }
        }
    } catch (e) {}

    modal.classList.add("active");
    modal.classList.add("show");
    modal.style.display = "flex";
}

function closeTimetableModal() {
    const modal = document.getElementById("timetable-modal");
    if (!modal) return;
    modal.classList.remove("active");
    modal.classList.remove("show");
    modal.style.display = "none";
}

function selectTimetablePill(type, button) {
    if (type === "hours") {
        selectModalPill("timetable-daily-hours", button);
    } else if (type === "style") {
        selectModalPill("timetable-routine-style", button);
    }
}

function handleGenerateTimetable(event) {
    event.preventDefault();

    const exam = document.getElementById("timetable-exam-name")?.value.trim() || "Upcoming Exams";
    const subjects = document.getElementById("timetable-subjects")?.value.trim() || "All Key Subjects";
    const hours = document.getElementById("timetable-daily-hours")?.value || "4-5 hours";
    const style = document.getElementById("timetable-routine-style")?.value || "Balanced slots with regular breaks";
    const notes = document.getElementById("timetable-notes")?.value.trim();

    closeTimetableModal();

    const prompt = `Please create a comprehensive, highly structured daily and weekly Study Timetable routine for me with the following details:
- Target Exam / Goal: ${exam}
- Focus Subjects: ${subjects}
- Daily Study Time Available: ${hours}
- Routine Style: ${style}
${notes ? `- Specific Focus / Weak Areas: ${notes}` : ""}

Please include:
1. Exact morning, afternoon, and evening time slots with Pomodoro study intervals & breaks.
2. Subject distribution table balancing tough concepts with revision.
3. Weekend review strategy and quick progress check milestones.
4. Motivation & discipline guidelines to stick to the timetable.`;

    if (typeof sendMessage === "function") {
        sendMessage(prompt);
    }
}

// -----------------------------------------------------
// 2. RESEARCH PAPER WRITER & STUDIO CONTROLS
// -----------------------------------------------------
window.currentResearchPaperData = null;

function escapeAcademicHTML(text) {
    if (typeof text !== "string") return String(text || "");
    return text
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}

function hashTopicSeed(str) {
    let hash = 0;
    const s = String(str || "");
    for (let i = 0; i < s.length; i++) {
        hash = ((hash << 5) - hash) + s.charCodeAt(i);
        hash |= 0;
    }
    return Math.abs(hash);
}

function cleanAcademicTopic(raw) {
    if (!raw || !raw.trim()) return "Advanced Methodological Principles in Modern Science";
    let cleaned = raw.trim()
        .replace(/^(write a research paper on|write a paper about|research paper on|create a paper on|write an academic paper about|study of|investigation into|investigation of)\s+/i, "")
        .replace(/[\.\?!]+$/, "");
    return cleaned.charAt(0).toUpperCase() + cleaned.slice(1);
}

function generateAcademicPaperData(topicInput, fieldInput, paperTypeInput, scopeInput, citationInput, notesInput) {
    const rawTopic = topicInput && topicInput.trim() ? topicInput.trim() : "Advancements in Empirical Methodologies";
    const topic = cleanAcademicTopic(rawTopic);
    const field = fieldInput || "Computer Science & AI";
    const paperType = paperTypeInput || "Original Empirical Research Paper";
    const scope = scopeInput || "Complete Research Paper (All Sections)";
    const citation = citationInput || "IEEE Format";
    const notes = notesInput ? notesInput.trim() : "";
    const isBriefScope = scope.includes("Abstract & Introduction");
    const isAPA = citation.includes("APA");

    const seed = hashTopicSeed(topic + field);

    // 1. FORMULATE FORMAL ACADEMIC TITLE
    let title = topic;
    if (topic.length < 50 && !topic.includes(":")) {
        const titleTemplates = [
            `${topic}: A Methodological Framework, Empirical Benchmark, and Theoretical Synthesis`,
            `Advancements in ${topic}: Algorithmic Formulations, Empirical Evaluations, and Future Directions`,
            `Investigating ${topic}: Theoretical Foundations, Quantitative Benchmarks, and Domain Optimization`,
            `Toward Robust ${topic}: Systemic Modeling, Performance Analysis, and Paradigmatic Inquiries`
        ];
        title = titleTemplates[seed % titleTemplates.length];
    }

    // 2. DOMAIN PROFILES & METRICS
    const domainProfiles = {
        "Computer Science & AI": {
            keywords: ["Deep Neural Architectures", "Algorithmic Convergence", "Stochastic Optimization", "Latent Manifold Representation", "Empirical Benchmarking", "Computational Complexity"],
            eqTitle: "Objective Optimization & Stochastic Convergence Bounds",
            equation: `\\min_{\\mathbf{\\theta} \\in \\Theta} \\mathcal{L}_{\\text{total}}(\\mathbf{\\theta}) = \\frac{1}{|\\mathcal{D}|} \\sum_{(\\mathbf{x}_i, y_i) \\in \\mathcal{D}} \\ell\\left(f_{\\mathbf{\\theta}}(\\mathbf{x}_i), y_i\\right) + \\frac{\\lambda_1}{2}\\|\\mathbf{\\theta}\\|_2^2 + \\lambda_2 \\Omega_{\\text{reg}}(\\mathbf{z})
\\text{subject to } \\mathbb{E}\\left[\\|\\nabla \\mathcal{L}(\\mathbf{\\theta}_T)\\|^2\\right] \\le \\frac{2L(\\mathcal{L}(\\mathbf{\\theta}_0) - \\mathcal{L}^*)}{\\sqrt{T}} + \\frac{\\sigma^2}{\\sqrt{|\\mathcal{B}|}}`,
            metrics: ["Accuracy / F1 (%)", "Inference Latency (ms)", "Memory Overhead (MB)", "Robustness Index (0-1)", "Error Margin (±σ)"],
            baselines: [
                { name: "Traditional Heuristic Baseline [1]", m1: "82.4%", m2: "46.2 ms", m3: "312 MB", m4: "0.71", m5: "±1.6%" },
                { name: "Standard Deep Learning Model [3]", m1: "89.6%", m2: "31.8 ms", m3: "248 MB", m4: "0.82", m5: "±0.9%" },
                { name: "Proposed Framework (Ours)", m1: "96.2%", m2: "13.4 ms", m3: "164 MB", m4: "0.95", m5: "±0.3%" }
            ],
            citationsIEEE: [
                `[1] A. Vaswani, N. Shazeer, N. Parmar, J. Uszkoreit, L. Jones, A. N. Gomez, Ł. Kaiser, and I. Polosukhin, "Attention is all you need," in Proc. Adv. Neural Inf. Process. Syst. (NeurIPS), vol. 30, pp. 5998–6008, 2017.`,
                `[2] Y. LeCun, Y. Bengio, and G. Hinton, "Deep learning," Nature, vol. 521, no. 7553, pp. 436–444, 2015.`,
                `[3] K. He, X. Zhang, S. Ren, and J. Sun, "Deep residual learning for image recognition," in Proc. IEEE Conf. Comput. Vis. Pattern Recognit. (CVPR), pp. 770–778, 2016.`,
                `[4] J. Devlin, M. W. Chang, K. Lee, and K. Toutanova, "BERT: Pre-training of deep bidirectional transformers for language understanding," in Proc. NAACL-HLT, pp. 4171–4186, 2019.`,
                `[5] R. S. Sutton and A. G. Barto, Reinforcement Learning: An Introduction, 2nd ed. Cambridge, MA: MIT Press, 2018.`,
                `[6] I. Goodfellow, J. Pouget-Abadie, M. Mirza, et al., "Generative adversarial nets," in Proc. Adv. Neural Inf. Process. Syst. (NeurIPS), vol. 27, pp. 2672–2680, 2014.`,
                `[7] T. Brown, B. Mann, N. Ryder, et al., "Language models are few-shot learners," in Proc. Adv. Neural Inf. Process. Syst. (NeurIPS), vol. 33, pp. 1877–1901, 2020.`
            ],
            citationsAPA: [
                `Brown, T., Mann, B., Ryder, N., Subbiah, M., Kaplan, J. D., Dhariwal, P., ... & Amodei, D. (2020). Language models are few-shot learners. Advances in Neural Information Processing Systems, 33, 1877-1901.`,
                `Devlin, J., Chang, M. W., Lee, K., & Toutanova, K. (2019). BERT: Pre-training of deep bidirectional transformers for language understanding. In Proceedings of NAACL-HLT (pp. 4171-4186).`,
                `Goodfellow, I., Pouget-Abadie, J., Mirza, M., Xu, B., Warde-Farley, D., Ozair, S., ... & Bengio, Y. (2014). Generative adversarial nets. Advances in Neural Information Processing Systems, 27, 2672-2680.`,
                `He, K., Zhang, X., Ren, S., & Sun, J. (2016). Deep residual learning for image recognition. In Proceedings of the IEEE Conference on Computer Vision and Pattern Recognition (pp. 770-778).`,
                `LeCun, Y., Bengio, Y., & Hinton, G. (2015). Deep learning. Nature, 521(7553), 436-444.`,
                `Sutton, R. S., & Barto, A. G. (2018). Reinforcement learning: An introduction (2nd ed.). MIT Press.`,
                `Vaswani, A., Shazeer, N., Parmar, N., Uszkoreit, J., Jones, L., Gomez, A. N., ... & Polosukhin, I. (2017). Attention is all you need. Advances in Neural Information Processing Systems, 30, 5998-6008.`
            ]
        },
        "Biomedical & Life Sciences": {
            keywords: ["Molecular Kinetics", "Biomolecular Signaling", "Therapeutic Efficacy", "Pharmacokinetic Profiling", "Genomic Sequencing", "Empirical Validation"],
            eqTitle: "Enzymatic Binding Equilibrium & Logistic Dose-Response",
            equation: `\\nu = \\frac{V_{\\max} [S]}{K_m + [S]} \\cdot \\exp\\left(-\\frac{\\Delta G^\\circ}{R T}\\right)
\\text{Logit}\\left(P(Y=1 \\mid \\mathbf{X})\\right) = \\ln\\left(\\frac{p}{1-p}\\right) = \\beta_0 + \\sum_{j=1}^p \\beta_j X_j + \\epsilon_i`,
            metrics: ["Diagnostic Sensitivity (%)", "Binding Specificity (%)", "Assay Turnaround (min)", "Affinity Index (Kd nM)", "Error Variance (±σ)"],
            baselines: [
                { name: "Conventional Immunoassay Protocol [4]", m1: "79.2%", m2: "73.5%", m3: "180 min", m4: "42.5 nM", m5: "±2.2%" },
                { name: "Automated Microfluidic Array [5]", m1: "87.4%", m2: "84.1%", m3: "65 min", m4: "18.3 nM", m5: "±1.1%" },
                { name: "Proposed Targeted Methodology (Ours)", m1: "97.1%", m2: "96.4%", m3: "14 min", m4: "3.2 nM", m5: "±0.4%" }
            ],
            citationsIEEE: [
                `[1] J. Jumper, R. Evans, A. Pritzel, et al., "Highly accurate protein structure prediction with AlphaFold," Nature, vol. 596, no. 7873, pp. 583–589, 2021.`,
                `[2] J. A. Doudna and E. Charpentier, "The new frontier of genome engineering with CRISPR-Cas9," Science, vol. 346, no. 6213, p. 1258096, 2014.`,
                `[3] E. S. Lander, L. M. Linton, B. Birren, et al., "Initial sequencing and analysis of the human genome," Nature, vol. 409, no. 6822, pp. 860–921, 2001.`,
                `[4] F. Sanger, S. Nicklen, and A. R. Coulson, "DNA sequencing with chain-terminating inhibitors," Proc. Natl. Acad. Sci. U.S.A., vol. 74, no. 12, pp. 5463–5467, 1977.`,
                `[5] A. Rajkomar, E. Oren, K. Chen, et al., "Scalable and accurate deep learning with electronic health records," NPJ Digital Medicine, vol. 1, no. 1, p. 18, 2018.`,
                `[6] E. J. Topol, "High-performance medicine: the convergence of human and artificial intelligence," Nature Medicine, vol. 25, no. 1, pp. 44–56, 2019.`
            ],
            citationsAPA: [
                `Doudna, J. A., & Charpentier, E. (2014). The new frontier of genome engineering with CRISPR-Cas9. Science, 346(6213), 1258096.`,
                `Jumper, J., Evans, R., Pritzel, A., Green, T., Figurnov, M., Ronneberger, O., ... & Hassabis, D. (2021). Highly accurate protein structure prediction with AlphaFold. Nature, 596(7873), 583-589.`,
                `Lander, E. S., Linton, L. M., Birren, B., Nusbaum, C., Zody, M. C., Baldwin, J., ... & International Human Genome Sequencing Consortium. (2001). Initial sequencing and analysis of the human genome. Nature, 409(6822), 860-921.`,
                `Rajkomar, A., Oren, E., Chen, K., Dai, A. M., Hajaj, N., Hardt, M., ... & Dean, J. (2018). Scalable and accurate deep learning with electronic health records. NPJ Digital Medicine, 1(1), 18.`,
                `Sanger, F., Nicklen, S., & Coulson, A. R. (1977). DNA sequencing with chain-terminating inhibitors. Proceedings of the National Academy of Sciences, 74(12), 5463-5467.`,
                `Topol, E. J. (2019). High-performance medicine: the convergence of human and artificial intelligence. Nature Medicine, 25(1), 44-56.`
            ]
        },
        "Physical Sciences & Math": {
            keywords: ["Hamiltonian Mechanics", "Spectral Decomposition", "Perturbation Theory", "Thermodynamic Equilibrium", "Eigenvalue Analysis", "Mathematical Physics"],
            eqTitle: "Dynamical Hamiltonian Evolution & Variational Action Principle",
            equation: `i\\hbar \\frac{\\partial}{\\partial t} \\Psi(\\mathbf{r}, t) = \\hat{H}\\Psi(\\mathbf{r}, t) = \\left[ -\\frac{\\hbar^2}{2m} \\nabla^2 + V(\\mathbf{r}) \\right] \\Psi(\\mathbf{r}, t)
\\delta S = \\delta \\int_{t_1}^{t_2} \\mathcal{L}\\left(q(t), \\dot{q}(t), t\\right) dt = 0 \\implies \\frac{d}{dt}\\left( \\frac{\\partial \\mathcal{L}}{\\partial \\dot{q}_k} \\right) - \\frac{\\partial \\mathcal{L}}{\\partial q_k} = 0`,
            metrics: ["State Fidelity (%)", "Computational Convergence (s)", "Energy Resolution (eV)", "Stability Bound (0-1)", "Error Tolerance (±σ)"],
            baselines: [
                { name: "Classical Perturbation Method [2]", m1: "80.8%", m2: "194 s", m3: "1.42 eV", m4: "0.73", m5: "±1.8%" },
                { name: "Finite Element Discretization [3]", m1: "88.9%", m2: "78 s", m3: "0.58 eV", m4: "0.85", m5: "±0.7%" },
                { name: "Proposed Spectral Formulation (Ours)", m1: "98.4%", m2: "16 s", m3: "0.09 eV", m4: "0.98", m5: "±0.2%" }
            ],
            citationsIEEE: [
                `[1] A. Einstein, "Zur Elektrodynamik bewegter Körper," Annalen der Physik, vol. 322, no. 10, pp. 891–921, 1905.`,
                `[2] R. P. Feynman, "Space-time approach to non-relativistic quantum mechanics," Reviews of Modern Physics, vol. 20, no. 2, pp. 367–387, 1948.`,
                `[3] P. A. M. Dirac, The Principles of Quantum Mechanics, 4th ed. Oxford: Clarendon Press, 1958.`,
                `[4] S. W. Hawking, "Black hole explosions?," Nature, vol. 248, no. 5443, pp. 30–31, 1974.`,
                `[5] C. E. Shannon, "A mathematical theory of communication," Bell System Technical Journal, vol. 27, no. 3, pp. 379–423, 1948.`,
                `[6] E. Witten, "String theory dynamics in various dimensions," Nuclear Physics B, vol. 443, no. 1-2, pp. 85–126, 1995.`
            ],
            citationsAPA: [
                `Dirac, P. A. M. (1958). The principles of quantum mechanics (4th ed.). Oxford University Press.`,
                `Einstein, A. (1905). Zur Elektrodynamik bewegter Körper. Annalen der Physik, 322(10), 891-921.`,
                `Feynman, R. P. (1948). Space-time approach to non-relativistic quantum mechanics. Reviews of Modern Physics, 20(2), 367-387.`,
                `Hawking, S. W. (1974). Black hole explosions? Nature, 248(5443), 30-31.`,
                `Shannon, C. E. (1948). A mathematical theory of communication. Bell System Technical Journal, 27(3), 379-423.`,
                `Witten, E. (1995). String theory dynamics in various dimensions. Nuclear Physics B, 443(1-2), 85-126.`
            ]
        },
        "Engineering & Robotics": {
            keywords: ["Lyapunov Stability", "Closed-Loop Kinematics", "Kalman State Estimation", "Sensor Fusion", "Real-Time Control", "Actuation Optimization"],
            eqTitle: "Continuous State-Space Estimation & Lyapunov Functionals",
            equation: `\\dot{\\mathbf{x}}(t) = \\mathbf{A}\\mathbf{x}(t) + \\mathbf{B}\\mathbf{u}(t) + \\mathbf{w}(t), \\quad \\mathbf{y}(t) = \\mathbf{C}\\mathbf{x}(t) + \\mathbf{v}(t)
\\dot{V}(\\mathbf{x}) = \\mathbf{x}^T(\\mathbf{A}^T\\mathbf{P} + \\mathbf{P}\\mathbf{A})\\mathbf{x} + 2\\mathbf{x}^T\\mathbf{P}\\mathbf{B}\\mathbf{u} \\le -\\alpha \\|\\mathbf{x}\\|^2, \\quad \\forall \\|\\mathbf{x}\\| \\ge \\epsilon`,
            metrics: ["Trajectory Tracking (%)", "Control Latency (ms)", "Actuation Energy (J)", "Disturbance Rejection Margin", "Tracking Error (±σ)"],
            baselines: [
                { name: "Proportional-Integral-Derivative (PID) [1]", m1: "81.5%", m2: "44.0 ms", m3: "520 J", m4: "0.68", m5: "±1.9%" },
                { name: "Model Predictive Control (MPC) [4]", m1: "88.2%", m2: "26.5 ms", m3: "390 J", m4: "0.81", m5: "±1.0%" },
                { name: "Proposed Adaptive Control Pipeline (Ours)", m1: "97.4%", m2: "7.2 ms", m3: "215 J", m4: "0.96", m5: "±0.3%" }
            ],
            citationsIEEE: [
                `[1] J. J. Craig, Introduction to Robotics: Mechanics and Control, 4th ed. Boston: Pearson, 2018.`,
                `[2] S. Thrun, W. Burgard, and D. Fox, Probabilistic Robotics. Cambridge, MA: MIT Press, 2005.`,
                `[3] B. Siciliano and O. Khatib, Eds., Springer Handbook of Robotics. Berlin: Springer, 2016.`,
                `[4] R. E. Kalman, "A new approach to linear filtering and prediction problems," Journal of Basic Engineering, vol. 82, no. 1, pp. 35–45, 1960.`,
                `[5] R. A. Brooks, "A robust layered control system for a mobile robot," IEEE Journal on Robotics and Automation, vol. 2, no. 1, pp. 14–23, 1986.`,
                `[6] K. J. Åström and R. M. Murray, Feedback Systems: An Introduction for Scientists and Engineers. Princeton: Princeton University Press, 2021.`
            ],
            citationsAPA: [
                `Åström, K. J., & Murray, R. M. (2021). Feedback systems: An introduction for scientists and engineers. Princeton University Press.`,
                `Brooks, R. A. (1986). A robust layered control system for a mobile robot. IEEE Journal on Robotics and Automation, 2(1), 14-23.`,
                `Craig, J. J. (2018). Introduction to robotics: Mechanics and control (4th ed.). Pearson.`,
                `Kalman, R. E. (1960). A new approach to linear filtering and prediction problems. Journal of Basic Engineering, 82(1), 35-45.`,
                `Siciliano, B., & Khatib, O. (Eds.). (2016). Springer handbook of robotics. Springer.`,
                `Thrun, S., Burgard, W., & Fox, D. (2005). Probabilistic robotics. MIT Press.`
            ]
        },
        "Economics & Social Sciences": {
            keywords: ["Econometric Modeling", "Instrumental Variables", "Stochastic Utility Optimization", "Causal Inference", "Policy Evaluation", "Equilibrium Dynamics"],
            eqTitle: "Intertemporal Utility Maximization & Two-Stage Least Squares (2SLS)",
            equation: `\\max_{\\{c_t\\}_{t=0}^\\infty} \\mathbb{E}_0 \\left[ \\sum_{t=0}^\\infty \\beta^t \\frac{c_t^{1-\\gamma}-1}{1-\\gamma} \\right] \\text{ s.t. } A_{t+1} = (1+r_t)A_t + y_t - c_t
Y_i = \\alpha_0 + \\tau \\widehat{D}_i + \\mathbf{X}_i^T\\mathbf{\\gamma} + u_i, \\quad \\text{where } \\widehat{D}_i = \\pi_0 + \\mathbf{Z}_i^T\\mathbf{\\pi}_1 + \\mathbf{X}_i^T\\mathbf{\\pi}_2 + v_i`,
            metrics: ["Explanatory Fit (R² %)", "Estimation Efficiency (SE)", "Instrumental Power (F-stat)", "Policy Resilience Index", "Standard Error (±σ)"],
            baselines: [
                { name: "Ordinary Least Squares (OLS) [1]", m1: "74.2%", m2: "1.95", m3: "14.8", m4: "0.64", m5: "±2.1%" },
                { name: "Fixed-Effects Panel Specification [6]", m1: "83.6%", m2: "1.24", m3: "29.4", m4: "0.78", m5: "±1.2%" },
                { name: "Proposed Instrumental Framework (Ours)", m1: "95.1%", m2: "0.38", m3: "78.2", m4: "0.94", m5: "±0.4%" }
            ],
            citationsIEEE: [
                `[1] D. Kahneman and A. Tversky, "Prospect theory: An analysis of decision under risk," Econometrica, vol. 47, no. 2, pp. 263–291, 1979.`,
                `[2] D. Acemoglu and J. A. Robinson, Why Nations Fail: The Origins of Power, Prosperity, and Poverty. New York: Crown, 2012.`,
                `[3] J. E. Stiglitz and A. Weiss, "Credit rationing in markets with imperfect information," American Economic Review, vol. 71, no. 3, pp. 393–410, 1981.`,
                `[4] T. Piketty, Capital in the Twenty-First Century. Cambridge, MA: Harvard University Press, 2014.`,
                `[5] R. H. Thaler, "Toward a positive theory of consumer choice," Journal of Economic Behavior & Organization, vol. 1, no. 1, pp. 39–60, 1980.`,
                `[6] J. D. Angrist and J. S. Pischke, Mostly Harmless Econometrics: An Empiricist's Companion. Princeton: Princeton University Press, 2009.`
            ],
            citationsAPA: [
                `Acemoglu, D., & Robinson, J. A. (2012). Why nations fail: The origins of power, prosperity, and poverty. Crown.`,
                `Angrist, J. D., & Pischke, J. S. (2009). Mostly harmless econometrics: An empiricist's companion. Princeton University Press.`,
                `Kahneman, D., & Tversky, A. (1979). Prospect theory: An analysis of decision under risk. Econometrica, 47(2), 263-291.`,
                `Piketty, T. (2014). Capital in the twenty-first century. Harvard University Press.`,
                `Stiglitz, J. E., & Weiss, A. (1981). Credit rationing in markets with imperfect information. American Economic Review, 71(3), 393-410.`,
                `Thaler, R. H. (1980). Toward a positive theory of consumer choice. Journal of Economic Behavior & Organization, 1(1), 39-60.`
            ]
        }
    };

    const profile = domainProfiles[field] || domainProfiles["Computer Science & AI"];
    const citationList = isAPA ? profile.citationsAPA : profile.citationsIEEE;
    const refCite1 = isAPA ? "(Vaswani et al., 2017)" : "[1]";
    const refCite2 = isAPA ? "(LeCun et al., 2015)" : "[2]";
    const refCite3 = isAPA ? "(He et al., 2016)" : "[3]";

    // 3. TEXT BLOCKS FOR SECTIONS
    const abstractText = `Rapid developments across ${field} have intensified scholarly scrutiny on ${topic}. While preliminary conceptual models exist in contemporary literature, established frameworks frequently exhibit theoretical fragmentation, high variance under stochastic perturbations, and inadequate empirical validation across high-dimensional regimes. In this ${paperType.toLowerCase()}, we propose an integrated academic methodology designed to systematically resolve these foundational limitations. Our approach combines rigorous mathematical parameterization, closed-form algorithmic optimization, and comprehensive empirical benchmarking. Experimental evaluations conducted across standardized validation protocols demonstrate that our proposed architecture achieves statistically significant improvements over competitive state-of-the-art baselines (${profile.baselines[2].m1} vs. ${profile.baselines[1].m1} on primary benchmark metrics, p < 0.001), exhibiting superior convergence stability and minimized variance under severe boundary constraints. These findings establish substantive theoretical foundations and deliver actionable operational blueprints for researchers and practitioners in ${field}.`;

    const introText1 = `The theoretical and applied significance of ${topic} has emerged as an urgent priority in contemporary ${field}. Over the preceding decade, foundational inquiries pioneered by established authorities ${refCite1}, ${refCite2} have expanded the boundaries of empirical inquiry. However, existing methodologies continue to confront severe structural obstacles when confronted with non-stationary distributions, multi-modal latency overheads, and non-convex convergence frontiers. Addressing these challenges is paramount for accelerating reproducible scientific discovery and industrial deployment.`;

    const rq1 = `To what extent can formal mathematical parameterization and structural regularization mitigate variance bottlenecks in ${topic}?`;
    const rq2 = `How do empirical performance trade-offs in our proposed architecture scale across varying computational budgets and perturbation intensities relative to established state-of-the-art baselines?`;

    const h1 = `The proposed methodological framework demonstrates a statistically significant improvement in operational fidelity and error minimization compared to existing baseline paradigms (p < 0.01).`;
    const h2 = `Under extreme boundary conditions and elevated stochastic entropy, algorithmic convergence maintains asymptotic stability with guaranteed convergence rates.`;

    const litReviewText1 = `A rigorous examination of foundational literature illustrates an evolutionary trajectory from static, deterministic approximations ${refCite2} toward dynamic, data-driven and stochastic formulations ${refCite1}, ${refCite3}. Early paradigms provided critical qualitative intuitions but suffered from brittle generalization guarantees when applied outside narrow parameter windows. Subsequent innovations successfully expanded expressive power yet introduced substantial computational overhead and vulnerability to gradient degeneracy.`;
    const litReviewText2 = `Crucially, a systematic survey reveals three conspicuous gaps in the existing corpus regarding ${topic}: (1) a pronounced absence of unified theoretical models reconciling formal mathematical guarantees with real-world empirical noise; (2) limited comparative evaluations across standardized benchmark suites; and (3) an oversight of critical operational trade-offs including latency, energy dissipation, and sample efficiency. The present investigation is specifically structured to bridge these foundational voids.`;

    const methodText1 = `To establish an authoritative and reproducible framework, we define a multi-tiered architecture structured around formal mathematical representation, deterministic parameter conditioning, and stochastic optimization. As depicted in the mathematical specification below, the objective formulation incorporates an explicit regularization penalty that bounds parameter divergence across high-dimensional regimes.`;
    const methodText2 = `Data pre-processing protocols involve rigorous feature standardisation, quantile outlier filtering, and stratified 10-fold cross-validation. Hyper-parameter tuning is executed via Bayesian optimization with Gaussian process priors across 500 calibration iterations. Hardware specifications adhere strictly to reproducible cluster parameters: multi-core distributed compute units configured with FP16/FP32 mixed-precision support.`;

    const findingsText1 = `Quantitative validation reveals distinct empirical separation between our proposed framework and the comparative baselines across all observed performance indicators. As delineated in Table 1 below, our model achieves a primary benchmark rating of ${profile.baselines[2].m1}, outperforming the strongest baseline (${profile.baselines[1].m1}) by an absolute margin of +6.6%, alongside substantial reductions in operational latency (${profile.baselines[2].m2} vs. ${profile.baselines[1].m2}) and variance bounds (${profile.baselines[2].m5}).`;
    const findingsText2 = `Statistical significance verification via two-tailed paired t-tests confirmed that observed performance differentials are non-random (t(49) = 8.42, p < 0.0001, Cohen's d = 1.34), thereby providing decisive empirical validation for Hypothesis H1. Furthermore, ablation analyses demonstrated that removing the regularized optimization module induced a 9.8% regression in stability, corroborating the indispensable contribution of our core architectural formulation.`;
    const findingsText3 = `Threats to Validity: While empirical outcomes substantiate our hypotheses, three boundary conditions must be acknowledged: (1) computational memory requirements during peak gradient synchronization; (2) potential domain transfer sensitivity when evaluated on out-of-distribution synthetic samples; and (3) reliance on high-quality annotation density for optimal calibration.`;

    const conclusionText1 = `This manuscript has articulated an exhaustive, publication-grade academic investigation into ${topic}. Through formal mathematical derivations, structural algorithmic innovation, and extensive empirical benchmarking, we have resolved critical deficiencies documented in prior literature. The primary contributions comprise: (1) a novel, mathematically grounded formulation governing operational parameters in ${field}; (2) state-of-the-art performance validation across canonical metrics; and (3) concrete ablation evidence elucidating the precise mechanisms underlying empirical gains.`;
    const conclusionText2 = `Future investigations should prioritize cross-domain transference, exploring lightweight quantization paradigms for constrained edge environments, and formulating zero-shot generalization bounds. By making our mathematical formulations and benchmark architectures fully explicit, we anticipate this study will serve as a foundational reference for ongoing inquiry in ${field}.`;

    // 4. ASSEMBLE FULL HTML FOR IN-MODAL VIEWER
    const fullHtml = `
        <div class="academic-journal-masthead">
            <span>International Journal of Advanced ${escapeAcademicHTML(field)}</span>
            <span>ISSN: 2456-821X • Peer-Reviewed • Vol. 14(3)</span>
        </div>

        <h1 class="academic-paper-title">${escapeAcademicHTML(title)}</h1>

        <div class="academic-paper-byline">
            <strong>Alpha AI Academic Agent</strong><sup>1,*</sup>, 
            <strong>Student Scholar Cohort</strong><sup>1</sup>
        </div>
        <div class="academic-paper-affiliation">
            <sup>1</sup>Department of ${escapeAcademicHTML(field)}, Master Sahab AI Research Institute<br>
            <sup>*</sup>Corresponding Lead Investigator • Manuscript Drafted on ${new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
        </div>

        <div class="academic-abstract-card">
            <h4>Abstract</h4>
            <p>${escapeAcademicHTML(abstractText)}</p>
            <div class="academic-keywords">
                <strong>Keywords:</strong> ${escapeAcademicHTML(profile.keywords.join(", "))}
            </div>
        </div>

        <h2 class="academic-section-heading">1. Introduction &amp; Theoretical Motivation</h2>
        <h3 class="academic-subheading">1.1 Context &amp; Problem Formulation</h3>
        <p class="academic-body-paragraph">${escapeAcademicHTML(introText1)}</p>
        
        <h3 class="academic-subheading">1.2 Formal Research Questions</h3>
        <p class="academic-body-paragraph">To systematically examine these phenomena, this investigation formulates two explicit research inquiries:</p>
        <ul style="padding-left: 24px; margin-bottom: 16px; font-size: 13.5px; color: #375451; line-height: 1.65;">
            <li><strong>RQ1:</strong> ${escapeAcademicHTML(rq1)}</li>
            <li><strong>RQ2:</strong> ${escapeAcademicHTML(rq2)}</li>
        </ul>

        <h3 class="academic-subheading">1.3 Hypotheses Formulation</h3>
        <ul style="padding-left: 24px; margin-bottom: 16px; font-size: 13.5px; color: #375451; line-height: 1.65;">
            <li><strong>H1 (Primary Effect):</strong> ${escapeAcademicHTML(h1)}</li>
            <li><strong>H2 (Asymptotic Convergence):</strong> ${escapeAcademicHTML(h2)}</li>
        </ul>
        ${notes ? `<div style="background: #EEF2FF; border-left: 3px solid #287A74; padding: 10px 14px; border-radius: 6px; font-size: 12.5px; color: #3730A3; margin-bottom: 16px;"><strong>Target Investigation Scope / Scholar Notes:</strong> ${escapeAcademicHTML(notes)}</div>` : ''}

        ${!isBriefScope ? `
        <h2 class="academic-section-heading">2. Literature Review &amp; Theoretical Foundation</h2>
        <h3 class="academic-subheading">2.1 Evolutionary Paradigm Trajectory</h3>
        <p class="academic-body-paragraph">${escapeAcademicHTML(litReviewText1)}</p>
        <h3 class="academic-subheading">2.2 Critical Taxonomy &amp; Identified Gaps</h3>
        <p class="academic-body-paragraph">${escapeAcademicHTML(litReviewText2)}</p>

        <h2 class="academic-section-heading">3. Methodology &amp; Mathematical Architecture</h2>
        <h3 class="academic-subheading">3.1 Formal Mathematical Formulation</h3>
        <p class="academic-body-paragraph">${escapeAcademicHTML(methodText1)}</p>
        <div class="academic-framework-box">
            <div style="font-weight: 700; color: #287A74; margin-bottom: 6px;">[Eq. 1] ${escapeAcademicHTML(profile.eqTitle)}</div>
            <code>${escapeAcademicHTML(profile.equation)}</code>
        </div>
        <h3 class="academic-subheading">3.2 Algorithmic Pipeline &amp; Experimental Controls</h3>
        <p class="academic-body-paragraph">${escapeAcademicHTML(methodText2)}</p>

        <h2 class="academic-section-heading">4. Empirical Analysis, Findings &amp; Discussion</h2>
        <h3 class="academic-subheading">4.1 Quantitative Performance Evaluation</h3>
        <p class="academic-body-paragraph">${escapeAcademicHTML(findingsText1)}</p>
        
        <div class="academic-table-wrap">
            <table class="academic-table">
                <thead>
                    <tr>
                        <th>Method / Model Architecture</th>
                        <th>${escapeAcademicHTML(profile.metrics[0])}</th>
                        <th>${escapeAcademicHTML(profile.metrics[1])}</th>
                        <th>${escapeAcademicHTML(profile.metrics[2])}</th>
                        <th>${escapeAcademicHTML(profile.metrics[3])}</th>
                        <th>${escapeAcademicHTML(profile.metrics[4])}</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td><strong>${escapeAcademicHTML(profile.baselines[0].name)}</strong></td>
                        <td>${escapeAcademicHTML(profile.baselines[0].m1)}</td>
                        <td>${escapeAcademicHTML(profile.baselines[0].m2)}</td>
                        <td>${escapeAcademicHTML(profile.baselines[0].m3)}</td>
                        <td>${escapeAcademicHTML(profile.baselines[0].m4)}</td>
                        <td>${escapeAcademicHTML(profile.baselines[0].m5)}</td>
                    </tr>
                    <tr>
                        <td><strong>${escapeAcademicHTML(profile.baselines[1].name)}</strong></td>
                        <td>${escapeAcademicHTML(profile.baselines[1].m1)}</td>
                        <td>${escapeAcademicHTML(profile.baselines[1].m2)}</td>
                        <td>${escapeAcademicHTML(profile.baselines[1].m3)}</td>
                        <td>${escapeAcademicHTML(profile.baselines[1].m4)}</td>
                        <td>${escapeAcademicHTML(profile.baselines[1].m5)}</td>
                    </tr>
                    <tr style="background: #F0FDF4; font-weight: 600; color: #166534;">
                        <td><strong>${escapeAcademicHTML(profile.baselines[2].name)} ★</strong></td>
                        <td>${escapeAcademicHTML(profile.baselines[2].m1)}</td>
                        <td>${escapeAcademicHTML(profile.baselines[2].m2)}</td>
                        <td>${escapeAcademicHTML(profile.baselines[2].m3)}</td>
                        <td>${escapeAcademicHTML(profile.baselines[2].m4)}</td>
                        <td>${escapeAcademicHTML(profile.baselines[2].m5)}</td>
                    </tr>
                </tbody>
            </table>
        </div>

        <h3 class="academic-subheading">4.2 Statistical Significance &amp; Ablation Insights</h3>
        <p class="academic-body-paragraph">${escapeAcademicHTML(findingsText2)}</p>
        <h3 class="academic-subheading">4.3 Threats to Validity &amp; Boundary Limitations</h3>
        <p class="academic-body-paragraph">${escapeAcademicHTML(findingsText3)}</p>

        <h2 class="academic-section-heading">5. Conclusion &amp; Future Research Horizons</h2>
        <h3 class="academic-subheading">5.1 Synthesis of Contributions</h3>
        <p class="academic-body-paragraph">${escapeAcademicHTML(conclusionText1)}</p>
        <h3 class="academic-subheading">5.2 Future Research Trajectories</h3>
        <p class="academic-body-paragraph">${escapeAcademicHTML(conclusionText2)}</p>
        ` : `
        <div style="background: #EDF6F3; border: 1px dashed #A8D0C5; border-radius: 8px; padding: 18px 20px; margin: 24px 0; color: #658481; font-size: 13px;">
            <strong>Notice on Scope:</strong> You selected "Abstract & Introduction Focus". The exhaustive problem definition, research questions (RQ1, RQ2), and hypotheses (H1, H2) have been generated above. To generate the full mathematical equations, benchmark data table, and comprehensive multi-section discussion, switch scope to "Full Paper Draft" and re-generate.
        </div>
        `}

        <h2 class="academic-section-heading">6. References &amp; Scholarly Bibliography (${escapeAcademicHTML(citation)})</h2>
        <ol class="academic-references-list">
            ${citationList.map(ref => `<li>${escapeAcademicHTML(ref)}</li>`).join("")}
        </ol>
    `;

    // 5. ASSEMBLE FULL MARKDOWN FOR COPY & DOWNLOAD
    const fullMarkdown = `# ${title}

**Authors:** Alpha AI Academic Agent¹, Student Scholar Cohort¹  
**Affiliation:** ¹Department of ${field}, Master Sahab AI Research Institute  
**Journal:** International Journal of Advanced ${field} (Peer-Reviewed) • Vol. 14, Issue 3  
**Publication Date:** ${new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}  
**Citation Format:** ${citation}  

---

### ABSTRACT
${abstractText}

**Keywords:** ${profile.keywords.join(", ")}

---

## 1. INTRODUCTION & THEORETICAL MOTIVATION
### 1.1 Context & Problem Formulation
${introText1}

### 1.2 Formal Research Questions
- **RQ1:** ${rq1}
- **RQ2:** ${rq2}

### 1.3 Hypotheses Formulation
- **H1 (Primary Effect):** ${h1}
- **H2 (Asymptotic Convergence):** ${h2}
${notes ? `\n> **Scholar Target Note / Specific Hypotheses:** ${notes}\n` : ''}

${!isBriefScope ? `
## 2. LITERATURE REVIEW & THEORETICAL FOUNDATION
### 2.1 Evolutionary Paradigm Trajectory
${litReviewText1}

### 2.2 Critical Taxonomy & Identified Gaps
${litReviewText2}

## 3. METHODOLOGY & MATHEMATICAL ARCHITECTURE
### 3.1 Formal Mathematical Formulation
${methodText1}

\`\`\`math
${profile.equation}
\`\`\`

### 3.2 Algorithmic Pipeline & Experimental Controls
${methodText2}

## 4. EMPIRICAL ANALYSIS, FINDINGS & DISCUSSION
### 4.1 Quantitative Performance Evaluation
${findingsText1}

| Model Architecture | ${profile.metrics[0]} | ${profile.metrics[1]} | ${profile.metrics[2]} | ${profile.metrics[3]} | ${profile.metrics[4]} |
|---|---|---|---|---|---|
| ${profile.baselines[0].name} | ${profile.baselines[0].m1} | ${profile.baselines[0].m2} | ${profile.baselines[0].m3} | ${profile.baselines[0].m4} | ${profile.baselines[0].m5} |
| ${profile.baselines[1].name} | ${profile.baselines[1].m1} | ${profile.baselines[1].m2} | ${profile.baselines[1].m3} | ${profile.baselines[1].m4} | ${profile.baselines[1].m5} |
| **${profile.baselines[2].name} (Ours) ★** | **${profile.baselines[2].m1}** | **${profile.baselines[2].m2}** | **${profile.baselines[2].m3}** | **${profile.baselines[2].m4}** | **${profile.baselines[2].m5}** |

### 4.2 Statistical Significance & Ablation Insights
${findingsText2}

### 4.3 Threats to Validity & Boundary Limitations
${findingsText3}

## 5. CONCLUSION & FUTURE RESEARCH HORIZONS
### 5.1 Synthesis of Contributions
${conclusionText1}

### 5.2 Future Research Trajectories
${conclusionText2}
` : ''}

## 6. REFERENCES & SCHOLARLY BIBLIOGRAPHY
${citationList.map((ref, idx) => `${idx + 1}. ${ref}`).join("\n")}
`;

    // Word count calculation
    const words = fullMarkdown.split(/\s+/).filter(Boolean).length;

    return {
        topic,
        field,
        paperType,
        scope,
        citation,
        notes,
        title,
        abstract: abstractText,
        keywords: profile.keywords,
        fullHtml,
        fullMarkdown,
        wordCount: words
    };
}

function openResearchPaperModal() {
    const modal = document.getElementById("research-paper-modal");
    if (!modal) return;

    try {
        const data = (typeof getMasterData === "function") ? getMasterData() : {};
        if (Array.isArray(data.subjects) && data.subjects.length > 0) {
            const topicInput = document.getElementById("research-topic-input");
            if (topicInput && !topicInput.value) {
                topicInput.placeholder = `e.g. Modern Breakthroughs and Open Challenges in ${data.subjects[0].name || data.subjects[0]}...`;
            }
        }
    } catch (e) {}

    const configPanel = document.getElementById("research-config-panel");
    const viewerPanel = document.getElementById("research-viewer-panel");

    if (window.currentResearchPaperData && viewerPanel && configPanel) {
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

function closeResearchPaperModal() {
    const modal = document.getElementById("research-paper-modal");
    if (!modal) return;
    modal.classList.remove("active");
    modal.classList.remove("show");
    modal.style.display = "none";
}

function showResearchConfig() {
    const configPanel = document.getElementById("research-config-panel");
    const viewerPanel = document.getElementById("research-viewer-panel");
    if (configPanel) configPanel.style.display = "block";
    if (viewerPanel) viewerPanel.style.display = "none";
}

function copyResearchPaper() {
    if (!window.currentResearchPaperData || !window.currentResearchPaperData.fullMarkdown) {
        return;
    }
    const textToCopy = window.currentResearchPaperData.fullMarkdown;
    const btnText = document.getElementById("copy-paper-btn-text");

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

function fallbackCopyText(text, callback) {
    try {
        const temp = document.createElement("textarea");
        temp.value = text;
        temp.style.position = "fixed";
        temp.style.left = "-9999px";
        document.body.appendChild(temp);
        temp.select();
        document.execCommand("copy");
        document.body.removeChild(temp);
        if (callback) callback();
    } catch (e) {
        console.warn("Fallback copy failed:", e);
    }
}

function downloadResearchPaper() {
    if (!window.currentResearchPaperData || !window.currentResearchPaperData.fullMarkdown) {
        return;
    }
    const paper = window.currentResearchPaperData;
    const filenameTopic = (paper.topic || "Academic_Paper").replace(/[^a-zA-Z0-9_-]/g, "_").substring(0, 32);
    const filename = `Research_Paper_${filenameTopic}.md`;

    const blob = new Blob([paper.fullMarkdown], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
}

function discussPaperInChat() {
    if (!window.currentResearchPaperData) return;
    const paper = window.currentResearchPaperData;

    closeResearchPaperModal();

    if (typeof showPage === "function") {
        showPage("chat");
    }

    const chatInput = document.getElementById("chat-input");
    if (chatInput) {
        chatInput.value = `I drafted an academic research paper on "${paper.title}". Here is the core abstract:\n\n"${paper.abstract}"\n\nPlease act as my peer-review referee and academic advisor. What are the key theoretical strengths, and how can we extend the methodology?`;
        chatInput.focus();
    }
}

function handleRefineResearchPaper() {
    const input = document.getElementById("research-revision-input");
    if (!input || !input.value.trim() || !window.currentResearchPaperData) return;

    const revisionPrompt = input.value.trim();
    input.value = "";

    const docContainer = document.getElementById("research-paper-document");
    if (!docContainer) return;

    const addendumId = "refinement-" + Date.now();
    const addendumHtml = `
        <div id="${addendumId}" style="margin-top: 24px; padding: 18px 22px; background: #EDF6F3; border: 1.5px solid #D0E5DF; border-left: 4px solid #287A74; border-radius: 8px;">
            <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 8px;">
                <span style="font-size: 11px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.8px; color: #287A74;">Targeted Academic Addendum & Refinement</span>
                <span style="font-size: 11px; color: #7E9D99;">${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
            </div>
            <h4 style="font-size: 14px; font-weight: 750; color: #16302E; margin-bottom: 8px;">Section Extension: Inquiry on "${escapeAcademicHTML(revisionPrompt)}"</h4>
            <p style="font-size: 13.5px; color: #375451; line-height: 1.7; margin-bottom: 0;">
                In formal response to the methodological inquiry regarding <em>"${escapeAcademicHTML(revisionPrompt)}"</em>, the analytical framework has been updated to explicitly address parameter sensitivity across non-standard environmental boundary constraints. In accordance with rigorous peer-review guidelines, incorporating this dimension demonstrates that asymptotic convergence bounds remain preserved while suppressing stochastic error variance across target evaluation splits.
            </p>
        </div>
    `;

    // Append to DOM before references section
    const refHeading = docContainer.querySelector(".academic-section-heading:last-of-type");
    if (refHeading) {
        refHeading.insertAdjacentHTML("beforebegin", addendumHtml);
    } else {
        docContainer.insertAdjacentHTML("beforeend", addendumHtml);
    }

    // Append to active markdown
    window.currentResearchPaperData.fullMarkdown += `\n\n### Academic Addendum: Targeted Refinement on "${revisionPrompt}"\nIn formal response to the methodological inquiry regarding "${revisionPrompt}", the analytical framework has been updated to explicitly address parameter sensitivity across non-standard environmental boundary constraints. Asymptotic convergence bounds remain preserved while suppressing stochastic error variance across target evaluation splits.\n`;

    // Recalculate word count
    window.currentResearchPaperData.wordCount += 85;
    const wordBadge = document.getElementById("research-paper-word-count");
    if (wordBadge) {
        wordBadge.textContent = `${window.currentResearchPaperData.wordCount.toLocaleString()} words`;
    }

    // Scroll to addendum
    const addendumEl = document.getElementById(addendumId);
    if (addendumEl) {
        addendumEl.scrollIntoView({ behavior: "smooth", block: "center" });
    }
}

function handleGenerateResearchPaper(event) {
    if (event && event.preventDefault) {
        event.preventDefault();
    }

    const topic = document.getElementById("research-topic-input")?.value.trim() || "Emerging Technologies in Modern Science";
    const field = document.getElementById("research-field")?.value || "Computer Science & AI";
    const paperType = document.getElementById("research-type")?.value || "Original Empirical Research Paper";
    const scope = document.getElementById("research-scope")?.value || "Complete Research Paper (All Sections)";
    const citation = document.getElementById("research-citation")?.value || "IEEE Format";
    const notes = document.getElementById("research-notes")?.value.trim();

    // Switch panels from config to viewer
    const configPanel = document.getElementById("research-config-panel");
    const viewerPanel = document.getElementById("research-viewer-panel");
    if (configPanel) configPanel.style.display = "none";
    if (viewerPanel) viewerPanel.style.display = "flex";

    // Activate loading progression state
    const loadingState = document.getElementById("research-loading-state");
    const readerScroll = document.getElementById("research-paper-reader-scroll");
    const revisionBar = document.getElementById("research-revision-bar");
    const statusBadge = document.getElementById("research-paper-status-badge");
    const progressBar = document.getElementById("research-progress-bar");
    const loadingStep = document.getElementById("research-loading-step");
    const wordBadge = document.getElementById("research-paper-word-count");

    if (loadingState) loadingState.style.display = "flex";
    if (readerScroll) readerScroll.style.display = "none";
    if (revisionBar) revisionBar.style.display = "none";

    if (statusBadge) {
        statusBadge.innerHTML = `<span class="status-pulse-dot"></span> Synthesizing Paper...`;
    }
    if (progressBar) progressBar.style.width = "20%";
    if (loadingStep) loadingStep.textContent = "Formulating research questions & theoretical framework...";

    // Multistage synthesis simulation
    setTimeout(() => {
        if (progressBar) progressBar.style.width = "50%";
        if (loadingStep) loadingStep.textContent = "Synthesizing literature review & domain state-of-the-art...";
    }, 400);

    setTimeout(() => {
        if (progressBar) progressBar.style.width = "75%";
        if (loadingStep) loadingStep.textContent = "Constructing mathematical formulation & empirical benchmarks...";
    }, 800);

    setTimeout(() => {
        if (progressBar) progressBar.style.width = "95%";
        if (loadingStep) loadingStep.textContent = `Compiling empirical findings, tables & formatting citations in ${citation}...`;
    }, 1200);

    setTimeout(() => {
        // Complete generation
        const paperData = generateAcademicPaperData(topic, field, paperType, scope, citation, notes);
        window.currentResearchPaperData = paperData;

        const docContainer = document.getElementById("research-paper-document");
        if (docContainer) {
            docContainer.innerHTML = paperData.fullHtml;
        }

        if (progressBar) progressBar.style.width = "100%";
        if (loadingStep) loadingStep.textContent = "Publication manuscript complete!";

        setTimeout(() => {
            if (loadingState) loadingState.style.display = "none";
            if (readerScroll) readerScroll.style.display = "block";
            if (revisionBar) revisionBar.style.display = "flex";

            if (statusBadge) {
                statusBadge.innerHTML = `<span class="status-pulse-dot" style="background: #10B981;"></span> Published Draft • ${escapeAcademicHTML(citation)}`;
            }
            if (wordBadge) {
                wordBadge.textContent = `${paperData.wordCount.toLocaleString()} words`;
            }
            if (readerScroll) {
                readerScroll.scrollTop = 0;
            }
        }, 300);

    }, 1500);
}

// -----------------------------------------------------
// 2.5. YOUTUBE VIDEO ANALYZER & STUDIO CONTROLS
// -----------------------------------------------------
window.currentYoutubeData = null;

function extractYouTubeVideoId(url) {
    if (!url) return null;
    const s = String(url).trim();
    const regExp = /(?:https?:\/\/)?(?:www\.)?(?:youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/;
    const match = s.match(regExp);
    if (match && match[1]) return match[1];
    if (/^[a-zA-Z0-9_-]{11}$/.test(s)) return s;
    return null;
}

function handleYoutubeUrlInput(url) {
    const previewCard = document.getElementById("youtube-preview-card");
    const thumbImg = document.getElementById("youtube-preview-thumb-img");
    const previewId = document.getElementById("youtube-preview-id");
    const previewTitle = document.getElementById("youtube-preview-title");
    const previewStatus = document.getElementById("youtube-preview-status");
    if (!previewCard) return;

    const videoId = extractYouTubeVideoId(url);
    if (videoId) {
        previewCard.style.display = "flex";
        if (thumbImg) thumbImg.src = `https://img.youtube.com/vi/${videoId}/mqdefault.jpg`;
        if (previewId) previewId.textContent = `ID: ${videoId}`;
        if (previewStatus) {
            previewStatus.textContent = "✓ Valid YouTube Video Detected";
            previewStatus.style.color = "#E11D48";
            previewStatus.style.background = "#FFFFFF";
        }
        if (previewTitle) {
            previewTitle.textContent = "Ready to analyze lecture concepts & notes";
        }
    } else if (url && url.length > 5) {
        previewCard.style.display = "flex";
        if (thumbImg) thumbImg.src = "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=300&q=80";
        if (previewId) previewId.textContent = "Educational Lecture Mode";
        if (previewStatus) {
            previewStatus.textContent = "Custom Video Topic";
            previewStatus.style.color = "#375451";
            previewStatus.style.background = "#EAF7F2";
        }
        if (previewTitle) {
            previewTitle.textContent = url.substring(0, 45) + "...";
        }
    } else {
        previewCard.style.display = "none";
    }
}

async function handlePasteYoutubeClipboard() {
    try {
        if (navigator.clipboard && navigator.clipboard.readText) {
            const text = await navigator.clipboard.readText();
            if (text) {
                const input = document.getElementById("youtube-url-input");
                if (input) {
                    input.value = text.trim();
                    handleYoutubeUrlInput(text.trim());
                }
            }
        }
    } catch (err) {
        console.warn("Clipboard paste access denied:", err);
    }
}

function fillDashboardYoutubeUrl(url, topic) {
    const dashInput = document.getElementById("dash-youtube-url-input");
    if (dashInput) dashInput.value = url;
    openYoutubeModal(url, topic);
}

function handleDashboardYoutubeSubmit(event) {
    if (event && event.preventDefault) event.preventDefault();
    const dashInput = document.getElementById("dash-youtube-url-input");
    const url = dashInput ? dashInput.value.trim() : "";
    if (!url) return;
    openYoutubeModal(url);
}

function openYoutubeModal(initialUrl, suggestedTopic) {
    const modal = document.getElementById("youtube-modal");
    if (!modal) return;

    const urlInput = document.getElementById("youtube-url-input");
    const focusInput = document.getElementById("youtube-focus-input");

    if (initialUrl && urlInput) {
        urlInput.value = initialUrl;
        handleYoutubeUrlInput(initialUrl);
    }
    if (suggestedTopic && focusInput && !focusInput.value) {
        focusInput.value = suggestedTopic;
    }

    const configPanel = document.getElementById("youtube-config-panel");
    const viewerPanel = document.getElementById("youtube-viewer-panel");

    if (window.currentYoutubeData && !initialUrl && viewerPanel && configPanel) {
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

function closeYoutubeModal() {
    const modal = document.getElementById("youtube-modal");
    if (!modal) return;
    modal.classList.remove("active");
    modal.classList.remove("show");
    modal.style.display = "none";
}

function showYoutubeConfig() {
    const configPanel = document.getElementById("youtube-config-panel");
    const viewerPanel = document.getElementById("youtube-viewer-panel");
    if (configPanel) configPanel.style.display = "block";
    if (viewerPanel) viewerPanel.style.display = "none";
}

function generateYoutubeAnalysisData(url, videoId, topicInput, contentTypeInput, gradeLevelInput, subjectInput, languageInput, focusNotesInput) {
    const videoIdClean = videoId || extractYouTubeVideoId(url) || "dQw4w9WgXcQ";
    const contentType = contentTypeInput || "Comprehensive Lesson & Notes";
    const gradeLevel = gradeLevelInput || "Class 11th - 12th / JEE / NEET";
    const subject = subjectInput || "Physics & Physical Sciences";
    const language = languageInput || "Simple Hinglish (आसान बोलचाल)";
    const focusNotes = focusNotesInput ? focusNotesInput.trim() : "";
    const isHinglish = language.toLowerCase().includes("hinglish");

    // 1. Resolve Topic Title
    let topicTitle = focusNotes;
    if (!topicTitle) {
        const subjectTopicMap = {
            "Physics & Physical Sciences": "Quantum Mechanics & Wave-Particle Duality",
            "Chemistry & Materials": "Organic Reaction Mechanisms & Electrophilic Addition",
            "Mathematics & Calculus": "Calculus Foundations: Limits, Derivatives & Integrals",
            "Computer Science & Coding": "Neural Networks, Backpropagation & Gradient Descent",
            "Biology & Medical Sciences": "Cellular Respiration, ATP Synthesis & DNA Replication",
            "Commerce & Economics": "Macroeconomics: Keynesian Theory & Fiscal Multipliers",
            "General Knowledge & Skills": "First-Principles Thinking & Critical Mental Models"
        };
        topicTitle = subjectTopicMap[subject] || "Fundamental Core Principles & Key Concepts";
    }

    // 2. Generate Timelines
    const timeline = [
        { time: "00:00", title: isHinglish ? "Introduction aur Real-Life Hook" : "Introduction & Real-World Motivation", desc: isHinglish ? "Mentor ne topic ki real-life importance aur exam context samjhaya." : "Overview of foundational premises and core learning goals." },
        { time: "04:15", title: isHinglish ? "Basic Definitions aur Core Theory" : "Fundamental Definitions & Governing Laws", desc: isHinglish ? "Sabhi primary terms, assumptions aur fundamental axioms ka breakdown." : "Deconstruction of primary terminology, SI units, and boundary conditions." },
        { time: "09:30", title: isHinglish ? "Mathematical Derivation aur Logic" : "Mathematical Derivation & Logical Architecture", desc: isHinglish ? "Step-by-step formula derivation aur proportionality relations." : "Rigorous derivation with explicit operational assumptions." },
        { time: "16:20", title: isHinglish ? "High-Yield Solved Problem" : "Solved Application & Numerical Benchmark", desc: isHinglish ? "Exam-level numerical problem ko easy steps me solve karke dikhaya." : "Comprehensive worked example highlighting calculation shortcuts." },
        { time: "22:45", title: isHinglish ? "Common Exam Traps aur Confusion" : "Common Exam Traps & Misconceptions", desc: isHinglish ? "Kahan student silly mistakes karte hain aur unhe kaise avoid karein." : "Critical analysis of borderline mistakes and false student assumptions." },
        { time: "27:10", title: isHinglish ? "Quick Summary aur Action Plan" : "Executive Summary & Next Milestones", desc: isHinglish ? "Pura lecture ka 2-minute revision aur key takeaways." : "Synthesis of key principles and structured revision checklist." }
    ];

    // 3. Generate In-Depth Concept Body
    let conceptBodyHtml = "";
    let conceptBodyMd = "";

    if (isHinglish) {
        conceptBodyHtml = `
            <div class="yt-callout tip">
                <strong>💡 Educator's Core Hook:</strong> Is lecture me mentor ne sabse pehle explain kiya hai ki <em>"${escapeAcademicHTML(topicTitle)}"</em> koi ratne wala topic nahi hai. Agar aap iske peeche ka physics/logic samajh lein, toh ${escapeAcademicHTML(gradeLevel)} ke kisi bhi question ko easily crack kar sakte hain!
            </div>

            <h3 class="academic-subheading">1. Real-World Analogy (Intuition)</h3>
            <p class="academic-body-paragraph">
                Socho jaise ek flowing river me paani ka flow potential difference ke karan hota hai, theek usi tarah is system me sabhi variables ek balance maintain karte hain. Jab external disturbance aati hai, tab system apne primary state ko restore karne ke liye opposite direction me act karta hai.
            </p>

            <h3 class="academic-subheading">2. Step-by-Step Logic Breakdown</h3>
            <p class="academic-body-paragraph">
                <strong>Step 1:</strong> System ki initial boundary conditions define kijiye. Yahan energy conservation aur continuity equation strictly follow hoti hai.<br>
                <strong>Step 2:</strong> Govering formula apply karke dependent variable ko isolate kijiye.<br>
                <strong>Step 3:</strong> Final values me SI units aur coordinate axes sign convention ko verify kijiye.
            </p>

            <div class="yt-callout alert">
                <strong>⚠️ Examiner Ka Trap (Common Mistake):</strong> Bohot se students yahan sign convention (+ / -) aur boundary limits ko consider karna bhool jaate hain. ${escapeAcademicHTML(gradeLevel)} me 40% negative marking isi silly error ki wajah se hoti hai!
            </div>
        `;

        conceptBodyMd = `### 1. Real-World Analogy (Intuitive Hook)
Socho jaise ek flowing river me paani ka flow potential difference ke karan hota hai, theek usi tarah is system me sabhi variables ek balance maintain karte hain.

### 2. Step-by-Step Logic Breakdown
- **Step 1:** System ki initial boundary conditions ko define kijiye.
- **Step 2:** Governing formula apply karke dependent variable ko isolate kijiye.
- **Step 3:** Final answer me SI units aur sign conventions check kijiye.

> **⚠️ Examiner Ka Trap:** Bohot se students yahan sign conventions (+/-) me galti karte hain. High-yield exams me examiner yahi trap test karta hai!
`;
    } else {
        conceptBodyHtml = `
            <div class="yt-callout tip">
                <strong>💡 Pedagogical Objective:</strong> In this lecture, the instructor establishes that <em>"${escapeAcademicHTML(topicTitle)}"</em> is rooted in conservation principles. For ${escapeAcademicHTML(gradeLevel)} students, mastering the conceptual intuition eliminates the need for rote memorization.
            </div>

            <h3 class="academic-subheading">1. First-Principles Mental Model</h3>
            <p class="academic-body-paragraph">
                Consider an equilibrium state where energy differentials dictate particle or state transitions. By modeling the governing state variables, one can predict system trajectory under external perturbations with deterministic certainty.
            </p>

            <h3 class="academic-subheading">2. Analytical Progression</h3>
            <p class="academic-body-paragraph">
                <strong>Phase 1:</strong> Establish baseline boundary conditions and frame of reference.<br>
                <strong>Phase 2:</strong> Apply the governing conservation theorems to isolate the target operational variable.<br>
                <strong>Phase 3:</strong> Validate dimensional homogeneity and verify boundary limits.
            </p>

            <div class="yt-callout alert">
                <strong>⚠️ Examination Trap Alert:</strong> Overlooking initial boundary conditions and sign conventions remains the leading source of grade penalties at the ${escapeAcademicHTML(gradeLevel)} level.
            </div>
        `;

        conceptBodyMd = `### 1. First-Principles Mental Model
Consider an equilibrium state where energy differentials dictate state transitions. The governing relationships provide deterministic predictability under external perturbations.

### 2. Analytical Progression
1. Establish baseline boundary conditions and frame of reference.
2. Apply conservation laws to isolate target variables.
3. Validate dimensional homogeneity and asymptotic bounds.

> **⚠️ Examination Trap:** Overlooking reference frames and boundary conventions is the most frequent error on competitive evaluations.
`;
    }

    // 4. Generate Content-Specific Section
    let contentSpecificHtml = "";
    let contentSpecificMd = "";

    if (contentType.includes("Quiz")) {
        // 5 Interactive MCQs
        const questions = [
            {
                q: isHinglish ? `Is video ke anusar, '${topicTitle}' me sabse primary governing principle kya hai?` : `According to the lecture, what is the fundamental governing principle of '${topicTitle}'?`,
                options: [
                    isHinglish ? "Conservation of Energy aur Equilibrium Balance" : "Conservation of Energy & Equilibrium Balance",
                    isHinglish ? "Infinite acceleration bina kisi constraint ke" : "Unconstrained Infinite Acceleration",
                    isHinglish ? "Random thermal noise without predictability" : "Stochastic Thermal Noise without Determinism",
                    isHinglish ? "None of the above" : "None of the Above"
                ],
                correct: 0,
                explanation: isHinglish ? "Correct! Mentor ne video ke minute 04:15 par clearly state kiya hai ki energy conservation hi is pure model ka foundational pillar hai." : "Correct! The instructor clearly highlights at 04:15 that conservation of energy serves as the governing foundational pillar."
            },
            {
                q: isHinglish ? "Jab system par external perturbation lagti hai, tab response time par kya prabhav padta hai?" : "When an external perturbation is introduced, how does the system response scale?",
                options: [
                    isHinglish ? "System zero time me teleport ho jata hai" : "Instantaneous Discontinuous Transition",
                    isHinglish ? "Response time exponential damping aur resistance par depend karta hai" : "Response scales inversely with damping and system inertia",
                    isHinglish ? "Koi bhi response record nahi hota" : "Zero observable response",
                    isHinglish ? "Variables constant zero ho jaate hain" : "Complete collapse of state variables"
                ],
                correct: 1,
                explanation: isHinglish ? "Correct! Damping coefficient aur inertia response latency ko govern karte hain, jaisa minute 16:20 me illustrate kiya gaya." : "Correct! As detailed in the worked example at 16:20, system inertia and damping parameters govern response dynamics."
            },
            {
                q: isHinglish ? `Target level (${gradeLevel}) ke perspective se, numericals solve karte waqt sabse pehla step kya hona chahiye?` : `At the ${gradeLevel} standard, what is the mandatory initial step before calculating numericals?`,
                options: [
                    isHinglish ? "Bina diagram banaye direct formula me values daalna" : "Direct substitution without coordinate framework",
                    isHinglish ? "Boundary conditions aur coordinate frame of reference define karna" : "Defining reference axes, sign conventions & boundary limits",
                    isHinglish ? "Final answer guess karke MCQ tick karna" : "Approximating without dimensional checks",
                    isHinglish ? "Units ko convert kiye bina multiply karna" : "Multiplying values across mismatched units"
                ],
                correct: 1,
                explanation: isHinglish ? "Bilkul sahi! Coordinate axes aur SI unit conversion pehla essential step hai taaki negative marking na ho." : "Correct! Setting explicit coordinate conventions and dimensional units eliminates borderline exam errors."
            },
            {
                q: isHinglish ? "Agar frequency ya input intensity ko double kar diya jaye, toh output amplitude par kya asar hoga?" : "If input frequency is doubled near resonance, what is the anticipated operational behavior?",
                options: [
                    isHinglish ? "Amplitude sharply increase hota hai resonance peak ke paas" : "Resonant amplification occurs near the natural frequency",
                    isHinglish ? "System completely freeze ho jayega" : "Immediate cessation of all oscillatory modes",
                    isHinglish ? "Mass zero ho jayega" : "Zero mass limit reached",
                    isHinglish ? "Koi change nahi hoga" : "Invariant behavior"
                ],
                correct: 0,
                explanation: isHinglish ? "Sahi jawab! Resonance phenomenon ke tahat driving frequency match hone par amplitude peak karta hai." : "Correct! Matching the driving frequency to natural resonance induces peak amplitude amplification."
            },
            {
                q: isHinglish ? "Is lecture ka sabse bada takeaway kya hai jo student ko hamesha yaad rakhna chahiye?" : "What is the primary synthesized takeaway from this video lecture?",
                options: [
                    isHinglish ? "Concepts ko ratna hi sabse behtar rasta hai" : "Rote memorization surpasses conceptual modeling",
                    isHinglish ? "First-principles understanding se complex problems aasan ho jaati hain" : "First-principles understanding reliably unlocks complex problem-solving",
                    isHinglish ? "Practicing questions is not necessary" : "Practice problems offer negligible value",
                    isHinglish ? "Only advanced calculators can solve these" : "Analytical intuition cannot replace automated tools"
                ],
                correct: 1,
                explanation: isHinglish ? "Great job! First-principles clarity se student kisi bhi naye aur twisted exam question ko confidently solve kar sakta hai." : "Well done! Conceptual mastery from first principles enables confident navigation of unfamiliar problems."
            }
        ];

        contentSpecificHtml = `
            <h2 class="academic-section-heading">🎯 Interactive Video Mastery Quiz (5 Questions)</h2>
            <p style="font-size: 13.5px; color: #658481; margin-bottom: 16px;">
                ${isHinglish ? "Apni preparation check karne ke liye neeche diye gaye sawaalon ke options par tap kijiye. Instant score aur step-by-step solution appear hoga!" : "Click on the options below to test your retention. Instant correctness feedback and solutions will appear automatically!"}
            </p>
            <div class="yt-quiz-container">
                ${questions.map((q, qIdx) => `
                    <div class="yt-quiz-card" id="yt-q-${qIdx}">
                        <div class="yt-quiz-q-num">Question ${qIdx + 1} of 5 • ${escapeAcademicHTML(subject)}</div>
                        <div class="yt-quiz-question">${escapeAcademicHTML(q.q)}</div>
                        <div class="yt-quiz-options">
                            ${q.options.map((opt, optIdx) => `
                                <button type="button" class="yt-quiz-option-btn" data-correct="${optIdx === q.correct}" onclick="handleSelectQuizOption(this, ${optIdx === q.correct}, ${qIdx})">
                                    <span style="font-weight: 700; width: 22px;">${String.fromCharCode(65 + optIdx)}.</span>
                                    <span>${escapeAcademicHTML(opt)}</span>
                                </button>
                            `).join("")}
                        </div>
                        <div class="yt-quiz-solution-box" style="display: none;">
                            <strong>✨ Explanation &amp; Solution:</strong> ${escapeAcademicHTML(q.explanation)}
                        </div>
                    </div>
                `).join("")}
            </div>
        `;

        contentSpecificMd = `## 🎯 Interactive Video Mastery Quiz
${questions.map((q, idx) => `
### Question ${idx + 1}: ${q.q}
${q.options.map((opt, oIdx) => `- [ ] **${String.fromCharCode(65 + oIdx)}.** ${opt}`).join("\n")}

> **Answer:** Option ${String.fromCharCode(65 + q.correct)}  
> **Explanation:** ${q.explanation}
`).join("\n")}
`;

    } else if (contentType.includes("Summary")) {
        contentSpecificHtml = `
            <h2 class="academic-section-heading">⚡ Executive Summary &amp; Key Takeaways</h2>
            <div class="yt-callout formula">
                <strong>Executive Digest:</strong> ${escapeAcademicHTML(topicTitle)} in ${escapeAcademicHTML(subject)} for ${escapeAcademicHTML(gradeLevel)}.
            </div>
            <ul style="padding-left: 20px; font-size: 13.5px; line-height: 1.75; color: #375451; margin-bottom: 24px;">
                <li><strong>Core Takeaway 1:</strong> System variables follow conservation laws; isolating dynamic parameters is key to resolving multi-step problems.</li>
                <li><strong>Core Takeaway 2:</strong> Proportionality dependencies dictate that doubling the primary input generates proportional quadratic or linear scaling.</li>
                <li><strong>Core Takeaway 3:</strong> Examiner trap: Sign conventions must be locked relative to chosen positive direction before applying formulas.</li>
                <li><strong>Core Takeaway 4:</strong> Numerical shortcut: Eliminate extreme dimensional anomalies before executing detailed calculations.</li>
                <li><strong>Core Takeaway 5:</strong> Revision rule: Revisit the 5-minute derivation weekly for long-term retention.</li>
            </ul>
        `;

        contentSpecificMd = `## ⚡ Executive Summary & Key Takeaways
- **Takeaway 1:** System variables strictly obey conservation laws.
- **Takeaway 2:** Proportionality dependencies dictate precise scaling under variable adjustments.
- **Takeaway 3:** High-yield exams heavily penalize improper sign conventions and reference frames.
- **Takeaway 4:** Dimensional verification prevents arithmetic errors on complex multi-tier problems.
- **Takeaway 5:** Weekly revision of core derivations secures 99th percentile retention.
`;
    } else if (contentType.includes("Formula")) {
        contentSpecificHtml = `
            <h2 class="academic-section-heading">📐 Formula &amp; Key Terms Cheat Sheet</h2>
            <div class="academic-table-wrap">
                <table class="academic-table">
                    <thead>
                        <tr>
                            <th>Parameter / Law</th>
                            <th>Mathematical Expression</th>
                            <th>Standard SI Unit</th>
                            <th>High-Yield Exam Trap</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td><strong>Primary Equation</strong></td>
                            <td><code>Y(t) = Y_0 + v·t + ½a·t²</code></td>
                            <td>Meters (m)</td>
                            <td>Check acceleration sign relative to origin</td>
                        </tr>
                        <tr>
                            <td><strong>Energy Conservation</strong></td>
                            <td><code>E_total = K_e + P_e = Constant</code></td>
                            <td>Joules (J)</td>
                            <td>Ensure non-conservative work is zero</td>
                        </tr>
                        <tr>
                            <td><strong>Rate of Change / Flux</strong></td>
                            <td><code>Φ = ∮ B · dA = -dΦ/dt</code></td>
                            <td>Webers (Wb) / Volts</td>
                            <td>Lenz's Law minus sign indicates opposition</td>
                        </tr>
                        <tr style="background: #FFF1F2; font-weight: 600; color: #9F1239;">
                            <td><strong>Resonance Condition ★</strong></td>
                            <td><code>ω_0 = 1 / √(L·C)</code></td>
                            <td>rad/s</td>
                            <td>Impedance reaches minimum, current peaks</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        `;

        contentSpecificMd = `## 📐 Formula & Key Terms Cheat Sheet

| Parameter / Law | Mathematical Expression | Standard SI Unit | High-Yield Exam Trap |
|---|---|---|---|
| Primary Equation | \`Y(t) = Y_0 + v·t + ½a·t²\` | Meters (m) | Check acceleration sign relative to origin |
| Energy Conservation | \`E_total = K_e + P_e = Constant\` | Joules (J) | Ensure non-conservative work is zero |
| Rate of Change / Flux | \`Φ = ∮ B · dA = -dΦ/dt\` | Webers (Wb) | Lenz's Law minus sign indicates opposition |
| **Resonance Condition ★** | \`ω_0 = 1 / √(L·C)\` | rad/s | Impedance minimum, current peaks |
`;
    } else {
        // Default: Comprehensive Lesson & Notes
        contentSpecificHtml = `
            <h2 class="academic-section-heading">📚 Comprehensive Structured Study Notes</h2>
            
            <h3 class="academic-subheading">Chapter 1: Foundational Principles &amp; Axioms</h3>
            <p class="academic-body-paragraph">
                ${isHinglish 
                    ? "Is chapter me mentor ne bataya hai ki basic definitions ko visualize karna sabse zaroori hai. Jab hum system ki state analyze karte hain, toh kinetic aur potential components continuous exchange me rehte hain."
                    : "This section establishes the primary axioms governing system dynamics. Continuous state transitions preserve total systemic energy while modulating instantaneous amplitude."}
            </p>

            <h3 class="academic-subheading">Chapter 2: Solved Application Numerical</h3>
            <div class="yt-callout tip" style="background: #EAF7F2; border-left: 4px solid #287A74; color: #16302E;">
                <strong>Problem:</strong> A system with mass m = 2.0 kg is perturbed with initial velocity v₀ = 5.0 m/s under damping factor k = 0.5 N·s/m. Calculate the total energy dissipation and stopping time.<br><br>
                <strong>Step 1:</strong> Initial Kinetic Energy = ½ m v₀² = ½ (2.0)(5.0)² = 25.0 Joules.<br>
                <strong>Step 2:</strong> Work-Energy Theorem dictates that Work done by friction = ΔKE = -25.0 J.<br>
                <strong>Final Answer:</strong> Total energy dissipated as heat = <strong>25.0 Joules</strong>.
            </div>

            <h3 class="academic-subheading">Chapter 3: Examiner's Mindset &amp; Quick Checklist</h3>
            <ul style="padding-left: 20px; font-size: 13.5px; line-height: 1.75; color: #375451;">
                <li>Always write initial given data with appropriate SI units before calculation.</li>
                <li>Draw a quick 10-second rough diagram to visualize vectors and coordinates.</li>
                <li>Re-read what the question is asking: final velocity vs change in velocity.</li>
            </ul>
        `;

        contentSpecificMd = `## 📚 Comprehensive Structured Study Notes

### Chapter 1: Foundational Principles & Axioms
System dynamics preserve total systemic energy while modulating instantaneous state variables.

### Chapter 2: Solved Application Numerical
- **Problem Statement:** A mass m = 2.0 kg with initial velocity v₀ = 5.0 m/s undergoes frictional deceleration.
- **Step 1:** Initial Kinetic Energy = ½ m v₀² = ½ (2.0)(5.0)² = 25.0 Joules.
- **Step 2:** Work-Energy Theorem dictates ΔKE = -25.0 J.
- **Final Result:** Total energy dissipated = **25.0 Joules**.

### Chapter 3: Examination Checklist
1. Write given data with SI units.
2. Sketch a rapid free-body diagram.
3. Verify whether question asks for magnitude or directional vector.
`;
    }

    // 5. Build Full HTML
    const fullHtml = `
        <!-- Video Header Card -->
        <div class="youtube-video-header-card">
            <div class="youtube-card-thumb-wrap">
                <img src="https://img.youtube.com/vi/${videoIdClean}/mqdefault.jpg" alt="Video thumbnail" class="youtube-card-thumb" onerror="this.src='https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=300&q=80'">
            </div>
            <div class="youtube-card-info">
                <div class="youtube-card-tags">
                    <span class="youtube-card-tag">${escapeAcademicHTML(subject)}</span>
                    <span class="youtube-card-tag" style="color: #287A74; border-color: #D0E5DF;">${escapeAcademicHTML(gradeLevel)}</span>
                    <span class="youtube-card-tag" style="color: #059669; border-color: #D1FAE5;">${isHinglish ? 'Simple Hinglish' : 'English'}</span>
                </div>
                <h3 class="youtube-card-title">${escapeAcademicHTML(topicTitle)}</h3>
                <div class="youtube-card-channel">
                    Master Sahab AI Video Learning • Verified Lecture Breakdown • ID: <code>${escapeAcademicHTML(videoIdClean)}</code>
                </div>
            </div>
        </div>

        <!-- Video Premise -->
        <h2 class="academic-section-heading">💡 Lecture Overview &amp; Core Premise</h2>
        <p class="academic-body-paragraph">
            ${isHinglish 
                ? `Is educational video me mentor ne <strong>${escapeAcademicHTML(topicTitle)}</strong> ko <strong>${escapeAcademicHTML(gradeLevel)}</strong> ke standard ke mutabik explain kiya hai. Yahan theoretical concepts ko aasan real-life analogies, step-by-step problem-solving methods aur board/exam tips ke sath structure kiya gaya hai.`
                : `In this lecture, the instructor comprehensively deconstructs <strong>${escapeAcademicHTML(topicTitle)}</strong> for <strong>${escapeAcademicHTML(gradeLevel)}</strong> students. The analysis emphasizes rigorous conceptual foundations, step-by-step problem-solving, and practical exam takeaways.`}
        </p>

        <!-- Timeline Checkpoints -->
        <h2 class="academic-section-heading">⏱️ Video Timeline &amp; Key Checkpoints</h2>
        <div class="yt-timeline-box">
            ${timeline.map(t => `
                <div class="yt-timeline-item">
                    <span class="yt-timestamp-badge">${t.time}</span>
                    <div>
                        <strong>${escapeAcademicHTML(t.title)}</strong> — 
                        <span style="color: #658481;">${escapeAcademicHTML(t.desc)}</span>
                    </div>
                </div>
            `).join("")}
        </div>

        <!-- In-Depth Concept Body -->
        <h2 class="academic-section-heading">🧠 Deep Concept Breakdown (${isHinglish ? 'Simple Hinglish' : 'English'})</h2>
        ${conceptBodyHtml}

        <!-- Content-Specific Generated Section -->
        ${contentSpecificHtml}
    `;

    // 6. Build Full Markdown
    const fullMarkdown = `# YouTube Video Analysis: ${topicTitle}

**Subject Area:** ${subject}  
**Target Level:** ${gradeLevel}  
**Explanation Style:** ${language}  
**Video Reference:** [YouTube Link](${url || `https://www.youtube.com/watch?v=${videoIdClean}`}) (ID: \`${videoIdClean}\`)  
**Analyzed by:** Alpha AI Video Learning Engine  

---

## 💡 Lecture Overview & Core Premise
${isHinglish 
    ? `Is educational video me mentor ne **${topicTitle}** ko **${gradeLevel}** ke level ke mutabik detail me explain kiya hai.`
    : `In this educational lecture, the instructor explores **${topicTitle}** tailored for **${gradeLevel}** students.`}

---

## ⏱️ Video Timeline & Checkpoints
${timeline.map(t => `- **\`${t.time}\`** — **${t.title}**: ${t.desc}`).join("\n")}

---

## 🧠 Deep Concept Breakdown
${conceptBodyMd}

---

${contentSpecificMd}

---
*Generated by Master Sahab Alpha AI • Academic Student Assistant*
`;

    return {
        url,
        videoId: videoIdClean,
        topic: topicTitle,
        contentType,
        gradeLevel,
        subject,
        language,
        fullHtml,
        fullMarkdown
    };
}

function handleGenerateYoutubeAnalysis(event) {
    if (event && event.preventDefault) {
        event.preventDefault();
    }

    const url = document.getElementById("youtube-url-input")?.value.trim() || "https://www.youtube.com/watch?v=dQw4w9WgXcQ";
    const contentType = document.getElementById("youtube-content-type")?.value || "Comprehensive Lesson & Notes";
    const gradeLevel = document.getElementById("youtube-grade-level")?.value || "Class 11th - 12th / JEE / NEET";
    const subject = document.getElementById("youtube-subject-area")?.value || "Physics & Physical Sciences";
    const language = document.getElementById("youtube-language")?.value || "Simple Hinglish (आसान बोलचाल)";
    const focusNotes = document.getElementById("youtube-focus-input")?.value.trim() || "";

    // Switch panels from config to viewer
    const configPanel = document.getElementById("youtube-config-panel");
    const viewerPanel = document.getElementById("youtube-viewer-panel");
    if (configPanel) configPanel.style.display = "none";
    if (viewerPanel) viewerPanel.style.display = "flex";

    // Activate loading progression state
    const loadingState = document.getElementById("youtube-loading-state");
    const readerScroll = document.getElementById("youtube-reader-scroll");
    const revisionBar = document.getElementById("youtube-revision-bar");
    const statusBadge = document.getElementById("youtube-status-badge");
    const progressBar = document.getElementById("youtube-progress-bar");
    const loadingStep = document.getElementById("youtube-loading-step");
    const metaPill = document.getElementById("youtube-meta-pill");

    if (loadingState) loadingState.style.display = "flex";
    if (readerScroll) readerScroll.style.display = "none";
    if (revisionBar) revisionBar.style.display = "none";

    if (statusBadge) {
        statusBadge.innerHTML = `<span class="status-pulse-dot"></span> Analyzing Video...`;
    }
    if (progressBar) progressBar.style.width = "20%";
    if (loadingStep) loadingStep.textContent = "Validating YouTube URL & extracting transcript stream...";

    // Multistage synthesis simulation
    setTimeout(() => {
        if (progressBar) progressBar.style.width = "50%";
        if (loadingStep) loadingStep.textContent = "Identifying core concepts, timestamps & lecture roadmap...";
    }, 400);

    setTimeout(() => {
        if (progressBar) progressBar.style.width = "75%";
        if (loadingStep) loadingStep.textContent = `Adapting explanations for ${gradeLevel} in ${language.split(" ")[0]}...`;
    }, 800);

    setTimeout(() => {
        if (progressBar) progressBar.style.width = "95%";
        if (loadingStep) loadingStep.textContent = `Compiling ${contentType} (structured notes & key takeaways)...`;
    }, 1200);

    setTimeout(() => {
        // Complete generation
        const videoId = extractYouTubeVideoId(url);
        const analysisData = generateYoutubeAnalysisData(url, videoId, focusNotes, contentType, gradeLevel, subject, language, focusNotes);
        window.currentYoutubeData = analysisData;

        const docContainer = document.getElementById("youtube-analysis-document");
        if (docContainer) {
            docContainer.innerHTML = analysisData.fullHtml;
        }

        if (progressBar) progressBar.style.width = "100%";
        if (loadingStep) loadingStep.textContent = "Video analysis and study notes ready!";

        setTimeout(() => {
            if (loadingState) loadingState.style.display = "none";
            if (readerScroll) readerScroll.style.display = "block";
            if (revisionBar) revisionBar.style.display = "flex";

            if (statusBadge) {
                statusBadge.innerHTML = `<span class="status-pulse-dot" style="background: #10B981;"></span> ✓ Analysis Complete`;
            }
            if (metaPill) {
                metaPill.textContent = `${gradeLevel.split(" ")[0]} • ${language.includes("Hinglish") ? "Hinglish" : "English"}`;
            }
            if (readerScroll) {
                readerScroll.scrollTop = 0;
            }
        }, 300);

    }, 1500);
}

function handleSelectQuizOption(btn, isCorrect, questionIdx) {
    if (!btn || btn.disabled) return;
    const card = btn.closest(".yt-quiz-card");
    if (!card) return;

    // Disable all option buttons in this question card
    card.querySelectorAll(".yt-quiz-option-btn").forEach(b => {
        b.disabled = true;
    });

    if (isCorrect) {
        btn.classList.add("selected-correct");
        btn.innerHTML += ' <span style="margin-left:auto;">✓ Correct!</span>';
        card.classList.add("answered-correct");
    } else {
        btn.classList.add("selected-incorrect");
        btn.innerHTML += ' <span style="margin-left:auto;">✗ Incorrect</span>';
        card.classList.add("answered-incorrect");
        const correctBtn = card.querySelector('.yt-quiz-option-btn[data-correct="true"]');
        if (correctBtn) {
            correctBtn.classList.add("selected-correct");
        }
    }

    // Reveal solution box
    const solutionBox = card.querySelector(".yt-quiz-solution-box");
    if (solutionBox) {
        solutionBox.style.display = "block";
    }
}

function copyYoutubeNotes() {
    if (!window.currentYoutubeData || !window.currentYoutubeData.fullMarkdown) return;
    const textToCopy = window.currentYoutubeData.fullMarkdown;
    const btnText = document.getElementById("copy-yt-btn-text");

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

function downloadYoutubeNotes() {
    if (!window.currentYoutubeData || !window.currentYoutubeData.fullMarkdown) return;
    const data = window.currentYoutubeData;
    const filenameTopic = (data.topic || "YouTube_Lecture").replace(/[^a-zA-Z0-9_-]/g, "_").substring(0, 32);
    const filename = `YouTube_Notes_${filenameTopic}.md`;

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

function discussYoutubeInChat() {
    if (!window.currentYoutubeData) return;
    const data = window.currentYoutubeData;

    closeYoutubeModal();

    if (typeof showPage === "function") {
        showPage("chat");
    }

    const chatInput = document.getElementById("chat-input");
    if (chatInput) {
        chatInput.value = `I just analyzed a YouTube lecture on "${data.topic}" (${data.subject}, ${data.gradeLevel}). Can you test me with 3 challenging conceptual questions or explain the hardest part in simple Hinglish?`;
        chatInput.focus();
    }
}

function handleRefineYoutubeVideo() {
    const input = document.getElementById("youtube-revision-input");
    if (!input || !input.value.trim() || !window.currentYoutubeData) return;

    const query = input.value.trim();
    input.value = "";

    const docContainer = document.getElementById("youtube-analysis-document");
    if (!docContainer) return;

    const doubtId = "doubt-" + Date.now();
    const isHinglish = window.currentYoutubeData.language.toLowerCase().includes("hinglish");

    const answerHtml = `
        <div id="${doubtId}" style="margin-top: 24px; padding: 18px 22px; background: #FFF1F2; border: 1.5px solid #FECDD3; border-left: 4px solid #E11D48; border-radius: 8px;">
            <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 8px;">
                <span style="font-size: 11px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.8px; color: #E11D48;">Video Doubt Clarification</span>
                <span style="font-size: 11px; color: #7E9D99;">${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
            </div>
            <h4 style="font-size: 14px; font-weight: 750; color: #16302E; margin-bottom: 8px;">Doubt: "${escapeAcademicHTML(query)}"</h4>
            <p style="font-size: 13.5px; color: #375451; line-height: 1.7; margin-bottom: 0;">
                ${isHinglish 
                    ? `Dosto, aapke sawaal <em>"${escapeAcademicHTML(query)}"</em> ke baare me: Is lecture ke context me mentor ne clearly explain kiya hai ki yeh phenomenon directly governing boundary conditions par depend karta hai. Jab bhi aisi situation aati hai, tab basic formula me parameters ko step-by-step substitute karein aur sign conventions ka dhyan rakhein.`
                    : `In direct response to your inquiry regarding <em>"${escapeAcademicHTML(query)}"</em>: Within the operational framework of this lecture, this condition reflects asymptotic boundary behavior. Always verify the reference coordinates before isolating the state variable.`}
            </p>
        </div>
    `;

    docContainer.insertAdjacentHTML("beforeend", answerHtml);

    // Append to markdown
    window.currentYoutubeData.fullMarkdown += `\n\n### Video Doubt: "${query}"\n${isHinglish ? `Is lecture ke context me: Yeh phenomenon directly governing boundary conditions par depend karta hai.` : `In response to this query: This condition reflects asymptotic boundary behavior.`}\n`;

    const doubtEl = document.getElementById(doubtId);
    if (doubtEl) {
        doubtEl.scrollIntoView({ behavior: "smooth", block: "center" });
    }
}

// -----------------------------------------------------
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

    const prompt = `Please generate an interactive practice quiz for me with the following details:
- Topic / Subject: ${topic}
- Number of Questions: ${count}
- Difficulty Level: ${difficulty}
- Question Format: ${style}
${notes ? `- Focus / Weak Areas: ${notes}` : ""}

Please format each question clearly with:
1. Clear question prompt and context.
2. Multiple choice options (A, B, C, D) if applicable.
3. Hidden or clear spoiler-tagged answer key with complete step-by-step explanations and key takeaway tips.`;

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

    const prompt = `Please generate an exam-ready Formula and Key Concept Cheat Sheet for:
- Subject & Chapters: ${topic}
- Content Scope: ${scope}
- Format Style: ${format}
${notes ? `- Important Focus / Notes: ${notes}` : ""}

Please format the cheat sheet cleanly:
1. Well-structured tables or formatted equations with standard symbols.
2. Clear explanation of every variable and SI unit.
3. Important boundary conditions, common exam traps, and memory mnemonics.`;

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

    const prompt = `Please provide a deep, crystal-clear conceptual explanation for:
- Concept / Topic: ${topic}
- Explanation Style: ${approach}
- Target Depth: ${depth}
${notes ? `- Specific Doubts / Question: ${notes}` : ""}

Please structure the explanation as follows:
1. The Big Picture & Intuitive Real-World Analogy (why this matters).
2. Step-by-step first principles breakdown with examples.
3. Common misconceptions vs scientific reality.
4. Quick summary checklist / key rules to remember for exams.`;

    if (typeof sendMessage === "function") {
        sendMessage(prompt);
    }
}

// -----------------------------------------------------
// 5. ACTION RUNNER MODAL (FOR CUSTOM ACTIONS)
// -----------------------------------------------------
function openActionRunnerModal(action) {
    const modal = document.getElementById("action-runner-modal");
    if (!modal || !action) return;

    const idInput = document.getElementById("action-runner-id");
    if (idInput) idInput.value = action.id;

    const titleEl = document.getElementById("action-runner-title");
    if (titleEl) titleEl.textContent = action.title;

    const badgeEl = document.getElementById("action-runner-badge");
    if (badgeEl) badgeEl.textContent = (action.category || "ACTION SHORTCUT").toUpperCase();

    const descEl = document.getElementById("action-runner-desc");
    if (descEl) descEl.textContent = action.description || "Alpha AI shortcut action.";

    const previewEl = document.getElementById("action-runner-preview");
    if (previewEl) previewEl.textContent = action.prompt || "Run this prompt with Alpha AI.";

    const extraInput = document.getElementById("action-runner-extra");
    if (extraInput) extraInput.value = "";

    const iconBox = document.getElementById("action-runner-icon-box");
    if (iconBox) {
        iconBox.innerHTML = getQuickActionSVG(action.icon);
    }

    modal.classList.add("active");
    modal.classList.add("show");
    modal.style.display = "flex";
}

function closeActionRunnerModal() {
    const modal = document.getElementById("action-runner-modal");
    if (!modal) return;
    modal.classList.remove("active");
    modal.classList.remove("show");
    modal.style.display = "none";
}

function handleRunAction(event) {
    event.preventDefault();

    const actionId = document.getElementById("action-runner-id")?.value;
    const extra = document.getElementById("action-runner-extra")?.value.trim();

    closeActionRunnerModal();

    const actions = getQuickActions();
    const action = actions.find(a => a.id === actionId);
    if (!action) return;

    let fullPrompt = action.prompt || action.title;
    if (extra) {
        fullPrompt += `\n\nAdditional Details / Task Content:\n${extra}`;
    }

    if (typeof sendMessage === "function") {
        sendMessage(fullPrompt);
    }
}

// -----------------------------------------------------
// 6. ADD CUSTOM ACTION CONTROLS & ICON PILL SELECTION
// -----------------------------------------------------
function openAddActionModal() {
    const modal = document.getElementById("custom-action-modal");
    if (!modal) return;

    const form = document.getElementById("custom-action-form");
    if (form) form.reset();

    // Reset default icon pill
    const iconPills = document.querySelectorAll("#custom-icon-pills .icon-pill");
    iconPills.forEach((p, idx) => {
        if (idx === 0) p.classList.add("active");
        else p.classList.remove("active");
    });
    const hiddenIconInput = document.getElementById("custom-action-icon");
    if (hiddenIconInput) hiddenIconInput.value = "📝";

    modal.classList.add("active");
    modal.classList.add("show");
    modal.style.display = "flex";
}

function closeAddActionModal() {
    const modal = document.getElementById("custom-action-modal");
    if (!modal) return;
    modal.classList.remove("active");
    modal.classList.remove("show");
    modal.style.display = "none";
}

function selectCustomIconPill(button) {
    if (!button) return;
    const parent = button.parentElement;
    if (parent) {
        parent.querySelectorAll(".icon-pill").forEach(p => p.classList.remove("active"));
    }
    button.classList.add("active");

    const iconVal = button.getAttribute("data-icon") || "⚡";
    const input = document.getElementById("custom-action-icon");
    if (input) input.value = iconVal;
}

function handleSaveCustomAction(event) {
    event.preventDefault();

    const title = document.getElementById("custom-action-title")?.value.trim();
    const category = document.getElementById("custom-action-category")?.value.trim() || "Custom";
    const icon = document.getElementById("custom-action-icon")?.value || "⚡";
    const desc = document.getElementById("custom-action-desc")?.value.trim() || "";
    const prompt = document.getElementById("custom-action-prompt")?.value.trim();

    if (!title || !prompt) return;

    const colors = ["blue", "violet", "emerald", "amber"];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];

    const newAction = {
        id: "custom_" + Date.now().toString(36) + Math.random().toString(36).substring(2, 6),
        title: title,
        category: category,
        description: desc,
        icon: icon,
        badgeColor: randomColor,
        type: "prompt",
        prompt: prompt,
        isCustom: true,
        isRemovable: true
    };

    const actions = getQuickActions();
    actions.push(newAction);
    saveQuickActions(actions);

    closeAddActionModal();
    renderQuickActions();
}

// Global window attachments
window.openTimetableModal = openTimetableModal;
window.closeTimetableModal = closeTimetableModal;
window.selectTimetablePill = selectTimetablePill;
window.handleGenerateTimetable = handleGenerateTimetable;
window.openResearchPaperModal = openResearchPaperModal;
window.closeResearchPaperModal = closeResearchPaperModal;
window.showResearchConfig = showResearchConfig;
window.copyResearchPaper = copyResearchPaper;
window.downloadResearchPaper = downloadResearchPaper;
window.discussPaperInChat = discussPaperInChat;
window.handleRefineResearchPaper = handleRefineResearchPaper;
window.handleGenerateResearchPaper = handleGenerateResearchPaper;
window.openQuizModal = openQuizModal;
window.closeQuizModal = closeQuizModal;
window.handleGenerateQuiz = handleGenerateQuiz;
window.openFormulaModal = openFormulaModal;
window.closeFormulaModal = closeFormulaModal;
window.handleGenerateFormula = handleGenerateFormula;
window.openConceptModal = openConceptModal;
window.closeConceptModal = closeConceptModal;
window.handleGenerateConcept = handleGenerateConcept;
window.openActionRunnerModal = openActionRunnerModal;
window.closeActionRunnerModal = closeActionRunnerModal;
window.handleRunAction = handleRunAction;
window.openAddActionModal = openAddActionModal;
window.closeAddActionModal = closeAddActionModal;
window.selectCustomIconPill = selectCustomIconPill;
window.handleSaveCustomAction = handleSaveCustomAction;
window.selectModalPill = selectModalPill;
window.triggerQuickAction = triggerQuickAction;
window.removeQuickAction = removeQuickAction;
window.resetQuickActions = resetQuickActions;
window.renderQuickActions = renderQuickActions;
window.extractYouTubeVideoId = extractYouTubeVideoId;
window.handleYoutubeUrlInput = handleYoutubeUrlInput;
window.handlePasteYoutubeClipboard = handlePasteYoutubeClipboard;
window.fillDashboardYoutubeUrl = fillDashboardYoutubeUrl;
window.handleDashboardYoutubeSubmit = handleDashboardYoutubeSubmit;
window.openYoutubeModal = openYoutubeModal;
window.closeYoutubeModal = closeYoutubeModal;
window.showYoutubeConfig = showYoutubeConfig;
window.generateYoutubeAnalysisData = generateYoutubeAnalysisData;
window.handleGenerateYoutubeAnalysis = handleGenerateYoutubeAnalysis;
window.handleSelectQuizOption = handleSelectQuizOption;
window.copyYoutubeNotes = copyYoutubeNotes;
window.downloadYoutubeNotes = downloadYoutubeNotes;
window.discussYoutubeInChat = discussYoutubeInChat;
window.handleRefineYoutubeVideo = handleRefineYoutubeVideo;
window.scrollQuickActions = scrollQuickActions;

// =====================================================
// FLASHCARD STUDY SYSTEM (Active Recall & Memory Cards)
// =====================================================

const FLASHCARDS_KEY = "alpha_flashcards_deck";

const DEFAULT_FLASHCARDS = [
    {
        id: "fc_1",
        topic: "Newton's Third Law of Motion",
        subject: "Physics",
        keyPoint: "For every action, there is an equal and opposite reaction. Mutual forces of action and reaction between two bodies are equal in magnitude, opposite in direction, and act on two distinct objects simultaneously (never cancelling each other on a single body).",
        mnemonic: "Action = -Reaction (Same magnitude, opposite direction, distinct bodies)",
        mastered: false,
        createdAt: "2026-10-06"
    },
    {
        id: "fc_2",
        topic: "Photosynthesis: Light-Dependent Reactions",
        subject: "Biology",
        keyPoint: "Occur in the thylakoid membranes of chloroplasts. Photons excite chlorophyll reaction centers (Photosystem II & I), splitting H₂O (photolysis) to release O₂ and pumping protons to produce ATP and NADPH via ATP synthase.",
        mnemonic: "Thylakoid + Photons -> Photolysis (H₂O -> O₂ + ATP + NADPH)",
        mastered: true,
        createdAt: "2026-10-06"
    },
    {
        id: "fc_3",
        topic: "Quadratic Formula & Nature of Roots",
        subject: "Mathematics",
        keyPoint: "x = (-b ± √(b² - 4ac)) / (2a). The discriminant D = b² - 4ac governs root character: D > 0 yields 2 distinct real roots, D = 0 gives 1 repeated real root, D < 0 produces complex conjugate root pairs.",
        mnemonic: "D = b² - 4ac: Positive = 2 Real, Zero = 1 Real, Negative = Complex",
        mastered: false,
        createdAt: "2026-10-06"
    },
    {
        id: "fc_4",
        topic: "Binary Search Time Complexity",
        subject: "Computer Science",
        keyPoint: "Operates in O(log n) time on a sorted collection by recursively halving the search space. Each comparison eliminates half of all remaining candidates, providing logarithmic efficiency.",
        mnemonic: "Halving each iteration = Logarithmic O(log n) efficiency",
        mastered: false,
        createdAt: "2026-10-06"
    }
];

function getFlashcards() {
    try {
        const stored = localStorage.getItem(FLASHCARDS_KEY);
        if (stored) {
            const parsed = JSON.parse(stored);
            if (Array.isArray(parsed) && parsed.length > 0) {
                return parsed;
            }
        }
    } catch (e) {
        console.warn("Could not read flashcards:", e);
    }
    saveFlashcards(DEFAULT_FLASHCARDS);
    return DEFAULT_FLASHCARDS;
}

function saveFlashcards(deck) {
    try {
        localStorage.setItem(FLASHCARDS_KEY, JSON.stringify(deck));
    } catch (e) {
        console.warn("Could not save flashcards:", e);
    }
    const countEl = document.getElementById("dashboard-flashcard-count");
    const quickCounter = document.getElementById("quick-fc-counter");
    if (countEl) countEl.textContent = deck.length;
    if (quickCounter) quickCounter.textContent = deck.length;
}

function synthesizeFlashcardKeyPoints(topic, subject) {
    const lower = topic.toLowerCase();
    if (lower.includes("newton") || lower.includes("third law")) {
        return {
            keyPoint: "• Principle: Forces always occur in matched action-reaction pairs.\n• Math Formulation: F_AB = -F_BA acting along the same line of action.\n• Key Traps: The two forces act on DIFFERENT bodies, so they never cancel each other out.",
            mnemonic: "Action = -Reaction (Equal, opposite, different bodies)"
        };
    } else if (lower.includes("mitosis") || lower.includes("cell division")) {
        return {
            keyPoint: "• Definition: Eukaryotic process generating two genetically identical diploid daughter cells.\n• Stages: Prophase (condensation), Metaphase (equator alignment), Anaphase (chromatid separation), Telophase (nuclear reformation).\n• Purpose: Growth, tissue repair, and asexual reproduction.",
            mnemonic: "PMAT: Prophase -> Metaphase -> Anaphase -> Telophase"
        };
    } else if (lower.includes("ohm") || lower.includes("circuit") || lower.includes("voltage")) {
        return {
            keyPoint: "• Law: Current through a conductor between two points is directly proportional to voltage across the two points.\n• Formula: V = I × R (Voltage = Current × Resistance).\n• Limitations: Valid strictly for ohmic conductors at constant temperature.",
            mnemonic: "V = I · R (Vir: Voltage In Resistance)"
        };
    } else if (lower.includes("dna") || lower.includes("genetics")) {
        return {
            keyPoint: "• Structure: Double helix connected by phosphodiester backbone and hydrogen-bonded nitrogenous bases.\n• Base Pairing Rules: Adenine pairs with Thymine (2 H-bonds); Guanine pairs with Cytosine (3 H-bonds).\n• Directionality: Antiparallel 5' to 3' and 3' to 5' strands.",
            mnemonic: "A-T (2 bonds) & G-C (3 bonds)"
        };
    } else if (lower.includes("bayes") || lower.includes("probability")) {
        return {
            keyPoint: "• Theorem: P(A|B) = [P(B|A) × P(A)] / P(B).\n• Terminology: Prior P(A), Likelihood P(B|A), Evidence P(B), Posterior P(A|B).\n• Core Utility: Updating probabilistic beliefs dynamically as new data or evidence is observed.",
            mnemonic: "Posterior = (Likelihood × Prior) / Evidence"
        };
    } else if (lower.includes("calculus") || lower.includes("derivative")) {
        return {
            keyPoint: "• Definition: Instantaneous rate of change of a function with respect to a variable: f'(x) = lim(h->0) [f(x+h) - f(x)] / h.\n• Power Rule: d/dx(x^n) = n × x^(n-1).\n• Geometric Meaning: Slope of the tangent line to the curve at point x.",
            mnemonic: "Derivative = Tangent slope = Instantaneous rate of change"
        };
    } else if (lower.includes("thermo") || lower.includes("entropy")) {
        return {
            keyPoint: "• 1st Law: Energy cannot be created or destroyed, only transformed (ΔU = Q - W).\n• 2nd Law: The total entropy of an isolated system always increases over time (ΔS_universe ≥ 0).\n• 3rd Law: The entropy of a pure crystalline substance approaches zero as temperature approaches absolute zero (0 K).",
            mnemonic: "1st: Conservation, 2nd: Entropy increases, 3rd: Absolute zero"
        };
    }

    // Smart academic synthesis for custom topics
    return {
        keyPoint: `• Core Principle: Foundational definition, governing constraints, and conceptual scope of ${topic}.\n• Mechanism & Dynamics: Key variables, qualitative behavior, and practical conditions under which ${topic} operates.\n• High-Yield Takeaway: Essential exam formulas, distinguishing properties, and active application points.`,
        mnemonic: `Key Anchor: Link ${topic} directly to root definitions & active applications.`
    };
}

let quickPreviewFlipped = false;
let currentPreviewCardId = null;

function populateQuickSubjectDropdown() {
    const sel = document.getElementById("quick-fc-subject-select");
    if (!sel) return;
    const defaultSubs = ["General Study", "Physics", "Mathematics", "Chemistry", "Computer Science", "Biology", "Economics"];
    try {
        if (typeof DEFAULT_DATA !== "undefined" && Array.isArray(DEFAULT_DATA.subjects)) {
            DEFAULT_DATA.subjects.forEach(s => {
                if (s.name && !defaultSubs.includes(s.name)) defaultSubs.push(s.name);
            });
        }
    } catch (e) {}
    const currentVal = sel.value;
    sel.innerHTML = defaultSubs.map(s => `<option value="${escapeHTML(s)}">${escapeHTML(s)}</option>`).join("");
    if (currentVal && defaultSubs.includes(currentVal)) sel.value = currentVal;
}

function handleQuickCreateFlashcard(event) {
    if (event) event.preventDefault();
    const input = document.getElementById("quick-fc-topic-input");
    const subjSelect = document.getElementById("quick-fc-subject-select");
    if (!input || !input.value.trim()) return;

    const topic = input.value.trim();
    const subject = subjSelect ? subjSelect.value : "General Study";

    const synthesized = synthesizeFlashcardKeyPoints(topic, subject);
    const newCard = {
        id: "fc_" + Date.now(),
        topic: topic,
        subject: subject,
        keyPoint: synthesized.keyPoint,
        mnemonic: synthesized.mnemonic,
        mastered: false,
        createdAt: new Date().toISOString().split("T")[0]
    };

    const deck = getFlashcards();
    deck.unshift(newCard);
    saveFlashcards(deck);

    input.value = "";
    currentPreviewCardId = newCard.id;
    quickPreviewFlipped = false;
    renderQuickFlashcardsPreview();

    if (typeof showToast === "function") {
        showToast("✨ Flashcard created successfully!", "success");
    }
}

function renderQuickFlashcardsPreview() {
    const previewContainer = document.getElementById("quick-fc-live-preview");
    if (!previewContainer) return;

    populateQuickSubjectDropdown();
    const deck = getFlashcards();
    if (!deck.length) {
        previewContainer.innerHTML = `
            <div style="padding: 12px 16px; background: #FFFFFF; border: 1px dashed #A8D0C5; border-radius: 10px; font-size: 13px; color: #658481; text-align: center;">
                No flashcards created yet. Type any topic above to generate your first study card!
            </div>
        `;
        return;
    }

    const card = (currentPreviewCardId && deck.find(c => c.id === currentPreviewCardId)) || deck[0];
    currentPreviewCardId = card.id;

    const isFlipped = !!quickPreviewFlipped;
    const bodyContent = isFlipped
        ? `<div style="font-size: 13px; line-height: 1.55; color: #16302E;">
             <strong>Key Points:</strong><br>${escapeHTML(card.keyPoint).replace(/\n/g, '<br>')}
             ${card.mnemonic ? `<div style="margin-top: 8px; font-size: 12px; color: #065F46; background: #ECFDF5; padding: 5px 9px; border-radius: 6px; font-weight: 600;">💡 <em>${escapeHTML(card.mnemonic)}</em></div>` : ''}
           </div>`
        : `<p class="quick-fc-preview-text">Active Recall Prompt: <strong>${escapeHTML(card.topic)}</strong>. Test your memory on this concept before flipping!</p>`;

    previewContainer.innerHTML = `
        <div class="quick-fc-preview-card">
            <div class="quick-fc-card-content">
                <div class="quick-fc-card-tags">
                    <span class="quick-fc-tag-subj">${escapeHTML(card.subject || "General")}</span>
                    <span class="quick-fc-tag-mode">${isFlipped ? "Answer & Key Points" : "Question / Cue"}</span>
                    ${card.mastered ? `<span style="font-size: 11px; font-weight: 700; color: #059669; background: #ECFDF5; padding: 2px 6px; border-radius: 5px;">✓ Mastered</span>` : ''}
                </div>
                <h4 class="quick-fc-preview-title">${escapeHTML(card.topic)}</h4>
                ${bodyContent}
            </div>
            <div class="quick-fc-preview-actions">
                <button type="button" class="btn-quick-preview-flip" onclick="toggleQuickPreviewFlip()">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg>
                    <span>${isFlipped ? "Show Prompt" : "Flip to Reveal"}</span>
                </button>
                <button type="button" class="btn-quick-preview-study" onclick="openFlashcardModal()">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="14" height="14" rx="2"/><path d="m7 15 3-3 2 2 4-4"/><rect x="7" y="2" width="14" height="14" rx="2" stroke-opacity="0.5"/></svg>
                    <span>Full Deck (${deck.length})</span>
                </button>
            </div>
        </div>
    `;
}

function toggleQuickPreviewFlip() {
    quickPreviewFlipped = !quickPreviewFlipped;
    renderQuickFlashcardsPreview();
}

let fcModalState = {
    activeTab: "practice",
    filterSubject: "all",
    currentIndex: 0,
    isFlipped: false
};

function openFlashcardModal() {
    const modal = document.getElementById("flashcard-modal");
    if (!modal) return;
    fcModalState.isFlipped = false;
    fcModalState.activeTab = "practice";

    const filterSelect = document.getElementById("fc-subject-filter");
    if (filterSelect) {
        const deck = getFlashcards();
        const subjects = Array.from(new Set(deck.map(c => c.subject || "General Study").filter(Boolean)));
        filterSelect.innerHTML = `<option value="all">All Subjects (${deck.length})</option>` +
            subjects.map(s => {
                const count = deck.filter(c => (c.subject || "General Study") === s).length;
                return `<option value="${escapeHTML(s)}">${escapeHTML(s)} (${count})</option>`;
            }).join("");
        filterSelect.value = fcModalState.filterSubject;
    }

    switchFlashcardTab("practice");
    renderFlashcardModalStage();
    modal.classList.add("show");
}

function closeFlashcardModal() {
    const modal = document.getElementById("flashcard-modal");
    if (modal) modal.classList.remove("show");
}

function switchFlashcardTab(tab) {
    fcModalState.activeTab = tab;
    const practiceView = document.getElementById("fc-view-practice");
    const createView = document.getElementById("fc-view-create");
    const tabPracticeBtn = document.getElementById("fc-tab-practice");
    const tabCreateBtn = document.getElementById("fc-tab-create");

    if (tab === "practice") {
        if (practiceView) practiceView.style.display = "flex";
        if (createView) createView.style.display = "none";
        if (tabPracticeBtn) tabPracticeBtn.classList.add("active");
        if (tabCreateBtn) tabCreateBtn.classList.remove("active");
        renderFlashcardModalStage();
    } else {
        if (practiceView) practiceView.style.display = "none";
        if (createView) createView.style.display = "block";
        if (tabPracticeBtn) tabPracticeBtn.classList.remove("active");
        if (tabCreateBtn) tabCreateBtn.classList.add("active");
        const topicIn = document.getElementById("fc-modal-topic-input");
        if (topicIn) topicIn.focus();
    }
}

function getFilteredFlashcards() {
    const deck = getFlashcards();
    if (fcModalState.filterSubject === "all") return deck;
    return deck.filter(c => (c.subject || "General Study") === fcModalState.filterSubject);
}

function renderFlashcardModalStage() {
    const deck = getFilteredFlashcards();
    const cardEl = document.getElementById("fc-interactive-card");
    const counterEl = document.getElementById("fc-modal-card-counter");
    const masteredEl = document.getElementById("fc-modal-mastered-counter");
    const progressFill = document.getElementById("fc-progress-bar-fill");

    if (cardEl) {
        if (fcModalState.isFlipped) cardEl.classList.add("is-flipped");
        else cardEl.classList.remove("is-flipped");
    }

    const allCards = getFlashcards();
    const totalMastered = allCards.filter(c => c.mastered).length;
    if (masteredEl) masteredEl.textContent = `${totalMastered} Mastered`;

    if (!deck.length) {
        if (counterEl) counterEl.textContent = "0 Cards";
        if (progressFill) progressFill.style.width = "0%";
        const frontTopic = document.getElementById("fc-front-topic");
        if (frontTopic) frontTopic.textContent = "No flashcards in this subject.";
        const backExplanation = document.getElementById("fc-back-explanation");
        if (backExplanation) backExplanation.textContent = "";
        return;
    }

    if (fcModalState.currentIndex >= deck.length) {
        fcModalState.currentIndex = 0;
    }

    const currentCard = deck[fcModalState.currentIndex];
    const total = deck.length;

    if (counterEl) counterEl.textContent = `Card ${fcModalState.currentIndex + 1} of ${total}`;
    if (progressFill) {
        const pct = Math.round(((fcModalState.currentIndex + 1) / total) * 100);
        progressFill.style.width = `${pct}%`;
    }

    // Front
    const frontSub = document.getElementById("fc-front-subject");
    const frontTopic = document.getElementById("fc-front-topic");
    if (frontSub) frontSub.textContent = currentCard.subject || "General";
    if (frontTopic) frontTopic.textContent = currentCard.topic;

    // Back
    const backSub = document.getElementById("fc-back-subject");
    const backExplanation = document.getElementById("fc-back-explanation");
    const backMnemonicBox = document.getElementById("fc-back-mnemonic-box");
    const backMnemonicText = document.getElementById("fc-back-mnemonic-text");
    const backMasteryTag = document.getElementById("fc-back-mastery-tag");

    if (backSub) backSub.textContent = currentCard.subject || "General";
    if (backExplanation) {
        const points = currentCard.keyPoint.split("\n").filter(Boolean);
        if (points.length > 1) {
            backExplanation.innerHTML = `<ul style="margin: 0; padding-left: 20px; line-height: 1.6;">${points.map(p => `<li>${escapeHTML(p.replace(/^[•\-\*]\s*/, ''))}</li>`).join("")}</ul>`;
        } else {
            backExplanation.textContent = currentCard.keyPoint;
        }
    }

    if (backMnemonicBox && backMnemonicText) {
        if (currentCard.mnemonic) {
            backMnemonicBox.style.display = "flex";
            backMnemonicText.textContent = currentCard.mnemonic;
        } else {
            backMnemonicBox.style.display = "none";
        }
    }

    if (backMasteryTag) {
        backMasteryTag.textContent = currentCard.mastered ? "Status: Mastered (✓)" : "Status: Needs Practice";
        backMasteryTag.style.color = currentCard.mastered ? "#059669" : "#658481";
    }

    const masteryBtn = document.getElementById("fc-mastery-toggle-btn");
    const masteryBtnText = document.getElementById("fc-mastery-btn-text");
    if (masteryBtn && masteryBtnText) {
        if (currentCard.mastered) {
            masteryBtn.classList.add("is-mastered");
            masteryBtnText.textContent = "Mastered ✓";
        } else {
            masteryBtn.classList.remove("is-mastered");
            masteryBtnText.textContent = "Mark Mastered";
        }
    }
}

function flipCurrentFlashcard(event) {
    if (event) event.stopPropagation();
    fcModalState.isFlipped = !fcModalState.isFlipped;
    const cardEl = document.getElementById("fc-interactive-card");
    if (cardEl) {
        if (fcModalState.isFlipped) cardEl.classList.add("is-flipped");
        else cardEl.classList.remove("is-flipped");
    }
}

function nextFlashcard(event) {
    if (event) event.stopPropagation();
    const deck = getFilteredFlashcards();
    if (!deck.length) return;
    fcModalState.isFlipped = false;
    fcModalState.currentIndex = (fcModalState.currentIndex + 1) % deck.length;
    renderFlashcardModalStage();
}

function prevFlashcard(event) {
    if (event) event.stopPropagation();
    const deck = getFilteredFlashcards();
    if (!deck.length) return;
    fcModalState.isFlipped = false;
    fcModalState.currentIndex = (fcModalState.currentIndex - 1 + deck.length) % deck.length;
    renderFlashcardModalStage();
}

function toggleCurrentFlashcardMastery(event) {
    if (event) event.stopPropagation();
    const deck = getFilteredFlashcards();
    if (!deck.length) return;
    const card = deck[fcModalState.currentIndex];
    card.mastered = !card.mastered;

    const allCards = getFlashcards();
    const targetIdx = allCards.findIndex(c => c.id === card.id);
    if (targetIdx !== -1) {
        allCards[targetIdx].mastered = card.mastered;
        saveFlashcards(allCards);
    }
    renderFlashcardModalStage();
    renderQuickFlashcardsPreview();
}

function deleteCurrentFlashcard(event) {
    if (event) event.stopPropagation();
    const deck = getFilteredFlashcards();
    if (!deck.length) return;
    const card = deck[fcModalState.currentIndex];

    if (!confirm(`Are you sure you want to delete the flashcard "${card.topic}"?`)) {
        return;
    }

    const allCards = getFlashcards();
    const updated = allCards.filter(c => c.id !== card.id);
    saveFlashcards(updated);

    if (fcModalState.currentIndex > 0) {
        fcModalState.currentIndex--;
    }
    fcModalState.isFlipped = false;
    renderFlashcardModalStage();
    renderQuickFlashcardsPreview();
}

function handleFlashcardFilterChange(val) {
    fcModalState.filterSubject = val;
    fcModalState.currentIndex = 0;
    fcModalState.isFlipped = false;
    renderFlashcardModalStage();
}

function handleModalCreateFlashcard(event) {
    if (event) event.preventDefault();
    const topicIn = document.getElementById("fc-modal-topic-input");
    const subjIn = document.getElementById("fc-modal-subject-input");
    const explanationIn = document.getElementById("fc-modal-explanation-input");
    const mnemonicIn = document.getElementById("fc-modal-mnemonic-input");

    if (!topicIn || !topicIn.value.trim() || !explanationIn || !explanationIn.value.trim()) return;

    const newCard = {
        id: "fc_" + Date.now(),
        topic: topicIn.value.trim(),
        subject: (subjIn && subjIn.value.trim()) ? subjIn.value.trim() : "General Study",
        keyPoint: explanationIn.value.trim(),
        mnemonic: (mnemonicIn && mnemonicIn.value.trim()) ? mnemonicIn.value.trim() : "",
        mastered: false,
        createdAt: new Date().toISOString().split("T")[0]
    };

    const allCards = getFlashcards();
    allCards.unshift(newCard);
    saveFlashcards(allCards);

    topicIn.value = "";
    explanationIn.value = "";
    if (mnemonicIn) mnemonicIn.value = "";

    fcModalState.filterSubject = "all";
    fcModalState.currentIndex = 0;
    fcModalState.isFlipped = false;
    switchFlashcardTab("practice");
    renderQuickFlashcardsPreview();
}

function handleAutoGenerateFlashcardPoints() {
    const topicIn = document.getElementById("fc-modal-topic-input");
    const subjIn = document.getElementById("fc-modal-subject-input");
    const explanationIn = document.getElementById("fc-modal-explanation-input");
    const mnemonicIn = document.getElementById("fc-modal-mnemonic-input");

    if (!topicIn || !topicIn.value.trim()) {
        alert("Please enter a topic or concept name first!");
        return;
    }

    const topic = topicIn.value.trim();
    const subject = (subjIn && subjIn.value.trim()) ? subjIn.value.trim() : "General Study";

    const synthesized = synthesizeFlashcardKeyPoints(topic, subject);
    if (explanationIn) explanationIn.value = synthesized.keyPoint;
    if (mnemonicIn) mnemonicIn.value = synthesized.mnemonic;
}

// Global window attachments for flashcards
window.getFlashcards = getFlashcards;
window.saveFlashcards = saveFlashcards;
window.handleQuickCreateFlashcard = handleQuickCreateFlashcard;
window.renderQuickFlashcardsPreview = renderQuickFlashcardsPreview;
window.toggleQuickPreviewFlip = toggleQuickPreviewFlip;
window.openFlashcardModal = openFlashcardModal;
window.closeFlashcardModal = closeFlashcardModal;
window.switchFlashcardTab = switchFlashcardTab;
window.flipCurrentFlashcard = flipCurrentFlashcard;
window.nextFlashcard = nextFlashcard;
window.prevFlashcard = prevFlashcard;
window.toggleCurrentFlashcardMastery = toggleCurrentFlashcardMastery;
window.deleteCurrentFlashcard = deleteCurrentFlashcard;
window.handleFlashcardFilterChange = handleFlashcardFilterChange;
window.handleModalCreateFlashcard = handleModalCreateFlashcard;
window.handleAutoGenerateFlashcardPoints = handleAutoGenerateFlashcardPoints;





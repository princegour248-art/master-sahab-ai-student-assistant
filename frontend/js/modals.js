// =====================================================
// CLOSE MODALS ON BACKGROUND CLICK
// =====================================================

document.addEventListener(
    "click",
    function(event) {

        const subjectModal = document.getElementById("subject-modal");
        const detailsModal = document.getElementById("subject-details-modal");
        const assignmentModal = document.getElementById("assignment-modal");
        const authModal = document.getElementById("auth-modal");
        const profileModal = document.getElementById("profile-modal");
        const timetableModal = document.getElementById("timetable-modal");
        const flashcardModal = document.getElementById("flashcard-modal");
        const researchPaperModal = document.getElementById("research-paper-modal");
        const youtubeModal = document.getElementById("youtube-modal");
        const quizModal = document.getElementById("quiz-modal");
        const formulaModal = document.getElementById("formula-modal");
        const conceptModal = document.getElementById("concept-modal");
        const actionRunnerModal = document.getElementById("action-runner-modal");
        const customActionModal = document.getElementById("custom-action-modal");
        const alphaSolutionModal = document.getElementById("alpha-workspace-solution-modal");

        if (event.target === subjectModal && typeof closeSubjectModal === "function") {
            closeSubjectModal();
        }

        if (event.target === detailsModal && typeof closeSubjectDetails === "function") {
            closeSubjectDetails();
        }

        if (event.target === assignmentModal && typeof closeAssignmentModal === "function") {
            closeAssignmentModal();
        }

        if (event.target === alphaSolutionModal && typeof closeAlphaSolutionModal === "function") {
            closeAlphaSolutionModal();
        }

        if (event.target === authModal && typeof closeAuthModal === "function") {
            closeAuthModal();
        }

        if (event.target === profileModal && typeof closeProfileModal === "function") {
            closeProfileModal();
        }

        if (event.target === timetableModal && typeof closeTimetableModal === "function") {
            closeTimetableModal();
        }

        if (event.target === flashcardModal && typeof closeFlashcardModal === "function") {
            closeFlashcardModal();
        }

        if (event.target === researchPaperModal && typeof closeResearchPaperModal === "function") {
            closeResearchPaperModal();
        }

        if (event.target === youtubeModal && typeof closeYoutubeModal === "function") {
            closeYoutubeModal();
        }

        if (event.target === quizModal && typeof closeQuizModal === "function") {
            closeQuizModal();
        }

        if (event.target === formulaModal && typeof closeFormulaModal === "function") {
            closeFormulaModal();
        }

        if (event.target === conceptModal && typeof closeConceptModal === "function") {
            closeConceptModal();
        }

        if (event.target === actionRunnerModal && typeof closeActionRunnerModal === "function") {
            closeActionRunnerModal();
        }

        if (event.target === customActionModal && typeof closeAddActionModal === "function") {
            closeAddActionModal();
        }
    }
);


// =====================================================
// ESC KEY - CLOSE MODALS
// =====================================================

document.addEventListener(
    "keydown",
    function(event) {

        if (event.key !== "Escape") {
            return;
        }

        if (typeof closeSubjectModal === "function") closeSubjectModal();
        if (typeof closeSubjectDetails === "function") closeSubjectDetails();
        if (typeof closeAssignmentModal === "function") closeAssignmentModal();
        if (typeof closeAlphaSolutionModal === "function") closeAlphaSolutionModal();
        if (typeof closeAuthModal === "function") closeAuthModal();
        if (typeof closeProfileModal === "function") closeProfileModal();
        if (typeof closeTimetableModal === "function") closeTimetableModal();
        if (typeof closeFlashcardModal === "function") closeFlashcardModal();
        if (typeof closeResearchPaperModal === "function") closeResearchPaperModal();
        if (typeof closeYoutubeModal === "function") closeYoutubeModal();
        if (typeof closeQuizModal === "function") closeQuizModal();
        if (typeof closeFormulaModal === "function") closeFormulaModal();
        if (typeof closeConceptModal === "function") closeConceptModal();
        if (typeof closeActionRunnerModal === "function") closeActionRunnerModal();
        if (typeof closeAddActionModal === "function") closeAddActionModal();
        if (typeof closePlusMenu === "function") closePlusMenu();
    }
);


// =====================================================
// THEME SYSTEM
// Sage Green + Warm Cream ONLY
// Dark / Obsidian theme completely removed
// =====================================================

const MASTER_SAHAB_THEME = "teal-mint";


function setAppTheme() {

    // Always use Sage Green theme

    document.documentElement.setAttribute(
        "data-theme",
        MASTER_SAHAB_THEME
    );


    // Remove old dark theme if it exists

    localStorage.setItem(
        "master_sahab_theme",
        MASTER_SAHAB_THEME
    );


    // Update theme buttons if present

    document
        .querySelectorAll(".theme-opt")
        .forEach(button => {

            const onclickAttr =
                button.getAttribute(
                    "onclick"
                ) || "";


            if (
                onclickAttr.includes(
                    "'teal-mint'"
                )
            ) {

                button.classList.add(
                    "active"
                );

            } else {

                button.classList.remove(
                    "active"
                );
            }

        });
}


// =====================================================
// FORCE SAGE THEME
// =====================================================

(function initializeMasterSahabTheme() {

    // Remove old saved Obsidian theme

    const savedTheme =
        localStorage.getItem(
            "master_sahab_theme"
        );


    if (savedTheme !== MASTER_SAHAB_THEME) {
        localStorage.setItem(
            "master_sahab_theme",
            MASTER_SAHAB_THEME
        );
    }


    // Always Sage

    document.documentElement.setAttribute(
        "data-theme",
        MASTER_SAHAB_THEME
    );


    window.addEventListener(
        "DOMContentLoaded",
        function() {

            setAppTheme();

        }
    );


    if (
        document.readyState ===
            "complete" ||
        document.readyState ===
            "interactive"
    ) {

        setAppTheme();
    }

})();


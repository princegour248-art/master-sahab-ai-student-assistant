/**
 * ALPHA - AI STUDENT ASSISTANT
 * Automatic Section Synchronizer & Builder
 * 
 * Usage:
 *   node build.js         -> Stitches all sections/*.html into index.html once
 *   node build.js --watch -> Watches sections/ and rebuilds index.html automatically on file save
 */

const fs = require('fs');
const path = require('path');

const SECTIONS_DIR = path.join(__dirname, 'sections');
const OUTPUT_FILE = path.join(__dirname, 'index.html');

function readSection(fileName) {
    const filePath = path.join(SECTIONS_DIR, fileName);
    if (!fs.existsSync(filePath)) {
        console.warn(`[Warning] Section file not found: ${fileName}`);
        return '';
    }
    return fs.readFileSync(filePath, 'utf8').trim();
}

function buildIndexHtml() {
    const landing = readSection('landing.html');
    const sidebar = readSection('sidebar.html');
    const dashboard = readSection('dashboard.html');
    const chat = readSection('chat.html');
    const youtube = readSection('youtube.html');
    const subjects = readSection('subjects.html');
    const assignments = readSection('assignments.html');
    const goals = readSection('goals.html');
    const progress = readSection('progress.html');
    const quickActions = readSection('quick-actions.html');
    const modals = readSection('modals.html');
    const auth = readSection('auth.html');

    const htmlContent = `<!DOCTYPE html>
<html lang="en" data-theme="alpha-minimal">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">

    <title>Alpha</title>
    <meta name="theme-color" content="#18181B">

    <!-- Google Fonts: Inter -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">

    <!-- =====================================================
         MODULAR STYLESHEETS (Organized by Feature/Section)
         ===================================================== -->
    <link rel="stylesheet" href="css/main.css?v=6.0">
    <link rel="stylesheet" href="css/layout.css?v=6.0">
    <link rel="stylesheet" href="css/dashboard.css?v=6.0">
    <link rel="stylesheet" href="css/chat.css?v=6.0">
    <link rel="stylesheet" href="css/youtube.css?v=6.0">
    <link rel="stylesheet" href="css/subjects.css?v=6.0">
    <link rel="stylesheet" href="css/assignments.css?v=6.0">
    <link rel="stylesheet" href="css/goals.css?v=6.0">
    <link rel="stylesheet" href="css/progress.css?v=6.0">
    <link rel="stylesheet" href="css/modals.css?v=6.0">
    <link rel="stylesheet" href="css/auth.css?v=6.0">
    <link rel="stylesheet" href="css/landing.css?v=6.0">
    <link rel="stylesheet" href="css/responsive.css?v=6.0">
    <!-- Backward compatibility fallback -->
    <link rel="stylesheet" href="style.css?v=6.0">

    <!-- =====================================================
         ALPHA THEME
         Restrained Palette: White, Warm Grey, Charcoal, One Muted Accent
         Solid Backgrounds | Thin Neutral Borders | Zero Gradients
         ===================================================== -->
    <style id="app-theme-core">
        :root {
            /* 1. Restrained Palette */
            --white: #FFFFFF !important;
            --surface: #FFFFFF !important;
            --card-bg: #FFFFFF !important;
            --input-bg: #FFFFFF !important;

            --bg: #F8F8FA !important;
            --background: #F8F8FA !important;
            --neutral: #F2F2F5 !important;
            --surface-soft: #F2F2F5 !important;
            --btn-subtle-bg: #F2F2F5 !important;

            --border: #E4E4E7 !important;
            --border-color: #E4E4E7 !important;
            --border-dark: #D4D4D8 !important;
            --line: #E4E4E7 !important;

            --charcoal: #18181B !important;
            --ink: #18181B !important;
            --text-primary: #18181B !important;
            --text-secondary: #52525B !important;
            --text-light: #71717A !important;
            --ink-2: #52525B !important;
            --ink-3: #71717A !important;

            --primary: #18181B !important;
            --primary-hover: #27272A !important;
            --primary-dark: #09090B !important;
            --primary-darker: #09090B !important;
            --primary-medium: #27272A !important;
            --primary-light: #F4F4F5 !important;
            --primary-soft: #F4F4F5 !important;

            /* One Muted Accent: Refined Muted Blue */
            --accent: #2563EB !important;
            --accent-muted: #2563EB !important;
            --accent-soft: #EFF4FF !important;
            --accent-light: #EFF4FF !important;
            --secondary: #F4F4F5 !important;

            --font-sans: 'Inter', -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif !important;
            --font-display: 'Inter', -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif !important;

            --radius-sm: 8px !important;
            --radius-md: 12px !important;
            --radius-lg: 16px !important;
            --radius-xl: 18px !important;
            --radius-pill: 999px !important;
            --radius: 16px !important;

            --shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.04) !important;
            --shadow-md: 0 4px 12px rgba(0, 0, 0, 0.05) !important;
            --shadow-lg: 0 12px 28px rgba(0, 0, 0, 0.08) !important;
        }

        body {
            background: #F8F8FA !important;
            color: #18181B !important;
            font-family: var(--font-sans) !important;
            -webkit-font-smoothing: antialiased;
        }

        .app-container,
        .main-content,
        .page {
            background: #F8F8FA !important;
        }

        .sidebar {
            background: #F2F2F5 !important;
            border-right: 1px solid #E4E4E7 !important;
        }

        .sidebar-logo {
            background: #F2F2F5 !important;
            border-bottom: 1px solid #E4E4E7 !important;
        }

        .logo-icon {
            background: #18181B !important;
            color: #FFFFFF !important;
            font-weight: 700 !important;
            border-radius: 12px !important;
        }

        .logo-text h2 {
            font-family: var(--font-sans) !important;
            color: #18181B !important;
            font-size: 16px !important;
            font-weight: 700 !important;
            letter-spacing: -0.015em !important;
        }

        .logo-text span {
            color: #71717A !important;
            font-size: 11px !important;
            text-transform: uppercase !important;
            letter-spacing: 0.06em !important;
        }

        .nav-item.active {
            background: #18181B !important;
            color: #FFFFFF !important;
            border-color: #18181B !important;
            box-shadow: none !important;
        }

        .nav-item.active .nav-icon {
            color: #FFFFFF !important;
        }

        .nav-item:hover {
            background: #EAEAEF !important;
            color: #18181B !important;
        }

        .page-header h1 {
            font-family: var(--font-sans) !important;
            color: #18181B !important;
            font-size: clamp(24px, 2.8vw, 32px) !important;
            font-weight: 700 !important;
            letter-spacing: -0.025em !important;
        }

        .page-label {
            display: inline-flex !important;
            align-items: center !important;
            gap: 8px !important;
            font-size: 11px !important;
            font-weight: 600 !important;
            letter-spacing: 0.08em !important;
            text-transform: uppercase !important;
            color: #52525B !important;
            background: #F2F2F5 !important;
            border: 1px solid #E4E4E7 !important;
            padding: 3px 10px !important;
            border-radius: 999px !important;
            margin-bottom: 8px !important;
        }

        .motivation-card {
            background: #18181B !important;
            color: #FFFFFF !important;
            border: 1px solid #18181B !important;
            border-radius: 18px !important;
            padding: 16px 20px !important;
            box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05) !important;
        }

        .motivation-card p {
            font-family: var(--font-sans) !important;
            font-size: 14px !important;
            font-weight: 500 !important;
            color: #F4F4F5 !important;
        }

        .motivation-card span {
            color: #A1A1AA !important;
            font-size: 11px !important;
            letter-spacing: 0.08em !important;
        }

        .dashboard-ask-card,
        .dashboard-panel,
        .stat-card {
            background: #FFFFFF !important;
            border: 1px solid #E4E4E7 !important;
            border-radius: 18px !important;
            box-shadow: 0 1px 2px rgba(0, 0, 0, 0.03) !important;
        }

        .dashboard-ask-title h2,
        .panel-header h2 {
            font-family: var(--font-sans) !important;
            color: #18181B !important;
            font-size: 17px !important;
            font-weight: 600 !important;
            letter-spacing: -0.015em !important;
        }

        .stat-card strong {
            font-family: var(--font-sans) !important;
            color: #18181B !important;
            font-size: 22px !important;
            font-weight: 700 !important;
            letter-spacing: -0.02em !important;
        }

        .stat-card span {
            color: #71717A !important;
            font-size: 12px !important;
        }

        .stat-icon,
        .stat-icon.bg-teal-subtle,
        .stat-icon.bg-sage-subtle,
        .stat-icon.bg-blue-subtle,
        .stat-icon.bg-mint-subtle,
        .stat-icon.bg-olive-subtle,
        .stat-icon.bg-violet-subtle,
        .stat-icon.bg-seaglass-subtle,
        .stat-icon.bg-linen-subtle,
        .stat-icon.bg-emerald-subtle,
        .stat-icon.bg-butter-subtle,
        .stat-icon.bg-oat-subtle,
        .stat-icon.bg-amber-subtle {
            background: #F4F4F6 !important;
            color: #18181B !important;
            border: 1px solid #E4E4E7 !important;
            border-radius: 12px !important;
        }

        .quick-action-card,
        .qa-card {
            background: #FFFFFF !important;
            border: 1px solid #E4E4E7 !important;
            border-radius: 16px !important;
        }

        .quick-action-card:hover,
        .qa-card:hover {
            background: #F9F9FB !important;
            border-color: #D4D4D8 !important;
            box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04) !important;
        }

        .quick-action-title {
            font-family: var(--font-sans) !important;
            color: #18181B !important;
            font-weight: 600 !important;
        }

        .quick-action-tag {
            color: #52525B !important;
            background: #F4F4F6 !important;
            border: 1px solid #E4E4E7 !important;
            border-radius: 999px !important;
        }

        .chat-history {
            background: #F8F8FA !important;
            border-right: 1px solid #E4E4E7 !important;
        }

        .chat-composer {
            background: #FFFFFF !important;
            border: 1px solid #E4E4E7 !important;
            border-radius: 16px !important;
        }

        .chat-composer:focus-within {
            background: #FFFFFF !important;
            border-color: #18181B !important;
            box-shadow: 0 0 0 1px #18181B !important;
        }

        .user-message {
            background: #18181B !important;
            color: #FFFFFF !important;
            border: 1px solid #18181B !important;
            border-radius: 16px 16px 4px 16px !important;
        }

        .bot-message {
            background: #FFFFFF !important;
            border: 1px solid #E4E4E7 !important;
            color: #18181B !important;
            border-radius: 16px 16px 16px 4px !important;
        }

        .primary-btn,
        .btn-primary {
            background: #18181B !important;
            color: #FFFFFF !important;
            border: 1px solid #18181B !important;
            border-radius: 999px !important;
            font-weight: 500 !important;
        }

        .primary-btn:hover,
        .btn-primary:hover {
            background: #27272A !important;
            border-color: #27272A !important;
        }

        .secondary-btn,
        .btn-secondary {
            background: #FFFFFF !important;
            color: #18181B !important;
            border: 1px solid #E4E4E7 !important;
            border-radius: 999px !important;
            font-weight: 500 !important;
        }

        .secondary-btn:hover,
        .btn-secondary:hover {
            background: #F4F4F6 !important;
            border-color: #D4D4D8 !important;
        }

        /* LANDING PAGE SPECIFICS */
        #landing-page {
            background: #F8F8FA !important;
            color: #18181B !important;
        }

        #landing-page .brand-mark,
        #landing-page .avatar {
            background: #18181B !important;
            color: #FFFFFF !important;
        }

        #landing-page .btn-primary {
            background: #18181B !important;
            color: #FFFFFF !important;
            border: 1px solid #18181B !important;
            box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05) !important;
        }

        #landing-page .btn-primary:hover {
            background: #27272A !important;
            border-color: #27272A !important;
            box-shadow: 0 2px 6px rgba(0, 0, 0, 0.08) !important;
        }

        #landing-page .eyebrow {
            background: #F4F4F6 !important;
            color: #52525B !important;
            border: 1px solid #E4E4E7 !important;
        }

        #landing-page .how,
        #landing-page .benefits {
            background: #F4F4F6 !important;
        }

        #landing-page .footer {
            background: #F4F4F6 !important;
            border-top: 1px solid #E4E4E7 !important;
        }

        #landing-page .stats {
            background: #18181B !important;
            color: #FFFFFF !important;
        }

        #landing-page .icon-box {
            background: #F4F4F6 !important;
            color: #18181B !important;
            border: 1px solid #E4E4E7 !important;
        }

        #landing-page .feature:hover .icon-box {
            background: #18181B !important;
            color: #FFFFFF !important;
        }

        #landing-page .step-num {
            border: 1.5px solid #18181B !important;
            color: #18181B !important;
        }

        #landing-page .step:hover .step-num {
            background: #18181B !important;
            color: #FFFFFF !important;
        }

        /* Focus & accessibility outline */
        button:focus-visible,
        input:focus-visible,
        textarea:focus-visible,
        select:focus-visible {
            outline: 2px solid var(--accent) !important;
            outline-offset: 1px !important;
        }

        /* =========================================================
           ROUND SHAPED BOX UI SYSTEM
           Restored smooth rounded hierarchy for cards, buttons, pills, inputs
           ========================================================= */
        .card,
        .stat-card,
        .dashboard-panel,
        .dashboard-ask-card,
        .motivation-card,
        .quick-action-card,
        .qa-card,
        .tool-card,
        .subject-card,
        .assignment-card,
        .goal-card,
        .progress-card,
        .analytics-card,
        .timer-card,
        .study-timer-card,
        .youtube-analyzer-card,
        .flashcard,
        .flashcard-inner,
        .flashcard-front,
        .flashcard-back,
        .workspace-interactive-banner,
        .workspace-add-assignment-card,
        .assignments-feed-card,
        .research-panel,
        .academic-abstract-card,
        .academic-framework-box,
        .academic-paper-document,
        .modal-content,
        .professional-dialog-content,
        .fullscreen-tool-dialog,
        .dialog-box,
        .auth-card,
        .auth-box,
        .chapter-card,
        .resource-card,
        .assign-file-dropzone,
        .inline-file-dropzone {
            border-radius: 16px !important;
        }

        .primary-btn,
        .secondary-btn,
        .btn-primary,
        .btn-secondary,
        .btn,
        .timer-control-btn,
        .timer-preset-btn,
        .paper-tool-btn,
        .dialog-btn-primary,
        .dialog-btn-secondary,
        .dialog-pill,
        .filter-pill,
        .qa-filter-pill,
        .tag,
        .badge,
        .page-label,
        .panel-label,
        .quick-action-tag,
        .status-pill,
        .study-mode-pill,
        .study-mode-badge,
        .lecture-sample-pill,
        .qa-category-pill,
        .qa-tag-chip,
        .q-chip,
        .attached-file-pill,
        .feed-filter-btn,
        .btn-sol-followup-submit,
        .btn-sol-action,
        .btn-sol-close,
        .quiz-score-pill,
        .formula-card-tag {
            border-radius: 999px !important;
        }

        .stat-icon,
        .icon-box,
        .logo-icon,
        .sidebar-ai-icon,
        .dialog-icon-box,
        .dropzone-icon-box,
        .inline-drop-icon,
        .qa-card-icon,
        .tool-icon,
        .concept-card-icon,
        .assign-stat-icon-box,
        .workspace-banner-icon-box {
            border-radius: 12px !important;
        }

        .modal-close,
        .dialog-close-btn,
        .circle-btn,
        .plus-btn {
            border-radius: 50% !important;
        }

        .chat-composer,
        .dashboard-composer {
            border-radius: 16px !important;
        }

        .user-message {
            border-radius: 16px 16px 4px 16px !important;
        }

        .bot-message {
            border-radius: 16px 16px 16px 4px !important;
        }

        input:not([type="checkbox"]):not([type="radio"]),
        textarea,
        select,
        .search-box,
        .qa-search-box,
        .composer-input,
        .dialog-input,
        .dialog-textarea,
        .form-control,
        .form-select,
        .sol-followup-input-wrap,
        .doubt-input-wrapper {
            border-radius: 10px !important;
        }

        .assign-prog-bar-track,
        .assign-prog-bar-fill,
        .progress-bar,
        .progress-bar-fill,
        .progress-fill,
        .research-progress-track,
        .research-progress-fill,
        .youtube-progress-track,
        .youtube-progress-fill,
        .sol-progress-bar-track,
        .sol-progress-bar-fill {
            border-radius: 999px !important;
        }

        .dropdown-menu,
        .plus-menu {
            border-radius: 12px !important;
        }

        #landing-page .hero-badge,
        #landing-page .eyebrow,
        #landing-page .nav-cta,
        #landing-page .btn,
        #landing-page .btn-primary,
        #landing-page .btn-secondary {
            border-radius: 999px !important;
        }

        #landing-page .feature,
        #landing-page .step,
        #landing-page .stat-box,
        #landing-page .testimonial,
        #landing-page .cta-box,
        #landing-page .pricing-card,
        #landing-page .card {
            border-radius: 16px !important;
        }

        #landing-page .icon-box,
        #landing-page .step-num {
            border-radius: 12px !important;
        }
    </style>
</head>


<body>

    <!-- =====================================================
         LANDING PAGE (shown first, hidden after login)
         ===================================================== -->
${landing ? landing.split('\n').map(l => '    ' + l).join('\n') : ''}

    <!-- =====================================================
         APP CONTAINER
         ===================================================== -->
    <div class="app-container" id="app-container">

        <!-- =================================================
             1. SIDEBAR (Source: frontend/sections/sidebar.html)
             ================================================= -->
${sidebar.split('\n').map(l => '        ' + l).join('\n')}


        <!-- =================================================
             MAIN CONTENT WRAPPER
             ================================================= -->
        <main class="main-content">

            <!-- =================================================
                 2. DASHBOARD (Source: frontend/sections/dashboard.html)
                 ================================================= -->
${dashboard.split('\n').map(l => '            ' + l).join('\n')}


            <!-- =================================================
                 3. AI CHAT (Source: frontend/sections/chat.html)
                 ================================================= -->
${chat.split('\n').map(l => '            ' + l).join('\n')}


            <!-- =================================================
                 4. YOUTUBE ANALYZER (Source: frontend/sections/youtube.html)
                 ================================================= -->
${youtube.split('\n').map(l => '            ' + l).join('\n')}


            <!-- =================================================
                 5. SUBJECTS (Source: frontend/sections/subjects.html)
                 ================================================= -->
${subjects.split('\n').map(l => '            ' + l).join('\n')}


            <!-- =================================================
                 6. ASSIGNMENTS (Source: frontend/sections/assignments.html)
                 ================================================= -->
${assignments.split('\n').map(l => '            ' + l).join('\n')}


            <!-- =================================================
                 7. DAILY GOALS (Source: frontend/sections/goals.html)
                 ================================================= -->
${goals.split('\n').map(l => '            ' + l).join('\n')}


            <!-- =================================================
                 8. PROGRESS & ANALYTICS (Source: frontend/sections/progress.html)
                 ================================================= -->
${progress.split('\n').map(l => '            ' + l).join('\n')}


            <!-- =================================================
                 8b. QUICK ACTIONS & TOOLS (Source: frontend/sections/quick-actions.html)
                 ================================================= -->
${quickActions ? quickActions.split('\n').map(l => '            ' + l).join('\n') : ''}

        </main>

    </div>


    <!-- =====================================================
         9. MODALS & POPUPS (Source: frontend/sections/modals.html)
         ===================================================== -->
${modals.split('\n').map(l => '    ' + l).join('\n')}


    <!-- =====================================================
         10. AUTH & STUDENT PROFILE (Source: frontend/sections/auth.html)
         ===================================================== -->
${auth.split('\n').map(l => '    ' + l).join('\n')}


    <!-- =====================================================
         MODULAR JAVASCRIPT ARCHITECTURE
         Separated by section for clean maintainability
         ===================================================== -->
    <script src="js/config.js?v=3.5"></script>
    <script src="js/navigation.js?v=3.5"></script>
    <script src="js/dashboard.js?v=3.5"></script>
    <script src="js/chat.js?v=3.5"></script>
    <script src="js/youtube.js?v=3.5"></script>
    <script src="js/subjects.js?v=3.5"></script>
    <script src="js/assignments.js?v=3.5"></script>
    <script src="js/goals.js?v=3.5"></script>
    <script src="js/progress.js?v=3.5"></script>
    <script src="js/modals.js?v=3.5"></script>
    <script src="js/auth.js?v=3.5"></script>
    <script src="js/landing.js?v=3.5"></script>
    <script src="js/app.js?v=3.5"></script>

</body>

</html>
`;

    fs.writeFileSync(OUTPUT_FILE, htmlContent, 'utf8');
    console.log(`[Success] index.html updated successfully at ${new Date().toLocaleTimeString()}!`);
}

// Check arguments
const isWatch = process.argv.includes('--watch');

buildIndexHtml();

if (isWatch) {
    console.log('[Watch Mode] Watching frontend/sections/ for changes...');
    fs.watch(SECTIONS_DIR, (eventType, fileName) => {
        if (fileName && fileName.endsWith('.html')) {
            console.log(`[Change Detected] ${fileName} modified. Rebuilding index.html...`);
            try {
                buildIndexHtml();
            } catch (err) {
                console.error('[Error rebuilding]', err);
            }
        }
    });
}

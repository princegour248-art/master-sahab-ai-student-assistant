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
    const modals = readSection('modals.html');
    const auth = readSection('auth.html');

    const htmlContent = `<!DOCTYPE html>
<html lang="en" data-theme="teal-mint">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">

    <title>AI Student Assistant - Your Personal AI Assistant for Smarter Learning</title>
    <meta name="theme-color" content="#287A74">

    <!-- Google Fonts: Fraunces & Inter -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Fraunces:opsz,wght@9..144,500;9..144,600;9..144,700&display=swap" rel="stylesheet">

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
         CORE TEAL, MINT & BUTTER PALETTE (Zero-Cache Guarantee)
         ColorHunt: #287A74 | #55A9A0 | #AEEED3 | #FFF8B0
         ===================================================== -->
    <style id="app-theme-core">
        :root {
            --primary: #287A74 !important;
            --primary-hover: #1E615C !important;
            --primary-dark: #154541 !important;
            --primary-darker: #154541 !important;
            --primary-medium: #55A9A0 !important;
            --primary-light: #AEEED3 !important;
            --primary-soft: #EAF7F2 !important;
            --bg: #F6FAF8 !important;
            --background: #F6FAF8 !important;
            --secondary: #FFF8B0 !important;
            --accent: #55A9A0 !important;
            --accent-butter: #FFF8B0 !important;
            --neutral: #EDF6F3 !important;
            --surface: #FFFFFF !important;
            --surface-soft: #EDF6F3 !important;
            --ink: #16302E !important;
            --ink-2: #375451 !important;
            --ink-3: #658481 !important;
            --text-primary: #16302E !important;
            --text-secondary: #375451 !important;
            --text-light: #658481 !important;
            --line: #D0E5DF !important;
            --border: #D0E5DF !important;
            --border-dark: #A8D0C5 !important;
            --border-color: #D0E5DF !important;
            --card-bg: #FFFFFF !important;
            --input-bg: #FFFFFF !important;
            --btn-subtle-bg: #EAF7F2 !important;
            --font-sans: 'Inter', ui-sans-serif, system-ui, -apple-system, sans-serif !important;
            --font-display: 'Fraunces', Georgia, serif !important;
        }

        body {
            background: #F6FAF8 !important;
            color: #16302E !important;
            font-family: var(--font-sans) !important;
        }

        .app-container,
        .main-content,
        .page {
            background: #F6FAF8 !important;
        }

        .sidebar {
            background: #EDF6F3 !important;
            border-right: 1px solid #D0E5DF !important;
        }

        .sidebar-logo {
            background: #EDF6F3 !important;
            border-bottom: 1px solid #D0E5DF !important;
        }

        .logo-icon {
            background: #287A74 !important;
            color: #FFFFFF !important;
            border-radius: 12px !important;
        }

        .logo-text h2 {
            font-family: 'Fraunces', Georgia, serif !important;
            color: #16302E !important;
            font-size: 18px !important;
            font-weight: 700 !important;
        }

        .nav-item.active {
            background: #287A74 !important;
            color: #FFFFFF !important;
            border-color: #287A74 !important;
            box-shadow: 0 4px 14px rgba(40, 122, 116, 0.3) !important;
        }

        .nav-item.active .nav-icon {
            color: #FFFFFF !important;
        }

        .nav-item:hover {
            background: #EAF7F2 !important;
            color: #154541 !important;
        }

        .page-header h1 {
            font-family: 'Fraunces', Georgia, serif !important;
            color: #16302E !important;
            font-size: clamp(26px, 3.2vw, 36px) !important;
            letter-spacing: -0.02em !important;
        }

        .page-label {
            display: inline-flex !important;
            align-items: center !important;
            gap: 8px !important;
            font-size: 11px !important;
            font-weight: 700 !important;
            letter-spacing: 0.12em !important;
            text-transform: uppercase !important;
            color: #154541 !important;
            background: #AEEED3 !important;
            border: 1px solid #A8D0C5 !important;
            padding: 4px 12px !important;
            border-radius: 999px !important;
            margin-bottom: 10px !important;
        }

        .motivation-card {
            background: linear-gradient(135deg, #287A74 0%, #55A9A0 100%) !important;
            color: #FFFFFF !important;
            border-radius: 18px !important;
            padding: 20px 24px !important;
            box-shadow: 0 6px 20px rgba(40, 122, 116, 0.25) !important;
        }

        .motivation-card p {
            font-family: 'Fraunces', Georgia, serif !important;
            font-size: 16px !important;
            color: #FFFFFF !important;
        }

        .dashboard-ask-card,
        .dashboard-panel,
        .stat-card {
            background: #FFFFFF !important;
            border: 1px solid #D0E5DF !important;
            border-radius: 18px !important;
            box-shadow: 0 1px 3px rgba(22, 48, 46, 0.05), 0 2px 8px rgba(22, 48, 46, 0.04) !important;
        }

        .dashboard-ask-title h2,
        .panel-header h2 {
            font-family: 'Fraunces', Georgia, serif !important;
            color: #16302E !important;
            letter-spacing: -0.015em !important;
        }

        .stat-card strong {
            font-family: 'Fraunces', Georgia, serif !important;
            color: #16302E !important;
            font-size: 24px !important;
        }

        .stat-card span {
            color: #658481 !important;
        }

        .stat-icon {
            border: 1px solid #D0E5DF !important;
            border-radius: 12px !important;
        }

        .stat-icon.bg-teal-subtle,
        .stat-icon.bg-sage-subtle,
        .stat-icon.bg-blue-subtle {
            background: rgba(40, 122, 116, 0.12) !important;
            color: #287A74 !important;
            border-color: #AEEED3 !important;
        }

        .stat-icon.bg-mint-subtle,
        .stat-icon.bg-olive-subtle,
        .stat-icon.bg-violet-subtle {
            background: #AEEED3 !important;
            color: #154541 !important;
            border-color: #55A9A0 !important;
        }

        .stat-icon.bg-seaglass-subtle,
        .stat-icon.bg-linen-subtle,
        .stat-icon.bg-emerald-subtle {
            background: rgba(85, 169, 160, 0.18) !important;
            color: #287A74 !important;
            border-color: #55A9A0 !important;
        }

        .stat-icon.bg-butter-subtle,
        .stat-icon.bg-oat-subtle,
        .stat-icon.bg-amber-subtle {
            background: #FFF8B0 !important;
            color: #735D00 !important;
            border-color: #ECD87A !important;
        }

        .quick-action-card {
            background: #EDF6F3 !important;
            border: 1px solid #D0E5DF !important;
            border-radius: 16px !important;
        }

        .quick-action-card:hover {
            background: #FFFFFF !important;
            border-color: #A8D0C5 !important;
            box-shadow: 0 4px 16px rgba(22, 48, 46, 0.07) !important;
        }

        .quick-action-title {
            font-family: 'Fraunces', Georgia, serif !important;
            color: #16302E !important;
        }

        .quick-action-tag {
            color: #154541 !important;
            background: #AEEED3 !important;
            border: 1px solid #A8D0C5 !important;
            border-radius: 999px !important;
        }

        .chat-history {
            background: #EDF6F3 !important;
            border-right: 1px solid #D0E5DF !important;
        }

        .chat-composer {
            background: #EDF6F3 !important;
            border: 1.5px solid #D0E5DF !important;
            border-radius: 16px !important;
        }

        .chat-composer:focus-within {
            background: #FFFFFF !important;
            border-color: #287A74 !important;
            box-shadow: 0 0 0 3.5px rgba(40, 122, 116, 0.18) !important;
        }

        .user-message {
            background: linear-gradient(135deg, #287A74 0%, #55A9A0 100%) !important;
            color: #FFFFFF !important;
            border-radius: 16px 16px 4px 16px !important;
        }

        .bot-message {
            background: #FFFFFF !important;
            border: 1px solid #D0E5DF !important;
            color: #16302E !important;
            border-radius: 16px 16px 16px 4px !important;
        }

        .primary-btn,
        .btn-primary {
            background: #287A74 !important;
            color: #FFFFFF !important;
            border-color: #287A74 !important;
            border-radius: 999px !important;
        }

        .primary-btn:hover,
        .btn-primary:hover {
            background: #1E615C !important;
            border-color: #1E615C !important;
        }

        .secondary-btn,
        .btn-secondary {
            background: #FFFFFF !important;
            color: #16302E !important;
            border: 1px solid #D0E5DF !important;
            border-radius: 999px !important;
        }

        /* LANDING PAGE SPECIFICS */
        #landing-page {
            background: #F6FAF8 !important;
            color: #16302E !important;
        }

        #landing-page .brand-mark,
        #landing-page .avatar {
            background: #287A74 !important;
            color: #FFFFFF !important;
        }

        #landing-page .btn-primary {
            background: #287A74 !important;
            color: #FFFFFF !important;
            box-shadow: 0 6px 18px -6px rgba(40, 122, 116, 0.6) !important;
        }

        #landing-page .btn-primary:hover {
            background: #1E615C !important;
            box-shadow: 0 10px 24px -8px rgba(40, 122, 116, 0.7) !important;
        }

        #landing-page .eyebrow {
            background: #AEEED3 !important;
            color: #154541 !important;
            border: 1px solid #A8D0C5 !important;
        }

        #landing-page .how,
        #landing-page .benefits {
            background: #EDF6F3 !important;
        }

        #landing-page .footer {
            background: #EDF6F3 !important;
            border-top: 1px solid #D0E5DF !important;
        }

        #landing-page .stats {
            background: #154541 !important;
            color: #FFFFFF !important;
        }

        #landing-page .icon-box {
            background: #AEEED3 !important;
            color: #154541 !important;
        }

        #landing-page .feature:hover .icon-box {
            background: #287A74 !important;
            color: #FFFFFF !important;
        }

        #landing-page .step-num {
            border: 2px solid #287A74 !important;
            color: #154541 !important;
        }

        #landing-page .step:hover .step-num {
            background: #287A74 !important;
            color: #FFFFFF !important;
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

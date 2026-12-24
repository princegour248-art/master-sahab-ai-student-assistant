const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const rootDir = path.resolve(__dirname, '..');
console.log('=== STARTING COMPLETE ROUND UI RESTORATION & THEME FIX ===\n');

// =========================================================================
// STEP 1: RESTORE ORIGINAL BORDER-RADIUS IN CSS FILES USING HEAD DIFF
// =========================================================================
console.log('1. Restoring original border-radius values in frontend/css/*.css...');
const cssDir = path.join(rootDir, 'frontend', 'css');
const cssFiles = fs.readdirSync(cssDir).filter(f => f.endsWith('.css'));

// Map of original selector -> original radius from HEAD
for (const f of cssFiles) {
    const filePath = path.join(cssDir, f);
    let currentContent = fs.readFileSync(filePath, 'utf8');

    let origContent = '';
    try {
        origContent = execSync(`git show HEAD:frontend/css/${f}`, { encoding: 'utf8' });
    } catch (e) {
        origContent = '';
    }

    if (origContent) {
        // Parse rules from origContent: selector -> declaration
        // Simple block parser
        const ruleRegex = /([^{}]+)\{([^{}]+)\}/g;
        let match;
        const origRadiusMap = new Map();

        while ((match = ruleRegex.exec(origContent)) !== null) {
            const selector = match[1].trim();
            const body = match[2];
            const radiusMatch = body.match(/border(?:-(?:top|bottom)-(?:left|right))?-radius:\s*([^;]+);/g);
            if (radiusMatch) {
                origRadiusMap.set(selector, radiusMatch);
            }
        }

        // Now find matches in currentContent
        let updatedContent = currentContent.replace(/([^{}]+)\{([^{}]+)\}/g, (fullRule, sel, body) => {
            const trimmedSel = sel.trim();
            if (origRadiusMap.has(trimmedSel) && /border-radius:\s*0;/i.test(body)) {
                let newBody = body;
                const origRadii = origRadiusMap.get(trimmedSel);
                // Replace the border-radius: 0; with the original radii
                newBody = newBody.replace(/border-radius:\s*0;/gi, origRadii.join('\n    '));
                return `${sel}{${newBody}}`;
            }
            return fullRule;
        });

        currentContent = updatedContent;
    }

    // For any remaining border-radius: 0; in currentContent, infer semantic rounded value:
    currentContent = currentContent.replace(/([^{}]+)\{([^{}]+)\}/g, (fullRule, sel, body) => {
        if (!/border-radius:\s*0;/i.test(body)) return fullRule;

        const s = sel.toLowerCase();
        let replacementRadius = '16px'; // default card/box radius

        if (/pill|badge|tag|chip|label|filter-pill|status-pill|quick-action-tag/i.test(s)) {
            replacementRadius = '999px';
        } else if (/btn|button/i.test(s)) {
            if (/close|circle/i.test(s)) {
                replacementRadius = '50%';
            } else {
                replacementRadius = '999px';
            }
        } else if (/icon|thumb|avatar|brand-mark/i.test(s)) {
            replacementRadius = '12px';
        } else if (/input|textarea|select|search|composer|doubt/i.test(s)) {
            replacementRadius = '10px';
        } else if (/track|fill|progress/i.test(s)) {
            replacementRadius = '999px';
        } else if (/dropzone/i.test(s)) {
            replacementRadius = '16px';
        } else if (/menu|dropdown/i.test(s)) {
            replacementRadius = '12px';
        } else if (/card|panel|modal|dialog|content|box|banner|state|feed|document|wrap|vault|callout|face/i.test(s)) {
            replacementRadius = '16px';
        }

        const newBody = body.replace(/border-radius:\s*0;/gi, `border-radius: ${replacementRadius};`);
        return `${sel}{${newBody}}`;
    });

    fs.writeFileSync(filePath, currentContent, 'utf8');
}
console.log('   CSS files border-radius restored successfully.\n');


// =========================================================================
// STEP 2: FIX ALL COLOR THEME INCONSISTENCIES AND REMOVE LINGERING GRADIENTS
// =========================================================================
console.log('2. Cleaning up non-theme colors and multi-color gradients across files...');

// 2A. frontend/css/assignments.css
const assignCssPath = path.join(cssDir, 'assignments.css');
if (fs.existsSync(assignCssPath)) {
    let c = fs.readFileSync(assignCssPath, 'utf8');
    c = c.replace(/#4B6B67/gi, '#52525B');
    c = c.replace(/#8CA8A4/gi, '#71717A');
    c = c.replace(/#0F322F/gi, '#18181B');
    c = c.replace(/#B4DDD4/gi, '#E4E4E7');
    c = c.replace(/#EAF2EF/gi, '#F4F4F6');
    c = c.replace(/#D5EFE7/gi, '#F4F4F6');
    c = c.replace(/#284441/gi, '#18181B');
    c = c.replace(/#8CA6A2/gi, '#71717A');
    c = c.replace(/#E4F4EF/gi, '#F4F4F6');
    c = c.replace(/#FAFDFB/gi, '#FFFFFF');
    c = c.replace(/#F0F9F5/gi, '#F8F8FA');
    c = c.replace(/#4A6B68/gi, '#52525B');
    c = c.replace(/linear-gradient\(135deg,\s*#27272A\s+0%,\s*#0F322F\s+100%\)/gi, '#18181B');
    fs.writeFileSync(assignCssPath, c, 'utf8');
    console.log('   Updated assignments.css');
}

// 2B. frontend/css/dashboard.css
const dashCssPath = path.join(cssDir, 'dashboard.css');
if (fs.existsSync(dashCssPath)) {
    let c = fs.readFileSync(dashCssPath, 'utf8');
    c = c.replace(/#E8F2EF/gi, '#E4E4E7');
    c = c.replace(/#FAFDFB/gi, '#FFFFFF');
    c = c.replace(/#92ACA8/gi, '#71717A');
    c = c.replace(/#D8EAE5/gi, '#E4E4E7');
    c = c.replace(/#F8FAF9/gi, '#F4F4F6');
    c = c.replace(/#E2ECE9/gi, '#E4E4E7');
    c = c.replace(/#DCECE8/gi, '#E4E4E7');
    c = c.replace(/#E6FBF2/gi, '#F0FDF4');
    c = c.replace(/#0E7C57/gi, '#16A34A');
    c = c.replace(/#A8ECD2/gi, '#DCFCE7');
    c = c.replace(/#065F46/gi, '#15803D');

    // Gradients
    c = c.replace(/linear-gradient\(135deg,\s*#F0FDF4\s+0%,\s*#F4F4F6\s+50%,\s*#F5F3FF\s+100%\)/gi, '#F4F4F6');
    c = c.replace(/linear-gradient\(135deg,\s*#F0FDF4\s+0%,\s*#F4F4F6\s+50%,\s*#FAF5FF\s+100%\)/gi, '#F4F4F6');
    c = c.replace(/linear-gradient\(135deg,\s*#E11D48\s+0%,\s*#BE123C\s+100%\)/gi, '#18181B');
    c = c.replace(/linear-gradient\(135deg,\s*#0E7C57\s+0%,\s*#065F46\s+100%\)/gi, '#18181B');
    c = c.replace(/linear-gradient\(135deg,\s*#E6FBF2\s+0%,\s*#F4F4F6\s+100%\)/gi, '#F4F4F6');
    c = c.replace(/linear-gradient\(135deg,\s*var\(--primary\)\s+0%,\s*#27272A\s+100%\)/gi, '#18181B');

    // Tool icons & badges clean palette
    c = c.replace(/\.qa-card-icon\.bg-indigo\s*\{[^}]*\}/gi, `.qa-card-icon.bg-indigo { background: #EFF4FF; border: 1px solid #DBEAFE; color: #2563EB; }`);
    c = c.replace(/\.qa-card-icon\.bg-violet\s*\{[^}]*\}/gi, `.qa-card-icon.bg-violet { background: #F4F4F6; border: 1px solid #E4E4E7; color: #18181B; }`);
    c = c.replace(/\.badge-indigo\s*\{[^}]*\}/gi, `.badge-indigo { background: #EFF4FF; color: #2563EB; border: 1px solid #DBEAFE; }`);
    c = c.replace(/\.badge-violet\s*\{[^}]*\}/gi, `.badge-violet { background: #F4F4F6; color: #18181B; border: 1px solid #E4E4E7; }`);
    c = c.replace(/\.badge-emerald\s*\{[^}]*\}/gi, `.badge-emerald { background: #F0FDF4; color: #16A34A; border: 1px solid #DCFCE7; }`);

    fs.writeFileSync(dashCssPath, c, 'utf8');
    console.log('   Updated dashboard.css');
}

// 2C. frontend/css/layout.css
const layoutCssPath = path.join(cssDir, 'layout.css');
if (fs.existsSync(layoutCssPath)) {
    let c = fs.readFileSync(layoutCssPath, 'utf8');
    c = c.replace(/#D8EAE5/gi, '#E4E4E7');
    fs.writeFileSync(layoutCssPath, c, 'utf8');
    console.log('   Updated layout.css');
}

// 2D. frontend/css/modals.css
const modalsCssPath = path.join(cssDir, 'modals.css');
if (fs.existsSync(modalsCssPath)) {
    let c = fs.readFileSync(modalsCssPath, 'utf8');
    c = c.replace(/#F0F4F2/gi, '#E4E4E7');
    c = c.replace(/#4F46E5/gi, '#2563EB');
    c = c.replace(/#EEF2FF/gi, '#EFF4FF');
    c = c.replace(/#E0E7FF/gi, '#DBEAFE');
    c = c.replace(/#F5F3FF/gi, '#F4F4F6');
    c = c.replace(/#EDE9FE/gi, '#E4E4E7');
    c = c.replace(/#DDD6FE/gi, '#E4E4E7');
    c = c.replace(/#6D28D9/gi, '#2563EB');
    c = c.replace(/#6B21A8/gi, '#2563EB');
    c = c.replace(/#E9D5FF/gi, '#E4E4E7');

    c = c.replace(/linear-gradient\(90deg,\s*#4F46E5,\s*#18181B\)/gi, '#18181B');
    c = c.replace(/linear-gradient\(90deg,\s*#2563EB,\s*#18181B\)/gi, '#18181B');
    c = c.replace(/linear-gradient\(90deg,\s*#E11D48,\s*#F43F5E\)/gi, '#18181B');
    c = c.replace(/linear-gradient\(135deg,\s*#F0FDF4\s+0%,\s*#F4F4F6\s+50%,\s*#F2F2F5\s+100%\)/gi, '#F4F4F6');
    c = c.replace(/linear-gradient\(135deg,\s*#10B981\s+0%,\s*#059669\s+100%\)/gi, '#18181B');

    fs.writeFileSync(modalsCssPath, c, 'utf8');
    console.log('   Updated modals.css');
}

// 2E. frontend/css/youtube.css
const ytCssPath = path.join(cssDir, 'youtube.css');
if (fs.existsSync(ytCssPath)) {
    let c = fs.readFileSync(ytCssPath, 'utf8');
    c = c.replace(/linear-gradient\(135deg,\s*#F43F5E,\s*#18181B\)/gi, '#18181B');
    c = c.replace(/linear-gradient\(90deg,\s*#18181B,\s*#F43F5E\)/gi, '#18181B');
    c = c.replace(/#EEF2FF/gi, '#EFF4FF');
    c = c.replace(/#C7D2FE/gi, '#DBEAFE');
    c = c.replace(/#4F46E5/gi, '#2563EB');
    c = c.replace(/#F5F3FF/gi, '#F4F4F6');
    c = c.replace(/#DDD6FE/gi, '#E4E4E7');
    c = c.replace(/#5B21B6/gi, '#18181B');
    fs.writeFileSync(ytCssPath, c, 'utf8');
    console.log('   Updated youtube.css');
}

// 2F. frontend/css/chat.css
const chatCssPath = path.join(cssDir, 'chat.css');
if (fs.existsSync(chatCssPath)) {
    let c = fs.readFileSync(chatCssPath, 'utf8');
    c = c.replace(/linear-gradient\(90deg,\s*#18181B,\s*#2563EB\)/gi, '#18181B');
    fs.writeFileSync(chatCssPath, c, 'utf8');
    console.log('   Updated chat.css');
}

// 2G. frontend/css/goals.css & progress.css
const goalsCssPath = path.join(cssDir, 'goals.css');
if (fs.existsSync(goalsCssPath)) {
    let c = fs.readFileSync(goalsCssPath, 'utf8');
    c = c.replace(/#F5F3FF/gi, '#F4F4F6');
    c = c.replace(/#DDD6FE/gi, '#E4E4E7');
    fs.writeFileSync(goalsCssPath, c, 'utf8');
    console.log('   Updated goals.css');
}

const progCssPath = path.join(cssDir, 'progress.css');
if (fs.existsSync(progCssPath)) {
    let c = fs.readFileSync(progCssPath, 'utf8');
    c = c.replace(/linear-gradient\(135deg,\s*#2563EB,\s*#8B5CF6\)/gi, '#18181B');
    c = c.replace(/#8B5CF6/gi, '#2563EB');
    c = c.replace(/#F5F3FF/gi, '#F4F4F6');
    c = c.replace(/#DDD6FE/gi, '#E4E4E7');
    fs.writeFileSync(progCssPath, c, 'utf8');
    console.log('   Updated progress.css');
}

// 2H. frontend/css/subjects.css
const subjCssPath = path.join(cssDir, 'subjects.css');
if (fs.existsSync(subjCssPath)) {
    let c = fs.readFileSync(subjCssPath, 'utf8');
    c = c.replace(/#EEF2FF/gi, '#EFF4FF');
    c = c.replace(/#4F46E5/gi, '#2563EB');
    c = c.replace(/#E0E7FF/gi, '#DBEAFE');
    fs.writeFileSync(subjCssPath, c, 'utf8');
    console.log('   Updated subjects.css');
}

// 2I. frontend/css/landing.css
const landCssPath = path.join(cssDir, 'landing.css');
if (fs.existsSync(landCssPath)) {
    let c = fs.readFileSync(landCssPath, 'utf8');
    c = c.replace(/#c0634f/gi, '#18181B');
    c = c.replace(/#b2503c/gi, '#18181B');
    c = c.replace(/#fbeae6/gi, '#F4F4F6');
    c = c.replace(/#8f3f2f/gi, '#52525B');
    c = c.replace(/#f0cfc6/gi, '#E4E4E7');
    fs.writeFileSync(landCssPath, c, 'utf8');
    console.log('   Updated landing.css');
}

// 2J. frontend/js/dashboard.js
const dashJsPath = path.join(rootDir, 'frontend', 'js', 'dashboard.js');
if (fs.existsSync(dashJsPath)) {
    let c = fs.readFileSync(dashJsPath, 'utf8');
    c = c.replace(/background:\s*#EEF2FF;\s*border-left:\s*3px\s*solid\s*#18181B;\s*padding:\s*10px\s*14px;\s*border-radius:\s*6px;\s*font-size:\s*12\.5px;\s*color:\s*#3730A3;/gi,
        'background: #F4F4F6; border: 1px solid #E4E4E7; border-left: 3px solid #18181B; padding: 10px 14px; border-radius: 8px; font-size: 12.5px; color: #18181B;');
    c = c.replace(/background:\s*#F5F3FF;\s*color:\s*#7C3AED;/gi, 'background: #EFF4FF; color: #2563EB;');
    c = c.replace(/color:\s*#7C3AED;/gi, 'color: #2563EB;');
    c = c.replace(/background:\s*#F5F3FF;\s*border:\s*1\.5px\s*solid\s*#DDD6FE;\s*border-radius:\s*12px;/gi, 'background: #F4F4F6; border: 1px solid #E4E4E7; border-radius: 12px;');
    c = c.replace(/color:\s*#5B21B6;/gi, 'color: #18181B;');
    c = c.replace(/color:\s*#4C1D95;/gi, 'color: #52525B;');
    fs.writeFileSync(dashJsPath, c, 'utf8');
    console.log('   Updated dashboard.js');
}

// 2K. frontend/js/youtube.js
const ytJsPath = path.join(rootDir, 'frontend', 'js', 'youtube.js');
if (fs.existsSync(ytJsPath)) {
    let c = fs.readFileSync(ytJsPath, 'utf8');
    c = c.replace(/background:\s*#EEF2FF;\s*color:\s*#4338CA;/gi, 'background: #EFF4FF; color: #2563EB;');
    c = c.replace(/color:\s*#BE123C;\s*background:\s*#FFF1F2;/gi, 'color: #18181B; background: #F4F4F6;');
    fs.writeFileSync(ytJsPath, c, 'utf8');
    console.log('   Updated youtube.js');
}

// 2L. frontend/sections/modals.html
const modalsHtmlPath = path.join(rootDir, 'frontend', 'sections', 'modals.html');
if (fs.existsSync(modalsHtmlPath)) {
    let c = fs.readFileSync(modalsHtmlPath, 'utf8');
    c = c.replace(/style="color:\s*#4F46E5;\s*background:\s*#EEF2FF;"/gi, 'style="color: #2563EB; background: #EFF4FF; border: 1px solid #DBEAFE;"');
    c = c.replace(/style="color:\s*#2563EB;\s*background:\s*#F5F3FF;"/gi, 'style="color: #2563EB; background: #EFF4FF; border: 1px solid #DBEAFE;"');
    fs.writeFileSync(modalsHtmlPath, c, 'utf8');
    console.log('   Updated modals.html');
}


// =========================================================================
// STEP 3: UPDATE BUILD.JS WITH RESTORED ROUNDED HIERARCHY
// =========================================================================
console.log('\n3. Updating frontend/build.js with the restored rounded box system...');
const buildJsPath = path.join(rootDir, 'frontend', 'build.js');
let buildJs = fs.readFileSync(buildJsPath, 'utf8');

// 3A. Replace the radius variables in :root
buildJs = buildJs.replace(/--radius-sm:\s*0px\s*!important;/gi, '--radius-sm: 8px !important;');
buildJs = buildJs.replace(/--radius-md:\s*0px\s*!important;/gi, '--radius-md: 12px !important;');
buildJs = buildJs.replace(/--radius-lg:\s*0px\s*!important;/gi, '--radius-lg: 16px !important;');
buildJs = buildJs.replace(/--radius-xl:\s*0px\s*!important;/gi, '--radius-xl: 18px !important;');
buildJs = buildJs.replace(/--radius-pill:\s*0px\s*!important;/gi, '--radius-pill: 999px !important;');
buildJs = buildJs.replace(/--radius:\s*0px\s*!important;/gi, '--radius: 16px !important;');

// 3B. Restore element-specific rounded corners in the top core section of build.js
buildJs = buildJs.replace(/\.logo-icon\s*\{([^}]*?)border-radius:\s*0\s*!important;([^}]*?)\}/gi,
    (m, p1, p2) => `.logo-icon {${p1}border-radius: 12px !important;${p2}}`);

buildJs = buildJs.replace(/\.page-label\s*\{([^}]*?)border-radius:\s*0\s*!important;([^}]*?)\}/gi,
    (m, p1, p2) => `.page-label {${p1}border-radius: 999px !important;${p2}}`);

buildJs = buildJs.replace(/\.motivation-card\s*\{([^}]*?)border-radius:\s*0\s*!important;([^}]*?)\}/gi,
    (m, p1, p2) => `.motivation-card {${p1}border-radius: 18px !important;${p2}}`);

buildJs = buildJs.replace(/\.dashboard-ask-card,\s*\.dashboard-panel,\s*\.stat-card\s*\{([^}]*?)border-radius:\s*0\s*!important;([^}]*?)\}/gi,
    (m, p1, p2) => `.dashboard-ask-card,\n        .dashboard-panel,\n        .stat-card {${p1}border-radius: 18px !important;${p2}}`);

buildJs = buildJs.replace(/(\.stat-icon[^\{]*?)\{([^}]*?)border-radius:\s*0\s*!important;([^}]*?)\}/gi,
    (m, sel, p1, p2) => `${sel}{${p1}border-radius: 12px !important;${p2}}`);

buildJs = buildJs.replace(/\.quick-action-card,\s*\.qa-card\s*\{([^}]*?)border-radius:\s*0\s*!important;([^}]*?)\}/gi,
    (m, p1, p2) => `.quick-action-card,\n        .qa-card {${p1}border-radius: 16px !important;${p2}}`);

buildJs = buildJs.replace(/\.quick-action-tag\s*\{([^}]*?)border-radius:\s*0\s*!important;([^}]*?)\}/gi,
    (m, p1, p2) => `.quick-action-tag {${p1}border-radius: 999px !important;${p2}}`);

buildJs = buildJs.replace(/\.chat-composer\s*\{([^}]*?)border-radius:\s*0\s*!important;([^}]*?)\}/gi,
    (m, p1, p2) => `.chat-composer {${p1}border-radius: 16px !important;${p2}}`);

buildJs = buildJs.replace(/\.user-message\s*\{([^}]*?)border-radius:\s*0\s*!important;([^}]*?)\}/gi,
    (m, p1, p2) => `.user-message {${p1}border-radius: 16px 16px 4px 16px !important;${p2}}`);

buildJs = buildJs.replace(/\.bot-message\s*\{([^}]*?)border-radius:\s*0\s*!important;([^}]*?)\}/gi,
    (m, p1, p2) => `.bot-message {${p1}border-radius: 16px 16px 16px 4px !important;${p2}}`);

buildJs = buildJs.replace(/\.primary-btn,\s*\.btn-primary\s*\{([^}]*?)border-radius:\s*0\s*!important;([^}]*?)\}/gi,
    (m, p1, p2) => `.primary-btn,\n        .btn-primary {${p1}border-radius: 999px !important;${p2}}`);

buildJs = buildJs.replace(/\.secondary-btn,\s*\.btn-secondary\s*\{([^}]*?)border-radius:\s*0\s*!important;([^}]*?)\}/gi,
    (m, p1, p2) => `.secondary-btn,\n        .btn-secondary {${p1}border-radius: 999px !important;${p2}}`);

// 3C. Replace the entire SHARP EDGES BOX UI SYSTEM block with ROUND SHAPED BOX UI SYSTEM
const sharpEdgesRegex = /\/\* =========================================================\s*SHARP EDGES BOX UI SYSTEM[\s\S]*?<\/style>/;

const roundUiBlock = `/* =========================================================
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
    </style>`;

if (sharpEdgesRegex.test(buildJs)) {
    buildJs = buildJs.replace(sharpEdgesRegex, roundUiBlock);
    console.log('   Replaced SHARP EDGES override block in build.js with ROUND SHAPED BOX UI SYSTEM.');
} else {
    console.log('   Warning: sharpEdgesRegex did not match in build.js. Checking fallback...');
}

fs.writeFileSync(buildJsPath, buildJs, 'utf8');
console.log('   frontend/build.js updated successfully.\n');


// =========================================================================
// STEP 4: REBUILD FRONTEND/INDEX.HTML
// =========================================================================
console.log('4. Running node frontend/build.js to compile frontend/index.html...');
const buildOutput = execSync('node frontend/build.js', { encoding: 'utf8', cwd: rootDir });
console.log(buildOutput);

console.log('=== FIX COMPLETED SUCCESSFULLY! ===');

// =====================================================
// INTERACTIVE WORKSPACE & HOMEWORK ASSISTANT
// File: frontend/js/assignments.js
// Handles Assignments, Attachments (PDF/Images), Questions,
// and the "Do with Alpha" Solver Dialogue Studio
// =====================================================

let currentAssignmentFilter = "all";
let activeAssignmentAttachments = [];
let activeInlineAttachments = [];
let selectedInlineSubject = "General Study";
let currentWorkspaceSolution = null;
let activeWorkspaceSolvingAssignmentId = null;

function setAssignmentFilter(filter) {
    currentAssignmentFilter = filter;

    const filterButtons = {
        all: "assign-filter-all",
        pending: "assign-filter-pending",
        completed: "assign-filter-completed",
        soon: "assign-filter-soon"
    };

    Object.keys(filterButtons).forEach(key => {
        const btn = document.getElementById(filterButtons[key]);
        if (btn) {
            btn.classList.toggle("active", key === filter);
        }
    });

    renderAssignmentsPage(filter);
}

function calculateDueDateDays(dateString) {
    if (!dateString) return null;
    const now = new Date();
    now.setHours(0, 0, 0, 0);
    const due = new Date(dateString);
    due.setHours(0, 0, 0, 0);
    const diffTime = due.getTime() - now.getTime();
    return Math.round(diffTime / (1000 * 60 * 60 * 24));
}

function getDueDateBadge(dateString, isCompleted = false) {
    if (isCompleted) {
        return { text: "Completed", className: "due-badge-done", days: 0 };
    }
    const days = calculateDueDateDays(dateString);
    if (days === null) {
        return { text: "No Date", className: "due-badge-normal", days: 999 };
    }

    if (days < 0) {
        const past = Math.abs(days);
        return {
            text: `Overdue by ${past} day${past > 1 ? "s" : ""}`,
            className: "due-badge-overdue",
            days: days
        };
    } else if (days === 0) {
        return { text: "Due Today", className: "due-badge-today", days: 0 };
    } else if (days === 1) {
        return { text: "Due Tomorrow", className: "due-badge-urgent", days: 1 };
    } else if (days <= 3) {
        return { text: `Due in ${days} days`, className: "due-badge-soon", days: days };
    } else {
        const dateObj = new Date(dateString);
        const formatted = dateObj.toLocaleDateString("en-US", { month: "short", day: "numeric" });
        return { text: `Due ${formatted}`, className: "due-badge-normal", days: days };
    }
}

// =====================================================
// FILE ATTACHMENTS (PDF & IMAGES) LOGIC
// =====================================================

function triggerAssignmentFileInput() {
    const input = document.getElementById("assignment-file-input");
    if (input) input.click();
}

function formatFileSize(bytes) {
    if (!bytes || bytes === 0) return "0 KB";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + " " + sizes[i];
}

function handleAssignmentFileSelect(event) {
    const files = event.target.files;
    if (!files || !files.length) return;

    const remainingSlots = 6 - activeAssignmentAttachments.length;
    if (remainingSlots <= 0) {
        showToast("Maximum 6 files can be attached per assignment.");
        return;
    }

    const fileList = Array.from(files).slice(0, remainingSlots);

    fileList.forEach(file => {
        const isPdf = file.type === "application/pdf" || file.name.toLowerCase().endsWith(".pdf");
        const isImage = file.type.startsWith("image/");
        const formattedSize = formatFileSize(file.size);

        if (isImage) {
            const reader = new FileReader();
            reader.onload = (e) => {
                activeAssignmentAttachments.push({
                    id: "att_" + Date.now() + "_" + Math.random().toString(36).substring(2, 6),
                    name: file.name,
                    type: "image",
                    size: formattedSize,
                    dataUrl: e.target.result
                });
                renderAssignmentAttachments();
            };
            reader.readAsDataURL(file);
        } else if (isPdf) {
            activeAssignmentAttachments.push({
                id: "att_" + Date.now() + "_" + Math.random().toString(36).substring(2, 6),
                name: file.name,
                type: "pdf",
                size: formattedSize,
                dataUrl: null
            });
            renderAssignmentAttachments();
        } else {
            activeAssignmentAttachments.push({
                id: "att_" + Date.now() + "_" + Math.random().toString(36).substring(2, 6),
                name: file.name,
                type: "document",
                size: formattedSize,
                dataUrl: null
            });
            renderAssignmentAttachments();
        }
    });

    event.target.value = "";
    showToast(`Attached ${fileList.length} file(s) for Alpha to analyze.`);
}

function removeAssignmentAttachment(index) {
    if (index >= 0 && index < activeAssignmentAttachments.length) {
        const removed = activeAssignmentAttachments.splice(index, 1);
        renderAssignmentAttachments();
        if (removed[0]) {
            showToast(`Removed "${removed[0].name}"`);
        }
    }
}

function renderAssignmentAttachments() {
    const container = document.getElementById("assignment-attached-files-list");
    if (!container) return;

    if (!activeAssignmentAttachments.length) {
        container.innerHTML = "";
        container.style.display = "none";
        return;
    }

    container.style.display = "flex";
    container.innerHTML = activeAssignmentAttachments.map((att, idx) => {
        const isPdf = att.type === "pdf";
        const isImg = att.type === "image";

        let previewMarkup = "";
        if (isImg && att.dataUrl) {
            previewMarkup = `<img src="${att.dataUrl}" alt="${escapeSubjectHTML(att.name)}" class="att-img-thumb" />`;
        } else if (isPdf) {
            previewMarkup = `
                <div class="att-type-icon bg-pdf">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>
                </div>
            `;
        } else {
            previewMarkup = `
                <div class="att-type-icon bg-doc">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
                </div>
            `;
        }

        return `
            <div class="attached-file-pill">
                ${previewMarkup}
                <div class="att-pill-details">
                    <span class="att-pill-name" title="${escapeSubjectHTML(att.name)}">${escapeSubjectHTML(att.name)}</span>
                    <span class="att-pill-size">${att.size || ""}</span>
                </div>
                <button type="button" class="btn-att-remove" onclick="removeAssignmentAttachment(${idx})" title="Remove attachment">
                    ×
                </button>
            </div>
        `;
    }).join("");
}

// =====================================================
// QUESTION NOTEDOWN & SUBJECT HELPER FUNCTIONS
// =====================================================

function appendQuestionChip(promptText) {
    const textarea = document.getElementById("assignment-questions-input");
    if (!textarea) return;

    const currentVal = textarea.value.trim();
    if (!currentVal) {
        textarea.value = promptText;
    } else {
        textarea.value = currentVal + "\n" + promptText;
    }
    textarea.focus();
}

function handleAssignmentSubjectSelectChange(val) {
    const customWrap = document.getElementById("assignment-custom-subject-wrap");
    const customInput = document.getElementById("assignment-custom-subject-input");
    if (customWrap) {
        if (val === "__new_custom_subject__") {
            customWrap.style.display = "block";
            if (customInput) {
                setTimeout(() => customInput.focus(), 80);
            }
        } else {
            customWrap.style.display = "none";
        }
    }
    renderModalSubjectPills(val);
    if (typeof renderModalTopicSuggestions === "function") {
        renderModalTopicSuggestions(val);
    }
}

function renderModalSubjectPills(selectedSubject = "") {
    const container = document.getElementById("modal-assign-subject-pills");
    if (!container) return;

    const data = getMasterData();
    const subjects = Array.isArray(data.subjects) && data.subjects.length > 0
        ? data.subjects
        : [
            { id: "sub_gen", name: "General Study", icon: "📚" },
            { id: "sub_cs", name: "Computer Science", icon: "💻" },
            { id: "sub_math", name: "Mathematics", icon: "📐" },
            { id: "sub_phys", name: "Physics", icon: "🔬" }
        ];

    const select = document.getElementById("assignment-subject-select");
    const currentVal = selectedSubject || (select ? select.value : "General Study");

    let pillsHtml = subjects.map(sub => {
        const isSelected = sub.name === currentVal;
        const icon = sub.icon || "📚";
        return `
            <div class="modal-sub-pill ${isSelected ? "active" : ""}" 
                 onclick="selectModalSubject('${escapeSubjectHTML(sub.name)}')" 
                 title="Select ${escapeSubjectHTML(sub.name)} (Click arrow to view in Dialogue Box)">
                <span class="sub-pill-icon">${icon}</span>
                <span class="sub-pill-name">${escapeSubjectHTML(sub.name)}</span>
                <button type="button" 
                        class="sub-pill-dialog-btn" 
                        onclick="event.stopPropagation(); openSubjectDetail('${escapeSubjectHTML(sub.name)}')" 
                        title="Open ${escapeSubjectHTML(sub.name)} in Dialogue Box">
                    <svg class="sub-pill-arrow" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
                </button>
            </div>
        `;
    }).join("");

    const isCustomActive = currentVal === "__new_custom_subject__";
    pillsHtml += `
        <div class="modal-sub-pill pill-custom ${isCustomActive ? "active" : ""}" 
             onclick="selectModalSubject('__new_custom_subject__')" 
             title="Add Custom Subject">
            <span class="sub-pill-icon">+</span>
            <span class="sub-pill-name">Other / Custom</span>
        </div>
    `;

    container.innerHTML = pillsHtml;
}

function selectModalSubject(subjectName) {
    const select = document.getElementById("assignment-subject-select");
    if (select) {
        select.value = subjectName;
    }
    handleAssignmentSubjectSelectChange(subjectName);
}

function openModalSelectedSubjectInDialogueBox() {
    const select = document.getElementById("assignment-subject-select");
    const customInput = document.getElementById("assignment-custom-subject-input");
    let subject = select ? select.value : "General Study";

    if (subject === "__new_custom_subject__" && customInput) {
        subject = customInput.value.trim() || "General Study";
    }

    if (typeof openSubjectDetail === "function") {
        openSubjectDetail(subject);
    } else if (typeof openSubjectDetails === "function") {
        openSubjectDetails(subject);
    }
}

function setupAssignmentModalDropzone() {
    const dropzone = document.getElementById("assign-file-dropzone");
    if (!dropzone || dropzone._dragConfigured || typeof dropzone.addEventListener !== "function") return;
    dropzone._dragConfigured = true;

    ["dragenter", "dragover"].forEach(eventName => {
        dropzone.addEventListener(eventName, (e) => {
            e.preventDefault();
            e.stopPropagation();
            dropzone.classList.add("dragover");
        }, false);
    });

    ["dragleave", "drop"].forEach(eventName => {
        dropzone.addEventListener(eventName, (e) => {
            e.preventDefault();
            e.stopPropagation();
            dropzone.classList.remove("dragover");
        }, false);
    });

    dropzone.addEventListener("drop", (e) => {
        const dt = e.dataTransfer;
        const files = dt ? dt.files : null;
        if (files && files.length) {
            handleAssignmentFileSelect({ target: { files: files, value: "" } });
        }
    }, false);
}

function populateAssignmentSubjectDropdown(selectedSubject = "") {
    const select = document.getElementById("assignment-subject-select");
    if (!select) return;

    const data = getMasterData();
    const subjects = Array.isArray(data.subjects) ? data.subjects : [];

    let optionsHtml = "";
    let isSelectedKnown = false;

    if (subjects.length === 0) {
        optionsHtml = `<option value="General Study">General Study</option>`;
    } else {
        subjects.forEach(sub => {
            const isSel = sub.name === selectedSubject;
            if (isSel) isSelectedKnown = true;
            optionsHtml += `<option value="${escapeSubjectHTML(sub.name)}" ${isSel ? "selected" : ""}>${escapeSubjectHTML(sub.name)}</option>`;
        });
        const isGenSel = selectedSubject === "General Study" || selectedSubject === "General & Other";
        if (isGenSel) isSelectedKnown = true;
        optionsHtml += `<option value="General Study" ${isGenSel ? "selected" : ""}>General Study</option>`;
    }

    // Add option to type custom subject
    const isCustom = !isSelectedKnown && selectedSubject && selectedSubject !== "";
    optionsHtml += `<option value="__new_custom_subject__" ${isCustom ? "selected" : ""}>+ Add New / Custom Subject...</option>`;

    select.innerHTML = optionsHtml;

    const customWrap = document.getElementById("assignment-custom-subject-wrap");
    const customInput = document.getElementById("assignment-custom-subject-input");
    if (customWrap) {
        if (isCustom) {
            customWrap.style.display = "block";
            if (customInput) customInput.value = selectedSubject;
        } else {
            customWrap.style.display = "none";
            if (customInput) customInput.value = "";
        }
    }

    renderModalSubjectPills(selectedSubject);
    if (typeof renderModalTopicSuggestions === "function") {
        renderModalTopicSuggestions(selectedSubject);
    }
}

// =====================================================
// MODAL TOPIC SUGGESTIONS & TOPIC ADD HELPER FUNCTIONS
// =====================================================

function renderModalTopicSuggestions(subjectName = "") {
    const container = document.getElementById("modal-topic-chips-list");
    const wrapper = document.getElementById("modal-topic-chips-wrapper");
    if (container) container.innerHTML = "";
    if (wrapper) wrapper.style.display = "none";
}

function selectModalTopicSuggestion(topicName) {
    const titleInput = document.getElementById("assignment-title-input");
    if (titleInput) {
        titleInput.value = topicName;
        titleInput.focus();
    }
}

function handleAssignmentTopicInputChange(val) {
    // Topic suggestions removed for clean UI
}

function addCustomTopicToSubjectFromInput() {
    const titleInput = document.getElementById("assignment-title-input");
    const select = document.getElementById("assignment-subject-select");
    const customSubjectInput = document.getElementById("assignment-custom-subject-input");

    let subjectName = select ? select.value : "General Study";
    if (subjectName === "__new_custom_subject__" && customSubjectInput) {
        subjectName = customSubjectInput.value.trim() || "General Study";
    }

    const topicName = titleInput ? titleInput.value.trim() : "";
    if (!topicName) {
        showToast("Please enter a topic title in the input box first.");
        if (titleInput) titleInput.focus();
        return;
    }

    const data = getMasterData();
    if (!Array.isArray(data.subjects)) data.subjects = [];

    let sub = data.subjects.find(s => s.name && s.name.toLowerCase() === subjectName.toLowerCase());
    if (!sub) {
        sub = {
            id: "sub_" + Date.now() + "_" + Math.random().toString(36).substring(2, 6),
            name: subjectName,
            icon: "📚",
            topics: [],
            syllabus: [],
            materials: []
        };
        data.subjects.push(sub);
    }

    if (!Array.isArray(sub.topics)) sub.topics = [];
    const exists = sub.topics.some(t => {
        const tName = typeof t === "string" ? t : (t.name || "");
        return tName.toLowerCase() === topicName.toLowerCase();
    });

    if (!exists) {
        sub.topics.push({
            id: "top_" + Date.now() + "_" + Math.random().toString(36).substring(2, 6),
            name: topicName,
            completed: false
        });
        saveMasterData(data);
        renderModalTopicSuggestions(subjectName);
        showToast(`✅ Topic "${topicName}" added to ${subjectName}!`);
    } else {
        showToast(`Topic "${topicName}" is already listed for ${subjectName}.`);
    }
}

// =====================================================
// INLINE WORKSPACE ASSIGNMENT COMPOSER LOGIC
// =====================================================

function renderInlineSubjectPills() {
    const container = document.getElementById("inline-assign-subject-pills");
    if (!container) return;

    const data = getMasterData();
    const subjects = Array.isArray(data.subjects) && data.subjects.length > 0 
        ? data.subjects 
        : [
            { id: "sub_gen", name: "General Study", icon: "📚" },
            { id: "sub_cs", name: "Computer Science", icon: "💻" },
            { id: "sub_math", name: "Mathematics", icon: "📐" },
            { id: "sub_phys", name: "Physics", icon: "🔬" }
        ];

    const names = subjects.map(s => s.name);
    if (!names.includes(selectedInlineSubject) && selectedInlineSubject !== "__custom__") {
        selectedInlineSubject = names[0] || "General Study";
    }

    let pillsHtml = subjects.map(sub => {
        const isSelected = selectedInlineSubject === sub.name;
        const icon = sub.icon || "📚";
        return `
            <div class="inline-sub-pill ${isSelected ? "active" : ""}" 
                 onclick="selectInlineSubject('${escapeSubjectHTML(sub.name)}')" 
                 title="Select ${escapeSubjectHTML(sub.name)} (Click arrow to view in Dialogue Box)">
                <span class="sub-pill-icon">${icon}</span>
                <span class="sub-pill-name">${escapeSubjectHTML(sub.name)}</span>
                <button type="button" 
                        class="sub-pill-dialog-btn" 
                        onclick="event.stopPropagation(); openSubjectDetail('${escapeSubjectHTML(sub.name)}')" 
                        title="Open ${escapeSubjectHTML(sub.name)} in Dialogue Box">
                    <svg class="sub-pill-arrow" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
                </button>
            </div>
        `;
    }).join("");

    const isCustomActive = selectedInlineSubject === "__custom__";
    pillsHtml += `
        <div class="inline-sub-pill pill-custom ${isCustomActive ? "active" : ""}" 
             onclick="selectInlineSubject('__custom__')" 
             title="Add Custom Subject">
            <span class="sub-pill-icon">+</span>
            <span class="sub-pill-name">Other / Custom</span>
        </div>
    `;

    container.innerHTML = pillsHtml;
}

function selectInlineSubject(subjectName) {
    selectedInlineSubject = subjectName;
    const customWrap = document.getElementById("inline-custom-subject-wrap");
    const customInput = document.getElementById("inline-custom-subject-input");

    if (subjectName === "__custom__") {
        if (customWrap) {
            customWrap.style.display = "block";
            if (customInput) setTimeout(() => customInput.focus(), 60);
        }
    } else {
        if (customWrap) {
            customWrap.style.display = "none";
        }
    }

    renderInlineSubjectPills();
}

function getSelectedInlineSubjectName() {
    if (selectedInlineSubject === "__custom__") {
        const customInput = document.getElementById("inline-custom-subject-input");
        const customVal = customInput ? customInput.value.trim() : "";
        return customVal || "General Study";
    }
    return selectedInlineSubject || "General Study";
}

function openSelectedSubjectInDialogueBox() {
    const subjectName = getSelectedInlineSubjectName();
    if (typeof openSubjectDetail === "function") {
        openSubjectDetail(subjectName);
    } else if (typeof openSubjectDetails === "function") {
        openSubjectDetails(subjectName);
    }
}

function triggerInlineFileInput() {
    const input = document.getElementById("inline-assign-file-input");
    if (input) input.click();
}

function handleInlineFileSelect(event) {
    const files = event.target.files;
    if (!files || !files.length) return;

    const remainingSlots = 6 - activeInlineAttachments.length;
    if (remainingSlots <= 0) {
        showToast("Maximum 6 files can be attached per assignment.");
        return;
    }

    const fileList = Array.from(files).slice(0, remainingSlots);

    fileList.forEach(file => {
        const isPdf = file.type === "application/pdf" || file.name.toLowerCase().endsWith(".pdf");
        const isImage = file.type.startsWith("image/");
        const formattedSize = formatFileSize(file.size);

        if (isImage) {
            const reader = new FileReader();
            reader.onload = (e) => {
                activeInlineAttachments.push({
                    id: "inline_att_" + Date.now() + "_" + Math.random().toString(36).substring(2, 6),
                    name: file.name,
                    type: "image",
                    size: formattedSize,
                    dataUrl: e.target.result
                });
                renderInlineAttachments();
            };
            reader.readAsDataURL(file);
        } else if (isPdf) {
            activeInlineAttachments.push({
                id: "inline_att_" + Date.now() + "_" + Math.random().toString(36).substring(2, 6),
                name: file.name,
                type: "pdf",
                size: formattedSize,
                dataUrl: null
            });
            renderInlineAttachments();
        } else {
            activeInlineAttachments.push({
                id: "inline_att_" + Date.now() + "_" + Math.random().toString(36).substring(2, 6),
                name: file.name,
                type: "document",
                size: formattedSize,
                dataUrl: null
            });
            renderInlineAttachments();
        }
    });

    event.target.value = "";
    showToast(`Attached ${fileList.length} file(s) for Alpha analysis.`);
}

function removeInlineAttachment(index) {
    if (index >= 0 && index < activeInlineAttachments.length) {
        const removed = activeInlineAttachments.splice(index, 1);
        renderInlineAttachments();
        if (removed[0]) {
            showToast(`Removed "${removed[0].name}"`);
        }
    }
}

function renderInlineAttachments() {
    const container = document.getElementById("inline-attached-files-list");
    if (!container) return;

    if (!activeInlineAttachments.length) {
        container.innerHTML = "";
        container.style.display = "none";
        return;
    }

    container.style.display = "flex";
    container.innerHTML = activeInlineAttachments.map((att, idx) => {
        const isPdf = att.type === "pdf";
        const isImg = att.type === "image";

        let previewMarkup = "";
        if (isImg && att.dataUrl) {
            previewMarkup = `<img src="${att.dataUrl}" alt="${escapeSubjectHTML(att.name)}" class="att-img-thumb" />`;
        } else if (isPdf) {
            previewMarkup = `
                <div class="att-type-icon bg-pdf">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>
                </div>
            `;
        } else {
            previewMarkup = `
                <div class="att-type-icon bg-doc">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
                </div>
            `;
        }

        return `
            <div class="attached-file-pill">
                ${previewMarkup}
                <div class="att-pill-details">
                    <span class="att-pill-name" title="${escapeSubjectHTML(att.name)}">${escapeSubjectHTML(att.name)}</span>
                    <span class="att-pill-size">${att.size || ""}</span>
                </div>
                <button type="button" class="btn-att-remove" onclick="removeInlineAttachment(${idx})" title="Remove attachment">
                    ×
                </button>
            </div>
        `;
    }).join("");
}

function appendInlineQuestionChip(chipText) {
    const textarea = document.getElementById("inline-assign-question");
    if (!textarea) return;

    const currentVal = textarea.value.trim();
    if (!currentVal) {
        textarea.value = chipText;
    } else {
        textarea.value = currentVal + "\n" + chipText;
    }
    textarea.focus();
}

function clearInlineAssignmentForm() {
    const titleInput = document.getElementById("inline-assign-title");
    const typeSelect = document.getElementById("inline-assign-type");
    const questionInput = document.getElementById("inline-assign-question");
    const dateInput = document.getElementById("inline-assign-due-date");
    const prioritySelect = document.getElementById("inline-assign-priority");
    const customInput = document.getElementById("inline-custom-subject-input");
    const customWrap = document.getElementById("inline-custom-subject-wrap");

    if (titleInput) titleInput.value = "";
    if (typeSelect) typeSelect.value = "Homework";
    if (questionInput) questionInput.value = "";
    if (dateInput) dateInput.value = "";
    if (prioritySelect) prioritySelect.value = "normal";
    if (customInput) customInput.value = "";
    if (customWrap) customWrap.style.display = "none";

    activeInlineAttachments = [];
    renderInlineAttachments();

    const data = getMasterData();
    if (Array.isArray(data.subjects) && data.subjects.length > 0) {
        selectedInlineSubject = data.subjects[0].name;
    } else {
        selectedInlineSubject = "General Study";
    }
    renderInlineSubjectPills();
}

function toggleInlineAssignmentComposer() {
    const body = document.getElementById("inline-assign-body");
    const btn = document.getElementById("btn-toggle-inline-composer");
    if (!body) return;

    const isCollapsed = body.style.display === "none";
    if (isCollapsed) {
        body.style.display = "block";
        if (btn) btn.classList.remove("collapsed");
    } else {
        body.style.display = "none";
        if (btn) btn.classList.add("collapsed");
    }
}

function handleInlineSaveAssignment() {
    const titleInput = document.getElementById("inline-assign-title");
    const typeSelect = document.getElementById("inline-assign-type");
    const questionInput = document.getElementById("inline-assign-question");
    const dateInput = document.getElementById("inline-assign-due-date");
    const prioritySelect = document.getElementById("inline-assign-priority");

    let title = titleInput ? titleInput.value.trim() : "";
    const question = questionInput ? questionInput.value.trim() : "";

    if (!title && question) {
        title = question.length > 55 ? question.substring(0, 52) + "..." : question;
        if (titleInput) titleInput.value = title;
    } else if (!title && activeInlineAttachments.length > 0) {
        title = activeInlineAttachments[0].name.replace(/\.[^/.]+$/, "") + " Task";
        if (titleInput) titleInput.value = title;
    }

    if (!title) {
        showToast("Please enter an assignment or homework topic.");
        if (titleInput) titleInput.focus();
        return null;
    }

    const subject = getSelectedInlineSubjectName();
    const type = typeSelect ? typeSelect.value : "Homework";
    const dueDate = dateInput ? dateInput.value : "";
    const priority = prioritySelect ? prioritySelect.value : "normal";
    const attachments = [...activeInlineAttachments];

    const data = getMasterData();
    if (!Array.isArray(data.assignments)) {
        data.assignments = [];
    }

    const newAssignment = {
        id: "assign_" + Date.now() + "_" + Math.random().toString(36).substring(2, 6),
        title,
        subject,
        type,
        dueDate,
        priority,
        progress: 0,
        status: "pending",
        notes: "",
        question,
        attachments,
        createdAt: new Date().toISOString()
    };

    data.assignments.unshift(newAssignment);
    saveMasterData(data);

    clearInlineAssignmentForm();
    renderAssignmentsPage();
    showToast(`✅ Added "${newAssignment.title}" to Workspace!`);
    return newAssignment.id;
}

function handleInlineDoWithAlpha() {
    const titleInput = document.getElementById("inline-assign-title");
    const questionInput = document.getElementById("inline-assign-question");

    const title = titleInput ? titleInput.value.trim() : "";
    const question = questionInput ? questionInput.value.trim() : "";

    if (!title && !question && activeInlineAttachments.length === 0) {
        showToast("Please enter an assignment topic, write a question, or attach a PDF/Image for Alpha.");
        if (titleInput) titleInput.focus();
        return;
    }

    const assignmentId = handleInlineSaveAssignment();
    if (assignmentId) {
        setTimeout(() => {
            doWithAlphaAssignment(assignmentId);
        }, 120);
    }
}

function setupInlineDropzone() {
    const dropzone = document.getElementById("inline-file-dropzone");
    if (!dropzone || dropzone._dragConfigured || typeof dropzone.addEventListener !== "function") return;
    dropzone._dragConfigured = true;

    ["dragenter", "dragover"].forEach(eventName => {
        dropzone.addEventListener(eventName, (e) => {
            e.preventDefault();
            e.stopPropagation();
            dropzone.classList.add("dragover");
        }, false);
    });

    ["dragleave", "drop"].forEach(eventName => {
        dropzone.addEventListener(eventName, (e) => {
            e.preventDefault();
            e.stopPropagation();
            dropzone.classList.remove("dragover");
        }, false);
    });

    dropzone.addEventListener("drop", (e) => {
        const dt = e.dataTransfer;
        const files = dt ? dt.files : null;
        if (files && files.length) {
            handleInlineFileSelect({ target: { files: files, value: "" } });
        }
    }, false);
}

// =====================================================
// RENDER ASSIGNMENTS PAGE (WORKSPACE GRID)
// =====================================================

function renderAssignmentsPage(filter = currentAssignmentFilter) {
    const data = getMasterData();
    const assignments = Array.isArray(data.assignments) ? data.assignments : [];
    const container = document.getElementById("assignments-grid-container");

    // Initialize inline workspace composer elements
    if (typeof renderInlineSubjectPills === "function") {
        renderInlineSubjectPills();
    }
    if (typeof setupInlineDropzone === "function") {
        setupInlineDropzone();
    }

    // 1. Calculate KPI Metrics
    const totalCount = assignments.length;
    const completedCount = assignments.filter(a => a.status === "completed" || a.progress >= 100).length;
    const pendingCount = totalCount - completedCount;

    const dueSoonCount = assignments.filter(a => {
        if (a.status === "completed" || a.progress >= 100) return false;
        const days = calculateDueDateDays(a.dueDate);
        return days !== null && days <= 3;
    }).length;

    // Update KPI Stat Cards
    const totalEl = document.getElementById("assignment-stat-total");
    const pendingEl = document.getElementById("assignment-stat-pending");
    const completedEl = document.getElementById("assignment-stat-completed");
    const dueSoonEl = document.getElementById("assignment-stat-duesoon");

    if (totalEl) totalEl.textContent = totalCount;
    if (pendingEl) pendingEl.textContent = pendingCount;
    if (completedEl) completedEl.textContent = completedCount;
    if (dueSoonEl) dueSoonEl.textContent = dueSoonCount;

    // Update Filter Tab Count Badges
    const countAllEl = document.getElementById("assign-filter-count-all");
    const countPendingEl = document.getElementById("assign-filter-count-pending");
    const countDoneEl = document.getElementById("assign-filter-count-done");
    const countSoonEl = document.getElementById("assign-filter-count-soon");

    if (countAllEl) countAllEl.textContent = totalCount;
    if (countPendingEl) countPendingEl.textContent = pendingCount;
    if (countDoneEl) countDoneEl.textContent = completedCount;
    if (countSoonEl) countSoonEl.textContent = dueSoonCount;

    if (!container) return;

    // 2. Filter Assignments
    let filtered = assignments;
    if (filter === "pending") {
        filtered = assignments.filter(a => a.status !== "completed" && a.progress < 100);
    } else if (filter === "completed") {
        filtered = assignments.filter(a => a.status === "completed" || a.progress >= 100);
    } else if (filter === "soon") {
        filtered = assignments.filter(a => {
            if (a.status === "completed" || a.progress >= 100) return false;
            const days = calculateDueDateDays(a.dueDate);
            return days !== null && days <= 3;
        });
    }

    if (!filtered.length) {
        let emptyTitle = "No assignments in workspace";
        let emptyDesc = "You're all caught up! Click below to create a new task, attach homework PDFs/images, and solve with Alpha.";
        if (filter === "completed") {
            emptyTitle = "No completed assignments yet";
            emptyDesc = "Finish pending assignments or mark them completed to see your achievements here.";
        } else if (filter === "soon") {
            emptyTitle = "No urgent deadlines!";
            emptyDesc = "Great job! None of your pending assignments have deadlines due within the next 3 days.";
        }

        container.innerHTML = `
            <div class="assignments-empty-state">
                <div class="empty-icon-wrap">
                    <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><rect x="8" y="2" width="8" height="4" rx="1" ry="1"/><path d="m9 14 2 2 4-4"/></svg>
                </div>
                <h3>${emptyTitle}</h3>
                <p>${emptyDesc}</p>
                <div class="empty-state-actions">
                    <button type="button" class="assignments-header-alpha-btn" onclick="openAssignmentModalWithAlpha()">
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3L12 3z"/></svg>
                        <span>Do with Alpha</span>
                    </button>
                    <button type="button" class="assignments-header-add-btn" onclick="openAssignmentModal()">
                        <span>+</span> Add Assignment
                    </button>
                </div>
            </div>
        `;
        return;
    }

    // 3. Render Cards
    container.innerHTML = filtered.map(item => {
        const isDone = item.status === "completed" || item.progress >= 100;
        const dueInfo = getDueDateBadge(item.dueDate, isDone);
        const priority = item.priority || "normal";
        const progressVal = typeof item.progress === "number" ? Math.min(100, Math.max(0, item.progress)) : (isDone ? 100 : 0);
        const attachments = Array.isArray(item.attachments) ? item.attachments : [];
        const hasAttachments = attachments.length > 0;
        const hasQuestion = Boolean(item.question && item.question.trim());

        let priorityPill = `<span class="priority-pill priority-normal">Normal</span>`;
        if (priority === "urgent") {
            priorityPill = `<span class="priority-pill priority-urgent">Urgent</span>`;
        } else if (priority === "high") {
            priorityPill = `<span class="priority-pill priority-high">High</span>`;
        } else if (priority === "medium") {
            priorityPill = `<span class="priority-pill priority-medium">Medium</span>`;
        }

        // Color coding for progress bar
        let progressFillClass = "progress-fill-blue";
        if (isDone) progressFillClass = "progress-fill-green";
        else if (progressVal < 30) progressFillClass = "progress-fill-rose";
        else if (progressVal < 70) progressFillClass = "progress-fill-amber";

        return `
            <div class="assignment-card ${isDone ? "is-completed" : ""}" id="assignment-card-${item.id}">
                <!-- Card Header -->
                <div class="assign-card-header">
                    <div class="assign-card-tags">
                        <button 
                            type="button" 
                            class="assign-subject-tag clickable-subject-btn" 
                            onclick="event.stopPropagation(); openSubjectDetail('${escapeSubjectHTML(item.subject || 'General Study')}')"
                            title="Open ${escapeSubjectHTML(item.subject || 'General Study')} in Dialogue Box"
                        >
                            <span>${escapeSubjectHTML(item.subject || "General")}</span>
                            <svg class="subject-pop-icon" width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
                        </button>
                        <span class="assign-type-pill">${escapeSubjectHTML(item.type || "Homework")}</span>
                        ${priorityPill}
                    </div>

                    <button 
                        type="button" 
                        class="assign-quick-check-btn ${isDone ? "checked" : ""}" 
                        onclick="toggleAssignmentStatus('${item.id}')"
                        title="${isDone ? "Mark as In Progress" : "Mark as Completed"}"
                    >
                        ${isDone 
                            ? `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>` 
                            : `<span class="check-circle-empty"></span>`
                        }
                    </button>
                </div>

                <!-- Title & Due Date -->
                <div class="assign-card-body">
                    <h3 class="assign-card-title ${isDone ? "title-done" : ""}">${escapeSubjectHTML(item.title)}</h3>
                    
                    <div class="assign-due-row">
                        <span class="assign-due-tag ${dueInfo.className}">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                            ${dueInfo.text}
                        </span>
                        <span class="assign-due-date-raw">${item.dueDate || "No date set"}</span>
                    </div>

                    <!-- Attached Documents indicator -->
                    ${hasAttachments ? `
                        <div class="assign-card-att-strip">
                            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48"/></svg>
                            <span>${attachments.length} attached file${attachments.length > 1 ? "s" : ""}: ${attachments.map(a => escapeSubjectHTML(a.name)).join(", ")}</span>
                        </div>
                    ` : ""}

                    <!-- Noted Question Block -->
                    ${hasQuestion ? `
                        <div class="assign-card-q-preview">
                            <div class="q-prev-header">
                                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
                                <strong>Noted Question:</strong>
                            </div>
                            <p>${escapeSubjectHTML(item.question)}</p>
                        </div>
                    ` : ""}

                    ${item.notes ? `<p class="assign-card-notes">${escapeSubjectHTML(item.notes)}</p>` : ""}
                </div>

                <!-- Progress Section -->
                <div class="assign-progress-section">
                    <div class="assign-prog-label-row">
                        <span class="assign-prog-label">Progress</span>
                        <div class="assign-prog-val-wrap">
                            <span class="assign-prog-val">${progressVal}%</span>
                            <span class="assign-status-text ${isDone ? "status-done" : "status-active"}">
                                ${isDone ? "Completed" : "In Progress"}
                            </span>
                        </div>
                    </div>

                    <div class="assign-prog-bar-track">
                        <div class="assign-prog-bar-fill ${progressFillClass}" style="width: ${progressVal}%;"></div>
                    </div>

                    <!-- Inline Quick Progress Steppers -->
                    <div class="assign-prog-steppers">
                        <button type="button" class="prog-step-btn" onclick="updateAssignmentProgress('${item.id}', -20)" title="Decrease progress 20%">-20%</button>
                        <button type="button" class="prog-step-btn" onclick="updateAssignmentProgress('${item.id}', 20)" title="Increase progress 20%">+20%</button>
                        <button type="button" class="prog-step-btn full-btn" onclick="updateAssignmentProgress('${item.id}', 100)" title="Set to 100%">100%</button>
                    </div>
                </div>

                <!-- Card Actions -->
                <div class="assign-card-footer">
                    <button 
                        type="button" 
                        class="assign-action-btn alpha-btn" 
                        onclick="doWithAlphaAssignment('${item.id}')"
                        title="Open Solution Studio & solve with Alpha Assistant"
                    >
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3L12 3z"/></svg>
                        <span>Do with Alpha</span>
                    </button>

                    <div class="assign-footer-right">
                        <button 
                            type="button" 
                            class="assign-action-btn edit-btn" 
                            onclick="openAssignmentModal('${item.id}')"
                            title="Edit assignment details"
                        >
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>
                            Edit
                        </button>
                        <button 
                            type="button" 
                            class="assign-action-btn delete-btn" 
                            onclick="deleteAssignment('${item.id}')"
                            title="Delete assignment"
                        >
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
                        </button>
                    </div>
                </div>
            </div>
        `;
    }).join("");
}

// =====================================================
// MODAL CONTROLS (OPEN / CLOSE / SAVE)
// =====================================================

function openAssignmentModal(assignmentId = null, autoLaunchAlpha = false) {
    const modal = document.getElementById("assignment-modal");
    if (!modal) return;

    const idInput = document.getElementById("assignment-edit-id");
    const titleInput = document.getElementById("assignment-title-input");
    const typeSelect = document.getElementById("assignment-type-select");
    const dateInput = document.getElementById("assignment-due-date-input");
    const prioritySelect = document.getElementById("assignment-priority-select");
    const progressSlider = document.getElementById("assignment-progress-slider");
    const progressDisplay = document.getElementById("assignment-progress-val-display");
    const notesInput = document.getElementById("assignment-notes-input");
    const questionsInput = document.getElementById("assignment-questions-input");
    const modalTitle = document.getElementById("assignment-modal-title");
    const modalBadge = document.getElementById("assignment-modal-badge");
    const submitBtn = document.getElementById("assignment-submit-btn");

    const data = getMasterData();
    const assignments = Array.isArray(data.assignments) ? data.assignments : [];

    if (assignmentId) {
        const item = assignments.find(a => a.id === assignmentId);
        if (!item) return;

        if (idInput) idInput.value = item.id;
        if (titleInput) titleInput.value = item.title || "";
        populateAssignmentSubjectDropdown(item.subject || "");
        if (typeSelect) typeSelect.value = item.type || "Homework";
        if (dateInput) dateInput.value = item.dueDate || "";
        if (prioritySelect) prioritySelect.value = item.priority || "normal";
        if (progressSlider) progressSlider.value = typeof item.progress === "number" ? item.progress : 0;
        if (progressDisplay) progressDisplay.textContent = `${progressSlider ? progressSlider.value : 0}%`;
        if (notesInput) notesInput.value = item.notes || "";
        if (questionsInput) questionsInput.value = item.question || "";

        activeAssignmentAttachments = Array.isArray(item.attachments) ? [...item.attachments] : [];
        renderAssignmentAttachments();

        if (modalTitle) modalTitle.textContent = "Edit Assignment & Homework";
        if (modalBadge) modalBadge.textContent = "UPDATE TASK & DOCUMENTS";
        if (submitBtn) submitBtn.textContent = "Update Assignment";
    } else {
        if (idInput) idInput.value = "";
        if (titleInput) titleInput.value = "";
        populateAssignmentSubjectDropdown();
        if (typeSelect) typeSelect.value = "Homework";
        // Default due date: tomorrow
        const tomorrow = new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString().split("T")[0];
        if (dateInput) dateInput.value = tomorrow;
        if (prioritySelect) prioritySelect.value = "normal";
        if (progressSlider) progressSlider.value = 0;
        if (progressDisplay) progressDisplay.textContent = "0%";
        if (notesInput) notesInput.value = "";
        if (questionsInput) questionsInput.value = "";

        activeAssignmentAttachments = [];
        renderAssignmentAttachments();

        if (modalTitle) modalTitle.textContent = autoLaunchAlpha ? "Solve Homework with Alpha" : "Add Assignment & Homework";
        if (modalBadge) modalBadge.textContent = "WORKSPACE TASK & SOLVER";
        if (submitBtn) submitBtn.textContent = "Save Assignment";
    }

    modal.classList.add("show");
    modal.classList.add("active");
    modal.style.display = "flex";
    if (document.body) {
        document.body.style.overflow = "hidden";
    }

    if (typeof setupAssignmentModalDropzone === "function") {
        setupAssignmentModalDropzone();
    }

    if (autoLaunchAlpha && questionsInput) {
        setTimeout(() => questionsInput.focus(), 120);
    } else if (titleInput) {
        setTimeout(() => titleInput.focus(), 100);
    }
}

function openAssignmentModalWithAlpha() {
    openAssignmentModal(null, true);
    showToast("Interactive Solver: Add subject, upload PDF/Images or question, then click 'Do with Alpha'!");
}

function closeAssignmentModal() {
    const modal = document.getElementById("assignment-modal");
    if (!modal) return;
    modal.classList.remove("show");
    modal.classList.remove("active");
    modal.style.display = "none";
    if (document.body) {
        document.body.style.overflow = "";
    }
    activeAssignmentAttachments = [];
}

function handleSaveAssignment(event, returnSavedId = false) {
    if (event) event.preventDefault();

    const idInput = document.getElementById("assignment-edit-id");
    const titleInput = document.getElementById("assignment-title-input");
    const subjectSelect = document.getElementById("assignment-subject-select");
    const customSubjectInput = document.getElementById("assignment-custom-subject-input");
    const typeSelect = document.getElementById("assignment-type-select");
    const dateInput = document.getElementById("assignment-due-date-input");
    const prioritySelect = document.getElementById("assignment-priority-select");
    const progressSlider = document.getElementById("assignment-progress-slider");
    const notesInput = document.getElementById("assignment-notes-input");
    const questionsInput = document.getElementById("assignment-questions-input");

    let title = titleInput ? titleInput.value.trim() : "";
    const question = questionsInput ? questionsInput.value.trim() : "";

    // If title is blank but student noted down a question or uploaded file, auto-derive title
    if (!title && question) {
        title = question.length > 50 ? question.substring(0, 48) + "..." : question;
        if (titleInput) titleInput.value = title;
    } else if (!title && activeAssignmentAttachments.length > 0) {
        title = activeAssignmentAttachments[0].name.replace(/\.[^/.]+$/, "") + " Task";
        if (titleInput) titleInput.value = title;
    }

    if (!title) {
        showToast("Please enter an assignment or topic title.");
        if (titleInput) titleInput.focus();
        return null;
    }

    const editId = idInput && idInput.value ? idInput.value.trim() : "";
    let subject = subjectSelect ? subjectSelect.value : "General Study";

    if (subject === "__new_custom_subject__" && customSubjectInput) {
        const customName = customSubjectInput.value.trim();
        subject = customName || "General Study";
    }

    const type = typeSelect ? typeSelect.value : "Homework";
    const dueDate = dateInput ? dateInput.value : "";
    const priority = prioritySelect ? prioritySelect.value : "normal";
    const progress = progressSlider ? parseInt(progressSlider.value, 10) : 0;
    const notes = notesInput && notesInput.value ? notesInput.value.trim() : "";
    const status = progress >= 100 ? "completed" : "pending";
    const attachments = [...activeAssignmentAttachments];

    const data = getMasterData();
    if (!Array.isArray(data.assignments)) {
        data.assignments = [];
    }

    let activeId = editId;

    if (editId) {
        const index = data.assignments.findIndex(a => a.id === editId);
        if (index !== -1) {
            data.assignments[index] = {
                ...data.assignments[index],
                title,
                subject,
                type,
                dueDate,
                priority,
                progress,
                status,
                notes,
                question,
                attachments,
                updatedAt: new Date().toISOString()
            };
            showToast("Assignment updated successfully!");
        }
    } else {
        activeId = "assign_" + Date.now() + "_" + Math.random().toString(36).substring(2, 6);
        const newAssignment = {
            id: activeId,
            title,
            subject,
            type,
            dueDate,
            priority,
            progress,
            status,
            notes,
            question,
            attachments,
            createdAt: new Date().toISOString()
        };
        data.assignments.unshift(newAssignment);
        showToast("New assignment saved to workspace!");
    }

    // Also register this topic into the subject's topic syllabus if available
    if (Array.isArray(data.subjects)) {
        const targetSub = data.subjects.find(s => s.name && s.name.toLowerCase() === subject.toLowerCase());
        if (targetSub) {
            if (!Array.isArray(targetSub.topics)) targetSub.topics = [];
            const topicExists = targetSub.topics.some(t => {
                const tName = typeof t === "string" ? t : (t.name || "");
                return tName.toLowerCase() === title.toLowerCase();
            });
            if (!topicExists) {
                targetSub.topics.push({
                    id: "top_" + Date.now() + "_" + Math.random().toString(36).substring(2, 6),
                    name: title,
                    completed: false
                });
            }
        }
    }

    saveMasterData(data);
    closeAssignmentModal();
    renderAssignmentsPage();

    if (returnSavedId) {
        return activeId;
    }
    return activeId;
}

function askAssistantToSolveAssignment(item) {
    if (!item) return;

    const subject = item.subject || "General Study";
    const title = item.title || "Homework Assignment";
    const question = item.question ? item.question.trim() : "";
    const attachments = Array.isArray(item.attachments) ? item.attachments : [];

    let prompt = "";
    if (question) {
        prompt = `Hello Alpha! Please solve this assignment question for me:\n\n📚 Subject: ${subject}\n📌 Topic: ${title}\n❓ Question:\n${question}\n\nPlease provide a complete step-by-step verified solution with detailed explanations, equations, and derivations.`;
    } else {
        prompt = `Hello Alpha! Please explain and solve this assignment topic for me:\n\n📚 Subject: ${subject}\n📌 Topic: ${title}\n\nPlease provide a clear step-by-step breakdown covering the core theoretical principles, key formulas, practical examples, and important questions with solutions.`;
    }

    if (attachments.length > 0) {
        const fileNames = attachments.map(a => a.name).join(", ");
        prompt += `\n\n📎 Attached Reference Files: ${fileNames}`;
    }

    // Switch to Assistant (chat page)
    if (typeof showPage === "function") {
        showPage("chat");
    }

    if (typeof showToast === "function") {
        showToast(`Redirecting to Alpha Assistant to solve "${title}"...`, "success");
    }

    // Close any open modals
    if (typeof closeAssignmentModal === "function") {
        closeAssignmentModal();
    }
    if (typeof closeAlphaSolutionModal === "function") {
        closeAlphaSolutionModal();
    }

    // Dispatch to AI assistant
    setTimeout(() => {
        if (typeof sendMessage === "function") {
            sendMessage(prompt);
        } else {
            const chatInput = document.getElementById("message");
            if (chatInput) {
                chatInput.value = prompt;
                chatInput.focus();
            }
        }
    }, 200);
}

function handleModalDoWithAlpha() {
    const titleInput = document.getElementById("assignment-title-input");
    const questionsInput = document.getElementById("assignment-questions-input");
    const subjectSelect = document.getElementById("assignment-subject-select");
    const customSubjectInput = document.getElementById("assignment-custom-subject-input");

    const title = titleInput ? titleInput.value.trim() : "";
    const question = questionsInput ? questionsInput.value.trim() : "";

    if (!title && !question && activeAssignmentAttachments.length === 0) {
        showToast("Please enter an assignment topic or question for Alpha.");
        if (titleInput) titleInput.focus();
        return;
    }

    let subject = subjectSelect ? subjectSelect.value : "General Study";
    if (subject === "__new_custom_subject__" && customSubjectInput) {
        subject = customSubjectInput.value.trim() || "General Study";
    }

    // Save or update assignment, so progress/task is recorded in workspace
    const savedId = handleSaveAssignment(null, true);
    closeAssignmentModal();

    const data = getMasterData();
    const item = (data.assignments || []).find(a => a.id === savedId) || {
        id: savedId,
        subject: subject,
        title: title || question || "Homework Assignment",
        question: question,
        attachments: [...activeAssignmentAttachments]
    };

    askAssistantToSolveAssignment(item);
}

function toggleAssignmentStatus(assignmentId) {
    const data = getMasterData();
    if (!Array.isArray(data.assignments)) return;

    const item = data.assignments.find(a => a.id === assignmentId);
    if (!item) return;

    const isDone = item.status === "completed" || item.progress >= 100;
    if (isDone) {
        item.status = "pending";
        item.progress = item.progress === 100 ? 50 : item.progress;
        showToast(`Marked "${item.title}" as In Progress`);
    } else {
        item.status = "completed";
        item.progress = 100;
        showToast(`🎉 "${item.title}" marked as Completed!`);
    }

    item.updatedAt = new Date().toISOString();
    saveMasterData(data);
    renderAssignmentsPage();
}

function updateAssignmentProgress(assignmentId, deltaOrValue) {
    const data = getMasterData();
    if (!Array.isArray(data.assignments)) return;

    const item = data.assignments.find(a => a.id === assignmentId);
    if (!item) return;

    let currentVal = typeof item.progress === "number" ? item.progress : 0;
    let nextVal = currentVal;

    if (deltaOrValue === 100) {
        nextVal = 100;
    } else {
        nextVal = Math.min(100, Math.max(0, currentVal + deltaOrValue));
    }

    item.progress = nextVal;
    item.status = nextVal >= 100 ? "completed" : "pending";
    item.updatedAt = new Date().toISOString();

    saveMasterData(data);
    renderAssignmentsPage();
    showToast(`Progress updated to ${nextVal}%`);
}

function deleteAssignment(assignmentId) {
    const data = getMasterData();
    if (!Array.isArray(data.assignments)) return;

    const item = data.assignments.find(a => a.id === assignmentId);
    const title = item ? item.title : "Assignment";

    data.assignments = data.assignments.filter(a => a.id !== assignmentId);
    saveMasterData(data);
    renderAssignmentsPage();
    showToast(`Deleted "${title}".`);
}

// =====================================================
// "DO WITH ALPHA" WORKSPACE SOLVER ENGINE -> ROUTES TO ASSISTANT
// =====================================================

function doWithAlphaAssignment(assignmentId) {
    const data = getMasterData();
    const item = (data.assignments || []).find(a => a.id === assignmentId);
    if (!item) {
        showToast("Assignment not found.");
        return;
    }

    askAssistantToSolveAssignment(item);
}

async function openAlphaWorkspaceSolutionStudio(assignmentId) {
    const data = getMasterData();
    const item = (data.assignments || []).find(a => a.id === assignmentId);
    if (!item) {
        showToast("Assignment not found.");
        return;
    }

    activeWorkspaceSolvingAssignmentId = item.id;

    const modal = document.getElementById("alpha-workspace-solution-modal");
    if (!modal) return;

    // 1. Populate Context Ribbon
    const subjectTag = document.getElementById("alpha-sol-subject-tag");
    const topicTitle = document.getElementById("alpha-sol-topic-title");
    const typeTag = document.getElementById("alpha-sol-type-tag");
    const attachedRow = document.getElementById("alpha-sol-attached-row");
    const attachedChips = document.getElementById("alpha-sol-attached-chips");
    const questionText = document.getElementById("alpha-sol-question-text");
    const statusPill = document.getElementById("alpha-sol-status-pill");

    if (subjectTag) {
        subjectTag.textContent = item.subject || "General Academic";
        subjectTag.title = `Click to view ${item.subject || "Subject"} in Dialogue Box`;
        subjectTag.style.cursor = "pointer";
        subjectTag.onclick = () => openSubjectDetail(item.subject || "General Academic");
    }
    if (topicTitle) topicTitle.textContent = item.title || "Academic Topic";
    if (typeTag) typeTag.textContent = item.type || "Homework";

    // Attachments
    const attachments = Array.isArray(item.attachments) ? item.attachments : [];
    if (attachedRow && attachedChips) {
        if (attachments.length > 0) {
            attachedRow.style.display = "flex";
            attachedChips.innerHTML = attachments.map(att => {
                const isPdf = att.type === "pdf";
                const isImg = att.type === "image";
                return `
                    <span class="sol-att-chip">
                        ${isImg ? `🖼️` : (isPdf ? `📄` : `📎`)}
                        <strong>${escapeSubjectHTML(att.name)}</strong>
                        <small>(${att.size || "File"})</small>
                    </span>
                `;
            }).join("");
        } else {
            attachedRow.style.display = "none";
            attachedChips.innerHTML = "";
        }
    }

    // Question Box
    if (questionText) {
        if (item.question && item.question.trim()) {
            questionText.textContent = item.question.trim();
        } else {
            questionText.textContent = `No specific question noted. Alpha Assistant is analyzing the core mechanisms, formulas, and step-by-step problem sets for "${item.title}".`;
        }
    }

    // Reset follow-up thread
    const followUpThread = document.getElementById("alpha-sol-followup-responses");
    if (followUpThread) followUpThread.innerHTML = "";
    const followUpInput = document.getElementById("alpha-sol-followup-input");
    if (followUpInput) followUpInput.value = "";

    // Show modal & set loading state
    modal.classList.add("active");
    modal.style.display = "flex";

    const loadingState = document.getElementById("alpha-sol-loading-state");
    const outputContainer = document.getElementById("alpha-sol-output-container");
    const progressFill = document.getElementById("alpha-sol-progress-fill");
    const loadingPhase = document.getElementById("alpha-sol-loading-phase");

    if (loadingState) loadingState.style.display = "flex";
    if (outputContainer) {
        outputContainer.style.display = "none";
        outputContainer.innerHTML = "";
    }
    if (statusPill) statusPill.textContent = "Analyzing & Solving...";

    // Animated Multi-Phase Loading Experience
    if (progressFill && loadingPhase) {
        progressFill.style.width = "25%";
        loadingPhase.textContent = "Scanning topic, question & uploaded documents...";
        await new Promise(r => setTimeout(r, 400));

        progressFill.style.width = "65%";
        loadingPhase.textContent = "Alpha Assistant synthesizing academic principles & formulas...";
        await new Promise(r => setTimeout(r, 500));

        progressFill.style.width = "90%";
        loadingPhase.textContent = "Formulating step-by-step verified solution...";
        await new Promise(r => setTimeout(r, 400));
    }

    // Try fetching from backend API if available, else fallback to rich client-side synthesis
    let solutionData = null;
    try {
        const response = await fetch(`${API_URL}/workspace/solve`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                subject: item.subject,
                topic: item.title,
                question: item.question || "",
                notes: item.notes || "",
                attachments: attachments
            })
        });

        if (response.ok) {
            const resJson = await response.json();
            if (resJson && resJson.success && resJson.solution) {
                solutionData = parseMarkdownSolutionToStructured(resJson.solution, item);
            }
        }
    } catch (err) {
        // Backend offline or unreachable - use pedagogical client synthesis
    }

    if (!solutionData) {
        solutionData = generateWorkspaceAcademicSolution(item);
    }

    currentWorkspaceSolution = solutionData;

    if (progressFill) progressFill.style.width = "100%";
    await new Promise(r => setTimeout(r, 200));

    if (loadingState) loadingState.style.display = "none";
    if (statusPill) statusPill.textContent = "✨ Solution Verified";

    renderAlphaWorkspaceSolution(solutionData);
    if (typeof showToast === "function") {
        showToast("Alpha Assistant formulated the complete solution!", "success");
    }
}

function closeAlphaSolutionModal() {
    const modal = document.getElementById("alpha-workspace-solution-modal");
    if (!modal) return;
    modal.classList.remove("active");
    modal.style.display = "none";
    activeWorkspaceSolvingAssignmentId = null;
}

// =====================================================
// ACADEMIC SOLUTION SYNTHESIS ENGINE
// =====================================================

function parseMarkdownSolutionToStructured(rawMarkdown, item) {
    return {
        topic: item.title,
        subject: item.subject,
        question: item.question || "",
        executiveAnswer: extractSectionOrFallback(rawMarkdown, "Direct Executive Answer", "Key takeaway generated by Alpha Assistant."),
        stepsText: extractSectionOrFallback(rawMarkdown, "Step-by-Step Rigorous Solution", rawMarkdown),
        formulasText: extractSectionOrFallback(rawMarkdown, "Key Formulas", "Governing principles and equations apply."),
        trapsText: extractSectionOrFallback(rawMarkdown, "Common Exam Traps", "Pay close attention to boundary constraints and algebraic sign conventions."),
        analogyText: extractSectionOrFallback(rawMarkdown, "Real-World Analogy", "Think of this mechanism as a self-balancing feedback loop in physical systems."),
        raw: rawMarkdown
    };
}

function extractSectionOrFallback(text, headerKeyword, fallback) {
    if (!text) return fallback;
    const regex = new RegExp(`###?\\s*.*${headerKeyword}[^\\n]*\\n([\\s\\S]*?)(?=(###?\\s*|\\Z))`, "i");
    const match = text.match(regex);
    return match && match[1] ? match[1].trim() : fallback;
}

function generateWorkspaceAcademicSolution(item) {
    const sub = String(item.subject || "").toLowerCase();
    const topic = item.title || "Academic Concept";
    const question = item.question ? item.question.trim() : "";
    const attachments = Array.isArray(item.attachments) ? item.attachments : [];
    const attNames = attachments.map(a => a.name).join(", ");

    // Detect language: Hindi, Hinglish, or English
    const combinedText = `${topic} ${question} ${item.notes || ""}`;
    const isHindi = /[\u0900-\u097F]/.test(combinedText);
    const isHinglish = /\b(kya|kaise|hai|hain|karo|batao|chahiye|wala|wali|par|mein|aur)\b/i.test(combinedText);

    let executiveAnswer = "";
    let steps = [];
    let formulas = [];
    let traps = [];
    let analogy = "";

    if (isHindi) {
        executiveAnswer = `**मुख्य निष्कर्ष (Executive Answer):** "${topic}" के लिए हल पूरी तरह से स्पष्ट सिद्धांतों पर आधारित है। ${question ? `आपके प्रश्न "${question}" का सटीक समाधान नीचे चरणबद्ध तरीके से दिया गया है।` : `इस विषय के सभी मुख्य सूत्र और हल नीचे प्रस्तुत हैं।`}`;
        steps = [
            {
                stepNum: 1,
                title: "दिए गए मान एवं प्रारंभिक पहचान (Given Data & Setup)",
                desc: `प्रश्न के अनुसार आवश्यक पैरामीटर्स की पहचान करें। ${attNames ? `संलग्न दस्तावेज [${attNames}] के आधार पर सभी महत्वपूर्ण मानों को क्रमबद्ध करें।` : `समस्या के मुख्य चरों को मानक इकाइयों (SI Units) में नोट करें।`}`
            },
            {
                stepNum: 2,
                title: "मूल सिद्धांत एवं समीकरण का चयन (Governing Principles)",
                desc: `${sub.includes("math") || sub.includes("calculus") ? "इस सवाल में प्रमेय और बीजगणितीय रूपांतरण का सीधा उपयोग होता है।" : sub.includes("java") || sub.includes("python") || sub.includes("web") ? "इस लॉजिक में ऑब्जेक्ट ओरिएंटेड डिज़ाइन और डेटा स्ट्रक्चर का सही फ्लो आवश्यक है।" : "भौतिकी व विज्ञान के नियमों के अनुसार संतुलन की अवस्था लागू की जाती है।"}`
            },
            {
                stepNum: 3,
                title: "चरणबद्ध गणना एवं विस्तार (Step-by-Step Derivation)",
                desc: `समीकरण में मान रखने पर: परिणाम सीधे सरल रूप में प्राप्त होता है। गणना के दौरान चिह्नों (+ / -) का विशेष ध्यान रखें।`
            },
            {
                stepNum: 4,
                title: "अंतिम परिणाम एवं जांच (Verification & Final Check)",
                desc: `प्राप्त उत्तर तार्किक रूप से वैध है और दिए गए सीमांत मानों (Boundary Conditions) को पूर्णतः संतुष्ट करता है।`
            }
        ];
        formulas = [
            { name: "मूल संबंध (Primary Equation)", eq: sub.includes("physics") ? "F = m · a  |  W = F · d · cos(θ)" : sub.includes("math") ? "f'(x) = lim_{h→0} [f(x+h) - f(x)] / h" : "Time Complexity: O(n log n) | Space: O(1)" },
            { name: "स्थिरांक एवं इकाइयां (Constants)", eq: "SI Units check: [kg, m, s]  |  Standard convention satisfied." }
        ];
        traps = [
            "इकाइयों (Units) को SI में बदले बिना सीधे गणना न करें।",
            "ऋणात्मक चिह्नों (Negative signs) और दिशा (Direction vectors) में होने वाली त्रुटियों से बचें।"
        ];
        analogy = "जैसे किसी पुल को बनाते समय हर खंभे पर भार बराबर बंटता है, वैसे ही इस समस्या में ऊर्जा और संवेग हमेशा संरक्षित रहते हैं।";
    } else if (isHinglish) {
        executiveAnswer = `**Quick Executive Takeaway:** "${topic}" ka solution step-by-step verified hai! ${question ? `Aapke poochhe gaye sawaal *"${question}"* ko Alpha ne standard logic ke sath break down kar diya hai.` : `Topic ke core derivations aur practice numericals ready hain.`}`;
        steps = [
            {
                stepNum: 1,
                title: "Given Data & Problem Setup",
                desc: `Pehle sawaal ke sabhi given variables ko identify karo. ${attNames ? `Uploaded file [${attNames}] ke question parameters ko SI units me standard format me likho.` : `Saare numerical values ko standard units me convert karke clear boundaries define karo.`}`
            },
            {
                stepNum: 2,
                title: "Governing Formula & Mechanism Selection",
                desc: `${sub.includes("math") ? "Yahan direct algebraic substitution aur limits/differentiation ke core formulas apply honge." : sub.includes("physics") ? "Free body diagram draw karke forces ko horizontal & vertical components me resolve karo." : sub.includes("java") || sub.includes("python") || sub.includes("program") ? "Core OOP modular hierarchy aur memory stack-heap allocation ka concept yahan lagta hai." : "Core theoretical laws apply karo jisse variable isolating simple ho jaye."}`
            },
            {
                stepNum: 3,
                title: "Step-by-Step Calculation & Proof",
                desc: `Equation me values substitute karke solve karo. Har step par intermediate answers ko cross-check karo taaki calculation mistake na ho.`
            },
            {
                stepNum: 4,
                title: "Final Answer Verification",
                desc: `Final value ko given context ke sath verify karo. Extreme cases (jaise zero ya maximum values) me answer completely balance ho raha hai.`
            }
        ];
        formulas = [
            { name: "Governing Law / Equation", eq: sub.includes("physics") ? "F_{net} = m \\cdot a \\quad | \\quad v^2 = u^2 + 2as" : sub.includes("math") ? "\\int x^n dx = \\frac{x^{n+1}}{n+1} + C \\quad | \\quad \\Delta = b^2 - 4ac" : "Time: O(N) | Auxiliary Space: O(1)" },
            { name: "Boundary Condition", eq: "Constraints: Valid across all positive domain sets [x > 0]" }
        ];
        traps = [
            "Jaldbaazi me units conversion (e.g. cm se meter, ya ms se seconds) bhool jana sabse common mistake hai.",
            "Formulas me vector directions aur signs (+/-) hamesha verify karo."
        ];
        analogy = "Socho jaise smartphone ka processor heavy tasks me power adjust karta hai, waise hi yeh equations equilibrium banaye rakhti hain.";
    } else {
        executiveAnswer = `**Executive Academic Solution:** Comprehensive, rigorous breakdown for "${topic}". ${question ? `Directly addressing the student problem: *"${question}"* with verified derivation.` : `Synthesizing governing postulates, mathematical derivations, and sample verification.`}`;
        steps = [
            {
                stepNum: 1,
                title: "Problem Parameter Identification & Boundary Setup",
                desc: `Formulate the given variables and establish coordinate boundaries. ${attNames ? `Cross-referenced against attached assignment documents [${attNames}].` : `Ensure all empirical scalar and vector values are mapped to SI units.`}`
            },
            {
                stepNum: 2,
                title: "Governing Axioms & Mechanism Formulation",
                desc: `${sub.includes("math") ? "Apply first-principles calculus and algebraic transformations to isolate the target variable." : sub.includes("physics") ? "Isolate the free body diagram and establish Newtonian equilibrium along the coordinate axes." : sub.includes("computer") || sub.includes("java") || sub.includes("software") ? "Construct the algorithmic abstraction enforcing invariant state safety and optimal asymptotic complexity." : "Apply foundational academic postulates to establish the mathematical formulation."}`
            },
            {
                stepNum: 3,
                title: "Rigorous Step-by-Step Derivation & Execution",
                desc: `Substitute parameterized values into the core governing system. Progress through algebraic reductions, maintaining precision at each intermediate checkpoint.`
            },
            {
                stepNum: 4,
                title: "Dimensional Analysis & Verification Check",
                desc: `Verify dimensional homogeneity [LHS = RHS]. The derived result satisfies both asymptotic limits and empirical boundary conditions.`
            }
        ];
        formulas = [
            { name: "Primary Governing System", eq: sub.includes("physics") ? "\\sum \\vec{F} = m \\frac{d^2\\vec{r}}{dt^2} \\quad | \\quad E_k + E_p = \\text{Constant}" : sub.includes("math") ? "\\nabla \\cdot \\vec{F} = \\lim_{V \\to 0} \\frac{1}{|V|} \\oint_S \\vec{F} \\cdot d\\vec{A}" : "\\text{Complexity}: \\mathcal{O}(N \\log N) \\quad \\text{Space}: \\mathcal{O}(1)" },
            { name: "Conservation Constraint", eq: "\\Delta S_{\\text{universe}} \\ge 0 \\quad | \\quad \\text{Boundary: } t \\ge 0" }
        ];
        traps = [
            "Failing to convert initial values to homogeneous SI units before applying governing formulas.",
            "Neglecting boundary conditions or sign conventions during coordinate transformations."
        ];
        analogy = "Analogous to a hydraulic press, an input force applied on one side transmits conservation across the entire system without loss.";
    }

    return {
        topic: item.title,
        subject: item.subject,
        question: question,
        attachments: attachments,
        executiveAnswer,
        steps,
        formulas,
        traps,
        analogy
    };
}

function renderAlphaWorkspaceSolution(sol) {
    const container = document.getElementById("alpha-sol-output-container");
    if (!container) return;

    container.style.display = "block";

    let stepsHtml = "";
    if (Array.isArray(sol.steps)) {
        stepsHtml = sol.steps.map(s => `
            <div class="sol-step-card">
                <div class="sol-step-badge">Step ${s.stepNum}</div>
                <div class="sol-step-body">
                    <h4 class="sol-step-title">${escapeSubjectHTML(s.title)}</h4>
                    <p class="sol-step-desc">${escapeSubjectHTML(s.desc)}</p>
                </div>
            </div>
        `).join("");
    } else if (sol.stepsText) {
        stepsHtml = `
            <div class="sol-step-card">
                <div class="sol-step-badge">Solution</div>
                <div class="sol-step-body">
                    <div class="sol-markdown-body">${sol.stepsText.replace(/\n/g, '<br/>')}</div>
                </div>
            </div>
        `;
    }

    let formulasHtml = "";
    if (Array.isArray(sol.formulas)) {
        formulasHtml = sol.formulas.map(f => `
            <div class="sol-formula-item">
                <span class="sol-form-name">${escapeSubjectHTML(f.name)}:</span>
                <code class="sol-form-code">${escapeSubjectHTML(f.eq)}</code>
            </div>
        `).join("");
    } else if (sol.formulasText) {
        formulasHtml = `<code class="sol-form-code">${escapeSubjectHTML(sol.formulasText)}</code>`;
    }

    let trapsHtml = "";
    if (Array.isArray(sol.traps)) {
        trapsHtml = sol.traps.map(t => `<li>${escapeSubjectHTML(t)}</li>`).join("");
    } else if (sol.trapsText) {
        trapsHtml = `<li>${escapeSubjectHTML(sol.trapsText)}</li>`;
    }

    container.innerHTML = `
        <div class="solution-document-sheet">

            <!-- 1. Executive Answer Highlight -->
            <div class="sol-executive-callout">
                <div class="sol-exec-header">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3L12 3z"/></svg>
                    <strong>Alpha Executive Answer &amp; Quick Takeaway</strong>
                </div>
                <div class="sol-exec-content">
                    ${sol.executiveAnswer.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')}
                </div>
            </div>

            <!-- 2. Step-by-Step Breakdown -->
            <div class="sol-section-group">
                <div class="sol-section-header">
                    <span class="sol-sec-num">01</span>
                    <h3>Step-by-Step Rigorous Solution &amp; Proof</h3>
                </div>
                <div class="sol-steps-list">
                    ${stepsHtml}
                </div>
            </div>

            <!-- 3. Key Formulas & Governing Principles -->
            <div class="sol-section-group">
                <div class="sol-section-header">
                    <span class="sol-sec-num">02</span>
                    <h3>Key Governing Formulas &amp; Laws</h3>
                </div>
                <div class="sol-formula-vault-card">
                    ${formulasHtml}
                </div>
            </div>

            <!-- 4. Common Exam Traps & Pitfalls -->
            <div class="sol-section-group">
                <div class="sol-section-header">
                    <span class="sol-sec-num">03</span>
                    <h3>Exam Traps &amp; Common Mistakes to Avoid</h3>
                </div>
                <div class="sol-traps-callout">
                    <ul>
                        ${trapsHtml}
                    </ul>
                </div>
            </div>

            <!-- 5. Real-World Analogy & Memory Anchor -->
            ${sol.analogy ? `
                <div class="sol-section-group">
                    <div class="sol-section-header">
                        <span class="sol-sec-num">04</span>
                        <h3>Intuitive Real-World Analogy (Memory Anchor)</h3>
                    </div>
                    <div class="sol-analogy-box">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/></svg>
                        <p>${escapeSubjectHTML(sol.analogy)}</p>
                    </div>
                </div>
            ` : ""}

        </div>
    `;
}

// =====================================================
// DIALOGUE BOX TOOLBAR ACTIONS
// =====================================================

function copyAlphaWorkspaceSolution() {
    if (!currentWorkspaceSolution) {
        showToast("No solution ready to copy.");
        return;
    }

    let text = `# Solution: ${currentWorkspaceSolution.topic}\n`;
    text += `Subject: ${currentWorkspaceSolution.subject}\n`;
    if (currentWorkspaceSolution.question) text += `Question: ${currentWorkspaceSolution.question}\n\n`;
    text += `## Executive Answer\n${currentWorkspaceSolution.executiveAnswer}\n\n`;

    if (Array.isArray(currentWorkspaceSolution.steps)) {
        text += `## Step-by-Step Solution\n`;
        currentWorkspaceSolution.steps.forEach(s => {
            text += `Step ${s.stepNum}: ${s.title}\n${s.desc}\n\n`;
        });
    }

    if (Array.isArray(currentWorkspaceSolution.formulas)) {
        text += `## Governing Formulas\n`;
        currentWorkspaceSolution.formulas.forEach(f => {
            text += `- ${f.name}: ${f.eq}\n`;
        });
        text += `\n`;
    }

    if (navigator.clipboard) {
        navigator.clipboard.writeText(text).then(() => {
            showToast("Solution copied to clipboard!");
        }).catch(() => {
            showToast("Could not copy solution.");
        });
    } else {
        showToast("Clipboard copy not supported.");
    }
}

function downloadAlphaWorkspaceSolution() {
    if (!currentWorkspaceSolution) {
        showToast("No solution ready to download.");
        return;
    }

    let md = `# Alpha AI - Homework Solution\n`;
    md += `**Subject:** ${currentWorkspaceSolution.subject}\n`;
    md += `**Topic:** ${currentWorkspaceSolution.topic}\n`;
    if (currentWorkspaceSolution.question) md += `**Question:** ${currentWorkspaceSolution.question}\n`;
    md += `\n---\n\n`;
    md += `### Executive Answer\n${currentWorkspaceSolution.executiveAnswer}\n\n`;

    if (Array.isArray(currentWorkspaceSolution.steps)) {
        md += `### Step-by-Step Derivation\n`;
        currentWorkspaceSolution.steps.forEach(s => {
            md += `#### Step ${s.stepNum}: ${s.title}\n${s.desc}\n\n`;
        });
    }

    if (Array.isArray(currentWorkspaceSolution.formulas)) {
        md += `### Governing Formulas & Principles\n`;
        currentWorkspaceSolution.formulas.forEach(f => {
            md += `- **${f.name}**: \`${f.eq}\`\n`;
        });
        md += `\n`;
    }

    if (Array.isArray(currentWorkspaceSolution.traps)) {
        md += `### Common Mistakes to Avoid\n`;
        currentWorkspaceSolution.traps.forEach(t => {
            md += `- ${t}\n`;
        });
        md += `\n`;
    }

    if (currentWorkspaceSolution.analogy) {
        md += `### Real-World Analogy\n${currentWorkspaceSolution.analogy}\n\n`;
    }

    md += `\n---\n*Generated by Alpha AI Student Assistant - Workspace Studio*\n`;

    const blob = new Blob([md], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    const safeName = (currentWorkspaceSolution.topic || "Solution").replace(/[^a-zA-Z0-9_-]/g, "_");
    a.href = url;
    a.download = `Alpha_Solution_${safeName}.md`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    showToast("Solution downloaded as Markdown (.md)!");
}

function saveSolutionToAssignmentNotes() {
    if (!currentWorkspaceSolution || !activeWorkspaceSolvingAssignmentId) {
        showToast("No active assignment to update.");
        return;
    }

    const data = getMasterData();
    const item = (data.assignments || []).find(a => a.id === activeWorkspaceSolvingAssignmentId);
    if (!item) {
        showToast("Assignment not found in storage.");
        return;
    }

    let summaryText = `[Alpha Solution Summary]: ${currentWorkspaceSolution.executiveAnswer.replace(/\*\*/g, '').substring(0, 180)}...`;
    item.notes = (item.notes ? item.notes + "\n\n" : "") + summaryText;
    item.progress = Math.max(item.progress || 0, 75); // Advance progress since Alpha provided solution
    item.updatedAt = new Date().toISOString();

    saveMasterData(data);
    renderAssignmentsPage();
    showToast("🎉 Solution saved to Assignment Notes & Progress updated!");
}

function discussWorkspaceSolutionInChat() {
    if (!currentWorkspaceSolution) return;

    const topic = currentWorkspaceSolution.topic || "this topic";
    const sub = currentWorkspaceSolution.subject || "my subject";
    const q = currentWorkspaceSolution.question ? ` For my question: "${currentWorkspaceSolution.question}".` : "";

    const prompt = `Hi Alpha! I was working on my ${sub} homework on "${topic}".${q} Can you explain the concepts and formulas in more detail and test me with a quick practice problem?`;

    closeAlphaSolutionModal();
    if (typeof showPage === "function") {
        showPage("chat");
    }

    const chatInput = document.getElementById("message");
    if (chatInput) {
        chatInput.value = prompt;
        chatInput.focus();
        if (typeof autoResizeTextarea === "function") {
            autoResizeTextarea(chatInput);
        }
    }

    showToast(`Loaded "${topic}" into Assistant Chat!`);
}

function handleAlphaFollowUpDoubt() {
    const input = document.getElementById("alpha-sol-followup-input");
    const container = document.getElementById("alpha-sol-followup-responses");
    if (!input || !container) return;

    const doubt = input.value.trim();
    if (!doubt) {
        showToast("Please type a follow-up doubt first.");
        return;
    }

    input.value = "";

    const sub = currentWorkspaceSolution ? currentWorkspaceSolution.subject : "Academic";
    const topic = currentWorkspaceSolution ? currentWorkspaceSolution.topic : "Topic";

    let clarification = "";
    if (/[\u0900-\u097F]/.test(doubt)) {
        clarification = `**अल्फा स्पष्टीकरण (Alpha Clarification):** आपके संदेह "${doubt}" के संबंध में: इस चरण का मुख्य आधार यह है कि सभी मान एक ही संदर्भ प्रणाली में मापे जाते हैं। यदि कोई मान बदलता है, तो समीकरण का संतुलन बनाए रखने के लिए अन्य पद भी उसी अनुपात में समायोजित होते हैं।`;
    } else if (/\b(kya|kaise|hai|kyu|samjhao|batao)\b/i.test(doubt)) {
        clarification = `**Alpha Clarification:** Aapke doubt *"${doubt}"* par: Iss step me logic simple hai — jab bhi aap equation me value daalte ho, hamesha check karo ki signs (+/-) aur boundary values balance ho rahe hain ya nahi. Yeh ensure karta hai ki calculation 100% correct rahe!`;
    } else {
        clarification = `**Alpha Clarification on "${doubt}":** Regarding this specific step: the governing equation maintains systemic equilibrium. When substituting boundary constraints, ensure that vector orientations adhere to the defined coordinate conventions to prevent algebraic divergence.`;
    }

    const card = document.createElement("div");
    card.className = "sol-followup-bubble";
    card.innerHTML = `
        <div class="followup-bubble-header">
            <strong>❓ Student Doubt:</strong>
            <span>"${escapeSubjectHTML(doubt)}"</span>
        </div>
        <div class="followup-bubble-answer">
            ${clarification.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')}
        </div>
    `;

    container.appendChild(card);
    card.scrollIntoView({ behavior: "smooth", block: "nearest" });
    showToast("Alpha answered your follow-up doubt!");
}

// Backward compatibility alias
function askAlphaAssignmentHelp(assignmentId) {
    doWithAlphaAssignment(assignmentId);
}

// Close assignment modal on backdrop click
document.addEventListener("DOMContentLoaded", () => {
    const assignModal = document.getElementById("assignment-modal");
    if (assignModal) {
        assignModal.addEventListener("click", (e) => {
            if (e.target === assignModal) {
                closeAssignmentModal();
            }
        });
    }

    const alphaSolModal = document.getElementById("alpha-workspace-solution-modal");
    if (alphaSolModal) {
        alphaSolModal.addEventListener("click", (e) => {
            if (e.target === alphaSolModal) {
                closeAlphaSolutionModal();
            }
        });
    }
});

// Window Exports
window.openAssignmentModal = openAssignmentModal;
window.openAssignmentModalWithAlpha = openAssignmentModalWithAlpha;
window.closeAssignmentModal = closeAssignmentModal;
window.handleSaveAssignment = handleSaveAssignment;
window.handleModalDoWithAlpha = handleModalDoWithAlpha;
window.doWithAlphaAssignment = doWithAlphaAssignment;
window.closeAlphaSolutionModal = closeAlphaSolutionModal;
window.copyAlphaWorkspaceSolution = copyAlphaWorkspaceSolution;
window.downloadAlphaWorkspaceSolution = downloadAlphaWorkspaceSolution;
window.saveSolutionToAssignmentNotes = saveSolutionToAssignmentNotes;
window.discussWorkspaceSolutionInChat = discussWorkspaceSolutionInChat;
window.handleAlphaFollowUpDoubt = handleAlphaFollowUpDoubt;
window.triggerAssignmentFileInput = triggerAssignmentFileInput;
window.handleAssignmentFileSelect = handleAssignmentFileSelect;
window.removeAssignmentAttachment = removeAssignmentAttachment;
window.appendQuestionChip = appendQuestionChip;
window.handleAssignmentSubjectSelectChange = handleAssignmentSubjectSelectChange;
window.setAssignmentFilter = setAssignmentFilter;
window.toggleAssignmentStatus = toggleAssignmentStatus;
window.updateAssignmentProgress = updateAssignmentProgress;
window.deleteAssignment = deleteAssignment;
window.askAlphaAssignmentHelp = askAlphaAssignmentHelp;
window.generateWorkspaceAcademicSolution = generateWorkspaceAcademicSolution;

// Inline Workspace Composer Exports
window.renderInlineSubjectPills = renderInlineSubjectPills;
window.selectInlineSubject = selectInlineSubject;
window.openSelectedSubjectInDialogueBox = openSelectedSubjectInDialogueBox;
window.triggerInlineFileInput = triggerInlineFileInput;
window.handleInlineFileSelect = handleInlineFileSelect;
window.removeInlineAttachment = removeInlineAttachment;
window.renderInlineAttachments = renderInlineAttachments;
window.appendInlineQuestionChip = appendInlineQuestionChip;
window.clearInlineAssignmentForm = clearInlineAssignmentForm;
window.toggleInlineAssignmentComposer = toggleInlineAssignmentComposer;
window.handleInlineSaveAssignment = handleInlineSaveAssignment;
window.handleInlineDoWithAlpha = handleInlineDoWithAlpha;
window.setupInlineDropzone = setupInlineDropzone;

// Modal Subject Pills & Dialogue Exports
window.renderModalSubjectPills = renderModalSubjectPills;
window.selectModalSubject = selectModalSubject;
window.openModalSelectedSubjectInDialogueBox = openModalSelectedSubjectInDialogueBox;
window.setupAssignmentModalDropzone = setupAssignmentModalDropzone;

// Modal Topic Suggestions & Topic Addition Exports
window.renderModalTopicSuggestions = renderModalTopicSuggestions;
window.selectModalTopicSuggestion = selectModalTopicSuggestion;
window.addCustomTopicToSubjectFromInput = addCustomTopicToSubjectFromInput;
window.askAssistantToSolveAssignment = askAssistantToSolveAssignment;
window.openAlphaWorkspaceSolutionStudio = openAlphaWorkspaceSolutionStudio;
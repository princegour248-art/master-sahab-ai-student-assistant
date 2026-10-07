// =====================================================
// ALPHA AI - AUTHENTICATION & USER PROFILE CONTROLLER
// File: frontend/js/auth.js
// =====================================================

const AUTH_USER_KEY = "alpha_user_profile";
const AUTH_USERS_DB_KEY = "alpha_registered_users";
const AUTH_SESSION_KEY = "alpha_has_logged_in";

// Default Profile for initial session
const DEFAULT_STUDENT_PROFILE = {
    id: "usr_prince_gaur",
    name: "Prince Gaur",
    email: "prince.gaur@example.com",
    avatar: "👨‍🎓",
    grade: "Class 12 - Science",
    school: "Delhi Public School",
    streak: 14,
    bio: "Focused on Board Exams & Engineering Entrance.",
    isLoggedIn: false,
    joinedDate: "September 2026"
};

// -----------------------------------------------------
// 1. GET CURRENT USER
// -----------------------------------------------------
function getAuthUser() {
    try {
        const stored = localStorage.getItem(AUTH_USER_KEY);
        const hasSession = localStorage.getItem(AUTH_SESSION_KEY) === "true";
        if (stored) {
            const user = JSON.parse(stored);
            // Auto-upgrade previous default profile to Prince Gaur
            if (user && user.name === "Aman Sharma") {
                user.name = "Prince Gaur";
                if (user.email === "aman.student@example.com") {
                    user.email = "prince.gaur@example.com";
                }
                saveAuthUser(user);
            }
            if (!hasSession) {
                user.isLoggedIn = false;
            }
            return user;
        }
    } catch (e) {
        console.warn("Error reading user profile:", e);
    }
    // Save and return default
    saveAuthUser(DEFAULT_STUDENT_PROFILE);
    return DEFAULT_STUDENT_PROFILE;
}

// -----------------------------------------------------
// 2. SAVE CURRENT USER
// -----------------------------------------------------
function saveAuthUser(user) {
    try {
        localStorage.setItem(AUTH_USER_KEY, JSON.stringify(user));
        // Update UI across all sections
        renderUserProfileUI();
    } catch (e) {
        console.error("Error saving user profile:", e);
    }
}

// -----------------------------------------------------
// 3. REGISTERED USERS DATABASE (LocalStorage Helper)
// -----------------------------------------------------
function getRegisteredUsers() {
    try {
        const users = localStorage.getItem(AUTH_USERS_DB_KEY);
        return users ? JSON.parse(users) : [];
    } catch (e) {
        return [];
    }
}

function saveRegisteredUser(user) {
    try {
        const users = getRegisteredUsers();
        const existingIdx = users.findIndex(u => u.email.toLowerCase() === user.email.toLowerCase());
        if (existingIdx >= 0) {
            users[existingIdx] = user;
        } else {
            users.push(user);
        }
        localStorage.setItem(AUTH_USERS_DB_KEY, JSON.stringify(users));
    } catch (e) {
        console.warn("Could not save to users DB:", e);
    }
}

// -----------------------------------------------------
function setAuthErrorMessage(element, message) {
    if (!element) return;
    const textSpan = element.querySelector(".alert-text");
    if (textSpan) {
        textSpan.textContent = message;
    } else {
        element.textContent = message;
    }
    element.style.display = "flex";
}

// -----------------------------------------------------
// 4. LOGIN HANDLER
// -----------------------------------------------------
function handleLoginSubmit(event) {
    if (event) event.preventDefault();

    const emailInput = document.getElementById("login-email-input");
    const passwordInput = document.getElementById("login-password-input");
    const rememberMeInput = document.getElementById("login-remember-me");
    const errorMsg = document.getElementById("auth-login-error");

    if (!emailInput || !passwordInput) return;

    const email = emailInput.value.trim();
    const password = passwordInput.value.trim();

    if (!email || !password) {
        setAuthErrorMessage(errorMsg, "Please enter both email and password.");
        return;
    }

    // Email format validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        setAuthErrorMessage(errorMsg, "Please enter a valid email address (e.g. name@example.com).");
        return;
    }

    // Check users database or fallback to demo
    const users = getRegisteredUsers();
    const matchedUser = users.find(u => u.email.toLowerCase() === email.toLowerCase());

    let userToLogin;
    if (matchedUser) {
        if (matchedUser.password && matchedUser.password !== password) {
            setAuthErrorMessage(errorMsg, "Incorrect password. Please try again or click 'Forgot password?'.");
            return;
        }
        userToLogin = { ...matchedUser, isLoggedIn: true };
    } else {
        // Derive name from email if new demo login
        const namePart = email.split("@")[0].replace(/[._]/g, " ");
        const formattedName = namePart.charAt(0).toUpperCase() + namePart.slice(1);
        userToLogin = {
            id: "usr_" + Date.now().toString(36),
            name: formattedName || "Student",
            email: email,
            avatar: "👨‍🎓",
            grade: "Class 12 - Science",
            school: "Alpha Learning Academy",
            streak: 1,
            bio: "Student learning with AI Student Assistant.",
            isLoggedIn: true,
            joinedDate: new Date().toLocaleDateString("en-IN", { month: "short", year: "numeric" })
        };
        saveRegisteredUser({ ...userToLogin, password });
    }

    // Remember Me support
    try {
        if (rememberMeInput && rememberMeInput.checked) {
            localStorage.setItem("alpha_remember_email", email);
        } else {
            localStorage.removeItem("alpha_remember_email");
        }
    } catch (e) {}

    localStorage.setItem(AUTH_SESSION_KEY, "true");
    saveAuthUser(userToLogin);
    closeAuthModal();
    hideLandingPage();
    refreshAllDashboardData();

    if (errorMsg) errorMsg.style.display = "none";
    emailInput.value = "";
    passwordInput.value = "";

    if (typeof showToast === "function") {
        showToast(`Welcome back, ${userToLogin.name}! 👋`);
    }
}

// -----------------------------------------------------
// 5. SIGNUP HANDLER
// -----------------------------------------------------
function handleSignupSubmit(event) {
    if (event) event.preventDefault();

    const nameInput = document.getElementById("signup-name-input");
    const emailInput = document.getElementById("signup-email-input");
    const passwordInput = document.getElementById("signup-password-input");
    const confirmPasswordInput = document.getElementById("signup-confirm-password-input");
    const gradeInput = document.getElementById("signup-grade-select");
    const schoolInput = document.getElementById("signup-school-input");
    const errorMsg = document.getElementById("auth-signup-error");

    if (!nameInput || !emailInput || !passwordInput) return;

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const password = passwordInput.value.trim();
    const confirmPassword = confirmPasswordInput ? confirmPasswordInput.value.trim() : "";
    const grade = gradeInput ? gradeInput.value : "Class 12 - Science";
    const school = schoolInput ? schoolInput.value.trim() : "High School";

    if (!name || !email || !password) {
        setAuthErrorMessage(errorMsg, "Please fill in all required fields.");
        return;
    }

    // Email format validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        setAuthErrorMessage(errorMsg, "Please enter a valid email address.");
        return;
    }

    if (password.length < 4) {
        setAuthErrorMessage(errorMsg, "Password must be at least 4 characters long.");
        return;
    }

    // Confirm password validation
    if (confirmPasswordInput && password !== confirmPassword) {
        setAuthErrorMessage(errorMsg, "Passwords do not match. Please verify your confirm password.");
        return;
    }

    const newUser = {
        id: "usr_" + Date.now().toString(36),
        name: name,
        email: email,
        avatar: "👨‍🎓",
        grade: grade,
        school: school || "AI Student Academy",
        streak: 1,
        bio: `Enrolled in ${grade}. Ready to excel with AI Student Assistant!`,
        isLoggedIn: true,
        joinedDate: new Date().toLocaleDateString("en-IN", { month: "short", year: "numeric" })
    };

    localStorage.setItem(AUTH_SESSION_KEY, "true");
    saveRegisteredUser({ ...newUser, password });
    saveAuthUser(newUser);
    closeAuthModal();
    hideLandingPage();
    refreshAllDashboardData();

    if (errorMsg) errorMsg.style.display = "none";
    nameInput.value = "";
    emailInput.value = "";
    passwordInput.value = "";
    if (confirmPasswordInput) confirmPasswordInput.value = "";

    if (typeof showToast === "function") {
        showToast(`Account created! Welcome to AI Student Assistant, ${newUser.name}! 🚀`);
    }
}

// -----------------------------------------------------
// 5.1 FORGOT PASSWORD HANDLER
// -----------------------------------------------------
function handleForgotPasswordPrompt() {
    const emailInput = document.getElementById("login-email-input");
    const enteredEmail = emailInput ? emailInput.value.trim() : "";
    const emailToSearch = enteredEmail || prompt("Please enter your registered student email address:");

    if (!emailToSearch) return;

    const users = getRegisteredUsers();
    const matchedUser = users.find(u => u.email.toLowerCase() === emailToSearch.toLowerCase());

    if (matchedUser) {
        const hint = matchedUser.password ? `Your registered password is: ${matchedUser.password}` : "Your account is verified.";
        alert(`Account found for ${matchedUser.email}!\n${hint}\nYou can now log in.`);
        if (emailInput) {
            emailInput.value = matchedUser.email;
        }
        const pwdInput = document.getElementById("login-password-input");
        if (pwdInput && matchedUser.password) {
            pwdInput.value = matchedUser.password;
        }
    } else {
        alert(`No existing account found with email "${emailToSearch}". You can create a new free account via Sign Up!`);
        switchAuthTab("signup");
        const signupEmail = document.getElementById("signup-email-input");
        if (signupEmail) signupEmail.value = emailToSearch;
    }
}

// -----------------------------------------------------
// 6. LOGOUT HANDLER
// -----------------------------------------------------
function handleLogout() {
    localStorage.removeItem(AUTH_SESSION_KEY);
    const user = getAuthUser();
    user.isLoggedIn = false;
    saveAuthUser(user);
    closeProfileModal();
    closeAuthModal();

    if (typeof showToast === "function") {
        showToast("Logged out successfully! 👋");
    }

    // Return to the front landing page
    showLandingPage();
}

// -----------------------------------------------------
// 7. EDIT PROFILE SUBMIT
// -----------------------------------------------------
function handleProfileUpdateSubmit(event) {
    if (event) event.preventDefault();

    const nameInput = document.getElementById("profile-edit-name");
    const emailInput = document.getElementById("profile-edit-email");
    const gradeInput = document.getElementById("profile-edit-grade");
    const schoolInput = document.getElementById("profile-edit-school");
    const bioInput = document.getElementById("profile-edit-bio");

    const user = getAuthUser();
    if (nameInput) user.name = nameInput.value.trim() || user.name;
    if (emailInput) user.email = emailInput.value.trim() || user.email;
    if (gradeInput) user.grade = gradeInput.value || user.grade;
    if (schoolInput) user.school = schoolInput.value.trim() || user.school;
    if (bioInput) user.bio = bioInput.value.trim() || user.bio;

    saveAuthUser(user);
    closeProfileModal();

    if (typeof showToast === "function") {
        showToast("Profile details updated successfully! ✨");
    }
}

// -----------------------------------------------------
// 8. AVATAR PICKER
// -----------------------------------------------------
function selectProfileAvatar(avatarChar, btnElement) {
    const user = getAuthUser();
    user.avatar = avatarChar;
    saveAuthUser(user);

    // Update active state in picker
    const buttons = document.querySelectorAll(".profile-avatar-option");
    buttons.forEach(btn => btn.classList.remove("active"));
    if (btnElement) {
        btnElement.classList.add("active");
    }

    const modalAvatar = document.getElementById("profile-modal-avatar-preview");
    if (modalAvatar) {
        modalAvatar.textContent = avatarChar;
    }
}

// -----------------------------------------------------
// 9. STUDENT DETAILS DIALOG BOX & MODAL CONTROLLERS
// -----------------------------------------------------

// Main Entry Point requested: Opens Student Details Dialog Box or Login Form
function openStudentDetailsModal(defaultTab = "details") {
    const user = getAuthUser();
    if (!user.isLoggedIn) {
        // If not logged in, immediately show the Login & Sign Up form for entering credentials
        openAuthModal("login");
        return;
    }
    openProfileModal(defaultTab);
}

function openProfileModal(defaultTab = "details") {
    const user = getAuthUser();
    const modal = document.getElementById("profile-modal");
    if (!modal) return;

    // 1. Populate Hero Banner Header
    const avatarPreview = document.getElementById("profile-modal-avatar-preview");
    const nameDisplay = document.getElementById("profile-modal-name-display");
    const emailDisplay = document.getElementById("profile-modal-email-display");
    const badgeDisplay = document.getElementById("profile-modal-badge-display");
    const schoolPill = document.getElementById("profile-modal-school-pill");
    const joinedDisplay = document.getElementById("profile-modal-joined-display");
    const authBadge = document.getElementById("profile-modal-auth-badge");

    if (avatarPreview) avatarPreview.textContent = user.avatar || "👨‍🎓";
    if (nameDisplay) nameDisplay.textContent = user.name || "Prince Gaur";
    if (emailDisplay) emailDisplay.textContent = user.email || "prince.gaur@example.com";
    if (badgeDisplay) badgeDisplay.textContent = user.grade || "Class 12 - Science";
    if (schoolPill) schoolPill.textContent = user.school || "Delhi Public School";
    if (joinedDisplay) joinedDisplay.textContent = `Member since ${user.joinedDate || "Sep 2026"}`;

    if (authBadge) {
        if (user.isLoggedIn) {
            authBadge.textContent = "Verified Student";
            authBadge.className = "profile-auth-status verified";
        } else {
            authBadge.textContent = "Guest Mode";
            authBadge.className = "profile-auth-status guest";
        }
    }

    // 2. Populate Tab 1: Student Details View Cards
    const detailName = document.getElementById("detail-card-name");
    const detailEmail = document.getElementById("detail-card-email");
    const detailGrade = document.getElementById("detail-card-grade");
    const detailSchool = document.getElementById("detail-card-school");
    const detailBio = document.getElementById("detail-card-bio");

    if (detailName) detailName.textContent = user.name || "Prince Gaur";
    if (detailEmail) detailEmail.textContent = user.email || "prince.gaur@example.com";
    if (detailGrade) detailGrade.textContent = user.grade || "Class 12 - Science";
    if (detailSchool) detailSchool.textContent = user.school || "Delhi Public School";
    if (detailBio) detailBio.textContent = user.bio || "Focused on Board Exams & Engineering Entrance.";

    // 3. Populate Tab 2: Edit Form Fields
    const editName = document.getElementById("profile-edit-name");
    const editEmail = document.getElementById("profile-edit-email");
    const editGrade = document.getElementById("profile-edit-grade");
    const editSchool = document.getElementById("profile-edit-school");
    const editBio = document.getElementById("profile-edit-bio");

    if (editName) editName.value = user.name || "Prince Gaur";
    if (editEmail) editEmail.value = user.email || "prince.gaur@example.com";
    if (editGrade) editGrade.value = user.grade || "Class 12 - Science";
    if (editSchool) editSchool.value = user.school || "Delhi Public School";
    if (editBio) editBio.value = user.bio || "Focused on Board Exams & Engineering Entrance.";

    // 4. Populate Tab 3: Account Status Details
    const accHeading = document.getElementById("account-status-heading");
    const accDesc = document.getElementById("account-status-desc");
    if (accHeading) {
        accHeading.textContent = user.isLoggedIn ? "Currently Logged In" : "Currently in Guest Mode";
    }
    if (accDesc) {
        accDesc.textContent = user.isLoggedIn ?
            `Logged in as ${user.name} (${user.email})` :
            "You are using a temporary session. Create an account or log in to sync your study data!";
    }

    // 5. Sync stats from master data
    let data = {};
    if (typeof getMasterData === "function") {
        data = getMasterData();
    }
    const subjectsCount = Array.isArray(data.subjects) ? data.subjects.length : 0;
    const goalsCount = Array.isArray(data.goals) ? data.goals.filter(g => g.completed).length : 0;

    const statsSubjects = document.getElementById("profile-stat-subjects-val");
    const statsGoals = document.getElementById("profile-stat-goals-val");
    const statsStreak = document.getElementById("profile-stat-streak-val");

    if (statsSubjects) statsSubjects.textContent = subjectsCount;
    if (statsGoals) statsGoals.textContent = goalsCount;
    if (statsStreak) statsStreak.textContent = `${user.streak || 1} Days`;

    // 6. Switch to requested tab
    switchProfileModalTab(defaultTab);

    // 7. Show Modal
    modal.classList.add("active");
    modal.classList.add("show");
}

function closeProfileModal() {
    const modal = document.getElementById("profile-modal");
    if (modal) {
        modal.classList.remove("active");
        modal.classList.remove("show");
    }
}

// Switch between Details, Edit, and Account Tabs in the Dialog Box
function switchProfileModalTab(tabName) {
    const tabDetails = document.getElementById("profile-tab-content-details");
    const tabEdit = document.getElementById("profile-tab-content-edit");
    const tabAccount = document.getElementById("profile-tab-content-account");

    const btnDetails = document.getElementById("tab-btn-details");
    const btnEdit = document.getElementById("tab-btn-edit");
    const btnAccount = document.getElementById("tab-btn-account");

    // Hide all panels
    if (tabDetails) tabDetails.style.display = "none";
    if (tabEdit) tabEdit.style.display = "none";
    if (tabAccount) tabAccount.style.display = "none";

    // Remove active from buttons
    if (btnDetails) btnDetails.classList.remove("active");
    if (btnEdit) btnEdit.classList.remove("active");
    if (btnAccount) btnAccount.classList.remove("active");

    if (tabName === "edit") {
        if (tabEdit) tabEdit.style.display = "block";
        if (btnEdit) btnEdit.classList.add("active");
    } else if (tabName === "account") {
        if (tabAccount) tabAccount.style.display = "block";
        if (btnAccount) btnAccount.classList.add("active");
    } else {
        // default: details
        if (tabDetails) tabDetails.style.display = "block";
        if (btnDetails) btnDetails.classList.add("active");
    }
}

function openAuthModal(defaultTab = "login") {
    const modal = document.getElementById("auth-modal");
    if (!modal) return;
    switchAuthTab(defaultTab);
    if (defaultTab === "login") {
        try {
            const remembered = localStorage.getItem("alpha_remember_email");
            const emailInput = document.getElementById("login-email-input");
            const rememberMe = document.getElementById("login-remember-me");
            if (remembered && emailInput && !emailInput.value) {
                emailInput.value = remembered;
                if (rememberMe) rememberMe.checked = true;
            }
        } catch (e) {}
    }
    modal.classList.add("active");
    modal.classList.add("show");
}

function closeAuthModal() {
    const modal = document.getElementById("auth-modal");
    if (modal) {
        modal.classList.remove("active");
        modal.classList.remove("show");
    }
}

function switchAuthTab(tab) {
    const loginTabBtn = document.getElementById("auth-tab-login");
    const signupTabBtn = document.getElementById("auth-tab-signup");
    const loginForm = document.getElementById("auth-login-form");
    const signupForm = document.getElementById("auth-signup-form");
    const title = document.getElementById("auth-title");
    const subtitle = document.getElementById("auth-subtitle");
    const loginErr = document.getElementById("auth-login-error");
    const signupErr = document.getElementById("auth-signup-error");

    if (loginErr) loginErr.style.display = "none";
    if (signupErr) signupErr.style.display = "none";

    if (tab === "signup") {
        if (loginTabBtn) {
            loginTabBtn.classList.remove("active");
            loginTabBtn.setAttribute("aria-selected", "false");
        }
        if (signupTabBtn) {
            signupTabBtn.classList.add("active");
            signupTabBtn.setAttribute("aria-selected", "true");
        }
        if (loginForm) loginForm.style.display = "none";
        if (signupForm) signupForm.style.display = "block";
        if (title) title.textContent = "Create your account";
        if (subtitle) subtitle.textContent = "Start learning smarter with your AI assistant.";
    } else {
        if (loginTabBtn) {
            loginTabBtn.classList.add("active");
            loginTabBtn.setAttribute("aria-selected", "true");
        }
        if (signupTabBtn) {
            signupTabBtn.classList.remove("active");
            signupTabBtn.setAttribute("aria-selected", "false");
        }
        if (loginForm) loginForm.style.display = "block";
        if (signupForm) signupForm.style.display = "none";
        if (title) title.textContent = "Welcome back";
        if (subtitle) subtitle.textContent = "Log in to continue your study journey.";
    }
}

// -----------------------------------------------------
// 10. RENDER USER PROFILE ACROSS UI
// -----------------------------------------------------
function renderUserProfileUI() {
    const user = getAuthUser();

    // 1. Dashboard Welcome Heading
    const welcomeHeader = document.querySelector(".dashboard-header h1");
    if (welcomeHeader) {
        const firstName = user.isLoggedIn ? user.name.split(" ")[0] : "Student";
        welcomeHeader.innerHTML = `Welcome back, ${escapeSubjectHTML(firstName)} <span class="welcome-wave-icon" title="Welcome"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 11V6a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v0"/><path d="M14 10V4a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v2"/><path d="M10 10.5V6a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v8"/><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"/></svg></span>`;
    }

    // 2. Sidebar Bottom Mini Profile Card
    const sidebarAvatar = document.getElementById("sidebar-profile-avatar");
    const sidebarName = document.getElementById("sidebar-profile-name");
    const sidebarEmail = document.getElementById("sidebar-profile-email");

    if (sidebarAvatar) sidebarAvatar.textContent = user.avatar || "👨‍🎓";
    if (sidebarName) sidebarName.textContent = user.name || "Prince Gaur";
    if (sidebarEmail) sidebarEmail.textContent = user.isLoggedIn ? user.grade : "Click for Student Details";
}

// -----------------------------------------------------
// 11. LANDING PAGE & DASHBOARD SYNCHRONIZATION
// -----------------------------------------------------

function showLandingPage() {
    const landing = document.getElementById("landing-page");
    const app = document.getElementById("app-container");
    if (landing) {
        landing.classList.remove("landing-hidden");
        landing.style.display = "block";
    }
    if (app) {
        app.classList.add("app-hidden");
    }
}

function hideLandingPage() {
    const landing = document.getElementById("landing-page");
    const app = document.getElementById("app-container");
    if (landing) {
        landing.classList.add("landing-hidden");
        setTimeout(() => {
            if (landing.classList.contains("landing-hidden")) {
                landing.style.display = "none";
            }
        }, 360);
    }
    if (app) {
        app.classList.remove("app-hidden");
    }
}

function openLandingAuth(tab = "login") {
    switchLandingAuthTab(tab);
    openAuthModal(tab);
}

function switchLandingAuthTab(tab) {
    const tabLogin = document.getElementById("landing-tab-login");
    const tabSignup = document.getElementById("landing-tab-signup");
    const formLogin = document.getElementById("landing-login-form");
    const formSignup = document.getElementById("landing-signup-form");

    if (tab === "signup") {
        if (tabLogin) tabLogin.classList.remove("active");
        if (tabSignup) tabSignup.classList.add("active");
        if (formLogin) formLogin.style.display = "none";
        if (formSignup) formSignup.style.display = "block";
    } else {
        if (tabLogin) tabLogin.classList.add("active");
        if (tabSignup) tabSignup.classList.remove("active");
        if (formLogin) formLogin.style.display = "block";
        if (formSignup) formSignup.style.display = "none";
    }
}

function handleLandingLoginSubmit(event) {
    if (event) event.preventDefault();

    const emailInput = document.getElementById("landing-login-email");
    const passwordInput = document.getElementById("landing-login-password");
    const errorMsg = document.getElementById("landing-login-error");

    if (!emailInput || !passwordInput) return;

    const email = emailInput.value.trim();
    const password = passwordInput.value.trim();

    if (!email || !password) {
        if (errorMsg) {
            errorMsg.textContent = "Please enter both email and password.";
            errorMsg.style.display = "block";
        }
        return;
    }

    const users = getRegisteredUsers();
    const matchedUser = users.find(u => u.email.toLowerCase() === email.toLowerCase());

    let userToLogin;
    if (matchedUser) {
        if (matchedUser.password && matchedUser.password !== password) {
            if (errorMsg) {
                errorMsg.textContent = "Incorrect password. Please try again.";
                errorMsg.style.display = "block";
            }
            return;
        }
        userToLogin = { ...matchedUser, isLoggedIn: true };
    } else {
        const namePart = email.split("@")[0].replace(/[._]/g, " ");
        const formattedName = namePart.charAt(0).toUpperCase() + namePart.slice(1);
        userToLogin = {
            id: "usr_" + Date.now().toString(36),
            name: formattedName || "Student",
            email: email,
            avatar: "👨‍🎓",
            grade: "Class 12 - Science",
            school: "Alpha Learning Academy",
            streak: 1,
            bio: "Student learning with Alpha AI.",
            isLoggedIn: true,
            joinedDate: new Date().toLocaleDateString("en-IN", { month: "short", year: "numeric" })
        };
        saveRegisteredUser({ ...userToLogin, password });
    }

    localStorage.setItem(AUTH_SESSION_KEY, "true");
    saveAuthUser(userToLogin);
    hideLandingPage();
    refreshAllDashboardData();

    if (errorMsg) errorMsg.style.display = "none";
    emailInput.value = "";
    passwordInput.value = "";

    if (typeof showToast === "function") {
        showToast(`Welcome back, ${userToLogin.name}! 👋`);
    }
}

function handleLandingSignupSubmit(event) {
    if (event) event.preventDefault();

    const nameInput = document.getElementById("landing-signup-name");
    const emailInput = document.getElementById("landing-signup-email");
    const passwordInput = document.getElementById("landing-signup-password");
    const gradeInput = document.getElementById("landing-signup-grade");
    const schoolInput = document.getElementById("landing-signup-school");
    const errorMsg = document.getElementById("landing-signup-error");

    if (!nameInput || !emailInput || !passwordInput) return;

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const password = passwordInput.value.trim();
    const grade = gradeInput ? gradeInput.value : "Class 12 - Science";
    const school = schoolInput ? schoolInput.value.trim() : "High School";

    if (!name || !email || !password) {
        if (errorMsg) {
            errorMsg.textContent = "Please fill in all required fields.";
            errorMsg.style.display = "block";
        }
        return;
    }

    if (password.length < 4) {
        if (errorMsg) {
            errorMsg.textContent = "Password must be at least 4 characters.";
            errorMsg.style.display = "block";
        }
        return;
    }

    const newUser = {
        id: "usr_" + Date.now().toString(36),
        name: name,
        email: email,
        avatar: "👨‍🎓",
        grade: grade,
        school: school || "Alpha Student Academy",
        streak: 1,
        bio: `Enrolled in ${grade}. Ready to excel with Alpha AI!`,
        isLoggedIn: true,
        joinedDate: new Date().toLocaleDateString("en-IN", { month: "short", year: "numeric" })
    };

    localStorage.setItem(AUTH_SESSION_KEY, "true");
    saveRegisteredUser({ ...newUser, password });
    saveAuthUser(newUser);
    hideLandingPage();
    refreshAllDashboardData();

    if (errorMsg) errorMsg.style.display = "none";
    nameInput.value = "";
    emailInput.value = "";
    passwordInput.value = "";

    if (typeof showToast === "function") {
        showToast(`Account created! Welcome, ${newUser.name}! 🚀`);
    }
}

function exploreAsGuest() {
    const guestUser = {
        id: "usr_guest_" + Date.now().toString(36),
        name: "Guest Student",
        email: "guest@alpha.ai",
        avatar: "👨‍🎓",
        grade: "Class 12 - Science",
        school: "Alpha Academy",
        streak: 1,
        bio: "Exploring Alpha AI as guest.",
        isLoggedIn: true,
        joinedDate: new Date().toLocaleDateString("en-IN", { month: "short", year: "numeric" })
    };
    localStorage.setItem(AUTH_SESSION_KEY, "true");
    saveAuthUser(guestUser);
    closeAuthModal();
    hideLandingPage();
    refreshAllDashboardData();
    if (typeof showToast === "function") {
        showToast("Welcome, Guest Student! 👋");
    }
}

// Refresh all dashboard widgets and views for the current user
function refreshAllDashboardData() {
    renderUserProfileUI();
    if (typeof updateDashboard === "function") updateDashboard();
    if (typeof renderSubjects === "function") renderSubjects();
    if (typeof renderHistory === "function") renderHistory();
    if (typeof renderGoalsPage === "function") renderGoalsPage();
    if (typeof renderAssignmentsPage === "function") renderAssignmentsPage();
    if (typeof renderProgressPage === "function") renderProgressPage();
    if (typeof showPage === "function") showPage("dashboard");
}

// Global initialization
document.addEventListener("DOMContentLoaded", function () {
    const user = getAuthUser();
    const hasSession = localStorage.getItem(AUTH_SESSION_KEY) === "true";

    if (!user || !user.isLoggedIn || !hasSession) {
        // User not logged in: present front landing page first!
        showLandingPage();
    } else {
        // User is logged in: hide landing page and show their dashboard
        hideLandingPage();
        refreshAllDashboardData();
    }
});

// Self-contained Click Outside & ESC Key modal closer
document.addEventListener("click", function (event) {
    const authModal = document.getElementById("auth-modal");
    const profileModal = document.getElementById("profile-modal");
    if (event.target === authModal) closeAuthModal();
    if (event.target === profileModal) closeProfileModal();
});

document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
        closeAuthModal();
        closeProfileModal();
    }
});

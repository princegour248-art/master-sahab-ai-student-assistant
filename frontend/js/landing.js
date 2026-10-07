// ============================================================
// AI STUDENT ASSISTANT — LANDING PAGE INTERACTION CONTROLLER
// File: frontend/js/landing.js
// Handles navbar scroll, mobile menu, smooth scrolling,
// intersection observer reveals, password toggles & strength meter.
// ============================================================

(function () {
    "use strict";

    // --------------------------------------------------------
    // 1. NAVBAR SCROLL EFFECT
    // --------------------------------------------------------
    function initNavbarScroll() {
        const landingPage = document.getElementById("landing-page");
        const navbar = document.getElementById("landing-navbar");
        if (!navbar) return;

        function checkScroll() {
            const scrollPos = landingPage ? landingPage.scrollTop : (window.scrollY || 0);
            if (scrollPos > 12) {
                navbar.classList.add("scrolled");
            } else {
                navbar.classList.remove("scrolled");
            }
            updateActiveNavLink();
        }

        if (landingPage) {
            landingPage.addEventListener("scroll", checkScroll, { passive: true });
        }
        window.addEventListener("scroll", checkScroll, { passive: true });
        checkScroll();
    }

    // --------------------------------------------------------
    // 2. ACTIVE NAV LINK ON SCROLL
    // --------------------------------------------------------
    function updateActiveNavLink() {
        const landingPage = document.getElementById("landing-page");
        const sections = [
            "home",
            "features",
            "how-it-works",
            "product",
            "benefits",
            "about",
            "contact"
        ];

        const scrollContainer = landingPage || document.documentElement;
        const currentScroll = landingPage ? landingPage.scrollTop : (window.scrollY || 0);
        const offset = 140;

        for (let i = sections.length - 1; i >= 0; i--) {
            const sec = document.getElementById(sections[i]);
            if (sec) {
                const secTop = sec.offsetTop;
                if (currentScroll + offset >= secTop) {
                    const links = document.querySelectorAll("#landing-navbar .nav-links a");
                    links.forEach(link => {
                        const href = link.getAttribute("href");
                        if (href === `#${sections[i]}`) {
                            link.classList.add("active");
                        } else {
                            link.classList.remove("active");
                        }
                    });
                    break;
                }
            }
        }
    }

    // --------------------------------------------------------
    // 3. SMOOTH SCROLLING FOR LANDING LINKS
    // --------------------------------------------------------
    function initSmoothScroll() {
        document.addEventListener("click", function (e) {
            const link = e.target.closest("#landing-page a[href^='#']");
            if (!link) return;

            const landingPage = document.getElementById("landing-page");
            if (!landingPage || landingPage.classList.contains("landing-hidden")) return;

            const href = link.getAttribute("href");
            if (!href || href === "#") return;

            const targetElement = document.querySelector(href);
            if (targetElement) {
                e.preventDefault();
                closeLandingMobileMenu();
                targetElement.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }
        });
    }

    // --------------------------------------------------------
    // 4. MOBILE HAMBURGER MENU
    // --------------------------------------------------------
    function initMobileMenu() {
        const toggleBtn = document.getElementById("nav-toggle");
        if (!toggleBtn) return;

        toggleBtn.addEventListener("click", function (e) {
            e.stopPropagation();
            toggleLandingMobileMenu();
        });

        // Close when clicking outside drawer
        document.addEventListener("click", function (e) {
            const drawer = document.getElementById("mobile-nav");
            const toggle = document.getElementById("nav-toggle");
            if (drawer && drawer.classList.contains("open")) {
                if (!drawer.contains(e.target) && !toggle.contains(e.target)) {
                    closeLandingMobileMenu();
                }
            }
        });

        // Close on window resize > 860px
        window.addEventListener("resize", function () {
            if (window.innerWidth > 860) {
                closeLandingMobileMenu();
            }
        });
    }

    window.toggleLandingMobileMenu = function () {
        const drawer = document.getElementById("mobile-nav");
        const toggle = document.getElementById("nav-toggle");
        const navbar = document.getElementById("landing-navbar");
        if (!drawer || !toggle) return;

        const isOpen = drawer.classList.contains("open");
        if (isOpen) {
            drawer.classList.remove("open");
            if (navbar) navbar.classList.remove("menu-open");
            toggle.setAttribute("aria-expanded", "false");
            drawer.setAttribute("aria-hidden", "true");
        } else {
            drawer.classList.add("open");
            if (navbar) navbar.classList.add("menu-open");
            toggle.setAttribute("aria-expanded", "true");
            drawer.setAttribute("aria-hidden", "false");
        }
    };

    window.closeLandingMobileMenu = function () {
        const drawer = document.getElementById("mobile-nav");
        const toggle = document.getElementById("nav-toggle");
        const navbar = document.getElementById("landing-navbar");
        if (drawer) {
            drawer.classList.remove("open");
            drawer.setAttribute("aria-hidden", "true");
        }
        if (toggle) {
            toggle.setAttribute("aria-expanded", "false");
        }
        if (navbar) {
            navbar.classList.remove("menu-open");
        }
    };

    // --------------------------------------------------------
    // 5. SCROLL REVEAL (useReveal hook equivalent)
    // --------------------------------------------------------
    function initScrollReveal() {
        const landingPage = document.getElementById("landing-page");
        const reveals = document.querySelectorAll("#landing-page .reveal");
        if (!reveals.length) return;

        if (!("IntersectionObserver" in window)) {
            reveals.forEach(el => el.classList.add("is-visible"));
            return;
        }

        const io = new IntersectionObserver(
            function (entries) {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("is-visible");
                        io.unobserve(entry.target);
                    }
                });
            },
            {
                root: landingPage || null,
                threshold: 0.08,
                rootMargin: "0px 0px -30px 0px"
            }
        );

        reveals.forEach(el => io.observe(el));
    }

    // --------------------------------------------------------
    // 6. PASSWORD VISIBILITY TOGGLE HELPER
    // --------------------------------------------------------
    window.togglePasswordVisibility = function (inputId, btnElement) {
        const input = document.getElementById(inputId);
        if (!input) return;

        if (input.type === "password") {
            input.type = "text";
            if (btnElement) {
                btnElement.classList.add("visible");
                btnElement.setAttribute("aria-label", "Hide password");
                btnElement.innerHTML = `
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                        <path d="M3 3l18 18M10.6 10.6A3 3 0 0013.4 13.4M9.9 5.2A10.5 10.5 0 0112 5c6.5 0 10 7 10 7a17 17 0 01-3.2 4.1M6.3 6.3C3.6 8.2 2 12 2 12s3.5 7 10 7c1.6 0 3-.4 4.2-1" />
                    </svg>
                `;
            }
        } else {
            input.type = "password";
            if (btnElement) {
                btnElement.classList.remove("visible");
                btnElement.setAttribute("aria-label", "Show password");
                btnElement.innerHTML = `
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                        <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" />
                        <circle cx="12" cy="12" r="3" />
                    </svg>
                `;
            }
        }
    };

    // --------------------------------------------------------
    // 7. REAL-TIME PASSWORD STRENGTH METER
    // --------------------------------------------------------
    function initPasswordStrengthMeter() {
        const signupPwInput = document.getElementById("signup-password-input");
        if (!signupPwInput) return;

        signupPwInput.addEventListener("input", function () {
            const val = signupPwInput.value;
            let score = 0;
            if (val.length >= 8) score++;
            if (/[A-Z]/.test(val) && /[a-z]/.test(val)) score++;
            if (/\d/.test(val)) score++;
            if (/[^A-Za-z0-9]/.test(val)) score++;

            for (let i = 1; i <= 4; i++) {
                const bar = document.getElementById(`str-${i}`);
                if (bar) {
                    if (val && i <= score) {
                        bar.classList.add("on");
                    } else {
                        bar.classList.remove("on");
                    }
                }
            }
        });
    }

    // --------------------------------------------------------
    // 8. HASH DEEP LINK SUPPORT (#login, #signup)
    // --------------------------------------------------------
    function checkHashRoute() {
        const hash = window.location.hash.replace("#", "");
        if (hash === "login" || hash === "signup") {
            if (typeof openAuthModal === "function") {
                openAuthModal(hash);
            }
        }
    }

    // --------------------------------------------------------
    // 9. INITIALIZATION
    // --------------------------------------------------------
    document.addEventListener("DOMContentLoaded", function () {
        initNavbarScroll();
        initSmoothScroll();
        initMobileMenu();
        initScrollReveal();
        initPasswordStrengthMeter();
        checkHashRoute();

        window.addEventListener("hashchange", checkHashRoute);
    });

})();

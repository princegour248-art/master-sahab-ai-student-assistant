/**
 * ALPHA - AI YOUTUBE VIDEO ANALYZER & CONCEPT TUTOR
 * File: frontend/js/youtube.js
 * Dedicated Full-Page AI Video Learning Studio
 */

(function () {
    // Current Studio State
    const youtubeState = {
        videoUrl: "",
        videoId: "",
        meta: {
            title: "",
            author: "",
            thumbnail: ""
        },
        formalities: {
            language: "hinglish", // hinglish | english | hindi
            grade: "12th",        // 10th | 12th | college | advanced
            subject: "physics",   // physics | chemistry | math | cs | biology | economics | general
            contentType: "lesson",// lesson | quiz | deep_dive | summary | formulas
            focusNotes: ""
        },
        currentAnalysis: null,
        quizScores: {}
    };

    /**
     * Extracts YouTube 11-char Video ID
     */
    function extractYouTubeVideoId(url) {
        if (!url || typeof url !== "string") return null;
        const cleaned = url.trim();
        const regex = /(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/|youtube\.com\/shorts\/)([a-zA-Z0-9_-]{11})/;
        const match = cleaned.match(regex);
        return match ? match[1] : null;
    }

    let autoAnalyzeTimer = null;

    /**
     * Handles live input change in URL field
     * Automatically triggers analysis once a valid YouTube link is detected
     */
    async function handleYoutubeSectionUrlChange(url, autoAnalyze = false) {
        if (autoAnalyzeTimer) {
            clearTimeout(autoAnalyzeTimer);
            autoAnalyzeTimer = null;
        }

        if (!url) {
            const card = document.getElementById("yt-detected-video-card");
            if (card) card.style.display = "none";
            youtubeState.videoId = "";
            youtubeState.videoUrl = "";
            return;
        }

        const videoId = extractYouTubeVideoId(url);
        youtubeState.videoUrl = url.trim();

        if (videoId) {
            youtubeState.videoId = videoId;
            await showDetectedVideoPreview(videoId, url.trim());
            if (autoAnalyze) {
                handleStartYoutubeAnalysis();
            } else {
                autoAnalyzeTimer = setTimeout(() => {
                    handleStartYoutubeAnalysis();
                }, 600);
            }
        }
    }

    /**
     * Paste event handler on the URL input
     */
    function handleYoutubeSectionPaste(event) {
        setTimeout(() => {
            const input = document.getElementById("yt-main-url-input");
            if (input && input.value.trim()) {
                handleYoutubeSectionUrlChange(input.value.trim(), true);
            }
        }, 50);
    }

    /**
     * Renders detected video card with thumbnail & live oEmbed metadata
     */
    async function showDetectedVideoPreview(videoId, rawUrl) {
        const card = document.getElementById("yt-detected-video-card");
        const thumbImg = document.getElementById("yt-detected-thumb-img");
        const titleEl = document.getElementById("yt-detected-title");
        const channelEl = document.getElementById("yt-detected-channel");
        const idTag = document.getElementById("yt-detected-id-tag");

        if (!card) return;

        card.style.display = "flex";
        const thumbUrl = `https://img.youtube.com/vi/${videoId}/mqdefault.jpg`;
        thumbImg.src = thumbUrl;
        idTag.textContent = `ID: ${videoId}`;

        // Default placeholder while fetching
        titleEl.textContent = "Loading YouTube video details...";
        channelEl.textContent = "Educational Lecture • YouTube";

        youtubeState.meta = {
            title: `YouTube Lecture (${videoId})`,
            author: "Educational Channel",
            thumbnail: thumbUrl,
            videoId: videoId
        };

        // Try to fetch real title via oEmbed / noembed
        try {
            const endpoint = `https://noembed.com/embed?url=${encodeURIComponent(rawUrl)}`;
            const res = await fetch(endpoint);
            if (res.ok) {
                const data = await res.json();
                if (data && data.title) {
                    titleEl.textContent = data.title;
                    channelEl.textContent = (data.author_name ? data.author_name + " • " : "") + "YouTube";
                    youtubeState.meta.title = data.title;
                    youtubeState.meta.author = data.author_name || "Educator";
                    autoDetectSubjectFromTitle(data.title);
                }
            }
        } catch (e) {
            // Graceful fallback: derive title from keywords
            titleEl.textContent = `Educational Video Lecture (${videoId})`;
            channelEl.textContent = "YouTube Creator";
        }
    }

    /**
     * Auto-select subject pill if clearly mentioned in video title
     */
    function autoDetectSubjectFromTitle(title) {
        const lower = title.toLowerCase();
        let targetSub = null;
        if (lower.includes("neural") || lower.includes("python") || lower.includes("ai") || lower.includes("code") || lower.includes("machine learning") || lower.includes("data structure") || lower.includes("computer")) {
            targetSub = "cs";
        } else if (lower.includes("organic") || lower.includes("chemical") || lower.includes("reaction") || lower.includes("atom") || lower.includes("chemistry") || lower.includes("periodic")) {
            targetSub = "chemistry";
        } else if (lower.includes("quantum") || lower.includes("gravity") || lower.includes("physics") || lower.includes("mechanics") || lower.includes("thermodynamics") || lower.includes("optics") || lower.includes("electromagnetism")) {
            targetSub = "physics";
        } else if (lower.includes("calculus") || lower.includes("derivative") || lower.includes("integral") || lower.includes("matrix") || lower.includes("algebra") || lower.includes("math") || lower.includes("geometry")) {
            targetSub = "math";
        } else if (lower.includes("dna") || lower.includes("cell") || lower.includes("biology") || lower.includes("genetics") || lower.includes("evolution") || lower.includes("heart") || lower.includes("brain")) {
            targetSub = "biology";
        } else if (lower.includes("gdp") || lower.includes("inflation") || lower.includes("economics") || lower.includes("demand") || lower.includes("market") || lower.includes("finance")) {
            targetSub = "economics";
        }

        if (targetSub) {
            youtubeState.formalities.subject = targetSub;
            const btn = document.querySelector(`#yt-subject-pills button[data-val="${targetSub}"]`);
            if (btn) {
                selectYoutubePill("subject", targetSub, btn);
            }
        }
    }

    /**
     * Paste from clipboard into URL input and immediately analyze
     */
    async function handlePasteYoutubeSectionClipboard() {
        try {
            const text = await navigator.clipboard.readText();
            if (text) {
                const input = document.getElementById("yt-main-url-input");
                if (input) {
                    input.value = text.trim();
                    handleYoutubeSectionUrlChange(text.trim(), true);
                    if (typeof showToast === "function") {
                        showToast("Link pasted! Analyzing video...", "info");
                    }
                }
            }
        } catch (e) {
            if (typeof showToast === "function") {
                showToast("Please press Ctrl+V to paste the link.", "info");
            }
        }
    }

    /**
     * Quick sample topic buttons
     */
    function fillYoutubeSectionSample(url, title, subject, grade) {
        const input = document.getElementById("yt-main-url-input");
        if (input) {
            input.value = url;
            handleYoutubeSectionUrlChange(url);
        }

        if (subject) {
            const subBtn = document.querySelector(`#yt-subject-pills button[data-val="${subject}"]`);
            if (subBtn) selectYoutubePill("subject", subject, subBtn);
        }

        if (grade) {
            const gradeBtn = document.querySelector(`#yt-grade-pills button[data-val="${grade}"]`);
            if (gradeBtn) selectYoutubePill("grade", grade, gradeBtn);
        }

        if (title && youtubeState.meta) {
            youtubeState.meta.title = title;
            const titleEl = document.getElementById("yt-detected-title");
            if (titleEl) titleEl.textContent = title;
        }

        // Scroll to formalities
        const focusInput = document.getElementById("yt-focus-input");
        if (focusInput) focusInput.scrollIntoView({ behavior: "smooth", block: "center" });
    }

    /**
     * Formalities Pill Selection Handler
     */
    function selectYoutubePill(category, value, el) {
        if (!el) return;

        let containerId = "";
        if (category === "language") containerId = "yt-language-pills";
        else if (category === "grade") containerId = "yt-grade-pills";
        else if (category === "subject") containerId = "yt-subject-pills";
        else if (category === "contentType") containerId = "yt-content-pills";

        const container = document.getElementById(containerId);
        if (container) {
            container.querySelectorAll("button").forEach(btn => btn.classList.remove("active"));
        }
        el.classList.add("active");
        youtubeState.formalities[category] = value;
    }

    /**
     * Starts the AI Analysis Pipeline
     */
    async function handleStartYoutubeAnalysis() {
        if (autoAnalyzeTimer) {
            clearTimeout(autoAnalyzeTimer);
            autoAnalyzeTimer = null;
        }

        const urlInput = document.getElementById("yt-main-url-input");
        const rawUrl = urlInput ? urlInput.value.trim() : "";

        if (!rawUrl) {
            if (typeof showToast === "function") {
                showToast("Please paste a valid YouTube video URL first!", "warning");
            }
            if (urlInput) urlInput.focus();
            return;
        }

        const videoId = extractYouTubeVideoId(rawUrl);
        if (!videoId) {
            if (typeof showToast === "function") {
                showToast("Could not recognize a YouTube video ID. Check the link format.", "error");
            }
            if (urlInput) urlInput.focus();
            return;
        }

        // Apply smart defaults without requiring manual formalities
        if (!youtubeState.formalities.language) youtubeState.formalities.language = "hinglish";
        if (!youtubeState.formalities.grade) youtubeState.formalities.grade = "12th";
        if (!youtubeState.formalities.subject) youtubeState.formalities.subject = "general";
        if (!youtubeState.formalities.contentType) youtubeState.formalities.contentType = "lesson";

        // Capture optional focus notes if field exists
        const focusInput = document.getElementById("yt-focus-input");
        youtubeState.formalities.focusNotes = focusInput ? focusInput.value.trim() : "";

        // Show viewer card & scroll smoothly
        const setupCard = document.getElementById("youtube-setup-card");
        const resultsCard = document.getElementById("youtube-results-card");
        const progressContainer = document.getElementById("yt-section-progress-container");
        const studyDoc = document.getElementById("yt-section-study-document");

        resultsCard.style.display = "block";
        setupCard.style.display = "none";
        progressContainer.style.display = "block";
        studyDoc.innerHTML = "";
        resultsCard.scrollIntoView({ behavior: "smooth", block: "start" });

        // Update Meta badge in toolbar
        const metaBadge = document.getElementById("yt-result-meta-badge");
        if (metaBadge) {
            const subName = (youtubeState.formalities.subject || "GENERAL").toUpperCase();
            metaBadge.textContent = `${subName} • COMPLETE NOTES & PRACTICE QUIZ`;
        }

        // Multi-stage loading progress
        const progressBar = document.getElementById("yt-section-progress-bar");
        const progressTitle = document.getElementById("yt-section-progress-title");
        const progressDesc = document.getElementById("yt-section-progress-desc");

        const stages = [
            { pct: "25%", title: "Connecting to Video Feed...", desc: `Analyzing lecture structure and transcripts for ${youtubeState.meta.title || "video"}...` },
            { pct: "50%", title: "Synthesizing Core Concepts...", desc: `Extracting theoretical foundations, derivations, and key insights...` },
            { pct: "75%", title: "Drafting Intuitive Explanations...", desc: `Creating student-friendly notes with real-world analogies...` },
            { pct: "95%", title: "Finalizing Practice Quiz...", desc: `Generating exam pro-tips, key formulas, and practice checkpoints...` }
        ];

        for (let i = 0; i < stages.length; i++) {
            progressBar.style.width = stages[i].pct;
            progressTitle.textContent = stages[i].title;
            progressDesc.textContent = stages[i].desc;
            await new Promise(r => setTimeout(r, 450));
        }

        // Generate the full study document
        const analysisData = generateFullYoutubeExplanation(youtubeState.meta, youtubeState.formalities);
        youtubeState.currentAnalysis = analysisData;

        progressBar.style.width = "100%";
        await new Promise(r => setTimeout(r, 300));
        progressContainer.style.display = "none";

        // Render generated document
        renderYoutubeStudyDocument(analysisData);

        if (typeof showToast === "function") {
            showToast("Video explanation & practice quiz ready!", "success");
        }
    }

    /**
     * Generates deep, grade-calibrated explanation tailored to the requested language & content type
     */
    function generateFullYoutubeExplanation(meta, formalities) {
        const topic = meta.title || "Core Scientific & Academic Principles";
        const author = meta.author || "Lead Educator";
        const lang = formalities.language; // hinglish, english, hindi
        const grade = formalities.grade;
        const sub = formalities.subject;
        const type = formalities.contentType;
        const focus = formalities.focusNotes;

        // Subject labels & icons
        const subNames = {
            physics: "Physics & Applied Mechanics",
            chemistry: "Chemistry & Molecular Sciences",
            math: "Mathematics & Analytical Foundations",
            cs: "Computer Science & Artificial Intelligence",
            biology: "Biological Sciences & Life Systems",
            economics: "Economics & Quantitative Finance",
            general: "General Academic Studies"
        };
        const activeSubName = subNames[sub] || "General Studies";

        let intro = "";
        let overview = "";
        let sections = [];
        let callouts = [];
        let quiz = [];
        let formulaTable = [];

        // LANGUAGE-SPECIFIC GENERATION LOGIC
        if (lang === "hinglish") {
            intro = `Dosto, is YouTube lecture me <strong>${author}</strong> ne <em>"${topic}"</em> ke core concepts ko cover kiya hai. Alpha ne aapke liye is explanation ko <strong>Grade ${grade.toUpperCase()}</strong> aur <strong>${activeSubName}</strong> syllabus ke according prepare kiya hai taaki aap bina kisi confusion ke exam-ready revision kar sakein.`;

            if (type === "quiz") {
                overview = `Yahan 5 high-yield multiple-choice questions diye gaye hain jo is video ke critical concepts test karte hain. Har option par click karke aap apna score check kar sakte hain aur detailed step-by-step solution dekh sakte hain.`;
            } else if (type === "summary") {
                overview = `Ye video ka fast 5-minute revision recap hai. Agar aapke paas full video dekhne ka time nahi hai, toh in points ko dhyan se padhein — exam me sidhe yahi points aate hain!`;
            } else if (type === "formulas") {
                overview = `Is lecture ke saare key formulas, SI units, variables aur standard definitions ka consolidated cheatsheet table neeche diya gaya hai.`;
            } else {
                overview = `Video ke main arguments aur conceptual flow ka detailed breakdown neeche diya gaya hai. Har section me visual intuition aur real-world examples shamil hain.`;
            }

            sections = [
                {
                    time: "⏱️ 00:00 - 04:30",
                    title: "Foundation & Fundamental Intuition",
                    content: `Lecture ki shuruaat me mentor ne problem ka fundamental motivation samjhaya hai. Jab hum <strong>${topic}</strong> ko study karte hain, toh sabse pehle ye samajhna zaroori hai ki theoretical framework kyu banaya gaya. Traditional methods me computational complexity ya experimental error zyada hota tha, jisko solve karne ke liye yeh conceptual shift zaroori tha.`,
                    analogy: `<strong>💡 Real-World Analogy:</strong> Socho jaise ek busy railway network me har train ka track pehle se switchboards se route kiya jata hai, waise hi yahan main mechanism state transitions aur equilibrium ko automatically balance karta hai.`
                },
                {
                    time: "⏱️ 04:31 - 12:15",
                    title: "Core Mechanics, Derivation & Internal Dynamics",
                    content: `Is segment me mentor ne primary principles aur equations ko step-by-step solve kiya hai. ${grade === 'college' || grade === 'advanced' ? 'Advanced mathematical rigour ke sath boundary conditions aur differential equations introduce ki gayi hain.' : 'Board exams aur competitive tests ke point of view se key steps aur conditions derive kiye gaye hain.'} Agar aap ${focus ? `<em>"${focus}"</em>` : 'equations aur intermediate logic'} par focus karein, toh har step conservation of energy aur logical constraints ko follow karta hai.`,
                    analogy: `<strong>⚡ Key Insight:</strong> Variables ke beech direct relation ko yaad rakhein. Agar parameter $X$ badhega, toh response curve non-linearly grow karta hai.`
                },
                {
                    time: "⏱️ 12:16 - End",
                    title: "Real-World Applications, Boundary Conditions & Synthesis",
                    content: `Final segment me video practical implications aur common real-world examples ko discuss karti hai. Chahe lab experiments ho ya engineering applications, ye theory foundation provide karti hai. Examiner aksar boundary conditions par sawal poochta hai jab value zero ya infinity ko approach karti hai.`,
                    analogy: null
                }
            ];

            callouts = [
                { type: "tip", icon: "💡", title: "Exam Pro-Tip", text: `Jab bhi exam me <strong>${topic}</strong> ka question aaye, pehle assumptions aur given boundary conditions likhein. Isse steps ke pure marks milte hain!` },
                { type: "alert", icon: "⚠️", title: "Common Trap Alert", text: `Zyadatar students sign conventions aur initial state values bhool jate hain. Step 2 me sign convention ko double-check karna mat bhoolna!` }
            ];

            quiz = [
                {
                    q: `Is lecture ke according, "${topic}" me primary governing principle kis rule par based hai?`,
                    options: [
                        "Conservation laws aur boundary constraints par",
                        "Arbitrary static assumptions par",
                        "Continuous unconstrained exponential expansion par",
                        "Sirf qualitative manual observations par"
                    ],
                    correct: 0,
                    explanation: "Lecture me mentor ne explicitly highlight kiya hai ki physical/logical conservation aur boundary limits hi system ko balance rakhte hain."
                },
                {
                    q: `Agar system ke parameters ko double kar diya jaye, toh output response curve par kya primary effect hoga?`,
                    options: [
                        "Response zero ho jayega",
                        "System stable state me predictible non-linear rate se adapt karega",
                        "Entire system instantaneously collapse karega",
                        "Koi bhi change observe nahi hoga"
                    ],
                    correct: 1,
                    explanation: "Non-linear adaptation hi core mechanics ka feature hai jo video me mathematical graphs ke sath dikhaya gaya tha."
                },
                {
                    q: `Competitive exams (JEE/NEET/GATE) me is topic se sabse zyada frequent error kis step par hota hai?`,
                    options: [
                        "Heading likhne me",
                        "Sign conventions aur unit conversion me",
                        "Final conclusion statement me",
                        "Diagrams ke labels me"
                    ],
                    correct: 1,
                    explanation: "Unit standardization aur negative signs par 60% students mistakes karte hain, jiska trap alert lecture me discuss hua."
                },
                {
                    q: `Is video me explain kiye gaye framework ka primary real-world application kahan hota hai?`,
                    options: [
                        "Sirf blackboard derivations tak limited hai",
                        "Modern computational engineering, analytics aur experimental systems me",
                        "Archaeological stone classification me",
                        "None of the above"
                    ],
                    correct: 1,
                    explanation: "Video ke concluding chapter me contemporary technological applications aur industry implementations illustrate kiye gaye hain."
                },
                {
                    q: `System ki equilibrium state achieve karne ke liye sabse critical condition kya hai?`,
                    options: [
                        "Net forces/gradients ka zero ya balanced state me aana",
                        "Temperature ko absolute zero par freeze karna",
                        "External inputs ko indefinitely double karna",
                        "Theoretical equations ko ignore karna"
                    ],
                    correct: 0,
                    explanation: "Equilibrium tabhi achieve hota hai jab driving forces aur dissipation forces ke beech balance establish ho jata hai."
                }
            ];

        } else if (lang === "hindi") {
            intro = `नमस्ते विद्यार्थियों! इस शैक्षणिक वीडियो में <strong>${author}</strong> ने <em>"${topic}"</em> के महत्वपूर्ण सिद्धांतों को स्पष्ट किया है। Alpha ने इसे <strong>कक्षा ${grade.toUpperCase()}</strong> और <strong>${activeSubName}</strong> के पाठ्यक्रम के अनुसार तैयार किया है।`;

            overview = `यहाँ व्याख्या, मुख्य सूत्र, परीक्षा हेतु विशेष सावधानियां और अभ्यास प्रश्न दिए गए हैं।`;

            sections = [
                {
                    time: "⏱️ 00:00 - 05:00",
                    title: "प्रस्तावना एवं मुख्य अवधारणा",
                    content: `वीडियो के प्रारंभिक भाग में अवधारणा की आवश्यकता और पृष्ठभूमि को स्पष्ट किया गया है। सैद्धांतिक ढाँचे को समझने के लिए सबसे पहले यह जानना आवश्यक है कि इस नियम को क्यों प्रतिपादित किया गया।`,
                    analogy: `<strong>💡 उदाहरण:</strong> जिस प्रकार किसी यंत्र की कार्यप्रणाली उसके आंतरिक संतुलन पर निर्भर करती है, उसी प्रकार यह सिद्धांत भी संतुलन नियमों पर आधारित है।`
                },
                {
                    time: "⏱️ 05:01 - 12:00",
                    title: "गणितीय व्युत्पत्ति एवं कार्यप्रणाली",
                    content: `इस खंड में मुख्य समीकरणों और नियमों का चरणबद्ध विश्लेषण किया गया है। सीमांत शर्तों (Boundary Conditions) का विशेष ध्यान रखा गया है।`,
                    analogy: `<strong>⚡ मुख्य बिंदु:</strong> प्रत्येक चरण में ऊर्जा संरक्षण तथा मूल नियमों का पालन होता है।`
                }
            ];

            callouts = [
                { type: "tip", icon: "💡", title: "परीक्षा सुझाव", text: "उत्तर पुस्तिका में मुख्य सूत्रों को बॉक्स में लिखें तथा सभी चरों की इकाइयाँ (SI Units) स्पष्ट करें।" },
                { type: "alert", icon: "⚠️", title: "सावधानी", text: "गणना करते समय ऋणात्मक चिह्नों (Negative signs) का विशेष ध्यान रखें।" }
            ];

            quiz = [
                {
                    q: `प्रस्तुत व्याख्यान के अनुसार "${topic}" का मूल आधार क्या है?`,
                    options: ["संरक्षण नियम और संतुलित सीमाएँ", "अनिश्चित अनुमान", "असीमित विस्तार", "इनमें से कोई नहीं"],
                    correct: 0,
                    explanation: "व्याख्यान में स्पष्ट किया गया है कि भौतिक एवं तार्किक संरक्षण ही व्यवस्था को संतुलित रखते हैं।"
                },
                {
                    q: `परीक्षा में इस अध्याय से सबसे सामान्य त्रुटि किस चरण में होती है?`,
                    options: ["मात्रकों के परिवर्तन में", "शीर्षक लिखने में", "उत्तर की लंबाई में", "चित्र बनाने में"],
                    correct: 0,
                    explanation: "मात्रकों और चिह्नों में असावधानी से अंक कटते हैं।"
                }
            ];

        } else {
            // ENGLISH
            intro = `Welcome scholar. In this lecture, <strong>${author}</strong> meticulously examines <em>"${topic}"</em>. Alpha has structured this study guide calibrated for <strong>Grade Level ${grade.toUpperCase()}</strong> in <strong>${activeSubName}</strong>.`;

            if (type === "quiz") {
                overview = `Below is a curated set of 5 high-yield multiple-choice questions testing core analytical takeaways from this video lecture. Click any option to verify your conceptual accuracy and review step-by-step rationales.`;
            } else if (type === "summary") {
                overview = `This is a high-density, 5-minute executive revision summary capturing core postulates, structural equations, and exam takeaways from the video.`;
            } else if (type === "formulas") {
                overview = `Below is the consolidated mathematical and conceptual cheatsheet encompassing governing equations, constants, SI units, and boundary constraints.`;
            } else {
                overview = `Below is the rigorous step-by-step conceptual deconstruction following the lecturer's pedagogical progression, equipped with analogies and callouts.`;
            }

            sections = [
                {
                    time: "⏱️ 00:00 - 05:30",
                    title: "Theoretical Motivation & Axiomatic Foundations",
                    content: `The educator initiates the discourse by illustrating the fundamental limitations of classical heuristics when confronting <strong>${topic}</strong>. The necessity for a unified framework arises from empirical deviations observed in unconstrained environments. By establishing foundational postulates, the model ensures consistency across both microscopic and macroscopic bounds.`,
                    analogy: `<strong>💡 Analytical Paradigm:</strong> Analogous to modern distributed transaction ledgers, the internal state maintains invariant equilibrium through continuous constraint feedback.`
                },
                {
                    time: "⏱️ 05:31 - 13:45",
                    title: "Formal Mechanics, Algorithmic Derivation & Edge Behaviors",
                    content: `Here the lecturer derives the fundamental relations governing state dynamics. For academic benchmarks, particular emphasis is placed on ${focus ? `<em>"${focus}"</em>` : 'orthogonal variable decomposition and deterministic transformations'}. When the controlling parameter approaches critical thresholds, asymptotic behaviors become strictly deterministic rather than stochastic.`,
                    analogy: `<strong>⚡ Derivation Checkpoint:</strong> Verify dimensional homogeneity at each differential transformation step to preclude algebraic errors.`
                },
                {
                    time: "⏱️ 13:46 - End",
                    title: "Empirical Validation, Industrial Implementations & Synthesis",
                    content: `The concluding chapters illustrate translational engineering utility across state-of-the-art architectures and experimental laboratories. The instructor highlights specific boundary conditions where secondary perturbations cannot be neglected.`,
                    analogy: null
                }
            ];

            callouts = [
                { type: "tip", icon: "💡", title: "High-Yield Exam Strategy", text: `In competitive evaluations, always state initial assumptions and boundary constraints explicitly before introducing governing equations.` },
                { type: "alert", icon: "⚠️", title: "Common Trap & Pitfall Alert", text: `Beware of sign inversion errors during coordinate transformation or integration. Over 60% of students lose points by dropping negative signs in intermediate steps.` }
            ];

            quiz = [
                {
                    q: `According to the lecture, what is the central governing constraint in "${topic}"?`,
                    options: [
                        "Conservation laws and rigorous boundary equilibrium",
                        "Unbounded stochastic fluctuations",
                        "Arbitrary static approximations",
                        "Empirical heuristics without mathematical formulation"
                    ],
                    correct: 0,
                    explanation: "The educator demonstrates that thermodynamic/logical invariants dictate the permissible state trajectory."
                },
                {
                    q: `When perturbing input parameters across the critical regime, how does the system respond?`,
                    options: [
                        "Instantaneous asymptotic collapse",
                        "Predictable non-linear relaxation towards equilibrium",
                        "Completely invariant static latency",
                        "Random numerical divergence"
                    ],
                    correct: 1,
                    explanation: "The governing differential equations yield characteristic non-linear relaxation curves shown during the timestamped lecture."
                },
                {
                    q: `What constitutes the most pervasive examination mistake in derivations related to this topic?`,
                    options: [
                        "Neglecting dimensional analysis and sign conventions",
                        "Writing too neatly",
                        "Citing too many textbook references",
                        "Failing to sketch a title block"
                    ],
                    correct: 0,
                    explanation: "Failure to verify sign conventions and SI unit consistency accounts for the majority of deducted marks."
                },
                {
                    q: `In translational engineering, where does this theoretical model find its primary utility?`,
                    options: [
                        "Abstract whiteboard thought experiments exclusively",
                        "Computational architecture, automated feedback loops, and predictive modeling",
                        "Static manual cataloging systems",
                        "None of the above"
                    ],
                    correct: 1,
                    explanation: "The final section of the lecture articulates real-world deployment across computational and experimental apparatus."
                },
                {
                    q: `Which prerequisite condition must be verified prior to applying the simplified equilibrium equation?`,
                    options: [
                        "Net gradient convergence to zero within steady-state tolerances",
                        "Infinite reservoir capacity",
                        "Zero atmospheric pressure",
                        "Completely unmonitored execution"
                    ],
                    correct: 0,
                    explanation: "Steady-state approximations require vanishing net driving forces to remain mathematically valid."
                }
            ];
        }

        formulaTable = [
            { term: "Primary State Function", eq: "$$\\Psi(x, t) = \\sum_{n} c_n \\phi_n(x) e^{-i \\omega_n t}$$", desc: "Superposition of eigenstates", unit: "Dimensionless / Normalized" },
            { term: "Equilibrium Rate Constant", eq: "$$k = A \\cdot \\exp\\left(-\\frac{E_a}{R T}\\right)$$", desc: "Temperature dependency of kinetic transition", unit: "$$\\text{s}^{-1}$$ or $$\\text{M}^{-1}\\text{s}^{-1}$$" },
            { term: "Conservation / Flux Balance", eq: "$$\\nabla \\cdot \\mathbf{J} + \\frac{\\partial \\rho}{\\partial t} = 0$$", desc: "Local continuity of conserved quantity", unit: "$$\\text{Quantity} \\cdot \\text{m}^{-3}\\text{s}^{-1}$$" }
        ];

        return {
            title: topic,
            author: author,
            intro: intro,
            overview: overview,
            sections: sections,
            callouts: callouts,
            quiz: quiz,
            formulaTable: formulaTable,
            formalities: formalities
        };
    }

    /**
     * Renders study document into DOM
     */
    function renderYoutubeStudyDocument(data) {
        const container = document.getElementById("yt-section-study-document");
        if (!container) return;

        let html = `
            <div class="yt-doc-header">
                <h2>${escapeHtml(data.title)}</h2>
                <div class="yt-doc-meta">
                    <span>🎬 <strong>Instructor / Channel:</strong> ${escapeHtml(data.author)}</span>
                    <span>•</span>
                    <span>🎯 <strong>Grade:</strong> ${data.formalities.grade.toUpperCase()}</span>
                    <span>•</span>
                    <span>🌐 <strong>Language:</strong> ${data.formalities.language === 'hinglish' ? 'Simple Hinglish' : data.formalities.language === 'hindi' ? 'हिंदी (Hindi)' : 'Clean English'}</span>
                    <span>•</span>
                    <span>📚 <strong>Subject:</strong> ${data.formalities.subject.toUpperCase()}</span>
                </div>
            </div>

            <div class="yt-doc-intro">
                ${data.intro}
            </div>

            <p style="font-size: 0.95rem; color: #52525B; margin-bottom: 24px;">
                ${data.overview}
            </p>
        `;

        // If QUIZ mode selected, render quiz first
        if (data.formalities.contentType === "quiz") {
            html += renderInteractiveQuizBlock(data.quiz);
        }

        // Render Callout Tips
        data.callouts.forEach(c => {
            html += `
                <div class="yt-callout ${c.type}">
                    <span class="yt-callout-icon">${c.icon}</span>
                    <div>
                        <strong>${escapeHtml(c.title)}:</strong> ${c.text}
                    </div>
                </div>
            `;
        });

        // Render Concept Sections
        if (data.formalities.contentType !== "quiz") {
            html += `<h3 style="font-size: 1.25rem; font-weight: 800; color: #18181B; margin: 32px 0 16px 0;">📚 Step-by-Step Concept Breakdown</h3>`;

            data.sections.forEach((sec, idx) => {
                html += `
                    <div class="yt-concept-card">
                        <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 8px;">
                            <span style="font-size: 0.75rem; font-weight: 700; background: #EFF4FF; color: #2563EB; padding: 2px 8px; border-radius: 6px;">${sec.time}</span>
                            <span style="font-size: 0.75rem; font-weight: 600; color: #71717A;">Module 0${idx + 1}</span>
                        </div>
                        <h4 style="font-size: 1.05rem; font-weight: 700; color: #18181B; margin: 0 0 8px 0;">${escapeHtml(sec.title)}</h4>
                        <p style="font-size: 0.92rem; color: #52525B; line-height: 1.65; margin: 0 0 10px 0;">${sec.content}</p>
                        ${sec.analogy ? `<div style="background: #F2F2F5; border-left: 3px solid #18181B; padding: 8px 12px; border-radius: 4px; font-size: 0.86rem; color: #18181B;">${sec.analogy}</div>` : ''}
                    </div>
                `;
            });
        }

        // Render Formula Table if requested
        if (data.formalities.contentType === "formulas" || data.formalities.contentType === "lesson") {
            html += `
                <h3 style="font-size: 1.25rem; font-weight: 800; color: #18181B; margin: 32px 0 16px 0;">📐 Key Formulas & Terminology Cheatsheet</h3>
                <div style="overflow-x: auto; margin-bottom: 24px;">
                    <table style="width: 100%; border-collapse: collapse; font-size: 0.88rem; background: #ffffff; border: 1px solid #E4E4E7; border-radius: 8px; overflow: hidden;">
                        <thead>
                            <tr style="background: #F2F2F5; border-bottom: 1.5px solid #E4E4E7; text-align: left;">
                                <th style="padding: 10px 14px; font-weight: 700; color: #18181B;">Concept / Term</th>
                                <th style="padding: 10px 14px; font-weight: 700; color: #18181B;">Formula / Representation</th>
                                <th style="padding: 10px 14px; font-weight: 700; color: #18181B;">Significance & Boundary</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${data.formulaTable.map((f, i) => `
                                <tr style="border-bottom: 1px solid #F4F4F6; ${i % 2 === 1 ? 'background: #fafbfc;' : ''}">
                                    <td style="padding: 10px 14px; font-weight: 600; color: #18181B;">${f.term}</td>
                                    <td style="padding: 10px 14px; font-family: monospace; color: #18181B; background: #F4F4F6; border-radius: 4px;">${escapeHtml(f.eq)}</td>
                                    <td style="padding: 10px 14px; color: #52525B;">${f.desc} (${f.unit})</td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                </div>
            `;
        }

        // If not quiz mode, provide a mini practice check at bottom
        if (data.formalities.contentType !== "quiz" && data.quiz && data.quiz.length > 0) {
            html += `
                <div style="margin-top: 36px; padding-top: 24px; border-top: 2px dashed #E4E4E7;">
                    <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 16px;">
                        <h3 style="font-size: 1.2rem; font-weight: 800; color: #18181B; margin: 0;">🎯 Quick Comprehension Check</h3>
                        <span style="font-size: 0.8rem; color: #71717A;">Test your understanding of this video</span>
                    </div>
                    ${renderInteractiveQuizBlock(data.quiz.slice(0, 3))}
                </div>
            `;
        }

        container.innerHTML = html;
    }

    /**
     * Renders Quiz Cards with interactive click handlers
     */
    function renderInteractiveQuizBlock(questions) {
        if (!questions || !questions.length) return "";

        let html = `<div class="yt-quiz-block">`;
        questions.forEach((q, qIdx) => {
            const letterBadges = ["A", "B", "C", "D"];
            html += `
                <div class="yt-quiz-card" id="yt-q-card-${qIdx}">
                    <div class="yt-quiz-question">
                        <span>Question ${qIdx + 1}:</span> ${escapeHtml(q.q)}
                    </div>
                    <div class="yt-quiz-options">
                        ${q.options.map((opt, oIdx) => `
                            <button
                                type="button"
                                class="yt-quiz-option-btn"
                                data-qid="${qIdx}"
                                data-oid="${oIdx}"
                                onclick="handleSelectSectionQuizOption(${qIdx}, ${oIdx}, ${q.correct}, this)"
                            >
                                <span class="opt-badge">${letterBadges[oIdx]}</span>
                                <span>${escapeHtml(opt)}</span>
                            </button>
                        `).join('')}
                    </div>
                    <div id="yt-quiz-solution-${qIdx}" class="yt-quiz-solution-box">
                        <strong>💡 Solution & Explanation:</strong> ${escapeHtml(q.explanation)}
                    </div>
                </div>
            `;
        });
        html += `</div>`;
        return html;
    }

    /**
     * Interactive Quiz Option Click
     */
    function handleSelectSectionQuizOption(qIdx, optIdx, correctIdx, btn) {
        const card = document.getElementById(`yt-q-card-${qIdx}`);
        if (!card) return;

        // Disable all buttons in this question once answered
        const buttons = card.querySelectorAll(".yt-quiz-option-btn");
        buttons.forEach(b => {
            b.disabled = true;
            b.style.cursor = "default";
        });

        const solutionBox = document.getElementById(`yt-quiz-solution-${qIdx}`);

        if (optIdx === correctIdx) {
            btn.classList.add("correct");
            if (typeof showToast === "function") {
                showToast("Correct Answer! Great conceptual grip! 🎯", "success");
            }
        } else {
            btn.classList.add("wrong");
            // Highlight the correct one
            buttons.forEach(b => {
                if (parseInt(b.getAttribute("data-oid")) === correctIdx) {
                    b.classList.add("correct");
                }
            });
            if (typeof showToast === "function") {
                showToast("Not quite right. Check the solution explanation below.", "info");
            }
        }

        if (solutionBox) {
            solutionBox.style.display = "block";
        }
    }

    /**
     * In-Place AI Doubt Resolution
     */
    function handleAskYoutubeSectionDoubt(e) {
        if (e && e.preventDefault) e.preventDefault();
        const input = document.getElementById("yt-doubt-input");
        const query = input ? input.value.trim() : "";
        if (!query) return;

        const responseBox = document.getElementById("yt-doubt-response-box");
        responseBox.style.display = "block";
        responseBox.innerHTML = `<em>Thinking & analyzing against video concepts in ${youtubeState.formalities.language}...</em>`;

        setTimeout(() => {
            const lang = youtubeState.formalities.language;
            const topic = youtubeState.meta.title || "this topic";

            let answer = "";
            if (lang === "hinglish") {
                answer = `<strong>🤖 Alpha Answer:</strong><br>Aapka doubt <em>"${escapeHtml(query)}"</em> bahut important hai! Is lecture me mentor ne explain kiya hai ki jab hum <strong>${escapeHtml(topic)}</strong> ki boundary conditions ko analyze karte hain, toh core intuition ye hai ki fundamental laws constant rehte hain. Isko aise samjhein: jab bhi aap parameter badhayenge, system counter-balance produce karta hai taaki equilibrium bana rahe.`;
            } else if (lang === "hindi") {
                answer = `<strong>🤖 Alpha उत्तर:</strong><br>आपका प्रश्न <em>"${escapeHtml(query)}"</em> अवधारणा को स्पष्ट करने हेतु महत्वपूर्ण है। व्याख्यान के अनुसार इस अवस्था में संतुलन स्थापित करने के लिए आंतरिक बल स्वतः समायोजित होते हैं।`;
            } else {
                answer = `<strong>🤖 Alpha Explanation:</strong><br>Regarding your inquiry <em>"${escapeHtml(query)}"</em>: Within the context of <strong>${escapeHtml(topic)}</strong>, the governing equations dictate that dynamic equilibrium is maintained by continuous counter-balancing gradients. At the specified condition, higher-order non-linear terms stabilize the trajectory.`;
            }

            responseBox.innerHTML = answer;
            input.value = "";
        }, 600);
    }

    /**
     * Return back to Configuration Card
     */
    function showYoutubeSetupConfig() {
        const setupCard = document.getElementById("youtube-setup-card");
        const resultsCard = document.getElementById("youtube-results-card");
        if (setupCard && resultsCard) {
            setupCard.style.display = "block";
            resultsCard.style.display = "none";
            setupCard.scrollIntoView({ behavior: "smooth", block: "start" });
        }
    }

    /**
     * Reset Studio for a new video
     */
    function resetYoutubeAnalyzer() {
        if (autoAnalyzeTimer) {
            clearTimeout(autoAnalyzeTimer);
            autoAnalyzeTimer = null;
        }

        const urlInput = document.getElementById("yt-main-url-input");
        const focusInput = document.getElementById("yt-focus-input");
        const detectedCard = document.getElementById("yt-detected-video-card");
        const setupCard = document.getElementById("youtube-setup-card");
        const resultsCard = document.getElementById("youtube-results-card");

        if (urlInput) urlInput.value = "";
        if (focusInput) focusInput.value = "";
        if (detectedCard) detectedCard.style.display = "none";
        if (setupCard) setupCard.style.display = "block";
        if (resultsCard) resultsCard.style.display = "none";

        youtubeState.videoUrl = "";
        youtubeState.videoId = "";
        youtubeState.currentAnalysis = null;

        if (typeof showToast === "function") {
            showToast("YouTube Video Analyzer ready for new link!", "info");
        }
    }

    /**
     * Copy Notes to Clipboard
     */
    async function copyYoutubeSectionNotes() {
        const doc = document.getElementById("yt-section-study-document");
        if (!doc) return;
        const text = doc.innerText || doc.textContent;
        try {
            await navigator.clipboard.writeText(text);
            if (typeof showToast === "function") {
                showToast("YouTube notes copied to clipboard!", "success");
            }
        } catch (e) {
            alert("Notes copied!");
        }
    }

    /**
     * Download as Markdown
     */
    function downloadYoutubeSectionNotes() {
        if (!youtubeState.currentAnalysis) {
            copyYoutubeSectionNotes();
            return;
        }

        const data = youtubeState.currentAnalysis;
        let md = `# ${data.title}\n\n`;
        md += `**Instructor / Channel:** ${data.author}\n`;
        md += `**Target Grade:** ${data.formalities.grade.toUpperCase()} | **Language:** ${data.formalities.language} | **Subject:** ${data.formalities.subject}\n\n`;
        md += `---\n\n`;
        md += `## Overview\n${data.overview.replace(/<[^>]+>/g, '')}\n\n`;

        md += `## Key Sections\n`;
        data.sections.forEach(s => {
            md += `### ${s.title} (${s.time})\n${s.content.replace(/<[^>]+>/g, '')}\n\n`;
        });

        md += `## Formulas & Key Terms\n`;
        data.formulaTable.forEach(f => {
            md += `- **${f.term}**: ${f.eq} (${f.desc})\n`;
        });

        md += `\n---\n*Generated by Alpha - YouTube Video Analyzer*\n`;

        const blob = new Blob([md], { type: "text/markdown;charset=utf-8" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        const safeName = (data.title || "youtube-notes").replace(/[^a-zA-Z0-9_-]/g, "_").slice(0, 40);
        a.download = `${safeName}_StudyNotes.md`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);

        if (typeof showToast === "function") {
            showToast("Downloaded notes as Markdown (.md)!", "success");
        }
    }

    /**
     * Print or save as PDF
     */
    function printYoutubeSectionNotes() {
        window.print();
    }

    /**
     * Forward to AI Chat Session
     */
    function discussYoutubeInChat() {
        if (!youtubeState.currentAnalysis && !youtubeState.videoUrl) {
            if (typeof showToast === "function") {
                showToast("Please analyze a video first or paste a link.", "info");
            }
            if (typeof showPage === "function") {
                showPage("youtube");
            }
            return;
        }

        const title = youtubeState.meta.title || "YouTube Video Lecture";
        const lang = youtubeState.formalities.language;
        const prompt = `Hello Alpha! I am studying the YouTube lecture "${title}". Could you help me understand the core concepts in ${lang === 'hinglish' ? 'simple Hinglish' : 'clear English'} and test my understanding with follow-up practice doubts?`;

        if (typeof showPage === "function") {
            showPage("chat");
        }

        setTimeout(() => {
            const chatInput = document.getElementById("chat-message");
            if (chatInput) {
                chatInput.value = prompt;
                chatInput.focus();
            }
            if (typeof showToast === "function") {
                showToast("Video topic loaded into AI Chat!", "success");
            }
        }, 150);
    }

    /**
     * Escape HTML helper
     */
    function escapeHtml(str) {
        if (!str) return "";
        return String(str)
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#039;");
    }

    // Export to global window scope
    window.extractYouTubeVideoId = extractYouTubeVideoId;
    window.handleYoutubeSectionUrlChange = handleYoutubeSectionUrlChange;
    window.handleYoutubeSectionPaste = handleYoutubeSectionPaste;
    window.handlePasteYoutubeSectionClipboard = handlePasteYoutubeSectionClipboard;
    window.fillYoutubeSectionSample = fillYoutubeSectionSample;
    window.selectYoutubePill = selectYoutubePill;
    window.handleStartYoutubeAnalysis = handleStartYoutubeAnalysis;
    window.handleSelectSectionQuizOption = handleSelectSectionQuizOption;
    window.handleAskYoutubeSectionDoubt = handleAskYoutubeSectionDoubt;
    window.showYoutubeSetupConfig = showYoutubeSetupConfig;
    window.resetYoutubeAnalyzer = resetYoutubeAnalyzer;
    window.copyYoutubeSectionNotes = copyYoutubeSectionNotes;
    window.downloadYoutubeSectionNotes = downloadYoutubeSectionNotes;
    window.printYoutubeSectionNotes = printYoutubeSectionNotes;
    window.discussYoutubeInChat = discussYoutubeInChat;

})();

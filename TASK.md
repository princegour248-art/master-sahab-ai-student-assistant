# 📋 Project Roadmap & Task Breakdown — Alpha AI

---

## 1. 📌 Overview (Phased Development Strategy)

Alpha AI project ko **chote-chote atomic milestones (phases)** me divide karke develop kiya gaya hai. Is approach ka sabse bada faayda yeh raha ki har ek feature ko alag se bana kar test kiya gaya, jisse code me koi chaos ya confusion paida nahi hua.

Neeche har ek phase ka complete detail diya gaya hai ki kis phase me kya design hua, kya problems solve hui, aur abhi project ki current state kya hai.

---

## 2. 🚀 Phase-Wise Task Breakdown

---

### 🟢 Phase 1: Foundation & Local AI Engine Setup (Status: ✅ 100% Completed)
*Uddeshya: Local computer par bina kisi cloud billing ke AI model aur backend core pipeline ko mount karna.*

* **Task 1.1 - Python Virtual Environment**: Sabse pehle isolated virtual environment (`venv`) create kiya gaya taaki system-level libraries me koi conflict na ho.
* **Task 1.2 - Local Ollama Model Setup**: Local machine par Ollama engine configure kiya gaya aur Meta ka **`llama3.2:1b`** model pull karke test kiya gaya ki kya yeh bina dedicated GPU ke normal laptop par smooth chal raha hai.
* **Task 1.3 - FastAPI Server Initialization**: Backend me FastAPI application initialize ki gayi aur root health check endpoint (`GET /`) banaya gaya.
* **Task 1.4 - CORS Middleware Configuration**: Frontend (`localhost:5500`) aur backend (`localhost:8000`) ke beech secure cross-origin communication setup kiya gaya.

---

### 🟢 Phase 2: Conversational AI & Bhasha Engine (Status: ✅ 100% Completed)
*Uddeshya: AI ko aasan bolchaal ki bhasha (Hindi, Hinglish, English) me live typewriter typing ke sath baat karne layak banana.*

* **Task 2.1 - Regex Language Detection Algorithm**:
  Ek multi-tier classifier banaya gaya jo pehle Devanagari Unicode `[\u0900-\u097F]` scan karke Hindi pehchanta hai, fir common Hinglish vocabulary scan karke Hinglish detect karta hai, aur fallback me clear English mode apply karta hai.
* **Task 2.2 - Pedagogical Tutor System Prompt**:
  Ek aisa teacher prompt design kiya gaya jo AI ko lambe boring jawab dene se rokta hai aur points, code blocks aur encouraging language me samjhane par force karta hai.
* **Task 2.3 - Multi-Turn History Management**:
  Student ke purane sawaalon aur AI ke jawabon ko conversation array me assemble karne ka logic likha gaya taaki AI contextual memory maintain rakh sake.
* **Task 2.4 - Real-Time NDJSON Token Streaming**:
  FastAPI ke `StreamingResponse` ke jariye ek-ek token ko live browser tak stream karne ka pipeline banaya gaya jisse ChatGPT jaisa typewriter effect mila aur screen freeze hone ki problem hamesha ke liye solve ho gayi.

---

### 🟢 Phase 3: Database & Hybrid Storage Layer (Status: ✅ 100% Completed)
*Uddeshya: Student ke chat records ko permanently cloud me save karna aur offline capability dena.*

* **Task 3.1 - Supabase Cloud PostgreSQL Project**:
  Cloud database connect kiya gaya aur `chat_history` table design ki gayi jisme har student ke liye unique UUID session banaya gaya.
* **Task 3.2 - Secret Environment Protection**:
  Database keys ko `backend/.env` me protect kiya gaya taaki frontend code me koi sensitive key leak na ho.
* **Task 3.3 - Non-Blocking Asynchronous Save Fix**:
  Save logic ko independent background process me convert kiya gaya taaki agar Supabase down ho jaye ya internet slow ho, tab bhi student ka live chat response crash na ho.
* **Task 3.4 - Browser LocalStorage Offline Sync**:
  Client browser ke andar LocalStorage setup kiya gaya jisse subjects, homework aur targets internet band hone par bhi 0 millisecond me open ho sakein.

---

### 🟢 Phase 4: Specialized Academic Tools (Status: ✅ 100% Completed)
*Uddeshya: Sirf simple chatbot na rehkar student ke liye structured smart tools tayyar karna.*

* **Task 4.1 - Instant AI Quiz Generator (`POST /quiz/generate`)**:
  Kisi bhi topic par 5 MCQs, unke 4 options aur correct answer generate karne ka endpoint banaya gaya. Saath hi AI dwara aane wale markdown code fences ko strip karke clean JSON parse karne ka filter lagaya gaya.
* **Task 4.2 - Automated Study Planner (`POST /goals/plan`)**:
  Student ke exam date aur subject syllabus ke hisab se balanced daily routine schedule generate karne ka logic banaya gaya.
* **Task 4.3 - Academic Progress Audit (`POST /progress/audit`)**:
  Completed syllabus aur homework checklist ko analyze karke weak aur strong subjects ki performance audit report generate karne ka tool banaya gaya.

---

### 🟢 Phase 5: Modular Frontend & Design System (Status: ✅ 100% Completed)
*Uddeshya: 282KB ki giant monolithic file ko clean modular architecture me badalna.*

* **Task 5.1 - HTML Component Separation**:
  Single HTML page ko tod kar `sections/` folder ke andar 8 clean fragments banaye gaye (`sidebar`, `dashboard`, `chat`, `subjects`, `assignments`, `goals`, `progress`, `modals`).
* **Task 5.2 - White + Royal Blue Design System**:
  Modern academic palette (`#2563EB`, `#F8FAFC`, `#FFFFFF`), typography (`Inter`) aur rounded cards ka CSS design system implement kiya gaya.
* **Task 5.3 - JavaScript Decoupling**:
  Har component ka alag controller code banaya gaya (`chat.js`, `subjects.js`, `goals.js`, etc.) taaki ek feature ko edit karne se doosra feature na toote.
* **Task 5.4 - Custom Node.js Bundler (`build.js`)**:
  Ek custom compiler script banayi gayi jo watch mode (`--watch`) me sabhi section files ko automatically compile karke live production `index.html` create kar deti hai.

---

### 🟢 Phase 6: Documentation & Engineering Governance (Status: ✅ 100% Completed)
*Uddeshya: Project ko professionally document karna taaki koi bhi easily samajh aur evaluate kar sake.*

* **Task 6.1**: [`PRD.md`](file:///C:/Users/DELL/master-sahab-ai-student-assistant/PRD.md) — Product requirements, student problems, solutions aur resource breakdown.
* **Task 6.2**: [`ARCHITECTURE.md`](file:///C:/Users/DELL/master-sahab-ai-student-assistant/ARCHITECTURE.md) — 4-Tier architecture, streaming pipeline, data flow aur API matrix.
* **Task 6.3**: [`RULES.md`](file:///C:/Users/DELL/master-sahab-ai-student-assistant/RULES.md) — AI DOs/DON'Ts, allowed tech stack, error handling aur hardware constraints.
* **Task 6.4**: [`DESIGN.md`](file:///C:/Users/DELL/master-sahab-ai-student-assistant/DESIGN.md) — UI/UX philosophy, color palette, typography aur component system.
* **Task 6.5**: [`TASK.md`](file:///C:/Users/DELL/master-sahab-ai-student-assistant/TASK.md) — Phased roadmap aur verification checklists.
* **Task 6.6**: [`MEMORY.md`](file:///C:/Users/DELL/master-sahab-ai-student-assistant/MEMORY.md) — Historical evolution log, 282KB monolith split aur critical bug fixes.

---

### 🟢 Phase 7: Student Authentication & Interactive User Profile (Status: ✅ 100% Completed)
*Uddeshya: Student ke liye Login, Sign Up aur Dashboard ke bottom par responsive, interactive User Profile panel jodna.*

* **Task 7.1 - Multi-Tab Auth Modal (`#auth-modal`)**:
  Tab-switching ke sath Login aur Sign Up form design kiya gaya jisme email/password validation aur instant error banners hain.
* **Task 7.2 - Client-Side Session & Database Persistence**:
  `alpha_user_profile` aur `alpha_registered_users` ke zariye bina kisi heavy external auth server ke instant offline-ready authentication aur state management implement kiya gaya.
* **Task 7.3 - Dashboard Cleanup & Sidebar Student Trigger**:
  User feedback ke hisab se dashboard ke andar se student detail section ko hata kar clean layout banaya gaya, aur Sidebar navigation me dedicated "Student Details / Login" button aur bottom card trigger integrate kiya gaya.
* **Task 7.4 - Tabbed Student Details Dialog Box (`#profile-modal`)**:
  Sidebar me click karne par appear hone wala official Student Details Dialog Box banaya gaya jisme 3 structured tabs hain: Student Details (Full Name, Email, Class, School, Bio, Streak & Academic KPIs), Edit Profile (Avatar Picker + update inputs), aur Login / Switch Account.
* **Task 7.5 - Auto Synchronization & State Preservation**:
  Student login ya profile update hone par sidebar items, welcome banner aur stats instant sync hote hain.
* **Task 7.6 - Isolated 1-to-1 Modular Files (`auth.html`, `auth.css`, `auth.js`)**:
  Future me aasan maintenance aur edit ke liye Login aur Profile ko 3 alag dedicated files me partition kiya gaya:
  - HTML Fragment: [`frontend/sections/auth.html`](file:///C:/Users/DELL/master-sahab-ai-student-assistant/frontend/sections/auth.html)
  - Scoped Styling: [`frontend/css/auth.css`](file:///C:/Users/DELL/master-sahab-ai-student-assistant/frontend/css/auth.css)
  - Dedicated Controller: [`frontend/js/auth.js`](file:///C:/Users/DELL/master-sahab-ai-student-assistant/frontend/js/auth.js)
  Inhe `build.js` compiler aur `style.css` pipeline se seamlessly bind kar diya gaya.
* **Task 7.7 - Auto-Appear Authentication & Zero-Cloud-Dependency Client Database**:
  Student ko pehli baar website open karne par ya log out hone par automatically screen ke beech me Login / Sign Up form appear karwaya gaya. Kisi external cloud database par depend huye bina HTML5 LocalStorage ko client database banaya gaya jisme student ki details (Name, Email, Password, Class, School, Bio) instantly save hoti hain aur refresh ke baad bhi persist rehti hain. Sath hi "Explore as Guest" option diya gaya taaki testing flexible rahe.
* **Task 7.8 - Chatbot Composer Relocation to Dashboard**:
  Chatbot page se chat composer (message input box, plus menu for voice/camera/document, aur send button) ko remove karke Dashboard par Daily Motivation card ke theek neeche prominent Quick Ask AI card ke roop me relocate kiya gaya. Dashboard par sawaal likh kar submit karte hi system instant Chat page par switch karta hai aur real-time NDJSON typewriter token streaming shuru karta hai. Saath hi Chat page ke bottom par ek clean action strip jodi gayi jisse student aasani se Dashboard par wapas jakar naye sawaal pooch sake.
* **Task 7.9 - Quick Actions Section & Customizable Shortcuts**:
  Dashboard se static Recent Activity section ko completely remove kiya gaya aur uski jagah modern, highly customizable **Quick Actions Section** lagaya gaya. Student bina code chhue '+ Add Action' dialogue box se naye custom cards (title, tag, icon, description, custom AI prompt) add kar sakta hai aur kisi bhi action card ko 'X' button se anytime delete kar sakta hai.
* **Task 7.10 - Dual Chatbox Restoration & Professional Quick Action Dialog UI**:
  - **Dual Composer Support**: Student Chat section (`#chat-page`) me bhi chat kar sakta hai aur Dashboard (`#dashboard-page`) se bhi direct query pooch sakta hai. Dono jagah original rich input styling intact rakhi gayi bina ID conflicts ke.
  - **Professional Quick Action Styling & SVGs**: Clean stroke SVG icons integrate kiye gaye aur cards me soft accent colors, crisp typography aur smooth hover elevation lagayi gayi.
  - **Clean & Professional Dialog UI**: Har ek Quick Action option par tap karne par high-end, clean floating dialog modal open hota hai (`#timetable-modal`, `#quiz-modal`, `#formula-modal`, `#concept-modal`, `#action-runner-modal`, `#custom-action-modal`).
* **Task 7.11 - Autonomous AI Research Paper Writer Studio & Engine**:
  - **Quick Action Integration**: Dashboard par `research_paper` shortcut ko clean modern indigo theme, academic stroke SVG aur "Academic AI Agent" tag ke sath re-integrate kiya gaya.
  - **Dual-Panel Studio Modal (`#research-paper-modal`)**:
    - **Config View (`#research-config-panel`)**: Topic/prompt, academic field (CS/AI, Biomedicine, Physics, Engineering, Economics), paper format (Original Research, Literature Review, Methodology, Case Study), drafting scope, citation style (IEEE, APA 7th), aur key hypotheses input karne ka clean dialog UI.
    - **Active Academic Viewer (`#research-viewer-panel`)**: Multi-stage generation progress bar, formal publication-grade layout (Title, Author Affiliations, Abstract Card, Keywords, Section 1 Introduction with RQ1/RQ2 & H1/H2, Section 2 Literature Review & Gaps, Section 3 Methodology with mathematical models/equations, Section 4 Analysis with comparative benchmark table, Section 5 Conclusion, and Section 6 Reference list in IEEE or APA format).
    - **Interactive Studio Actions**: Real-time word count tracking, 1-click clipboard copy (`copyResearchPaper()`), formatted markdown `.md` file download (`downloadResearchPaper()`), discussion transfer to chat (`discussPaperInChat()`), and in-place AI paper refinement bar (`handleRefineResearchPaper()`).
  - **Resilient Synthesis Engine**: Client-side synthesis engine ensures that the student receives an authentic 1,200+ word publication-grade academic paper across any domain even when local backend/Ollama servers are offline.
* **Task 7.12 - Dedicated YouTube Video Analyzer Section & Smart Concept Studio**:
  - **Dedicated Navigation Page (`#youtube-page`)**: Dashboard se embedded panel hata kar alag dedicated full-page section create kiya gaya (`frontend/sections/youtube.html`, `frontend/css/youtube.css`, `frontend/js/youtube.js`).
  - **Sidebar Navigation Integration**: Sidebar me dedicated "YouTube Analyzer" navigation button joda gaya jisse student kisi bhi samay 1-click me video studio par switch kar sake.
  - **Quick Action Seamless Redirection**: Dashboard ke Quick Actions grid me YouTube Analyzer card par tap karne par yeh instantly dedicated YouTube page par navigate karata hai (`showPage('youtube')`).
  - **Real-Time Video Preview & oEmbed Metadata**: YouTube video URL paste karte hi YouTube oEmbed / noembed API se live real video title, channel name aur high-resolution thumbnail fetch karke render karta hai.
  - **Pedagogical Formalities Selection**:
    - **Explanation Languages**: Simple Hinglish (Student favorite friendly tone), Clean English (Structured academic), aur Hindi (हिंदी - Devanagari script).
    - **Target Grade Levels**: 9th-10th (Secondary), 11th-12th (Board & JEE/NEET), College / Undergrad, Graduate / Advanced.
    - **Subject Areas**: Physics, Chemistry, Mathematics, Computer Science & AI, Biology, Economics, General Studies.
    - **Content Types**: Comprehensive Structured Lesson, Interactive Practice Quiz (5 MCQs), Deep Dive on Core Concept, Fast Summary & Key Points, Formula & Terminology Cheatsheet.
    - **Specific Focus / Timestamps**: Optional input for timestamp derivations or target doubt clarification.
  - **Interactive Learning & Studio Tools**:
    - **Multi-Stage AI Progress Loader**: Real-time progress bar (Connecting -> Grade calibration -> Language synthesis -> Modules).
    - **Interactive Practice Quiz Engine**: Clickable MCQ options (A/B/C/D) jo instant green/red indicator dete hain aur step-by-step solution reveal karte hain.
    - **Studio Actions**: 1-click clipboard copy (`copyYoutubeSectionNotes()`), formatted markdown `.md` download (`downloadYoutubeSectionNotes()`), print / PDF export, discussion transfer to AI Chat (`discussYoutubeInChat()`), aur in-place doubt resolution bar.
    - **Backend Endpoint**: FastAPI me `/youtube/analyze` endpoint add kiya gaya jo local Ollama `llama3.2:1b` ke sath sync rehta hai.
* **Task 7.13 - Full-Width Horizontal Quick Actions Ribbon in Dashboard**:
  - **Grid Decoupling**: `.quick-actions-panel` ko 2-column `.dashboard-grid` se nikaal kar full-width horizontal section banaya gaya, jisse dashboard balance aur visual hierarchy restore ho gayi.
  - **Horizontal Track Layout**: `.quick-actions-grid` ko flex-row horizontal scrolling carousel me convert kiya gaya (`overflow-x: auto`, `scroll-snap-type: x mandatory`).
  - **Scroll Navigation Controls**: Quick Actions header me sleek left (`<`) aur right (`>`) arrow buttons add kiye gaye (`scrollQuickActions('left'|'right')`) jisse desktop aur touch screens dono par effortless horizontal scrolling milti hai.
  - **Interactive "+ Add Action" End Card**: Horizontal row ke end me dotted "+ Add Action" card embed kiya gaya jo custom tool modal trigger karta hai.
  - **Custom Scrollbar Styling**: Clean modern scrollbar with subtle track aur hover effects.
* **Task 7.14 - Study Flashcard Active Recall System & 3D Interactive Flip Studio**:
  - **Quick Action Creator Feature**: Dashboard Quick Actions section me dedicated `.quick-flashcard-feature` banner add kiya gaya jisme student koi bhi topic ya point to learn type karke instant flashcard create kar sakta hai.
  - **Smart Concept Synthesis Engine (`synthesizeFlashcardKeyPoints`)**: Student ke topic ke hisab se automatically 3 high-yield components generate karta hai: Prompt Cue (Front), Structured Key Points (Back), aur Memory Anchor / Mnemonic.
  - **Live In-Place Interactive Preview (`#quick-fc-live-preview`)**: Naya card bante hi turant inline preview render hota hai with instant flip review.
  - **Study Flashcard Studio Modal (`#flashcard-modal`)**: Full-featured learning studio with CSS 3D perspective flip card stage (`perspective: 1000px`, `transform: rotateY(180deg)`), prev/next controls, mastery status toggle (`✓ Mastered`), subject-wise filtering, aur auto-generate card creation tab.
  - **Quick Actions Deck Integration**: `study_flashcards` ko non-removable default tool card banaya gaya.
* **Task 7.15 - Dashboard Goals Section Relocation & Uncluttering**:
  - Visual hierarchy ko clean rakhne ke liye `#dashboard-goals-section` ko dashboard se permanently eliminate kiya gaya.
  - Dashboard stats me Goals counter ko live **Flashcards** KPI counter (`#dashboard-flashcard-count`) se replace kiya gaya.
* **Task 7.16 - YouTube Video Analyzer Streamlining & Professional Iconography Upgrade**:
  - Quick Actions carousel se `youtube_analyzer` ko remove kiya gaya (dedicated sidebar navigation par retain rakhte huye) taaki quick shortcuts focused rahein.
  - `frontend/sections/youtube.html` ke sabhi raw emojis ko clean, high-precision stroke SVGs se replace kiya gaya (popular lecture chips, formality headers, subject pills, content types, toolbar, and doubt bar).
  - Sabhi navigation items, stats aur cross-page buttons me "AI Chat" ko **"Assistant"** me rename kiya gaya ("Assistant", "Assistant Chats", "Discuss with Assistant").

---

### 🔵 Phase 8: Future Enhancements (Status: ⏳ Upcoming Roadmap)
*Uddeshya: Aage aane wale versions me advanced AI capabilities jodna.*

* **Task 8.1 - Voice Tutor (Speech-to-Text & Text-to-Speech)**:
  Web Speech API ya Whisper model integrate karna taaki student bol kar doubt pooch sake aur AI aawaz me jawab de.
* **Task 8.2 - OCR Photo Question Solver**:
  Book ya notebook ke question ki photo khinch kar upload karne par AI dwara instant step-by-step math aur science solution generate karna.
* **Task 8.3 - Peer Collaborative Study Rooms**:
  Doston ke sath live study targets sync karne aur quiz battles khelne ka multiplayer room system.
* **Task 8.4 - Mobile Progressive Web App (PWA)**:
  Service workers integrate karke mobile phones par native Android app ki tarah bina app store ke install karwana.

---

## 3. 📊 Development Progress Summary Matrix

* **Phase 1 (Foundation & Local AI)**: 100% Completed (FastAPI server + Ollama Llama 3.2 1B).
* **Phase 2 (Bhasha Engine & Live Streaming)**: 100% Completed (Regex language detector + NDJSON token streaming).
* **Phase 3 (Database & Persistence)**: 100% Completed (Supabase cloud chat history + Browser LocalStorage).
* **Phase 4 (Specialized Academic Tools)**: 100% Completed (Quiz Generator + Study Planner + Progress Audit).
* **Phase 5 (Modular UI & Build Pipeline)**: 100% Completed (8 HTML sections + Scoped CSS + `build.js`).
* **Phase 6 (Technical Documentation)**: 100% Completed (PRD, Architecture, Rules, Design, Task & Memory).
* **Phase 7 (Student Auth, Dual Chat, Flashcards & Quick Actions)**: 100% Completed (Dual composers + Flashcard Active Recall Studio + YouTube Streamlining + Professional SVGs).
* **Phase 8 (Future AI Enhancements)**: Planned / Roadmap (Voice Q&A + OCR Photo Scanner + Peer Study).

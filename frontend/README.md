# Alpha - Frontend Modular Architecture Guide 🚀

Aapka pura frontend project clean aur modular folders me divide kiya gaya hai, taaki VS Code me samajhna aur edit karna bilkul simple aur organized ho jaye.

---

## 📁 Folder Structure Overview

```text
frontend/
├── index.html                    <-- Main web entry point (compiled via build.js)
├── style.css                     <-- Modular CSS entry point (@import all section styles)
├── script.js                     <-- Modular script fallback loader
├── build.js                      <-- Section HTML compiler & auto-watcher
│
├── 📂 sections/                  <-- 🌐 Har section ka alag-alag HTML Component
│   ├── sidebar.html              # Responsive collapsible sidebar (Assistant, YouTube Analyzer, Subjects, etc.)
│   ├── dashboard.html            # Welcome stats, Ask Assistant composer, Flashcard & Timetable banners, Quick Actions ribbon
│   ├── chat.html                 # Alpha Assistant streaming interface, multi-turn history & bottom composer
│   ├── youtube.html              # Dedicated YouTube Video Analyzer & Concept Tutor (SVG icons, formalities, quiz)
│   ├── subjects.html             # Subjects grid & add subject toolbar
│   ├── assignments.html          # Homework & assignment tracking system
│   ├── goals.html                # Daily study targets, milestone meter & checklist
│   ├── progress.html             # Learning analytics & visual performance bar chart
│   ├── auth.html                 # Student login, sign-up modal & profile editor
│   └── modals.html               # Flashcard 3D Studio, Timetable creator, Research Paper studio, Quiz & action modals
│
├── 📂 css/                       <-- 🎨 Har section ka alag-alag Styling file
│   ├── main.css                  # Theme variables, typography, buttons, animations
│   ├── layout.css                # Responsive sidebar, main layout & mobile media queries
│   ├── dashboard.css             # Dashboard widgets, stats cards, Ask composer, horizontal Quick Actions ribbon, Flashcard creator
│   ├── chat.css                  # Assistant chat bubbles, streaming cursor, dual composer toolbar
│   ├── youtube.css               # YouTube analyzer video hero, subject/content pills, quiz cards, doubt bar
│   ├── subjects.css              # Subject cards, subject details hub popup
│   ├── assignments.css           # Homework cards, due-date badges, filters
│   ├── goals.css                 # Daily goals meter, priority pills, interactive checklist
│   ├── progress.css              # Curriculum mastery KPIs, visual bar chart, badges
│   ├── auth.css                  # Student login/signup modal, profile card, form styling
│   └── modals.css                # Modal overlay, professional dialogs, 3D hardware-accelerated flip card stage
│
└── 📂 js/                        <-- ⚙️ Har section ka alag-alag Logic file
    ├── config.js                 # API URL, Supabase/LocalStorage helpers, SVG icons
    ├── navigation.js             # showPage() and active sidebar tab switching
    ├── dashboard.js              # Dashboard stats, Flashcard Active Recall engine, live preview & horizontal Quick Actions ribbon
    ├── chat.js                   # Alpha Assistant streaming response, multi-turn history, dual-composer input handling
    ├── youtube.js                # YouTube video analysis controller, oEmbed metadata, quiz evaluator & doubt solver
    ├── subjects.js               # Subjects CRUD, syllabus & topic checklist, study hub
    ├── assignments.js            # Homework & assignment CRUD, status toggling, date badges
    ├── goals.js                  # Daily study goals, priority filters, progress meter
    ├── progress.js               # Progress metrics, interactive bar graph, ranks & badges
    ├── auth.js                   # Client-side student authentication & profile manager (zero-cloud dependency)
    ├── modals.js                 # Modal backdrop click, ESC close listener, theme engine & 3D flip card stage controls
    └── app.js                    # Master DOMContentLoaded bootstrapper
```

---

## 💡 How to Edit in VS Code:

1. **Assistant (AI Tutor) me changes karne ho?**
   - HTML: `frontend/sections/chat.html`
   - Styles: `frontend/css/chat.css`
   - Logic: `frontend/js/chat.js`

2. **Dashboard & Quick Actions Ribbon me changes karne ho?**
   - HTML: `frontend/sections/dashboard.html`
   - Styles: `frontend/css/dashboard.css`
   - Logic: `frontend/js/dashboard.js`

3. **Study Flashcard Active Recall System me changes karne ho?**
   - HTML: `frontend/sections/dashboard.html` (inline creator) & `frontend/sections/modals.html` (`#flashcard-modal` 3D stage)
   - Styles: `frontend/css/dashboard.css` & `frontend/css/modals.css`
   - Logic: `frontend/js/dashboard.js` & `frontend/js/modals.js`

4. **YouTube Video Analyzer & Tutor me changes karne ho?**
   - HTML: `frontend/sections/youtube.html`
   - Styles: `frontend/css/youtube.css`
   - Logic: `frontend/js/youtube.js`

5. **Student Authentication & Profile me changes karne ho?**
   - HTML: `frontend/sections/auth.html`
   - Styles: `frontend/css/auth.css`
   - Logic: `frontend/js/auth.js`

6. **Progress & Bar Graph me changes karne ho?**
   - HTML: `frontend/sections/progress.html`
   - Styles: `frontend/css/progress.css`
   - Logic: `frontend/js/progress.js`

7. **Daily Goals me changes karne ho?**
   - HTML: `frontend/sections/goals.html`
   - Styles: `frontend/css/goals.css`
   - Logic: `frontend/js/goals.js`

8. **Homework & Assignments me changes karne ho?**
   - HTML: `frontend/sections/assignments.html`
   - Styles: `frontend/css/assignments.css`
   - Logic: `frontend/js/assignments.js`

9. **Subjects me changes karne ho?**
   - HTML: `frontend/sections/subjects.html`
   - Styles: `frontend/css/subjects.css`
   - Logic: `frontend/js/subjects.js`

10. **Sidebar Navigation me changes karne ho?**
    - HTML: `frontend/sections/sidebar.html`
    - Styles: `frontend/css/layout.css`
    - Logic: `frontend/js/navigation.js`

---

## ⚡ Automatic Sync & Build:
Agar aap `frontend/sections/*.html` me koi bhi HTML component edit karte hain:
- Ek baar compile karne ke liye:
  ```bash
  node frontend/build.js
  ```
- Ya fir auto-watch chalane ke liye (jab bhi aap koi section file save karenge, `index.html` khud update ho jayega):
  ```bash
  node frontend/build.js --watch
  ```
- Direct CSS ya JS edit karne par build karne ki zaroorat nahi hai, browser refresh karte hi direct reflect ho jata hai!

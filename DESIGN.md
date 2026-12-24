🎨 UI/UX Design System — Alpha AI Student Assistant (Editorial SaaS)

---

1. 📌 Design Philosophy (Minimal, Editorial, Professional SaaS UI)

Alpha AI Student Assistant ka UI design **"Minimal Editorial SaaS"** (Linear, Notion, Raycast model) par banaya gaya hai:

- **Restrained Palette**: White, Warm Grey, Charcoal aur ek single Muted Accent colour (`#2563EB`).
- **Solid Backgrounds & Zero Gradients**: Kahi bhi neon colors, glowing borders, gradients ya AI stock imagery nahi hai. Solid, clean, deliberate surfaces.
- **Thin Neutral Borders**: 1px subtle neutral lines (`#E4E4E7`) structural division provide karti hain bina visual noise ke.
- **Subtle Shadows Only When Necessary**: Excessive dropshadows ko eliminate karke subtle, grounded depth (`0 1px 2px rgba(0, 0, 0, 0.04)`) lagaya gaya hai.
- **8px Spacing Grid & Crisp Typography**: Clean Inter typography with sharp mathematical hierarchy.

---

## 2. 🌈 Color Palette (Restrained Editorial Architecture)

Alpha AI Student Assistant ke colors `frontend/css/main.css` aur `frontend/build.js` me define kiye gaye hain:

### 2.1. Surfaces & Canvas:
* **White Surface (`--surface: #FFFFFF`)**: Cards, panels, inputs aur modal windows pure white solid background use karte hain.
* **Warm Grey Canvas (`--background: #F8F8FA`)**: Eye-strain free neutral warm grey canvas.
* **Warm Grey Subtle (`--neutral: #F2F2F5`)**: Sidebar navigation, composer container aur subtle active backgrounds.
* **Thin Neutral Border (`--border: #E4E4E7`)**: Crisp 1px solid dividing line.

### 2.2. Charcoal Hierarchy:
* **Deep Charcoal Primary (`--primary: #18181B`)**: Headings, primary action buttons, active navigation indicator aur brand mark.
* **Zinc Secondary Text (`--text-secondary: #52525B`)**: Body paragraphs aur concept explanations.
* **Muted Caption Text (`--text-light: #71717A`)**: Meta info, timestamps aur tags.

### 2.3. Single Muted Accent:
* **Refined Muted Blue (`--accent: #2563EB`)**: Focus outlines, live active states, keyboard accessibility rings aur subtle interactive cues.
* **Accent Soft Tint (`--accent-soft: #EFF4FF`)**: Light indicator background.

---

## 3. 🔤 Typography & Font Hierarchy (Likhawat Ka Style)

Padhai ke app me fonts sabse critical element hote hain taaki complex mathematical formulas, physics equations aur programming code bina kisi confusion ke padhe ja sakein:

* **Font Family**:
  ```css
  font-family: Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif;
  ```
  `Inter` font digital screens ke liye duniya ka gold standard mana jata hai. Iska tall x-height aur clear character distinction (jaise number `0` aur letter `O`, ya number `1` aur letter `l`) student ko kabhi confuse nahi hone deta.

* **Typeface Scale**:
  - **Page Main Headings**: 24px se 28px, Bold (Font Weight: 800) — jaise: *"Welcome Back, Student!"*.
  - **Section Titles**: 17px se 20px, Semi-Bold (Font Weight: 700) — jaise: *"Alpha AI Chat"*, *"Today's Goals"*.
  - **Body Content**: 15px, Regular (Font Weight: 400 se 500) aur Line-Height: 1.5 — yeh AI ke lambe concept answers ko aasaani se read karne layak banata hai.
  - **Captions Aur Badges**: 11px se 13px, Medium (Font Weight: 600) — subject tags aur deadline indicators ke liye.

---

## 4. 📐 Layout, Spacing & Elevation System

* **Sidebar Navigation (280px Fixed Width)**:
  Left side me ek clean 280px ka drawer hai jisme Alpha AI ka logo aur saare section icons vertically aligned hain (Dashboard, Assistant, YouTube Analyzer, Subjects, Assignments, Progress). Sabhi icons professional stroke SVGs me render hote hain bina dated emojis ke, aur active page par blue indicator highlight rehta hai.
* **Corner Radius & Smooth Rounded Architecture**:
  - Unified Rounded Box Hierarchy: Sabhi UI containers, cards, widgets, panels, modal dialogs, buttons, search bars, text inputs aur badges smooth rounded curves par aligned hain:
    - Containers & Cards (`--radius-lg: 16px`, `--radius-xl: 18px`): Cards, panels, modal windows, quick action cards, workspace interactive banner, assignment feed cards, academic document reader aur flashcards.
    - Pill Controls & Badges (`--radius-pill: 999px`): Action buttons, primary/secondary buttons, filter pills, quick action tags, subject chips, status badges aur progress tracks.
    - Form Elements (`--radius-sm: 8px` / 10px): Inputs, textareas, selects, search boxes aur composer wrapper.
    - Icons & Marks (`--radius-md: 12px`): Stat icon boxes, logo badge, tool icons aur small avatars.
    - Circular Controls (`50%`): Dialog close buttons, icon buttons aur status indicators.
* **Layered Drop Shadows**:
  - Small Shadow (`--shadow-sm`): Resting card par halka sa lift deta hai (`0 1px 2px rgba(0, 0, 0, 0.04)`).
  - Medium Shadow (`--shadow-md`): Card par hover karne par card subtle lift leta hai (`0 4px 12px rgba(0, 0, 0, 0.05)`).
  - Large Shadow (`--shadow-lg`): Modal dialogs aur popups ke liye deep neutral shadow (`0 12px 28px rgba(0, 0, 0, 0.08)`).

---

## 5. 🧩 Component Design Details

* **Assistant Chat Bubbles**:
  - Student Message (Right-aligned): Solid charcoal background (`#18181B`) aur crisp white text ke sath right side me align hota hai with rounded chat bubble corners (`16px 16px 4px 16px`).
  - Assistant Message (Left-aligned): Pure white background card with light neutral border (`#E4E4E7`), rounded bubble corners (`16px 16px 16px 4px`), jisme formatted markdown, bullet points aur syntax-highlighted code blocks hote hain.
  - Live Blinking Cursor: Jab Assistant answer stream kar raha hota hai, toh ek vertical blue line `|` typewriter ki tarah blink karti rehti hai, jisse student ko pata chalta hai ki AI live soch raha hai aur likh raha hai.
* **Active Recall Flashcard Studio (3D Flip Card)**:
  - Hardware-Accelerated 3D Flipping: CSS `perspective: 1000px` aur `transform: rotateY(180deg)` ke sath interactive card stage.
  - Front Face: Clean academic styling with subject tag, concept prompt/topic, and click-to-flip cue.
  - Back Face: High-contrast emerald-tinted surface with structured bullet points and dashed memory anchor (mnemonic) box.
  - Stage Controls: Prev/Next buttons, Flip trigger, Mastered toggle badge (`✓ Mastered`), and auto-generate tool.
* **YouTube Video Analyzer UI System**:
  - Professional Stroke SVGs: Lecture samples (Neural nets, Atom, Chemistry flask, Calculus, DNA) aur formality headers completely stroke SVGs se powered hain.
  - Compact Subject & Content Pills: Smooth interactive selection states with soft rose accents (`#E11D48`, `#FFF1F2`).
  - In-place AI Doubt Bar: Integrated doubt resolver with real-time feedback.
* **Dashboard Quick Actions Ribbon**:
  - Horizontal scrollable ribbon with fixed 280px uniform cards and smooth left/right arrow navigation.
  - Integrated Study Timetable Creator banner aur Study Flashcard Creator banner.
  - Daily Goals section cleanly removed from dashboard to eliminate visual clutter.

---

## 6. 📱 Responsive Layout & Micro-Interactions

* **Smooth Hover Effects**:
  Buttons aur cards par mouse le jane par wo 2 pixel upar uth te hain (`transform: translateY(-2px)`) aur unki shadow soft expand hoti hai, jisse tactile feel milta hai.
* **Screen Breakpoints Adaptability**:
  - Desktop Screens (> 1024px): Full 2-column view jisme open 280px sidebar, expansive dashboard aur horizontal quick actions ribbon rehta hai.
  - Tablet Screens (768px se 1023px): Sidebar compact mode me chala jata hai aur icons primary ho jate hain.
  - Mobile Screens (< 768px): Sidebar completely hide ho jata hai aur top bar par ☰ hamburger menu aa jata hai. Chat box aur flashcard studio 100% full-width le lete hain taaki mobile par learning comfortable rahe.

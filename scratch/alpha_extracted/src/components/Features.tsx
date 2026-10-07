import { Icon, Reveal } from "./ui";

const features = [
  { icon: Icon.Chat, title: "AI Tutor", desc: "Ask questions and get simple, personalized explanations from the AI assistant." },
  { icon: Icon.Calendar, title: "AI Study Planner", desc: "Create structured study plans based on subjects, goals, and available study time." },
  { icon: Icon.Target, title: "Daily Goals", desc: "Set and manage daily academic goals so every day moves you forward." },
  { icon: Icon.Quiz, title: "Practice Quizzes", desc: "Generate practice quizzes to test your knowledge and find weak spots early." },
  { icon: Icon.Chart, title: "Progress Tracking", desc: "Track your learning progress and academic activities over time." },
  { icon: Icon.Folder, title: "Subject Management", desc: "Organize your subjects and keep study material structured in one place." },
  { icon: Icon.Spark, title: "AI Academic Assistant", desc: "Get help with assignments, concepts, programming, and academic questions." },
  { icon: Icon.Focus, title: "Focus Mode", desc: "Use focused study sessions to improve productivity and reduce distractions." },
];

export default function Features() {
  return (
    <section id="features" className="section" aria-labelledby="features-title">
      <div className="container">
        <div className="section-head">
          <Reveal>
            <span className="eyebrow">Features</span>
          </Reveal>
          <Reveal delay={60}>
            <h2 id="features-title">Everything You Need to Study Smarter</h2>
          </Reveal>
          <Reveal delay={120}>
            <p>One workspace that combines an AI tutor, planning, practice and progress — so you can stop juggling apps.</p>
          </Reveal>
        </div>

        <ul className="features-grid">
          {features.map((f, i) => (
            <Reveal as="li" key={f.title} delay={(i % 4) * 70}>
              <article className="card card-hover feature" style={{ height: "100%" }}>
                <span className="icon-box">
                  <f.icon />
                </span>
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
              </article>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

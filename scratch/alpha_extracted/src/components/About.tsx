import { Icon, Reveal } from "./ui";

const pillars = [
  { icon: Icon.Layers, title: "All-in-one workspace", desc: "Tutor, planner, goals, quizzes and progress live together — no tab juggling." },
  { icon: Icon.Spark, title: "Genuinely personalized", desc: "Explanations, plans and recommendations adapt to your subjects and pace." },
  { icon: Icon.Shield, title: "Student-first by design", desc: "Simple, calm, and distraction-free, so the focus stays on learning." },
];

export default function About() {
  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <div className="container about-grid">
        <div className="about-copy">
          <Reveal>
            <span className="eyebrow">About</span>
          </Reveal>
          <Reveal delay={60}>
            <h2 id="about-title" className="font-display" style={{ fontWeight: 600, fontSize: "clamp(30px, 4vw, 44px)", marginTop: 18 }}>
              About AI Student Assistant
            </h2>
          </Reveal>
          <Reveal delay={120}>
            <p>
              AI Student Assistant is an intelligent learning platform designed to help students manage their academic
              journey. From understanding difficult topics to planning study sessions and tracking progress, the
              platform brings useful AI-powered tools together in one simple workspace.
            </p>
          </Reveal>
          <Reveal delay={180}>
            <p>
              Instead of switching between a chatbot, a calendar, a to-do list and a notes app, students get one
              connected place where every tool understands their subjects, goals and schedule.
            </p>
          </Reveal>
        </div>

        <div className="about-pillars">
          {pillars.map((p, i) => (
            <Reveal key={p.title} delay={i * 100}>
              <div className="card card-hover pillar">
                <span className="icon-box">
                  <p.icon />
                </span>
                <div>
                  <strong>{p.title}</strong>
                  <p>{p.desc}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

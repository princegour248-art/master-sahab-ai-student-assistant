import { Icon, Reveal } from "./ui";

const stats = [
  { icon: Icon.Spark, value: "AI-Powered", label: "Learning built on modern language models" },
  { icon: Icon.Layers, value: "8+ Study Tools", label: "Tutor, planner, goals, quizzes and more" },
  { icon: Icon.User, value: "Personalized", label: "Assistance tailored to your subjects" },
  { icon: Icon.Globe, value: "Available 24/7", label: "Study help anytime, on any device" },
];

export default function Stats() {
  return (
    <section className="stats" aria-label="Platform highlights">
      <div className="container">
        <ul className="stats-grid">
          {stats.map((s, i) => (
            <Reveal as="li" key={s.value} delay={i * 80}>
              <div className="stat">
                <span className="icon-box">
                  <s.icon />
                </span>
                <strong>{s.value}</strong>
                <span>{s.label}</span>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

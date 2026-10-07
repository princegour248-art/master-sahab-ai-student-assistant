import { Reveal } from "./ui";

const steps = [
  { n: "01", title: "Create Your Account", desc: "Sign up and create your student profile in under a minute." },
  { n: "02", title: "Set Your Goals", desc: "Tell the assistant what you want to learn or achieve this term." },
  { n: "03", title: "Learn With AI", desc: "Ask questions, generate study plans, practice quizzes, and get personalized assistance." },
  { n: "04", title: "Track Your Progress", desc: "Monitor your learning activities and improve consistently." },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="section how" aria-labelledby="how-title">
      <div className="container">
        <div className="section-head">
          <Reveal>
            <span className="eyebrow">How it works</span>
          </Reveal>
          <Reveal delay={60}>
            <h2 id="how-title">How AI Student Assistant Works</h2>
          </Reveal>
          <Reveal delay={120}>
            <p>From sign-up to steady progress in four simple steps.</p>
          </Reveal>
        </div>

        <ol className="steps">
          {steps.map((s, i) => (
            <Reveal as="li" key={s.n} delay={i * 110} className="step">
              <div className="step-num" aria-hidden="true">
                {s.n}
              </div>
              <h3>
                <span className="sr-only">Step {s.n}: </span>
                {s.title}
              </h3>
              <p>{s.desc}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

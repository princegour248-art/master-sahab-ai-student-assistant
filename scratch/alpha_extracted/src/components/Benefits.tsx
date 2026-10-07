import { Icon, Reveal } from "./ui";

const benefits = [
  { icon: Icon.Clock, text: "Save study time" },
  { icon: Icon.Bulb, text: "Understand difficult concepts" },
  { icon: Icon.Layers, text: "Stay organized" },
  { icon: Icon.Repeat, text: "Build consistent study habits" },
  { icon: Icon.Quiz, text: "Prepare for exams" },
  { icon: Icon.Chart, text: "Track academic progress" },
  { icon: Icon.Spark, text: "Get personalized AI assistance" },
];

export default function Benefits() {
  return (
    <section id="benefits" className="section benefits" aria-labelledby="benefits-title">
      <div className="container benefits-grid">
        <div className="benefits-copy">
          <div className="section-head left" style={{ marginBottom: 0 }}>
            <Reveal>
              <span className="eyebrow">Benefits</span>
            </Reveal>
            <Reveal delay={60}>
              <h2 id="benefits-title">Built for Students, Designed for Simplicity</h2>
            </Reveal>
            <Reveal delay={120}>
              <p>
                No complicated setup, no clutter. Every tool exists to help you learn better and worry less about
                keeping track of everything.
              </p>
            </Reveal>
          </div>
        </div>
        <ul className="benefit-list">
          {benefits.map((b, i) => (
            <Reveal as="li" key={b.text} delay={i * 60}>
              <div className="card card-hover benefit">
                <span className="icon-box">
                  <b.icon />
                </span>
                {b.text}
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

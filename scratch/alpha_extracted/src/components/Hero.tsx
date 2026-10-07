import { Icon } from "./ui";
import type { AuthMode } from "./AuthModal";

function ProgressRing({ value }: { value: number }) {
  const r = 22;
  const c = 2 * Math.PI * r;
  return (
    <svg viewBox="0 0 56 56" aria-hidden="true">
      <circle cx="28" cy="28" r={r} fill="none" stroke="#eeeeee" strokeWidth="6" />
      <circle
        cx="28"
        cy="28"
        r={r}
        fill="none"
        stroke="#8B9A6E"
        strokeWidth="6"
        strokeLinecap="round"
        strokeDasharray={c}
        strokeDashoffset={c * (1 - value / 100)}
        transform="rotate(-90 28 28)"
      />
    </svg>
  );
}

export default function Hero({ onAuth }: { onAuth: (m: AuthMode) => void }) {
  return (
    <section id="home" className="hero" aria-labelledby="hero-title">
      <div className="container hero-grid">
        <div>
          <span className="eyebrow fade-up">AI-powered learning workspace</span>
          <h1 id="hero-title" className="fade-up" style={{ animationDelay: "80ms", marginTop: 20 }}>
            Your Personal AI Assistant for <em>Smarter Learning</em>
          </h1>
          <p className="hero-sub fade-up" style={{ animationDelay: "160ms" }}>
            Study smarter, stay organized, and achieve your academic goals with an AI-powered student assistant
            built for modern learners.
          </p>
          <div className="hero-cta fade-up" style={{ animationDelay: "240ms" }}>
            <button type="button" className="btn btn-primary btn-lg" onClick={() => onAuth("signup")}>
              Get Started Free <Icon.Arrow />
            </button>
            <a href="#features" className="btn btn-secondary btn-lg">
              Explore Features
            </a>
          </div>
          <ul className="hero-trust fade-up" style={{ animationDelay: "320ms" }} aria-label="Highlights">
            <li>AI-Powered</li>
            <li>Student-Focused</li>
            <li>Easy to Use</li>
          </ul>
        </div>

        {/* Dashboard mockup */}
        <div className="mock" aria-label="Preview of the AI Student Assistant dashboard" role="img">
          <div className="mock-window">
            <div className="mock-bar">
              <i /> <i /> <i />
              <span className="mock-url">app.aistudentassistant.com/dashboard</span>
            </div>
            <div className="mock-body">
              <div className="mock-panel">
                <div className="mock-title">
                  <span>AI Tutor</span>
                  <span style={{ color: "#8B9A6E" }}>● Online</span>
                </div>
                <div className="chat-msg user">Can you explain Big-O notation simply?</div>
                <div className="chat-msg ai">
                  Sure! Big-O describes how an algorithm's time grows as input grows. For example, looping through a
                  list once is O(n) — twice the data, twice the work.
                </div>
                <div className="chat-msg user">Give me a quick quiz on it</div>
                <div className="chat-msg ai">Great idea — generating 5 questions on complexity analysis…</div>
                <div className="chat-input">
                  <span>Ask anything about your subjects…</span>
                  <b>
                    <Icon.Send />
                  </b>
                </div>
              </div>

              <div style={{ display: "grid", gap: 14 }}>
                <div className="mock-panel">
                  <div className="mock-title">
                    <span>Today's Goals</span>
                    <span>2/4</span>
                  </div>
                  <div className="goal done">
                    <i>
                      <Icon.Check />
                    </i>
                    <span>Review DSA notes</span>
                  </div>
                  <div className="goal done">
                    <i>
                      <Icon.Check />
                    </i>
                    <span>Finish Calculus set 3</span>
                  </div>
                  <div className="goal">
                    <i />
                    <span>Practice quiz · Databases</span>
                  </div>
                  <div className="goal">
                    <i />
                    <span>25-min focus session</span>
                  </div>
                </div>

                <div className="mock-panel">
                  <div className="mock-title">
                    <span>Weekly Progress</span>
                  </div>
                  <div className="ring">
                    <ProgressRing value={68} />
                    <div>
                      <div className="ring-val">68%</div>
                      <div className="ring-sub">12.5 study hours · 4 quizzes</div>
                    </div>
                  </div>
                </div>

                <div className="mock-panel">
                  <div className="mock-title">
                    <span>Subjects</span>
                  </div>
                  <div className="subj">
                    {[
                      ["Data Structures", 82],
                      ["Calculus II", 64],
                      ["Databases", 45],
                    ].map(([n, v]) => (
                      <div className="subj-row" key={n as string}>
                        <span>{n}</span>
                        <span className="bar">
                          <b style={{ width: `${v}%` }} />
                        </span>
                        <em>{v}%</em>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="float-card float-tl">
            <span className="icon-box">
              <Icon.Bulb />
            </span>
            <div>
              <strong>Study recommendation</strong>
              <small>Revise Databases before Friday's quiz</small>
            </div>
          </div>
          <div className="float-card float-br">
            <span className="icon-box">
              <Icon.Trophy />
            </span>
            <div>
              <strong>7-day streak</strong>
              <small>Consistency is paying off</small>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

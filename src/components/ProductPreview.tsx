import { Icon, LogoMark, Reveal } from "./ui";

const side = [
  { icon: Icon.Grid, label: "Dashboard", active: true },
  { icon: Icon.Chat, label: "AI Chat" },
  { icon: Icon.Folder, label: "Subjects" },
  { icon: Icon.Target, label: "Daily Goals" },
  { icon: Icon.Calendar, label: "Study Planner" },
  { icon: Icon.Quiz, label: "Quizzes" },
  { icon: Icon.Chart, label: "Progress" },
  { icon: Icon.Focus, label: "Focus Mode" },
];

const notes = [
  { icon: Icon.Grid, title: "Dashboard", desc: "A clear overview of goals, streaks, subjects and what to study next." },
  { icon: Icon.Chat, title: "AI Chat", desc: "Ask the tutor anything — concepts, assignments, code — and get clear answers." },
  { icon: Icon.Calendar, title: "Study Planner", desc: "AI-generated sessions that fit your timetable and exam dates." },
  { icon: Icon.Quiz, title: "Quizzes & Progress", desc: "Practice, see results instantly, and watch your mastery grow per subject." },
];

export default function ProductPreview() {
  return (
    <section id="product" className="section" aria-labelledby="preview-title">
      <div className="container">
        <div className="section-head">
          <Reveal>
            <span className="eyebrow">Product preview</span>
          </Reveal>
          <Reveal delay={60}>
            <h2 id="preview-title">One Place for Your Entire Study Journey</h2>
          </Reveal>
          <Reveal delay={120}>
            <p>This is what you'll see after logging in — every tool connected, nothing scattered.</p>
          </Reveal>
        </div>

        <div className="preview-layout">
          <Reveal>
            <div className="mock-window" role="img" aria-label="AI Student Assistant application dashboard with sidebar, KPIs, AI chat, study planner and quiz panels">
              <div className="app-shell">
                <aside className="app-side">
                  <div className="brand">
                    <LogoMark />
                    <span>AI Student Assistant</span>
                  </div>
                  {side.map((s) => (
                    <div key={s.label} className={`side-item ${s.active ? "active" : ""}`}>
                      <s.icon />
                      {s.label}
                    </div>
                  ))}
                </aside>

                <div className="app-main">
                  <div className="app-head">
                    <div>
                      <h4>Good morning, Alex</h4>
                      <small>Tuesday · 3 goals left · Databases quiz on Friday</small>
                    </div>
                    <span className="avatar" aria-hidden="true">
                      A
                    </span>
                  </div>

                  <div className="kpis">
                    {[
                      ["Study time", "12.5h"],
                      ["Goals done", "18/24"],
                      ["Quiz avg.", "84%"],
                      ["Streak", "7 days"],
                    ].map(([k, v]) => (
                      <div className="kpi" key={k}>
                        <small>{k}</small>
                        <strong>{v}</strong>
                      </div>
                    ))}
                  </div>

                  <div className="app-grid">
                    <div style={{ display: "grid", gap: 12 }}>
                      <div className="mock-panel">
                        <div className="mock-title">
                          <span>AI Chat</span>
                          <span>Data Structures</span>
                        </div>
                        <div className="chat-msg user">What's the difference between a stack and a queue?</div>
                        <div className="chat-msg ai">
                          A stack is LIFO — the last item added is removed first (like a pile of plates). A queue is FIFO —
                          the first item added leaves first (like a line at a café).
                        </div>
                        <div className="chat-input">
                          <span>Follow up…</span>
                          <b>
                            <Icon.Send />
                          </b>
                        </div>
                      </div>

                      <div className="mock-panel">
                        <div className="mock-title">
                          <span>Study Planner · Today</span>
                          <span>3 sessions</span>
                        </div>
                        <div className="planner-row">
                          <time>09:00</time> Calculus II — Integration by parts <span className="pill">45 min</span>
                        </div>
                        <div className="planner-row">
                          <time>14:00</time> Databases — Normalization recap <span className="pill">30 min</span>
                        </div>
                        <div className="planner-row">
                          <time>19:30</time> DSA — Practice quiz <span className="pill">20 min</span>
                        </div>
                      </div>
                    </div>

                    <div style={{ display: "grid", gap: 12 }}>
                      <div className="mock-panel">
                        <div className="mock-title">
                          <span>Daily Goals</span>
                          <span>1/4</span>
                        </div>
                        <div className="goal done">
                          <i>
                            <Icon.Check />
                          </i>
                          <span>Read chapter 6</span>
                        </div>
                        <div className="goal">
                          <i />
                          <span>Solve 10 SQL exercises</span>
                        </div>
                        <div className="goal">
                          <i />
                          <span>Summarize lecture notes</span>
                        </div>
                        <div className="goal">
                          <i />
                          <span>Focus session · 25 min</span>
                        </div>
                      </div>

                      <div className="mock-panel">
                        <div className="mock-title">
                          <span>Quick Quiz</span>
                          <span>Q 3/5</span>
                        </div>
                        <p style={{ fontSize: 12.5, fontWeight: 600 }}>Which normal form removes transitive dependencies?</p>
                        <div className="quiz-opt">
                          <i /> 1NF
                        </div>
                        <div className="quiz-opt">
                          <i /> 2NF
                        </div>
                        <div className="quiz-opt correct">
                          <i /> 3NF
                        </div>
                      </div>

                      <div className="mock-panel">
                        <div className="mock-title">
                          <span>Progress</span>
                        </div>
                        <div className="subj">
                          {[
                            ["Data Structures", 82],
                            ["Calculus II", 64],
                            ["Databases", 45],
                            ["Statistics", 71],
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
              </div>
            </div>
          </Reveal>

          <div className="preview-notes">
            {notes.map((n, i) => (
              <Reveal key={n.title} delay={i * 90}>
                <div className="card note">
                  <span className="icon-box">
                    <n.icon />
                  </span>
                  <div>
                    <strong>{n.title}</strong>
                    <p>{n.desc}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

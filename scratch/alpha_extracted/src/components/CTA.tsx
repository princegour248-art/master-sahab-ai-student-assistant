import { Icon, Reveal } from "./ui";
import type { AuthMode } from "./AuthModal";

export default function CTA({ onAuth }: { onAuth: (m: AuthMode) => void }) {
  return (
    <section id="contact" className="section" aria-labelledby="cta-title">
      <div className="container">
        <Reveal>
          <div className="cta-box">
            <h2 id="cta-title">Ready to Study Smarter?</h2>
            <p>
              Start using AI-powered tools designed to make your learning journey easier, more organized, and more
              productive.
            </p>
            <div className="hero-cta" style={{ marginTop: 30 }}>
              <button type="button" className="btn btn-primary btn-lg" onClick={() => onAuth("signup")}>
                Get Started Free <Icon.Arrow />
              </button>
              <button type="button" className="btn btn-secondary btn-lg" onClick={() => onAuth("login")}>
                Login
              </button>
            </div>
            <p style={{ fontSize: 13.5, color: "var(--ink-3)", marginTop: 18 }}>
              Questions? Email us at <a className="link" href="mailto:hello@aistudentassistant.app">hello@aistudentassistant.app</a>
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

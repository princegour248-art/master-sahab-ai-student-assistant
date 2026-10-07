import { Brand } from "./ui";
import type { AuthMode } from "./AuthModal";

export default function Footer({ onAuth }: { onAuth: (m: AuthMode) => void }) {
  return (
    <footer className="footer" role="contentinfo">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Brand />
            <p>Your personal AI-powered learning companion.</p>
          </div>
          <nav aria-label="Footer – product">
            <h4>Product</h4>
            <ul>
              <li><a href="#home">Home</a></li>
              <li><a href="#features">Features</a></li>
              <li><a href="#about">About</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </nav>
          <nav aria-label="Footer – account">
            <h4>Account</h4>
            <ul>
              <li><button type="button" onClick={() => onAuth("login")}>Login</button></li>
              <li><button type="button" onClick={() => onAuth("signup")}>Sign Up</button></li>
            </ul>
          </nav>
          <nav aria-label="Footer – legal">
            <h4>Legal</h4>
            <ul>
              <li><a href="#privacy">Privacy Policy</a></li>
              <li><a href="#terms">Terms of Service</a></li>
            </ul>
          </nav>
        </div>
        <div className="footer-bottom">
          <span>© 2026 AI Student Assistant. All rights reserved.</span>
          <span>Made for students, by students.</span>
        </div>
      </div>
    </footer>
  );
}

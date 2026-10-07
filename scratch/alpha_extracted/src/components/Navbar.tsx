import { useEffect, useState } from "react";
import { Brand } from "./ui";
import type { AuthMode } from "./AuthModal";

const links = [
  { href: "#home", label: "Home" },
  { href: "#features", label: "Features" },
  { href: "#how-it-works", label: "How It Works" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar({ onAuth }: { onAuth: (m: AuthMode) => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onResize = () => window.innerWidth > 860 && setOpen(false);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const go = (m: AuthMode) => {
    setOpen(false);
    onAuth(m);
  };

  return (
    <header className={`nav ${scrolled ? "scrolled" : ""} ${open ? "menu-open" : ""}`}>
      <div className="container nav-inner">
        <Brand />
        <nav aria-label="Primary" className="nav-links">
          {links.map((l) => (
            <a key={l.href} href={l.href}>
              {l.label}
            </a>
          ))}
        </nav>
        <div className="nav-actions">
          <button type="button" className="btn btn-ghost" onClick={() => go("login")}>
            Login
          </button>
          <button type="button" className="btn btn-primary" onClick={() => go("signup")}>
            Sign Up
          </button>
          <button
            type="button"
            className="nav-toggle"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>

      <div id="mobile-nav" className={`nav-mobile ${open ? "open" : ""}`} aria-hidden={!open}>
        <nav aria-label="Mobile">
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)} tabIndex={open ? 0 : -1}>
              {l.label}
            </a>
          ))}
        </nav>
        <div className="mobile-actions">
          <button type="button" className="btn btn-secondary" onClick={() => go("login")} tabIndex={open ? 0 : -1}>
            Login
          </button>
          <button type="button" className="btn btn-primary" onClick={() => go("signup")} tabIndex={open ? 0 : -1}>
            Sign Up
          </button>
        </div>
      </div>
    </header>
  );
}

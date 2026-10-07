import { useCallback, useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Features from "./components/Features";
import HowItWorks from "./components/HowItWorks";
import ProductPreview from "./components/ProductPreview";
import Benefits from "./components/Benefits";
import About from "./components/About";
import Stats from "./components/Stats";
import CTA from "./components/CTA";
import Footer from "./components/Footer";
import AuthModal, { type AuthMode } from "./components/AuthModal";
import { useReveal } from "./hooks/useReveal";

export default function App() {
  const [auth, setAuth] = useState<AuthMode | null>(null);
  useReveal();

  const openAuth = useCallback((m: AuthMode) => setAuth(m), []);
  const closeAuth = useCallback(() => setAuth(null), []);

  // Allow deep links like /#login or /#signup (useful from the existing app).
  useEffect(() => {
    const check = () => {
      const h = window.location.hash.replace("#", "");
      if (h === "login" || h === "signup") setAuth(h);
    };
    check();
    window.addEventListener("hashchange", check);
    return () => window.removeEventListener("hashchange", check);
  }, []);

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to main content
      </a>
      <Navbar onAuth={openAuth} />
      <main id="main">
        <Hero onAuth={openAuth} />
        <Features />
        <HowItWorks />
        <ProductPreview />
        <Benefits />
        <About />
        <Stats />
        <CTA onAuth={openAuth} />
      </main>
      <Footer onAuth={openAuth} />
      {auth && <AuthModal mode={auth} onModeChange={setAuth} onClose={closeAuth} />}
    </>
  );
}

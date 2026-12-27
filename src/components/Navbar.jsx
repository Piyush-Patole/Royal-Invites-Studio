import React, { useEffect, useState } from "react";
import { STUDIO, waUrl } from "../data/studio";

export default function Navbar() {
  const [progress, setProgress] = useState(0);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      setProgress(Math.min(1, Math.max(0, window.scrollY / max)));
      setScrolled(window.scrollY > 24);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <div
        className="scroll-line"
        style={{ transform: `scaleX(${progress})` }}
        aria-hidden="true"
      />
      <header className={`nav ${scrolled ? "nav-solid" : ""}`}>
        <div className="wrap nav-in">
          <a className="brand" href="#top">
            <span className="brand-mark">{STUDIO.name[0]}</span>
            <span className="brand-name">{STUDIO.name}</span>
          </a>
          <nav className="nav-links" aria-label="Main navigation">
            <a href="#occasions">Occasions</a>
            <a href="#showcase">Live Sample</a>
            <a href="#builder">Quote Builder</a>
            <a href="#pricing">Packages</a>
            <a href="#faq">FAQ</a>
          </nav>
          <a
            className="btn btn-gold btn-sm"
            href={waUrl(STUDIO.whatsappIntro)}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="cta-full">Enquire on WhatsApp</span>
            <span className="cta-short">WhatsApp</span>
          </a>
        </div>
      </header>
    </>
  );
}

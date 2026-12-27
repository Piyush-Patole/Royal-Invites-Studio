import React from "react";
import { STUDIO, waUrl } from "../data/studio";
import { WaIcon } from "./Icons";

export default function Hero({ activeTheme, onThemeChange }) {
  return (
    <section className="hero">
      <div className="hero-bg">
        <img
          src={`${import.meta.env.BASE_URL}assets/hero.jpg`}
          alt="Royal Indian digital invitation stationery with marigold blossoms and brass diyas"
        />
      </div>
      <div className="wrap">
        <div className="hero-inner">
          <span className="eyebrow">✦ Bespoke Digital Invitations</span>
          <h1>
            <span className="script">Graceful Invites</span>
            for every unforgettable celebration
          </h1>
          <p>
            Replace ordinary PDFs with royal, scroll-driven invitation websites
            complete with interactive mini-games, live maps, countdowns, and a
            shower of blessings — made to shine on every phone.
          </p>
          <div className="hero-cta">
            <a
              className="btn btn-gold"
              href={waUrl(STUDIO.whatsappIntro)}
              target="_blank"
              rel="noopener noreferrer"
            >
              <WaIcon />
              Start Your Invite
            </a>
            <a className="btn btn-ghost" href="#showcase">
              Explore Live Sample &darr;
            </a>
          </div>
          <div className="swatch-row" role="group" aria-label="Preview studio color themes">
            <span className="swatch-label">Mood</span>
            {STUDIO.themes.map((t) => (
              <button
                key={t.id}
                type="button"
                className={`swatch ${activeTheme === t.id ? "active" : ""}`}
                onClick={() => onThemeChange(t)}
              >
                <i style={{ background: t.swatch }} />
                {t.label}
              </button>
            ))}
          </div>
          <div className="hero-stats">
            <div>
              <b>48 hrs</b>Typical delivery
            </div>
            <div>
              <b>100%</b>Mobile-first &amp; smooth
            </div>
            <div>
              <b>1 link</b>Easy WhatsApp sharing
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

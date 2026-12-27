import React, { useEffect, useState } from "react";
import { STUDIO, waUrl } from "./data/studio";
import AmbientDust from "./components/AmbientDust";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Showcase from "./components/Showcase";
import QuoteBuilder from "./components/QuoteBuilder";
import FaqAccordion from "./components/FaqAccordion";
import { CheckIcon, Icon, Orn, TelIcon, WaIcon } from "./components/Icons";

export default function App() {
  const [activeTheme, setActiveTheme] = useState(STUDIO.themes[0].id);

  const applyTheme = (t) => {
    setActiveTheme(t.id);
    const root = document.documentElement.style;
    root.setProperty("--bg", t.bg);
    root.setProperty("--surface", t.surface);
    root.setProperty("--surface-2", t.surface2);
    root.setProperty("--rani", t.rani);
    document.body.style.background = t.body;
  };

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add("in");
            io.unobserve(en.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    document.querySelectorAll(".rv").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <>
      <AmbientDust />
      <Navbar />

      <main id="top">
        <Hero activeTheme={activeTheme} onThemeChange={applyTheme} />

        {/* Occasions */}
        <section id="occasions">
          <div className="wrap">
            <div className="sec-head rv">
              <div className="sec-kicker">Every Milestone</div>
              <h2>Occasions We Craft For</h2>
              <Orn />
              <p>
                From grand royal weddings to intimate family gatherings, every
                invitation is custom-designed to match your theme and culture.
              </p>
            </div>
            <div className="grid-3">
              {STUDIO.occasions.map((o) => (
                <article key={o.title} className="card rv">
                  <div className="card-ic">
                    <Icon name={o.icon} />
                  </div>
                  <h3>{o.title}</h3>
                  <p>{o.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <Showcase />

        {/* Features */}
        <section id="features">
          <div className="wrap">
            <div className="sec-head rv">
              <div className="sec-kicker">What Makes It Special</div>
              <h2>Interactive Details Guests Remember</h2>
              <Orn />
              <p>
                Thoughtful touches that turn a simple invitation into an
                experience your guests love opening and sharing.
              </p>
            </div>
            <div className="feat-grid">
              {STUDIO.features.map((f) => (
                <div key={f.title} className="feat rv">
                  <Icon name={f.icon} />
                  <div>
                    <h3>{f.title}</h3>
                    <p>{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <QuoteBuilder />

        {/* Pricing */}
        <section id="pricing">
          <div className="wrap">
            <div className="sec-head rv">
              <div className="sec-kicker">Transparent Pricing</div>
              <h2>Packages for Every Celebration</h2>
              <Orn />
              <p>
                One-time pricing with hosting included. Custom add-ons, bilingual
                text, and rush delivery are available on request.
              </p>
            </div>
            <div className="price-grid">
              {STUDIO.packages.map((p) => (
                <article key={p.id} className={`plan rv ${p.popular ? "pop" : ""}`}>
                  {p.popular && <div className="pop-badge">Most Popular</div>}
                  <h3>{p.name}</h3>
                  <p className="plan-sub">{p.sub}</p>
                  <div className="price">
                    {p.price} <small>/ {p.unit}</small>
                  </div>
                  <ul>
                    {p.items.map((item) => (
                      <li key={item}>
                        <CheckIcon />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <a
                    className={`btn ${p.popular ? "btn-gold" : "btn-ghost"}`}
                    href={waUrl(
                      `Hi Piyush! I'm interested in the ${p.name} package (${p.price}) from ${STUDIO.name}.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <WaIcon />
                    {p.cta}
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section id="process" className="showcase">
          <div className="wrap">
            <div className="sec-head rv">
              <div className="sec-kicker">Simple &amp; Stress-Free</div>
              <h2>How It Works</h2>
              <Orn />
            </div>
            <div className="steps">
              <div className="step rv">
                <div className="step-num">1</div>
                <h3>Share Your Details</h3>
                <p>
                  Message us your event dates, venues, family names, preferred
                  colors, and any special moments on WhatsApp.
                </p>
              </div>
              <div className="step rv">
                <div className="step-num">2</div>
                <h3>We Craft &amp; Refine</h3>
                <p>
                  We design your custom invitation with artwork, animations, and
                  games — and polish every detail with your feedback.
                </p>
              </div>
              <div className="step rv">
                <div className="step-num">3</div>
                <h3>Go Live &amp; Share</h3>
                <p>
                  Receive a single fast, mobile-ready link (with rich WhatsApp
                  preview) ready to share with family and friends.
                </p>
              </div>
            </div>
          </div>
        </section>

        <FaqAccordion />

        {/* Closing CTA */}
        <section id="contact">
          <div className="wrap">
            <div className="cta-box rv">
              <span className="sec-kicker">Let&rsquo;s Create Yours</span>
              <h2 style={{ marginTop: 10 }}>
                Ready to announce your celebration in royal style?
              </h2>
              <p>
                Send us a quick WhatsApp message with your event date and
                we&rsquo;ll share ideas, samples, and exact pricing right away.
              </p>
              <div className="hero-cta" style={{ marginTop: 0 }}>
                <a
                  className="btn btn-gold"
                  href={waUrl(STUDIO.whatsappIntro)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <WaIcon />
                  Chat on WhatsApp
                </a>
                <a className="btn btn-ghost" href={`tel:+${STUDIO.countryCode}${STUDIO.phone}`}>
                  <TelIcon />
                  Call {STUDIO.phone}
                </a>
              </div>
              <div className="promise-row">
                <span><CheckIcon />No app download needed</span>
                <span><CheckIcon />Unlimited guest sharing</span>
                <span><CheckIcon />Custom theme &amp; music ready</span>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="wrap">
          <div className="founder">{STUDIO.founder}</div>
          <div>Founder, {STUDIO.name}</div>
          <div className="foot-links">
            <a href={`tel:+${STUDIO.countryCode}${STUDIO.phone}`}>Call: {STUDIO.phone}</a>
            <a href={waUrl(STUDIO.whatsappIntro)} target="_blank" rel="noopener noreferrer">
              WhatsApp Enquiry
            </a>
            <a href="#occasions">Occasions</a>
            <a href="#builder">Quote Builder</a>
            <a href="#pricing">Packages</a>
          </div>
          <div className="foot-copy">
            &copy; {new Date().getFullYear()} {STUDIO.name}. Crafted with love for unforgettable celebrations.
          </div>
        </div>
      </footer>

      <a
        className="fab-wa"
        href={waUrl(STUDIO.whatsappIntro)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
      >
        <WaIcon />
        WhatsApp
      </a>
    </>
  );
}

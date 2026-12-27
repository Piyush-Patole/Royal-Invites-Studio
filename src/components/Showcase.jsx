import React, { useState } from "react";
import { STUDIO, waUrl } from "../data/studio";
import { CheckIcon, Orn } from "./Icons";

export default function Showcase() {
  const [selected, setSelected] = useState(STUDIO.showcaseShots[0].id);
  const current =
    STUDIO.showcaseShots.find((s) => s.id === selected) || STUDIO.showcaseShots[0];

  return (
    <section id="showcase" className="showcase">
      <div className="wrap">
        <div className="sec-head rv">
          <div className="sec-kicker">Live Portfolio</div>
          <h2>Experience Our Signature Invite</h2>
          <Orn />
          <p>
            Tap between real screens from a live wedding invitation we crafted —
            complete with games, custom royal artwork, and smooth mobile storytelling.
          </p>
        </div>

        <div className="demo rv">
          <div className="demo-viewer">
            <div className="demo-tabs" role="tablist" aria-label="Preview invite screens">
              {STUDIO.showcaseShots.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  role="tab"
                  aria-selected={selected === s.id}
                  className={`demo-tab ${selected === s.id ? "active" : ""}`}
                  onClick={() => setSelected(s.id)}
                >
                  {s.label}
                </button>
              ))}
            </div>
            <div
              className="demo-main-shot"
              style={{ aspectRatio: current.aspect }}
            >
              <img key={current.id} src={current.src} alt={current.alt} className="demo-fade" />
            </div>
            <p className="demo-caption">{current.caption}</p>
          </div>

          <div className="demo-copy">
            <span className="demo-tag">● Live Client Project</span>
            <h3>Bhupesh &amp; Deepali — Royal Haveli Wedding</h3>
            <p>
              A regal Indore wedding invitation featuring a gamified entrance,
              scroll-scrubbed palace film, custom Rajasthani miniature portraits,
              and an interactive mandap blessing shower.
            </p>
            <ul className="demo-list">
              <li><CheckIcon />&ldquo;Spot the Ring&rdquo; gamified date reveal</li>
              <li><CheckIcon />Drag-and-lift Illustrated Varmaala mini-game</li>
              <li><CheckIcon />101 Blessings interactive petal shower</li>
              <li><CheckIcon />Live countdown, multi-venue maps &amp; calendar export</li>
            </ul>
            <div className="demo-cta">
              <a
                className="btn btn-gold"
                href={STUDIO.liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Open Live Invite &#8599;
              </a>
              <a
                className="btn btn-ghost"
                href={waUrl(
                  "Hi Piyush! I loved the Bhupesh & Deepali Royal Haveli wedding invite and would like a similar style for my event."
                )}
                target="_blank"
                rel="noopener noreferrer"
              >
                Request This Style
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import React, { useState } from "react";
import { STUDIO } from "../data/studio";
import { Orn } from "./Icons";

export default function FaqAccordion() {
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <section id="faq">
      <div className="wrap">
        <div className="sec-head rv">
          <div className="sec-kicker">Good to Know</div>
          <h2>Frequently Asked Questions</h2>
          <Orn />
        </div>
        <div className="faq rv">
          {STUDIO.faqs.map((f, i) => {
            const isOpen = openIdx === i;
            return (
              <div key={f.q} className={`faq-item ${isOpen ? "open" : ""}`}>
                <button
                  type="button"
                  className="faq-q"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIdx(isOpen ? -1 : i)}
                >
                  <span>{f.q}</span>
                  <i>+</i>
                </button>
                <div className="faq-a">
                  <p>{f.a}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

import React, { useMemo, useState } from "react";
import { STUDIO, waUrl } from "../data/studio";
import { Orn, WaIcon } from "./Icons";

export default function QuoteBuilder() {
  const [occasion, setOccasion] = useState(STUDIO.occasions[0].title);
  const [pkgId, setPkgId] = useState("royal");
  const [selectedAddons, setSelectedAddons] = useState([]);

  const pkg = STUDIO.packages.find((p) => p.id === pkgId) || STUDIO.packages[1];

  const toggleAddon = (id) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const addonTotal = useMemo(
    () =>
      STUDIO.addons
        .filter((a) => selectedAddons.includes(a.id))
        .reduce((sum, a) => sum + a.price, 0),
    [selectedAddons]
  );

  const isCustom = pkg.priceNum === null;
  const total = isCustom ? null : pkg.priceNum + addonTotal;

  const chosenNames = STUDIO.addons
    .filter((a) => selectedAddons.includes(a.id))
    .map((a) => a.label);

  const message = [
    `Hi Piyush! I built a custom invite quote on ${STUDIO.name}:`,
    `• Occasion: ${occasion}`,
    `• Package: ${pkg.name} (${pkg.price})`,
    chosenNames.length ? `• Add-ons: ${chosenNames.join(", ")}` : "• Add-ons: None",
    `• Estimated Total: ${isCustom ? "Custom quote" : `₹${total.toLocaleString("en-IN")}`}`,
    `Please share the next steps!`,
  ].join("\n");

  return (
    <section id="builder" className="showcase">
      <div className="wrap">
        <div className="sec-head rv">
          <div className="sec-kicker">Instant Estimator</div>
          <h2>Build Your Custom Invite</h2>
          <Orn />
          <p>
            Mix your occasion, base package, and interactive add-ons to see an
            instant estimate and send it straight to WhatsApp.
          </p>
        </div>

        <div className="builder rv">
          <div className="builder-controls">
            <div className="b-group">
              <div className="b-label">1. Select Occasion</div>
              <div className="b-pills">
                {STUDIO.occasions.map((o) => (
                  <button
                    key={o.title}
                    type="button"
                    className={`b-pill ${occasion === o.title ? "active" : ""}`}
                    onClick={() => setOccasion(o.title)}
                  >
                    {o.title}
                  </button>
                ))}
              </div>
            </div>

            <div className="b-group">
              <div className="b-label">2. Base Package</div>
              <div className="b-pills">
                {STUDIO.packages.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    className={`b-pill ${pkgId === p.id ? "active" : ""}`}
                    onClick={() => setPkgId(p.id)}
                  >
                    {p.name} ({p.price})
                  </button>
                ))}
              </div>
            </div>

            <div className="b-group">
              <div className="b-label">3. Interactive Add-ons (Optional)</div>
              <div className="b-addons">
                {STUDIO.addons.map((a) => {
                  const on = selectedAddons.includes(a.id);
                  return (
                    <button
                      key={a.id}
                      type="button"
                      className={`b-addon ${on ? "active" : ""}`}
                      onClick={() => toggleAddon(a.id)}
                    >
                      <span>{a.label}</span>
                      <b>+₹{a.price}</b>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="builder-summary">
            <div className="b-sum-kicker">Your Estimate</div>
            <div className="b-sum-total">
              {isCustom ? "Custom Quote" : `₹${total.toLocaleString("en-IN")}`}
            </div>
            <p className="b-sum-sub">One-time price · Hosting included</p>
            <div className="b-sum-meta">
              <div>
                <span>Occasion</span>
                <strong>{occasion}</strong>
              </div>
              <div>
                <span>Package</span>
                <strong>{pkg.name}</strong>
              </div>
              <div>
                <span>Add-ons</span>
                <strong>{chosenNames.length || "None"}</strong>
              </div>
            </div>
            <a
              className="btn btn-gold"
              style={{ width: "100%" }}
              href={waUrl(message)}
              target="_blank"
              rel="noopener noreferrer"
            >
              <WaIcon />
              Send Quote on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

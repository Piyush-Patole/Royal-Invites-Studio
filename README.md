# Royal Invites Studio

**Bespoke, Interactive Digital Invitations for Unforgettable Celebrations**

🌐 **Live Website:** [https://piyush-patole.github.io/Royal-Invites-Studio/](https://piyush-patole.github.io/Royal-Invites-Studio/)  
✨ **Featured Client Showcase:** [Bhupesh & Deepali — Royal Haveli Wedding](https://piyush-patole.github.io/BhupeshWedsDeepali/)

---

## About the Studio

**Royal Invites Studio** replaces ordinary PDFs and static image invites with **royal, scroll-driven invitation websites** crafted specifically for Indian celebrations and modern families. Every invitation is designed mobile-first, loads fast in any browser (no app download required), and is shared through a single WhatsApp-friendly link with a rich preview card.

- **Founder:** Mr. Piyush Patole
- **Phone / WhatsApp:** [+91 9146871415](https://wa.me/919146871415)
- **Typical Turnaround:** 24–48 hours (Classic) · 2–4 days (Interactive Royal / Bespoke)

---

## Occasions We Craft For

| Occasion | What We Include |
| --- | --- |
| **Weddings** | Multi-event timelines (Ganesh Pooja, Haldi, Mehndi, Engagement, Sangeet, Barat, Phere, Reception), games, custom royal artwork & multi-venue maps |
| **Engagements & Roka** | Romantic date reveals, couple portraits, venue directions & instant WhatsApp RSVP |
| **Baby Showers & Naming Ceremonies** | Warm pastel or heritage traditional themes welcoming the newest blessing |
| **Housewarming (Griha Pravesh)** | Muhurat timings, family names, directions & calendar save |
| **Anniversaries** | Milestone timelines, curated memories & interactive guest blessings |
| **Milestone Birthdays & Festive Gatherings** | Vibrant custom designs for 1st, 18th, 25th, 50th birthdays & family utsavs |

---

## Signature Interactive Features

- **Scroll-Driven Cinematic Storytelling** — Scenes, typography, and royal ornaments unfold smoothly as guests swipe down.
- **Gamified Date Reveals (*Spot the Ring*)** — A full-screen vertical royal entrance where guests tap a hidden shimmering ring to unlock the wedding dates (with gentle hints and a one-tap Skip option).
- **Illustrated Varmaala Mini-Game** — Custom editorial Rajasthani bride & groom portraits with real **drag, tap/hold & gravity physics**, flying marigold-jasmine-rose garland animation, petal burst, and seamless portrait swap.
- **Shower of Blessings (*Pushpa Vrishti*)** — Interactive twilight mandap canvas where guests tap or swipe to offer **101 auspicious blessings** of tumbling marigold & rose petals and glowing lights.
- **Live Theme Mood Switcher** — Demonstrates custom palettes live (*Royal Maroon*, *Emerald Haveli*, *Udaipur Night*).
- **Practical Guest Utilities** — Live countdown timer, one-tap Google Maps directions for multiple venues, `.ics` calendar export, and direct call/WhatsApp links.
- **Bilingual & Cultural Support** — Supports English & Devanagari Hindi shlokas, custom family lineages, and bespoke gold SVG motifs.

---

## Packages & Pricing

| Package | Price | Ideal For | Highlights |
| --- | --- | --- | --- |
| **Classic Elegance** | `₹1,999` *(one-time)* | Intimate & single-day events | Single-page royal invite, schedule, countdown, venue map, `.ics` save-the-date, WhatsApp preview, 1 revision round |
| **Interactive Royal** ⭐ | `₹4,999` *(one-time)* | Grand weddings *(Most Popular)* | Everything in Classic + scroll-driven cinematic intro, 1 interactive game, 101 Blessings petal shower, custom royal artwork & portraits, 2 revision rounds & priority delivery |
| **Bespoke Couture** | `Custom` | Fully tailored experiences | Everything in Interactive Royal + both Varmaala & Spot the Ring games, animated *"Our Story"* timeline, Hindi + English support, custom music & gallery |

> *All packages are one-time pricing with hosting included. Custom add-ons and rush delivery are available on request.*

---

## How It Works

1. **Share Your Details** — Send event dates, venues, family names, preferred colors, and photos/ideas via WhatsApp.
2. **We Craft & Refine** — We design the complete interactive invite with cohesive artwork and smooth animations, refining every detail with your feedback.
3. **Go Live & Share** — Receive one fast, mobile-ready link (with rich WhatsApp preview) ready to share with unlimited guests.

---

## Featured Live Project

### [Bhupesh & Deepali — Royal Haveli Wedding](https://piyush-patole.github.io/BhupeshWedsDeepali/)
- Full-screen vertical **Spot the Ring** entrance game
- Scroll-scrubbed royal haveli film optimized for smooth mobile playback
- Custom Rajasthani/Mughal miniature portraits of the bride & groom (including garlanded victory portrait & newlywed mandap celebration)
- **Illustrated Varmaala** drag-and-lift game with real gravity physics
- **101 Blessings** interactive marigold & rose petal shower over a twilight mandap
- Multi-venue Google Maps links, `.ics` calendar export, countdown & designer signature card

---

## Repository Structure

```text
Royal-Invites-Studio/
├── index.html                  # App entry HTML
├── package.json                # React 18 + Vite 6 scripts & dependencies
├── vite.config.js              # GitHub Pages base path config
├── public/
│   └── assets/
│       ├── hero.jpg            # Royal velvet stationery & brass diya hero visual
│       ├── sample-ring.jpg     # Spot the Ring vertical showcase preview
│       ├── sample-mandap.jpg   # Couple in twilight mandap showcase preview
│       └── sample-doors.jpg    # Royal haveli double-doors showcase preview
├── src/
│   ├── main.jsx                # React root mount
│   ├── App.jsx                 # Main page layout & theme state
│   ├── styles.css              # Gold-foil couture & portrait-mobile CSS
│   ├── data/
│   │   └── studio.js           # Single config block for brand, pricing & FAQs
│   └── components/
│       ├── AmbientDust.jsx     # Floating golden dust canvas
│       ├── FaqAccordion.jsx    # Smooth animated FAQ accordion
│       ├── Hero.jsx            # Full-bleed hero & live theme mood switcher
│       ├── Icons.jsx           # Crisp inline SVG icons & ornaments
│       ├── Navbar.jsx          # Sticky header & scroll-progress hairline
│       ├── QuoteBuilder.jsx    # Interactive instant quote estimator
│       └── Showcase.jsx        # Tabbed live sample preview viewer
├── .github/
│   └── workflows/
│       └── pages.yml           # Vite build & GitHub Pages deployment workflow
└── README.md                   # Business overview & documentation
```

---

## Tech Stack

- **React 18** (component-driven UI, live theme state, interactive Quote Builder, Showcase tabs & FAQ accordion)
- **JavaScript (ES Modules / JSX)**
- **CSS3** (gold-foil typography, custom properties, responsive portrait-first layout)
- **Vite 6** + **GitHub Actions → GitHub Pages**

---

## Easy Rebranding & Configuration

All business details, packages, features, and FAQs live in a single **`STUDIO` config block** inside [`src/data/studio.js`](src/data/studio.js):

- `name` — Studio brand name (currently `"Royal Invites Studio"`)
- `founder` — Founder name (currently `"Mr. Piyush Patole"`)
- `phone` & `countryCode` — Used across all Call & pre-filled WhatsApp buttons
- `liveDemoUrl` — Featured live showcase link
- `occasions`, `features`, `packages`, `faqs` — Update text or pricing in one place without touching layout code

---

## Deployment

This site is deployed automatically via **GitHub Actions → GitHub Pages** (`.github/workflows/pages.yml`).  
Every push to `main` publishes directly to:

**[https://piyush-patole.github.io/Royal-Invites-Studio/](https://piyush-patole.github.io/Royal-Invites-Studio/)**

---

## Contact & Enquiries

**Mr. Piyush Patole** — *Founder, Royal Invites Studio*  
📞 **Call:** [+91 9146871415](tel:+919146871415)  
💬 **WhatsApp:** [Start an Enquiry](https://wa.me/919146871415?text=Hi%20Piyush!%20I%27d%20love%20to%20create%20an%20interactive%20digital%20invitation%20with%20Royal%20Invites%20Studio.)

---

*© Royal Invites Studio. Crafted with love for unforgettable celebrations.*

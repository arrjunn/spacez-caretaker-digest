# Spacez Caretaker Digest

> AI-powered weekly coaching reports for on-ground villa caretakers — turning scattered guest reviews into actionable, fair, and personalized feedback.

**[→ Open Live Prototype](https://spacez-caretaker.vercel.app)**  &nbsp;|&nbsp;  Built for the Spacez AI Product Associate take-home

![Next.js](https://img.shields.io/badge/Next.js_15-black?style=flat-square&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_v4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-0055FF?style=flat-square&logo=framer&logoColor=white)
![Vercel](https://img.shields.io/badge/Vercel-000000?style=flat-square&logo=vercel)

---

## The Problem

Spacez gets reviews on Airbnb, Booking.com, and Google. Nobody synthesizes them. So:

- the same pool goes uncleaned three weeks in a row
- a caretaker gets blamed for a broken heater he can't fix
- the check-in delay pattern that follows one caretaker across two properties stays invisible

The brief asked for an AI agent that reads reviews from all platforms and turns them into something each of three stakeholder groups — Operations, Business, and Caretakers — can actually act on.

---

## Why Caretakers (and Why the Brief's Hypothesis Is Risky)

The assignment explicitly says: *"Pressure-test this, don't assume it."*

Showing caretakers raw reviews is dangerous for a reason most people miss: **a huge share of low ratings aren't the caretaker's fault.** Deepak at Cliffside Retreat gets 2/5 reviews because the heating infrastructure is broken. Ganesh at Vineyard Villa gets cleanliness complaints because the third-party housekeeping vendor isn't doing their job. If you hand them that data without attribution context, you've built a blame machine, not a coaching tool.

The harder design problem — and the reason I picked caretakers over ops or business — is building the attribution layer that separates what's theirs from what isn't. Once you've solved that, ops and business become downstream consumers of the same categorization.

Every review gets one of three labels:

| Label | Meaning |
|---|---|
| **Yours to Own** | Guest praised something you did — double down |
| **Yours to Fix** | Complaint traceable to your actions — specific action attached |
| **Not Your Fault** | Infrastructure / vendor / listing issue — flagged to ops, not blamed on you |

---

## The Five Dataset Traps (All Caught)

The dataset has five deliberate traps. The prototype handles all of them:

| # | Trap | How It's Handled |
|---|---|---|
| 1 | Rating scales differ — Booking.com is /10, Airbnb and Google are /5 | All ratings normalized to a 0–1 scale before any computation. Shown as `/5 equivalent` in the UI |
| 2 | Many low ratings aren't the caretaker's fault — WiFi, photos, bad road, gate policy | Three-way attribution. "Not Your Fault" cards are explicitly labeled with what category the issue belongs to |
| 3 | Lokesh Gowda covers two properties — check-in delays follow him, not Misty Estate or Coorg Canopy | Cross-property pattern banner on both the home screen and the properties screen. The insight is visible at the caretaker level, not the property level |
| 4 | Recurring issues vs one-offs — Serenity pool, Cliffside heating, Vineyard cleanliness | Streak counter on recurring issues. Vineyard cleanliness now has 3 consecutive reviews from the same return guest |
| 5 | Noise — "Amazing." and the occupancy-policy complaint aren't hospitality signals | Filtered out. A `noise` attribution type exists in the data model; these reviews don't surface in any digest section |

---

## What the Agent Does

```
Trigger:   Weekly (every Monday)
Input:     Reviews from Airbnb, Booking.com, Google (last 7 days)

Step 1:    Normalize ratings        → Booking /10 → 0–1 scale, Airbnb/Google /5 → 0–1 scale
Step 2:    Attribute each review    → wins | fix | context | noise
Step 3:    Detect recurring issues  → streak counting per property + issue type
Step 4:    Detect cross-property    → same caretaker, multiple villas, same pattern
Step 5:    Filter noise             → one-word reviews, policy complaints, listing inaccuracies
Step 6:    Generate coaching text   → attribution reason + specific action per review

Output:    Personalized weekly digest per caretaker
```

The three other stakeholders (not prototyped, fully specced):

- **Operations** gets the "Not Your Fault" items as a maintenance and vendor escalation queue
- **Business** gets property-level health scores with the caretaker signal cleanly removed, plus portfolio risk flags (Cliffside heating is now 4 consecutive weeks)
- **Caretakers** get the digest above

---

## Tech Stack

| Layer | Technology | Why This, Not Something Else |
|---|---|---|
| Framework | Next.js 15 (App Router) | Server components for zero layout shift on mobile first load. Vercel-native. Pages Router rejected — App Router is the 2026 standard |
| Language | TypeScript (strict mode) | The attribution type union (`wins \| fix \| context \| noise`) needs to be airtight. Wrong attribution = wrong color system = broken UX. Caught at compile time, not runtime |
| Styling | Tailwind CSS v4 | CSS-first `@theme {}` block for design tokens. All hex values defined once. v3 rejected because v4 has better CSS custom property support for the animation system |
| State | Zustand | Three state slices: active caretaker, active screen, open review. Zero boilerplate. Redux rejected as architecturally correct but massively over-engineered for a prototype |
| Animation | Framer Motion | Three specific uses: screen transitions, hospitality ring draw (SVG `pathLength`), attribution tag spring scale. CSS alone rejected for the ring draw — `pathLength` API is significantly cleaner |
| Icons | Lucide React | Exact library from the design spec. Tree-shaken per import |
| Deployment | Vercel | Native Next.js support. Clean URL. Zero config. Live in under 2 minutes from push |
| Data | Static TypeScript | No backend. No database. No cold starts. All 24 reviews are a typed array in `/src/data/reviews.ts` |

---

## Architecture

```
src/
├── app/
│   ├── globals.css              ← full design system: @theme tokens, mobile frame, typography
│   ├── layout.tsx               ← Inter font, viewport meta, PWA theme color
│   └── page.tsx                 ← renders <AppShell />
├── components/
│   ├── app-shell.tsx            ← screen router + AnimatePresence transitions + panel mounts
│   ├── panels/
│   │   ├── review-detail-panel.tsx   ← slides up — full review + attribution reason + action
│   │   └── notification-panel.tsx    ← slides down — contextual alerts
│   ├── screens/
│   │   ├── home-screen.tsx           ← greeting, hospitality ring, quick-stats, cross-property banner
│   │   ├── digest-screen.tsx         ← three-section review list: wins → fix → context
│   │   ├── wins-screen.tsx           ← celebration view, guest quotes, shareable
│   │   └── properties-screen.tsx     ← multi-property view for Lokesh, cross-property insight
│   └── shared/                  ← 13 reusable components
│       ├── attribution-tag.tsx       ← YOURS TO OWN / YOURS TO FIX / NOT YOUR FAULT pill
│       ├── review-card.tsx           ← tappable card with attribution color + left border system
│       ├── hospitality-ring.tsx      ← SVG ring, Framer pathLength animation, brand-accent stroke
│       ├── action-item-row.tsx       ← icon + action text + "you handle" or "flag to ops" chip
│       ├── guest-quote-block.tsx     ← italic quote with 3px left line in attribution color
│       ├── bottom-nav.tsx            ← dark 72px bar, 4 tabs, active state in brand-accent
│       ├── top-app-bar.tsx           ← dark 60px header, back arrow, title, right slot
│       └── caretaker-switcher.tsx    ← prototype-only: dropdown to switch between 5 caretakers
├── data/
│   ├── reviews.ts               ← 24 typed review records including 3 noise/trap reviews
│   ├── caretakers.ts            ← 5 caretakers with scores, counts, multi-property flags
│   └── properties.ts            ← 7 properties with real locations from dataset
├── store/app-store.ts           ← Zustand: activeCaretakerId, activeScreen, reviewDetailId, panels
├── types/index.ts               ← Review, Caretaker, Property, AttributionType, ActionOwner
└── lib/utils.ts                 ← cn(), attributionConfig, getDigestForCaretaker(), normalizeRating()
```

### Key Design Decisions

**Mobile-first frame (393px).** Caretakers use phones. The app renders in a phone-sized viewport centered on desktop with a device outline and dark background.

**Coaching tone, not performance review tone.** Wins come first in the digest. "Not Your Fault" items are explicitly labeled, not buried. A note at the bottom of the digest reads: *"This digest is to help you grow — not to judge."* Every "Yours to Fix" item includes a specific, actionable suggestion. The AI never just names the problem.

**Attribution before action.** The review detail panel shows the AI's reasoning for its attribution before telling the caretaker what to do. The caretaker needs to understand *why* before they'll trust *what*.

**Cross-property insight is the centrepiece.** The Lokesh Gowda pattern (check-in delays at both Misty Estate and Coorg Canopy) is the most interesting data insight in the dataset. The prototype makes it visible on three screens: home, digest, and properties. This is the thing that's invisible if you look at properties in isolation.

---

## Running Locally

```bash
git clone https://github.com/arrjunn/spacez-caretaker-digest.git
cd spacez-caretaker-digest
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Use the caretaker switcher (top-right of the home screen) to switch between all five caretakers and see different digest states:

| Caretaker | Properties | What to Look For |
|---|---|---|
| **Lokesh Gowda** | Misty Estate + Coorg Canopy | Cross-property check-in delay pattern. Default view. |
| **Suresh Naik** | Serenity Villa | All-wins week. High hospitality score. The gold standard. |
| **Biju Thomas** | Backwater Bungalow | Perfect score. Private shikara. Kerala breakfast. |
| **Ganesh More** | Vineyard Villa | Recurring vendor cleanliness failure. 3 context items. Escalation warranted. |
| **Deepak Sharma** | Cliffside Retreat | Broken heating infrastructure. Strong personal hospitality despite it. |

---

## How Success Gets Measured

| Metric | What It Tells Us |
|---|---|
| Digest open rate | Are caretakers actually reading this? |
| Time to first action | How quickly does the digest drive behavior change? |
| Recurring issue resolution rate | Do streak counts go down over 4–8 week windows? |
| "Not Your Fault" escalation rate | Are context items actually reaching ops? |
| Hospitality score trend (4-week rolling) | Are caretakers improving? |
| Caretaker trust score (survey) | Do they believe the attribution is fair? |

---

## Risks and What Gets Validated First

**Attribution trust.** If Lokesh reads "Yours to Fix" on a delay caused by a road closure and disagrees, the whole system loses credibility with him. You need 3–5 real caretakers reviewing attributions before any of this scales. The AI confidence badges (High / Moderate / Needs Review) are the first step — they signal to the caretaker where the AI is less certain.

**Rating normalization isn't perfect equivalence.** A 3/5 on Airbnb and a 6/10 on Booking.com are normalized to the same score but they aren't the same thing. Guest demographics, review culture, and price anchoring differ by platform. Production needs calibration data before you can trust cross-platform comparisons.

**Coaching tone at scale.** Five caretakers is easy to write warmly for. Five hundred needs guardrails — the AI needs to be told explicitly that it cannot generate language that sounds like a disciplinary letter. The tone spec needs to be part of the system prompt, not assumed.

**Power dynamics.** Caretakers are employees. This data must not be used for termination decisions. The "coaching not surveillance" framing needs to be backed by company policy, not just UI copy. This is a real risk that the product team and HR need to align on before launch.

**Thin data per property.** The prototype uses a synthetic dataset. In production, a villa with 2–3 reviews per week gives the AI very little signal. The attribution confidence system needs to widen its uncertainty bands for low-review-count properties.

---

*Take-home submission — Spacez AI Product Associate · June 2026*

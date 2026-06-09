# Spacez Caretaker Digest

> AI-powered weekly coaching reports for on-ground villa caretakers — turning scattered guest reviews into actionable, fair, and personalized coaching.

**Live Prototype:** [spacez-caretaker.vercel.app](https://spacez-caretaker.vercel.app/)

---

## The Problem

Spacez runs premium villa stays across India. Bookings come via Airbnb, Booking.com, and Google — guests review on whichever platform they booked through. Three groups care about these reviews (Operations, Business, Caretakers), but nobody synthesizes them. Issues recur, hospitality quality is invisible at scale, and the business can't see patterns.

The assignment asked us to design for all three stakeholders, then **build deeply for one**.

---

## Why I Chose Caretakers (Not Ops or Business)

This was the hardest stakeholder to build for — and that's exactly why I picked it.

### 1. The Caretaker Hypothesis Is the Real Test

The brief explicitly says: *"Pressure-test this, don't assume it."* Most candidates would build an ops dashboard or a business analytics view — those are familiar patterns. The caretaker digest forces you to answer a harder question: **what happens when you show someone their own performance data?**

If done wrong, this becomes surveillance. If done right, it becomes coaching. The design challenge is in the distinction.

### 2. Attribution Is the Core AI Problem

Ops needs issue categorization. Business needs aggregation. But caretakers need **attribution** — the AI must decide what's the caretaker's fault vs. what isn't. This is where the real AI judgment happens:

- A guest complains about a broken heater → **not the caretaker's fault** (property infrastructure)
- A guest complains about late check-in → **the caretaker's fault** (scheduling)
- A guest writes "Amazing." → **no actionable signal** (noise filtering)
- The same check-in delay appears at two different properties → **it follows the caretaker, not the property** (cross-property pattern detection)

Building for ops or business, you'd skip this entirely.

### 3. Fairness Is a Product Feature

Caretakers like Deepak Sharma at Cliffside Retreat get 2/5 ratings because the heating is broken — something he can't fix. If we show him a raw "2/5" without context, we've punished him for an ops failure. The three-way attribution system (**Yours to Own** / **Yours to Fix** / **Not Your Fault**) is the product's answer to this fairness problem.

### 4. The Other Two Stakeholders Become Easier

Once you've built attribution logic that separates caretaker-controllable issues from property/vendor/listing issues, the ops and business views become downstream consumers of the same categorization:
- **Ops** gets the "Not Your Fault" items as a maintenance queue
- **Business** gets property-level aggregations with the caretaker signal removed

---

## What the AI Agent Does

```
Trigger: Weekly (every Monday)
Input:   Reviews from Airbnb, Booking.com, Google (last 7 days)
                    ↓
Step 1:  Normalize ratings (Booking /10 → /5 equivalent)
Step 2:  Attribute each review to: wins | fix | context | noise
Step 3:  Detect recurring patterns (streak counting)
Step 4:  Detect cross-property patterns (same caretaker, multiple villas)
Step 5:  Filter noise (single-word reviews, policy complaints, listing issues)
Step 6:  Generate coaching actions per review
                    ↓
Output:  Personalized digest per caretaker
```

---

## Traps Caught From the Dataset

The dataset contains 5 deliberate traps. The prototype handles all of them:

| # | Trap | How We Handle It |
|---|---|---|
| 1 | **Rating scales differ** — Booking.com uses /10, Airbnb & Google use /5 | Every review shows raw rating + normalized equivalent (e.g., `6/10 = 3.0/5`) with a visual bar |
| 2 | **Misplaced blame** — low ratings for WiFi, photos, road, gate policy aren't the caretaker's fault | Three-way attribution + "Not Your Fault" explainer card |
| 3 | **Lokesh covers two properties** — check-in delays follow him, not the property | Cross-property pattern banner + side-by-side property comparison card |
| 4 | **Recurring vs. one-off issues** — Serenity pool, Cliffside heating, Vineyard cleanliness | Recurring issue tracker with streak counts (3×, 4×) |
| 5 | **Noise** — "Amazing." and the occupancy-policy review aren't hospitality signals | `noise` attribution type + AI Filtered badge + filter reasoning |

---

## Tech Stack

| Layer | Technology | Why |
|---|---|---|
| **Framework** | Next.js 16 (App Router) | Server components, file-based routing, Vercel-native deployment |
| **Language** | TypeScript | Type safety across 24+ review objects, 5 caretakers, 7 properties |
| **Styling** | Tailwind CSS 4 + CSS custom properties | Design tokens for the warm hospitality palette; utility classes for layout |
| **State** | Zustand | Minimal boilerplate for screen navigation, notification panel, review detail sheet |
| **Animations** | Framer Motion | Spring-based transitions for screen changes, sheet panels, card stagger effects |
| **Icons** | Lucide React | Consistent, lightweight icon set |
| **Deployment** | Vercel | Zero-config Next.js hosting, instant preview deploys |

---

## Architecture

```
src/
├── app/                    # Next.js App Router
│   ├── globals.css         # Design system tokens + layout classes
│   ├── layout.tsx          # Root layout with Inter font
│   └── page.tsx            # Single-page entry point
├── components/
│   ├── app-shell.tsx       # Layout orchestrator (screen area + bottom nav + panels)
│   ├── panels/
│   │   ├── notification-panel.tsx   # Slide-down notification drawer
│   │   └── review-detail-panel.tsx  # Slide-up review sheet with full detail
│   ├── screens/
│   │   ├── home-screen.tsx          # Greeting, hospitality ring, score chips, trend
│   │   ├── digest-screen.tsx        # Full review list with filters + recurring tracker
│   │   ├── wins-screen.tsx          # Celebration view with tappable quotes
│   │   └── properties-screen.tsx    # Property-level review breakdown
│   └── shared/             # 13 reusable components (review-card, platform-badge, etc.)
├── data/
│   ├── caretakers.ts       # 5 caretakers with scores + week-over-week trends
│   ├── properties.ts       # 7 properties with real locations from dataset
│   └── reviews.ts          # 24 reviews including 3 noise/trap reviews
├── lib/utils.ts            # Attribution config, platform colors, score trends, formatters
├── store/app-store.ts      # Zustand store (screen, caretaker, notifications, review detail)
└── types/index.ts          # Full type system (Review, Caretaker, Property, AttributionType)
```

### Key Design Decisions

- **Mobile-first frame (393px):** Caretakers use phones, not laptops. The app renders in a phone-sized viewport that centers on desktop with a device outline.
- **Flex layout (not absolute nav):** Bottom nav is part of the flex flow — content never gets hidden behind it.
- **Coaching, not surveillance:** The tone is warm. Wins come first. "Not Your Fault" items are explicitly called out. A footer reminds: *"This digest is generated to help you grow — not to judge."*
- **Attribution before action:** Every review gets an AI attribution reason before suggesting what to do. The caretaker understands *why* before being told *what*.

---

## Key Features

| Feature | Description |
|---|---|
| **Hospitality Ring** | Animated circular score gauge (0–10) with week-over-week trend arrow |
| **Three-Way Attribution** | Yours to Own (wins) · Yours to Fix · Not Your Fault |
| **Noise Filtering** | AI filters reviews with no coaching signal ("Amazing.", policy complaints) |
| **Recurring Issue Tracker** | Streak counts (3×, 4×) with visual timeline on digest screen |
| **Cross-Property Detection** | Banner + property comparison for multi-property caretakers (Lokesh) |
| **Rating Normalization** | Visual bar + equivalent display (6/10 = 3.0/5) |
| **Platform Badges** | Colored source indicators: Airbnb (pink), Booking.com (blue), Google (green) |
| **Host Response Indicator** | ✓ Responded / No response yet on every review |
| **AI Confidence** | High / Moderate / Needs Review badges on attribution reasoning |
| **Share Wins** | "Share with Manager" button on wins screen (coaching philosophy) |
| **Notification Panel** | Bell icon → slide-down drawer with contextual notifications |
| **Caretaker Switcher** | Dropdown to switch between 5 caretakers and see different digest states |

---

## Running Locally

```bash
git clone https://github.com/arrjunn/spacez-caretaker-digest.git
cd spacez-caretaker-digest
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Switch caretakers using the dropdown on the home screen to see different review patterns.

---

## How I'd Measure Success

| Metric | What It Tells Us |
|---|---|
| **Digest open rate** | Are caretakers actually reading this? |
| **Action completion rate** | Are they doing what's suggested? |
| **Time to first action** | How quickly does the digest drive behavior? |
| **Recurring issue resolution** | Do streak counts go down over weeks? |
| **"Not Your Fault" escalation rate** | Are context items reaching ops? |
| **Hospitality score trend** | Are caretakers improving over 4–8 week windows? |

---

## Risks & What I'd Validate First

1. **Caretakers might not trust the AI attribution.** If Lokesh thinks a "Not Your Fault" item should be "Yours to Fix," the system loses credibility. Validate with 3–5 real caretakers before scaling.
2. **Rating normalization isn't perfect.** A 3/5 on Airbnb and a 6/10 on Booking aren't strictly equivalent — guest demographics, review culture, and expectation anchoring differ by platform. Need calibration data.
3. **Recurring detection needs a time window.** Currently we flag patterns across all time. In production, this needs a sliding window (e.g., 4 weeks) to avoid stale patterns.
4. **Coaching tone is hard to scale.** The warm, personalized AI summaries work for 5 caretakers. At 500, you need guardrails to prevent the AI from generating generic or accidentally harsh language.
5. **Privacy and power dynamics.** Caretakers are employees. Showing them review data creates a power asymmetry. The "coaching not surveillance" framing needs to be backed by policy — e.g., this data should NOT be used for termination decisions.

---

*Built as a take-home submission for Spacez AI Product Associate.*

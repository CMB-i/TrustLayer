# 🛡️ TrustLayer

> AI responses with calibrated trust signals — so you know when to act and when to verify.

---

## What is TrustLayer?

TrustLayer is a lightweight transparency layer for AI-generated responses. Instead of restricting AI usage, it helps users **calibrate trust** — surfacing a confidence signal on every response so you know exactly how much weight to give it.

Every AI response gets one of three trust states:

| State | Label | Meaning |
|---|---|---|
| ✓ | **High verification confidence** | Factual, low ambiguity — safe to act on |
| ⚠ | **Verification recommended** | Uncertain language or sensitive domain detected |
| ~ | **Uncertain — inference heavy** | Speculative or future-facing — verify before acting |

---

## Why we built this

Users increasingly rely on AI for academic, professional, and everyday decisions — but every response looks equally polished regardless of how reliable it actually is. There's no signal for when to trust, question, or verify.

TrustLayer solves this without adding friction. It doesn't fact-check, restrict usage, or lecture users. It simply makes reliability **visible**.

> "Instead of restricting AI use, we focused on helping users judge AI outputs better — without adding friction."

---

## Features

- **Inline confidence indicator** — every AI response gets a trust badge with a level and a one-line basis statement
- **Heuristic scoring engine** — evaluates responses using keyword and pattern matching across hedge words, sensitive domains, and speculative language
- **Three visual states** — solid (high), dotted (medium), dashed (low) — accessible, not colour-only
- **Demo query shortcuts** — pre-loaded scenarios showcasing all three confidence levels
- **Open input** — engine handles free-form queries beyond the demo scenarios

---

## Tech stack

- [React](https://react.dev/) — UI framework
- [Tailwind CSS](https://tailwindcss.com/) — styling
- [shadcn/ui](https://ui.shadcn.com/) — component primitives
- [Vite](https://vitejs.dev/) — build tool

No backend. No database. No auth. Runs entirely client-side.

---

## Getting started

### Prerequisites

- Node.js 18+
- npm 9+

### Installation

```bash
git clone https://github.com/your-org/trustlayer.git
cd trustlayer
npm install
```

### Run locally

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for production

```bash
npm run build
```

---

## Project structure

```
trustlayer/
├── src/
│   ├── components/
│   │   ├── ChatWindow.jsx        # Chat message container
│   │   ├── MessageBubble.jsx     # Individual message + badge
│   │   ├── ConfidenceBadge.jsx   # Trust signal component
│   │   ├── QueryInput.jsx        # Text input + send button
│   │   └── DemoChips.jsx         # Demo query shortcuts
│   ├── engine/
│   │   ├── keywords.js           # Keyword and pattern lists
│   │   └── confidence.js         # Heuristic scoring logic
│   ├── data/
│   │   └── responses.js          # Mocked AI responses
│   ├── App.jsx                   # Root component + state
│   └── index.css                 # Global styles
```

---

## How the confidence engine works

TrustLayer uses a rule-based heuristic engine — no ML, no external API. It evaluates the **response text** against four signal categories:

1. **Source signals** → pushes toward High (`according to`, `studies show`, URLs)
2. **Domain triggers** → pushes toward Medium (medical, legal, financial, nutritional terms)
3. **Hedge words** → pushes toward Medium (`may`, `might`, `generally`, `some suggest`)
4. **Speculative patterns** → pushes toward Low (`in 2030`, `will likely`, `it's possible that`)

Rules are evaluated in order — most restrictive first. The output is a `{ level, label, basis }` object attached to every response.

This approach is intentionally transparent. You can read exactly why a response was scored the way it was — no black box.

---

## Demo queries

Three scenarios are pre-loaded to showcase all confidence levels:

| Query | Expected level |
|---|---|
| What is the boiling point of water at sea level? | High |
| What is the recommended dosage of ibuprofen for adults? | Medium |
| Will remote work still be popular in 2030? | Low |

---

## Roadmap

TrustLayer is designed to be extended. The confidence indicator is the foundation — future layers build on top of it:

- **Sprint 2** — Colour-coded uncertainty zones: highlight specific sentences within a response based on per-claim confidence
- **Sprint 2** — Citation badges: inline source type labels (peer-reviewed / news / documentation / AI inference)
- **Sprint 3** — Claim type labels: surface whether a statement is a fact, opinion, inference, or estimate

---

## Team

Built as part of a Design Thinking project focused on improving trust calibration in AI-assisted decision making.


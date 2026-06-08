# 🌍 Terrapulse — Carbon Footprint Tracker

> **Hack2Skill PromptWars Virtual — Challenge 3 Submission**  
> *Design a solution that helps individuals understand, track, and reduce their carbon footprint through simple actions and personalized insights.*

---

## ✨ Features

| Feature | Detail |
|---|---|
| **Live footprint orb** | Animated orb that breathes and grows/shifts colour with your CO₂ score |
| **4-category tracker** | Transport, Food, Home energy, Shopping — with calibrated IPCC emission factors |
| **Benchmark bar** | Compare against Paris Agreement target, World average, EU average |
| **Breakdown chart** | See which category drives your footprint with animated bars |
| **Personalised quick wins** | Action tips generated from your actual slider values |
| **AI Coach (Sage)** | Powered by Claude Sonnet 4 — context-aware, science-backed sustainability advice |
| **Persistent state** | Slider values saved to localStorage — your data survives a refresh |
| **Accessible** | WCAG 2.1 AA — ARIA roles, focus rings, skip link, live regions, reduced-motion support |

---

## 🧮 Emission Factors

Sources: IPCC AR6 (2022), Our World in Data, WRAP lifecycle textile analysis.

| Category | Factor |
|---|---|
| Car travel | 0.21 kg CO₂e / km |
| Flight | 255 kg CO₂e / round-trip leg |
| Meat meal | 1.5 kg CO₂e / meal |
| Electricity | 0.233 kg CO₂e / kWh (grid avg) |
| Clothing item | 5.5 kg CO₂e |
| Electronic device | 70 kg CO₂e |

---

## 🚀 Getting Started

### Prerequisites
- Node.js ≥ 18
- npm ≥ 9

### Install & run locally

```bash
git clone https://github.com/YOUR_USERNAME/terrapulse.git
cd terrapulse
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

### Run tests

```bash
npm test
```

### Build for production

```bash
npm run build
# Output in ./dist — deploy to Vercel, Netlify, or any static host
```

---

## 🌐 Deploy to Vercel (recommended — free)

1. Push this repo to GitHub
2. Go to [vercel.com](https://vercel.com) → **Add New Project** → import your repo
3. Framework preset: **Vite**
4. Click **Deploy**

Your live URL will be: `https://terrapulse-xxx.vercel.app`

---

## 📁 Project Structure

```
terrapulse/
├── index.html                    # Entry point
├── vite.config.js                # Vite + Vitest config
├── package.json
├── public/
│   └── favicon.svg
└── src/
    ├── main.jsx                  # React root mount
    ├── App.jsx                   # Shell — tabs, layout, orchestration
    ├── index.css                 # Design tokens, global styles
    ├── components/
    │   ├── BreathOrb.jsx         # Signature animated CO₂ orb
    │   ├── BenchmarkBar.jsx      # Progress bar vs. global benchmarks
    │   ├── TrackTab.jsx          # Slider inputs, 4 categories
    │   ├── BreakdownTab.jsx      # Bar chart + quick wins
    │   ├── InsightsTab.jsx       # AI chat UI
    │   └── components.test.jsx   # Component smoke tests
    ├── hooks/
    │   ├── useFootprint.js       # State + localStorage persistence
    │   └── useAIChat.js          # Claude API integration
    └── utils/
        ├── carbon.js             # Calculation engine + helpers
        ├── carbon.test.js        # Unit tests (20 assertions)
        └── categories.js        # Slider config data
```

---

## 🏆 Evaluation Parameter Coverage

| Parameter | How it's addressed |
|---|---|
| **Code Quality** | Modular components, custom hooks, JSDoc comments, constants extracted, no inline logic |
| **Security** | `sanitiseInput()` strips HTML from all user text; no secrets in client code; API key handled by Anthropic SDK proxy |
| **Efficiency** | `useCallback` memoisation; CSS transitions not JS animations; lazy tab rendering; batched localStorage writes |
| **Testing** | 20 unit + smoke tests across utils and components (Vitest + Testing Library) |
| **Accessibility** | Skip link, ARIA roles/labels/live regions, keyboard navigation, focus-visible rings, prefers-reduced-motion, semantic HTML |

---

## 🧑‍💻 Tech Stack

- **React 18** + **Vite** (fast HMR, optimised prod build)
- **Vitest** + **Testing Library** (unit + component tests)
- **Claude Sonnet 4** via Anthropic API (AI coach)
- **CSS custom properties** (design tokens, no external UI framework)
- Deployable to **Vercel / Netlify / GitHub Pages**

---

## 📄 License

MIT — free to use, modify, and distribute.

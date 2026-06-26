# AetherFlow AI — Next-Gen AI Platform Speed Run

A premium, high-converting, and responsive landing page for an advanced autonomous AI-driven data automation platform. Built in under **4 hours** adhering to strict structural, state, and visual guidelines.

👉 **GitHub Repository**: [Aetherflow-ai](https://github.com/Sumit12312299/Aetherflow-ai)

---

## 🚀 Key Features

### 1. Matrix-Driven Pricing (Feature 1)
- **Multi-Currency Matrix**: Dynamic switching between **USD ($)**, **INR (₹)**, and **EUR (€)** based on a multi-dimensional pricing configuration object.
- **Billing Cycles**: Toggle between **Monthly** and **Annually** billing terms, applying a flat 20% discount.
- **State Isolation**: Engineered with direct DOM text-node mutations instead of global component reflows, ensuring zero re-rendering overhead on user interaction.

### 2. Bento-to-Accordion Layout & Context Lock (Feature 2)
- **Desktop Grid**: A premium, hover-interactive CSS Bento Grid highlighting key features.
- **Mobile Accordion**: Touch-optimized vertical accordions for mobile viewports.
- **Context Lock**: Uses breakpoint listeners to transfer the active state index dynamically. If Card 3 is focused on desktop and the window is resized to mobile, Accordion Panel 3 expands automatically, and vice-versa.

### 3. High Performance Orchestration
- **< 500ms Entry Sequence**: Optimized preloader and staggered CSS entrance timeline, ensuring all primary structural components render, animate, and reach interactive status in less than **450ms**.
- **No External Libraries**: Zero heavy animation engines or custom component UI packs. Built strictly using Vanilla HTML, CSS Grid/Flexbox, and native JS transitions.

---

## 🎨 Color Palette & Typography

- **Oceanic Noir** (`#172B36`) — Base Dark Background
- **Arctic Powder** (`#F1F6F4`) — Main Text
- **Mystic Mint** (`#D9E8E2`) — Borders & Muted Elements
- **Forsythia** (`#FFC801`) — Primary Accent (Yellow)
- **Deep Saffron** (`#FF9932`) — Secondary Accent (Orange)
- **Nocturnal Expedition** (`#114C5A`) — Depth Glows (Teal)

**Typography**:
- **JetBrains Mono** (Headers / Tech visuals)
- **Inter** (Body / UI Controls)

---

## 🛠️ Tech Stack & Scripts

- **Core**: Vanilla HTML5, Vanilla CSS3, Vanilla JS (ES6)
- **Bundler**: Vite (Fast HMR & Optimized Minification)

### Development Commands
```bash
# Install dependencies
npm install

# Start local dev server
npm run dev

# Compile production bundle
npm run build

# Preview production build locally
npm run preview
```

---

## 📊 Evaluation Matrix Checklist

- [x] **Zero-Dependency Rule**: No external UI/animation frameworks (Framer Motion, Tailwind, Shadcn).
- [x] **Responsive Breakpoint Fluidity**: Flawless resize behavior between 320px and 1200px+.
- [x] **Semantic HTML**: Fully accessible layout (`<header>`, `<main>`, `<section>`, `<footer>`).
- [x] **Micro-Interaction Easing**: 180ms ease-out transitions for hover/toggle controls.
- [x] **Structural Flow Easing**: 350ms ease-in-out transitions for panel sliding/layout changes.
- [x] **State Isolation**: Direct DOM mutations on price changes.
- [x] **Context Lock**: Bidirectional active index persistence on window resize.

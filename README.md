# AlgoMarketplace.in Custom Algo Trading Developer Portal

A professional, high-performance, TradingView-inspired React web application built for **AlgoMarketplace.in**—specialists in custom algorithmic trading development and API integrations.

---

## 1. Directory Tree Structure

```text
algomarketplace/
├── dist/                          # Production Build Target (after running npm run build)
├── public/
│   └── og-image.jpg               # Meta-sharing social preview asset (Optional placeholder link)
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── ChartWidget.jsx        # Simulated real-time Candlestick charting canvas
│   │   ├── Footer.jsx             # Corporate site links and SEBI regulatory disclaimer
│   │   ├── Navbar.jsx             # Sticky glassmorphic header with animated active page indicators
│   │   ├── TickerTape.jsx         # Continuous scrolling terminal-style performance marquee
│   │   └── WhatsAppButton.jsx     # Floating CTA messaging anchor with attention notifier
│   ├── pages/
│   │   ├── About.jsx              # Timeline pipeline of the scoping-to-live developer workflow
│   │   ├── Contact.jsx            # Dynamic validated client scoping query form
│   │   ├── Home.jsx               # Landing layout integrating Hero, stats, features, and FAQ Accordion
│   │   ├── Portfolio.jsx          # Quantitative strategy metrics and custom SVG equity curves
│   │   └── Services.jsx           # Descriptions and compatibility details for the 6 core systems
│   ├── App.css                    # Void stylesheet (Cleared default boilerplate parameters)
│   ├── App.jsx                    # Root Router configuration and window scroll-reset utility
│   ├── index.css                  # Tailwind CSS imports, typography fonts, and custom utility classes
│   └── main.jsx                   # StrictMode DOM mount entry point
├── eslint.config.js               # Code styles rules lint configuration
├── index.html                     # Root viewport template with configured SEO & OpenGraph metadata
├── package.json                   # Dependency tree allocations and launch scripts
└── vite.config.js                 # Vite compilation plugins with Tailwind CSS v4 support
```

---

## 2. Dependency Allocation Summary

* **Core UI Framework**: `React v19.2.6` & `React-DOM v19.2.6`
* **Styling Infrastructure**: `Tailwind CSS v4.3.0` & `@tailwindcss/vite v4.3.0`
* **Animations**: `Framer Motion v12.40.0`
* **Icon Assets**: `Lucide React v1.17.0`
* **Routing Core**: `React Router Dom v7.16.0`
* **Form Handlers**: Built using React State standard logic (no external form dependencies like Formik or React Hook Form required, minimizing bundle overhead).

---

## 3. Installation & Deployment Guide

### System Prerequisites
* **Node.js**: `v24.15.0` or higher (compatible down to `v18.x`)
* **npm**: `v11.12.1` or higher (compatible down to `v9.x`)

### Environment Variables
The application does not use external backend environment parameters for static layouts. However, if API integration is added in the future, copy `.env.example` configurations:
```ini
# .env.example (For future API extensions)
VITE_BROKER_BRIDGE_URL=https://api.algomarketplace.in
VITE_WHATSAPP_PHONE=919999999999
```

### Setup & Launch Commands

1. **Clone & Access the Directory**:
   ```bash
   cd algomarketplace
   ```
2. **Install Dependencies**:
   ```bash
   npm install
   ```
3. **Execute Local Development Server**:
   ```bash
   npm run dev
   ```
   * *Local Endpoint*: `http://localhost:5173/`

4. **Verify Linter Consistency**:
   ```bash
   npm run lint
   ```

5. **Generate Production Optimization Assets**:
   ```bash
   npm run build
   ```
   * Generates minified files inside the `dist/` directory.

6. **Preview Production Build Locally**:
   ```bash
   npm run preview
   ```
   * *Preview Endpoint*: `http://localhost:4173/`

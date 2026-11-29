# 💎 AuraFX — Institutional Currency Intelligence & Exchange Suite

[![Author: Abhishek Patel](https://img.shields.io/badge/Author-Abhishek%20Patel-4f46e5.svg?style=for-the-badge&logo=github)](https://github.com/Abhipbth0)
[![Data: European Central Bank](https://img.shields.io/badge/Data-European%20Central%20Bank-003399.svg?style=for-the-badge)](https://www.ecb.europa.eu/)
[![API: Frankfurter](https://img.shields.io/badge/API-Frankfurter%20v1-6366f1.svg?style=for-the-badge)](https://frankfurter.dev)
[![PWA: Ready](https://img.shields.io/badge/PWA-Installable-10b981.svg?style=for-the-badge)](#)
[![Privacy: 100% Client-Side](https://img.shields.io/badge/Privacy-100%25%20Client--Side-emerald.svg?style=for-the-badge)](#-privacy--security-architecture)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg?style=for-the-badge)](https://opensource.org/licenses/MIT)

> A modern, light-themed institutional currency conversion and foreign exchange market intelligence web application built with vanilla **HTML5**, **CSS3**, and **modern JavaScript**, powered directly by reference rates published by the **European Central Bank (ECB)** via the open-source **Frankfurter API**.
>
> **Developed by [Abhishek Patel](https://github.com/Abhipbth0)**.

---

## ⚡ Quick Run (Terminal Commands)

Get AuraFX running on your local machine in under 5 seconds:

```bash
# 1. Clone this repository
git clone https://github.com/Abhipbth0/AuraFX-Currency-Converter.git

# 2. Navigate to directory
cd AuraFX-Currency-Converter

# 3. Open directly in default web browser
open index.html

# OR run with Python's built-in HTTP server:
python3 -m http.server 8080
# Visit: http://localhost:8080
```

---

## 📑 Table of Contents
- [Project Overview](#-project-overview)
- [Backend & API Integration](#-backend--api-integration-how-frankfurter-works)
- [Complete Feature Suite](#-complete-feature-suite)
- [Detailed Folder Structure](#-detailed-folder-structure)
- [Tech Stack](#-tech-stack)
- [Privacy & Security Architecture](#-privacy--security-architecture)
- [Live Deployment on GitHub Pages](#-live-deployment-on-github-pages)
- [Author & Acknowledgments](#-author--acknowledgments)

---

## 🌐 Project Overview

AuraFX is designed like a Bloomberg/Wise financial terminal with a clean, light luxury aesthetic. Rather than acting as a simple exchange calculator, it functions as a comprehensive currency intelligence platform:
- Provides **real-time mid-market reference rates** directly from the European Central Bank.
- Enables **historical time-travel** back to 1999 (the inception of the Euro).
- Offers **freelancer income analytics** to expose hidden bank/PayPal rate markups.
- Offers **offline traveler tools**, including a phone lockscreen wallpaper generator.
- Includes an **interactive SVG world map** and **natural language voice input**.

---

## 🔌 Backend & API Integration (How Frankfurter Works)

AuraFX relies on the **European Central Bank (ECB)** reference rates served through the open-source **Frankfurter API** (`https://api.frankfurter.dev/v1/`).

### Key Endpoints Utilized:

| Endpoint | Method | Purpose in AuraFX |
| :--- | :--- | :--- |
| `/v1/latest?amount={amt}&base={from}&symbols={to}` | `GET` | **Direct Server Calculation:** Computes converted values on the server with zero client-side floating-point rounding errors. |
| `/v1/{YYYY-MM-DD}?base={from}&symbols={to}` | `GET` | **Time Travel Inspector:** Fetches the exact ECB reference rate on any single calendar date from 4 January 1999 to today. |
| `/v1/{startDate}..{endDate}?base={base}&symbols={c1,c2,...}` | `GET` | **Multi-Symbol Historical Series:** Powers the Comparative Overlay Chart and the 30-Day Timing Advisor. |
| `/v1/currencies` | `GET` | **Dynamic Master Directory:** Live-syncs the master list of all officially tracked ECB world currencies. |

### Smart Client-Side Resiliency & Failover Architecture:
1. **Primary & Secondary Failover:** AuraFX automatically tries the primary endpoint (`api.frankfurter.dev`). If a network timeout or DNS glitch occurs, it automatically falls back to `api.frankfurter.app`.
2. **Weekend / Holiday Auto-Step Algorithm:** The European Central Bank does not publish rates on weekends or TARGET bank holidays. When a user requests a past date falling on a Saturday, Sunday, or holiday, AuraFX automatically walks backward up to 4 days to lock onto the nearest active trading session seamlessly.
3. **In-Memory Cache:** All fetched base currency datasets are cached with timestamps (`10-minute TTL`) to eliminate redundant network traffic and maximize responsiveness.

---

## 🚀 Complete Feature Suite

### 1. Instant Currency Converter with Server-Side Direct Precision
- Real-time conversion triggered instantaneously as you type.
- Direct server-calculated multiplication from Frankfurter ensures institutional accuracy.
- Displays direct rate (`1 USD = 93.00 INR`), inverse rate (`1 INR = 0.0107 USD`), and the ECB rate timestamp.
- Quick preset chips (`+100`, `+500`, `+1K`, `+5K`, `+10K`).
- One-click **Copy Calculation** to clipboard and **Native Web Share API** integration.

### 2. Time Travel Rate Inspector (1999 to Present)
- Date picker spanning over 25+ years of daily currency history.
- Historical milestones: **Y2K (2000)**, **Lehman Brothers Crash (2008)**, **COVID-19 Market Dip (March 2020)**, **5 Years Ago**, and **10 Years Ago**.
- Renders a comparative **Then vs Today** yield card with percentage change (`+113.8%`) and a dynamic contextual insight explanation.

### 3. Natural Language & Voice Search Omnibar
- Google-style unified search bar supporting natural language input:
  - Examples: `"500 USD to INR"`, `"1000 EUR in GBP"`, `"250 CAD to AUD"`, `"50000 JPY to USD"`.
- Built-in **Web Speech API** voice recognition with an animated pulsing microphone.
- Intelligent parser extracts numerical amounts and currency identifiers automatically.

### 4. Forex Buy / Sell Timing Advisor (Forex Signal Meter)
- Fetches 30-day historical time-series data from Frankfurter.
- Computes **30-Day Period High**, **30-Day Period Low**, and **30-Day Simple Moving Average (SMA)**.
- Renders a responsive speed-o-meter gauge indicating whether the market position is currently favorable to **Send Money Home** (top 25% of range) or **Accumulate/Buy Foreign Currency** (bottom 25% of range).

### 5. Freelancer & Remote Worker "In-Hand" Payout Calculator
- Real-world payment gateway breakdown for international developers, designers, and exporters:
  - **AuraFX Mid-Market (ECB):** 100% kept (0% markup baseline).
  - **Wise / Stripe Direct:** ~1.8% average processing deduction.
  - **Commercial Bank SWIFT Wire:** ~$20 flat wire fee + 2.0% bank FX spread.
  - **PayPal International:** 4.4% transaction cut + 3.5% hidden currency spread (~7.9% total loss).
- Highlights exactly how much money is lost to hidden spreads.

### 6. Traveler's Pocket "Lockscreen Cheat Sheet" Generator
- Mobile street market & taxi cheat sheet table for standard denominations (`5, 10, 20, 50, 100, 200, 500, 1000`).
- **1-Click Lockscreen Wallpaper Exporter:** An HTML5 `<canvas>` renders a crisp **1080x1920 HD mobile wallpaper** with official ECB dates, currency flags, and high-contrast tables. Travelers can download and set it as their phone wallpaper for offline roaming.

### 7. Interactive SVG World Currency Map
- Minimalist, vector-rendered interactive world map.
- Hovering over countries (USA, UK, Eurozone, India, Japan, Australia, Canada, China, Brazil, Mexico, etc.) displays a floating card with country flags, currency symbols, and live conversion rates.
- Clicking any country instantly sets it as the active target currency and smoothly scrolls to the converter.

### 8. Multi-Currency Comparative Overlay Chart
- Compare up to 4 currencies simultaneously against a base currency on a single Chart.js canvas.
- Normalized by **percentage change (% gain/loss)** over 7D, 30D, 90D, or 1Y so currencies of vastly different nominal values (e.g. JPY 159 vs EUR 0.91) can be directly analyzed side-by-side.

### 9. Live ECB Master Currencies Directory
- Dynamically fetches the full list of European Central Bank currencies from `/v1/currencies`.
- Searchable card grid displaying country flags, ISO codes, names, symbols, and real-time exchange rates relative to the active base currency.

### 10. Synthesized Web Audio Haptic Feedback
- Generates realistic, non-intrusive UI sound effects (soft click, swap whoosh, success pop) using the browser's native **Web Audio API** oscillators.
- Toggleable on/off via the volume button in the navbar.

---

## 📁 Detailed Folder Structure

```
AuraFX-Currency-Converter/
│
├── .github/                              # GitHub community & CI files
│   ├── ISSUE_TEMPLATE/
│   │   ├── bug_report.md                 # Standardized bug reporting template
│   │   └── feature_request.md            # Feature proposal template
│   └── PULL_REQUEST_TEMPLATE.md          # Pull request checklist
│
├── .gitignore                            # Excludes OS (.DS_Store), IDE, and temporary files
├── index.html                            # Semantic HTML5 structure, SVG map, modals & SEO tags
├── style.css                             # Custom CSS design system, typography & animations
├── app.js                                # Frankfurter API engine, Chart.js, audio & DOM state
├── manifest.json                         # PWA manifest for installable web app capabilities
├── robots.txt                            # Search engine crawler instructions
└── README.md                             # Comprehensive documentation & setup guide
```

---

## 💻 Tech Stack

- **Markup:** HTML5 (Semantic elements, SVG vector map, Accessibility attributes)
- **Styling:** Vanilla CSS3 (Custom properties, CSS Grid, Flexbox, Keyframe animations, Glassmorphism)
- **Scripting:** Vanilla JavaScript (ES6+, Async/Await, Canvas API, Web Audio API, Web Speech API)
- **Data Source:** [Frankfurter API](https://frankfurter.dev) (European Central Bank)
- **Data Visualization:** [Chart.js](https://www.chartjs.org/)
- **Icons:** [Lucide Icons](https://lucide.dev/)
- **Flags:** [FlagCDN](https://flagcdn.com/)
- **Typography:** Google Fonts ([Plus Jakarta Sans](https://fonts.google.com/specimen/Plus+Jakarta+Sans) & [Outfit](https://fonts.google.com/specimen/Outfit))

---

## 🛡️ Privacy & Security Architecture

1. **Zero Secrets / API Keys Needed:** Powered by the open-source Frankfurter API which requires no private keys or tokens. No risk of leaked API credentials.
2. **100% Client-Side Execution:** Your financial calculations, input amounts, and voice transcripts are processed in your browser. No user queries are logged or sent to private backend databases.
3. **Cookie-Free & Zero Tracking:** No third-party tracking scripts, trackers, or cookies.
4. **Sanitized Inputs:** All inputs and transcripts are strictly sanitized with `escapeHTML` to prevent cross-site scripting (XSS).

---

## 🌐 Live Deployment on GitHub Pages

Deploy your own live version in 30 seconds for free:

1. Push this repository to GitHub.
2. Navigate to your repository's **Settings** tab.
3. In the left sidebar, click **Pages** (under *Code and automation*).
4. Under **Branch**, select `main` and root directory `/ (root)`.
5. Click **Save**.
6. Your website will be live at:
   ```
   https://Abhipbth0.github.io/AuraFX-Currency-Converter/
   ```

---

## 👨‍💻 Author & Acknowledgments

- **Creator & Developer:** [Abhishek Patel](https://github.com/Abhipbth0)
- **GitHub Profile:** [@Abhipbth0](https://github.com/Abhipbth0)
- **Data Attribution:** Exchange rates published daily by the **European Central Bank (ECB)** and served via the open-source **Frankfurter API** created by Hakan Ensari.

---

### 📜 License
This project is open-source and distributed under the **[MIT License](LICENSE)**.

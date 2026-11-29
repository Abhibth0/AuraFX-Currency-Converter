# 💎 AuraFX — Institutional Currency Intelligence & Exchange Suite

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/licenses/MIT)
[![Data: European Central Bank](https://img.shields.io/badge/Data-European%20Central%20Bank-003399.svg)](https://www.ecb.europa.eu/)
[![API: Frankfurter](https://img.shields.io/badge/API-Frankfurter%20dev-4f46e5.svg)](https://frankfurter.dev)
[![PWA Ready](https://img.shields.io/badge/PWA-Ready-10b981.svg)](#)
[![Zero Tracking](https://img.shields.io/badge/Privacy-100%25%20Client--Side-emerald.svg)](#privacy--security)

A high-end, light-themed institutional currency conversion and foreign exchange market intelligence suite built with vanilla **HTML5**, **CSS3**, and **modern JavaScript**, powered directly by reference rates published by the **European Central Bank (ECB)** via the open-source **Frankfurter API**.

---

## 🌟 Key Features

- **⚡ Direct Server-Side Calculation:** Leverages Frankfurter API's server calculation for high numerical precision without client-side rounding drift.
- **⏳ Time Travel Rate Inspector (1999–Present):** Query any day back to 4 January 1999 with intelligent weekend/bank-holiday nearest business day fallback. Includes historical milestones (Y2K, 2008 Crash, COVID Dip).
- **🎙️ Natural Language & Voice Search Omnibar:** Converts queries typed or spoken naturally (e.g., *"500 USD to INR"* or *"120 EUR in GBP"*) powered by the Web Speech API.
- **📈 Forex Buy / Sell Timing Advisor:** Computes 30-day statistical ranges, moving averages, and renders an interactive speedometer gauge with custom advice for remitters and travelers.
- **💼 Freelancer "In-Hand" Payout Calculator:** Side-by-side comparison of real mid-market payout vs. hidden spreads and transaction fees from Wise, bank SWIFT wire transfers, and PayPal.
- **🧳 Traveler's Pocket "Lockscreen Cheat Sheet":** Pocket currency conversion table with a built-in **1080x1920 HD lockscreen wallpaper canvas generator** for offline trips abroad.
- **🗺️ Interactive SVG World Currency Map:** Clean vector world map with hovering exchange rate cards and 1-click currency switching.
- **📊 Multi-Currency Comparative Overlay Chart:** Plots up to 4 currencies simultaneously on a normalized percentage-change Chart.js canvas.
- **📚 Live ECB Master Directory:** Live-syncs with `/v1/currencies` to display all supported world currencies with country flags and real-time rates.
- **🔊 Synthesized Web Audio Haptics:** Pure Web Audio API synthesized tactile sound effects for swaps and clicks with audio toggle.

---

## 🛡️ Privacy & Security Architecture

- **Zero Secrets / API Keys Needed:** Powered by the open-source Frankfurter API which requires no private keys or tokens. No risk of leaked API credentials.
- **100% Client-Side Execution:** Your financial calculations, input amounts, and voice transcripts are processed in your browser. No user queries are logged or sent to private backend databases.
- **Cookie-Free & Zero Tracking:** No third-party tracking scripts, trackers, or cookies.
- **Sanitized Inputs:** All inputs and transcripts are strictly sanitized to prevent cross-site scripting (XSS).

---

## 📁 Repository Structure

```
├── .github/
│   ├── ISSUE_TEMPLATE/
│   │   ├── bug_report.md
│   │   └── feature_request.md
│   └── PULL_REQUEST_TEMPLATE.md
├── .gitignore               # Ignores OS, IDE, and log files
├── index.html               # Semantic HTML5 markup, SVG map, and modals
├── style.css                # Custom CSS design system, keyframes, and layout
├── app.js                   # Frankfurter API engine, Chart.js, and audio synthesis
├── manifest.json            # PWA manifest for installable web app
├── robots.txt               # Search engine crawler permissions
└── README.md                # Project documentation
```

---

## 🚀 How to Run Locally

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/aurafx-currency-converter.git

# Navigate to the project directory
cd aurafx-currency-converter

# Open directly in browser
open index.html

# Or run with a local HTTP server
python3 -m http.server 8080
```
Open `http://localhost:8080` in your web browser.

---

## 📤 Step-by-Step GitHub Push Guide

To push this repository to your personal GitHub account:

### 1. Initialize Git & Create First Commit
```bash
git init
git add .
git commit -m "feat: complete AuraFX institutional currency converter suite"
git branch -M main
```

### 2. Connect to Your GitHub Repository
1. Go to [GitHub.com](https://github.com) and click **New Repository**.
2. Name it (e.g. `aurafx-currency-converter`), leave it **Public**, and **do not** check "Initialize with README".
3. Link your local repository and push:
```bash
git remote add origin https://github.com/YOUR_USERNAME/aurafx-currency-converter.git
git push -u origin main
```

### 3. Deploy Live for Free on GitHub Pages (Optional)
1. In your GitHub repository, click **Settings** → **Pages** (under the Code and automation sidebar).
2. Under **Build and deployment** → **Source**, select `Deploy from a branch`.
3. Choose branch: `main` and folder: `/ (root)`. Click **Save**.
4. In ~60 seconds, your website will be live at: `https://YOUR_USERNAME.github.io/aurafx-currency-converter/`!

---

## 📜 License & Disclaimers

- **License:** Distributed under the MIT License.
- **Data Disclaimer:** Foreign exchange reference rates are published daily by the European Central Bank (ECB) and provided via the Frankfurter API for informational and educational purposes only.

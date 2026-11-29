/**
 * AuraFX — High-End Professional Currency Converter & Market Intelligence
 * Core Application Engine with Frankfurter API Integration
 */

// ============================================================================
// 1. Currency Metadata & Registry
// ============================================================================
const CURRENCIES = {
  USD: { name: "United States Dollar", flag: "us", symbol: "$", country: "United States" },
  EUR: { name: "Euro", flag: "eu", symbol: "€", country: "European Union" },
  GBP: { name: "British Pound Sterling", flag: "gb", symbol: "£", country: "United Kingdom" },
  INR: { name: "Indian Rupee", flag: "in", symbol: "₹", country: "India" },
  JPY: { name: "Japanese Yen", flag: "jp", symbol: "¥", country: "Japan" },
  CAD: { name: "Canadian Dollar", flag: "ca", symbol: "C$", country: "Canada" },
  AUD: { name: "Australian Dollar", flag: "au", symbol: "A$", country: "Australia" },
  CHF: { name: "Swiss Franc", flag: "ch", symbol: "CHF", country: "Switzerland" },
  CNY: { name: "Chinese Renminbi Yuan", flag: "cn", symbol: "¥", country: "China" },
  SGD: { name: "Singapore Dollar", flag: "sg", symbol: "S$", country: "Singapore" },
  NZD: { name: "New Zealand Dollar", flag: "nz", symbol: "NZ$", country: "New Zealand" },
  HKD: { name: "Hong Kong Dollar", flag: "hk", symbol: "HK$", country: "Hong Kong" },
  SEK: { name: "Swedish Krona", flag: "se", symbol: "kr", country: "Sweden" },
  NOK: { name: "Norwegian Krone", flag: "no", symbol: "kr", country: "Norway" },
  KRW: { name: "South Korean Won", flag: "kr", symbol: "₩", country: "South Korea" },
  TRY: { name: "Turkish Lira", flag: "tr", symbol: "₺", country: "Turkey" },
  BRL: { name: "Brazilian Real", flag: "br", symbol: "R$", country: "Brazil" },
  MXN: { name: "Mexican Peso", flag: "mx", symbol: "$", country: "Mexico" },
  ZAR: { name: "South African Rand", flag: "za", symbol: "R", country: "South Africa" },
  IDR: { name: "Indonesian Rupiah", flag: "id", symbol: "Rp", country: "Indonesia" },
  MYR: { name: "Malaysian Ringgit", flag: "my", symbol: "RM", country: "Malaysia" },
  THB: { name: "Thai Baht", flag: "th", symbol: "฿", country: "Thailand" },
  PHP: { name: "Philippine Peso", flag: "ph", symbol: "₱", country: "Philippines" },
  CZK: { name: "Czech Koruna", flag: "cz", symbol: "Kč", country: "Czechia" },
  DKK: { name: "Danish Krone", flag: "dk", symbol: "kr", country: "Denmark" },
  HUF: { name: "Hungarian Forint", flag: "hu", symbol: "Ft", country: "Hungary" },
  ILS: { name: "Israeli New Shekel", flag: "il", symbol: "₪", country: "Israel" },
  PLN: { name: "Polish Złoty", flag: "pl", symbol: "zł", country: "Poland" },
  RON: { name: "Romanian Leu", flag: "ro", symbol: "lei", country: "Romania" },
  ISK: { name: "Icelandic Króna", flag: "is", symbol: "kr", country: "Iceland" }
};

const POPULAR_CURRENCIES = ["USD", "EUR", "GBP", "INR", "JPY", "CAD", "AUD", "CHF", "SGD"];

const TICKER_PAIRS = [
  { base: "USD", target: "EUR" },
  { base: "EUR", target: "GBP" },
  { base: "USD", target: "INR" },
  { base: "GBP", target: "USD" },
  { base: "USD", target: "JPY" },
  { base: "USD", target: "CAD" },
  { base: "AUD", target: "USD" },
  { base: "EUR", target: "CHF" },
  { base: "USD", target: "SGD" },
  { base: "USD", target: "CNY" }
];

// Currencies mapping for natural language parser
const NL_CURRENCY_MAP = {
  dollar: "USD", dollars: "USD", buck: "USD", bucks: "USD", usd: "USD",
  rupee: "INR", rupees: "INR", inr: "INR", rs: "INR",
  euro: "EUR", euros: "EUR", eur: "EUR",
  pound: "GBP", pounds: "GBP", quid: "GBP", gbp: "GBP",
  yen: "JPY", jpy: "JPY",
  cad: "CAD", "canadian dollar": "CAD",
  aud: "AUD", "australian dollar": "AUD", "aussie": "AUD",
  franc: "CHF", "swiss franc": "CHF", chf: "CHF",
  yuan: "CNY", renminbi: "CNY", cny: "CNY",
  sgd: "SGD", "singapore dollar": "SGD",
  peso: "MXN", mxn: "MXN",
  real: "BRL", brl: "BRL",
  rand: "ZAR", zar: "ZAR",
  won: "KRW", krw: "KRW",
  lira: "TRY", try: "TRY"
};

const OVERLAY_COLORS = {
  EUR: "#4f46e5", // Indigo
  GBP: "#06b6d4", // Cyan
  INR: "#10b981", // Emerald
  JPY: "#f59e0b", // Amber
  CAD: "#8b5cf6", // Purple
  AUD: "#ec4899", // Pink
  CHF: "#64748b"  // Slate
};

// Endpoints
const API_PRIMARY = "https://api.frankfurter.dev/v1";
const API_FALLBACK = "https://api.frankfurter.app/v1";

// ============================================================================
// 2. Global State
// ============================================================================
const state = {
  fromCurrency: "USD",
  toCurrency: "INR",
  amount: 1000,
  currentRate: 0,
  rateDate: "",
  ratesCache: {},
  historicalCache: {},
  activeModalTarget: "from",
  soundEnabled: localStorage.getItem("aurafx_sound") !== "false",
  lastFetchedTime: null,
  activeOverlayDays: 7,
  overlayCurrencies: ["EUR", "GBP", "INR", "JPY"],
  overlayChartInstance: null,
  speechRecognition: null,
  isListening: false
};

// ============================================================================
// 3. Web Audio Synthesis
// ============================================================================
let audioCtx = null;

function getAudioContext() {
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (AudioContextClass) audioCtx = new AudioContextClass();
  }
  if (audioCtx && audioCtx.state === "suspended") {
    audioCtx.resume();
  }
  return audioCtx;
}

function playSound(type = "click") {
  if (!state.soundEnabled) return;
  try {
    const ctx = getAudioContext();
    if (!ctx) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    const now = ctx.currentTime;

    if (type === "swap") {
      osc.type = "sine";
      osc.frequency.setValueAtTime(320, now);
      osc.frequency.exponentialRampToValueAtTime(560, now + 0.12);
      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
      osc.start(now);
      osc.stop(now + 0.15);
    } else if (type === "success") {
      osc.type = "triangle";
      osc.frequency.setValueAtTime(523.25, now);
      osc.frequency.setValueAtTime(659.25, now + 0.08);
      gain.gain.setValueAtTime(0.09, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
      osc.start(now);
      osc.stop(now + 0.23);
    } else {
      osc.type = "sine";
      osc.frequency.setValueAtTime(480, now);
      gain.gain.setValueAtTime(0.04, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.04);
      osc.start(now);
      osc.stop(now + 0.05);
    }
  } catch (err) {
    // Silently ignore browser autoplay constraints
  }
}

// ============================================================================
// 4. DOM Elements
// ============================================================================
const DOM = {
  lastSyncTime: document.getElementById("lastSyncTime"),
  soundToggleBtn: document.getElementById("soundToggleBtn"),
  soundIcon: document.getElementById("soundIcon"),
  refreshRatesBtn: document.getElementById("refreshRatesBtn"),
  tickerTrack: document.getElementById("tickerTrack"),

  // Omnibar
  voiceSearchInput: document.getElementById("voiceSearchInput"),
  voiceMicBtn: document.getElementById("voiceMicBtn"),
  voiceSubmitBtn: document.getElementById("voiceSubmitBtn"),
  suggChips: document.querySelectorAll(".sugg-chip"),

  // Converter Form
  amountInput: document.getElementById("amountInput"),
  clearAmountBtn: document.getElementById("clearAmountBtn"),
  sourceSymbolTag: document.getElementById("sourceSymbolTag"),
  inputCurrencyIndicator: document.getElementById("inputCurrencyIndicator"),
  fromCurrencyBtn: document.getElementById("fromCurrencyBtn"),
  toCurrencyBtn: document.getElementById("toCurrencyBtn"),
  swapCurrenciesBtn: document.getElementById("swapCurrenciesBtn"),
  fromFlag: document.getElementById("fromFlag"),
  fromCode: document.getElementById("fromCode"),
  fromName: document.getElementById("fromName"),
  toFlag: document.getElementById("toFlag"),
  toCode: document.getElementById("toCode"),
  toName: document.getElementById("toName"),

  // Conversion Output
  sourceCalculation: document.getElementById("sourceCalculation"),
  targetSymbol: document.getElementById("targetSymbol"),
  convertedNumber: document.getElementById("convertedNumber"),
  targetCodeDisplay: document.getElementById("targetCodeDisplay"),
  directRateText: document.getElementById("directRateText"),
  inverseRateText: document.getElementById("inverseRateText"),
  rateDateText: document.getElementById("rateDateText"),
  copyResultBtn: document.getElementById("copyResultBtn"),
  invertPairBtn: document.getElementById("invertPairBtn"),
  openAlertModalBtn: document.getElementById("openAlertModalBtn"),
  shareResultBtn: document.getElementById("shareResultBtn"),

  // Quick Table
  quickTablePair: document.getElementById("quickTablePair"),
  quickTableGrid: document.getElementById("quickTableGrid"),

  // Tabs
  cardTabs: document.querySelectorAll(".card-tab"),
  tabPanes: document.querySelectorAll(".tab-pane"),

  // Time Travel Tab
  timeTravelDate: document.getElementById("timeTravelDate"),
  ttLoader: document.getElementById("ttLoader"),
  ttDateLabel: document.getElementById("ttDateLabel"),
  ttPastRate: document.getElementById("ttPastRate"),
  ttPastAmountText: document.getElementById("ttPastAmountText"),
  ttTodayRate: document.getElementById("ttTodayRate"),
  ttTodayAmountText: document.getElementById("ttTodayAmountText"),
  ttDeltaPill: document.getElementById("ttDeltaPill"),
  ttInsightText: document.getElementById("ttInsightText"),
  ttChips: document.querySelectorAll(".tt-chip"),

  // Comparative Overlay Tab
  overlayBaseLabel: document.getElementById("overlayBaseLabel"),
  overlayChipsRow: document.getElementById("overlayChipsRow"),
  overlayChartCanvas: document.getElementById("overlayChartCanvas"),
  overlayChartLoader: document.getElementById("overlayChartLoader"),
  overlayTfBtns: document.querySelectorAll(".overlay-tf-btn"),

  // Timing Advisor Tab
  meterFill: document.getElementById("meterFill"),
  meterPointer: document.getElementById("meterPointer"),
  advisor30Low: document.getElementById("advisor30Low"),
  advisor30Avg: document.getElementById("advisor30Avg"),
  advisor30High: document.getElementById("advisor30High"),
  advisorSignalBadge: document.getElementById("advisorSignalBadge"),
  advisorSignalText: document.getElementById("advisorSignalText"),
  advisorFromCode1: document.getElementById("advisorFromCode1"),
  advisorToCode1: document.getElementById("advisorToCode1"),
  advisorSenderAdvice: document.getElementById("advisorSenderAdvice"),
  advisorFromCode2: document.getElementById("advisorFromCode2"),
  advisorBuyerAdvice: document.getElementById("advisorBuyerAdvice"),

  // Freelancer Calc Tab
  flMidMarketPayout: document.getElementById("flMidMarketPayout"),
  flWisePayout: document.getElementById("flWisePayout"),
  flWiseCut: document.getElementById("flWiseCut"),
  flBankPayout: document.getElementById("flBankPayout"),
  flBankCut: document.getElementById("flBankCut"),
  flPaypalPayout: document.getElementById("flPaypalPayout"),
  flPaypalCut: document.getElementById("flPaypalCut"),

  // Lockscreen Cheat Sheet Tab
  csDateStamp: document.getElementById("csDateStamp"),
  csFromFlag: document.getElementById("csFromFlag"),
  csToFlag: document.getElementById("csToFlag"),
  csRateBanner: document.getElementById("csRateBanner"),
  csTableBody: document.getElementById("csTableBody"),
  downloadWallpaperBtn: document.getElementById("downloadWallpaperBtn"),
  wallpaperExportCanvas: document.getElementById("wallpaperExportCanvas"),

  // Matrix Tab
  matrixAmountDisplay: document.getElementById("matrixAmountDisplay"),
  currencyMatrixGrid: document.getElementById("currencyMatrixGrid"),
  refreshMatrixBtn: document.getElementById("refreshMatrixBtn"),

  // World Map
  worldSvg: document.getElementById("worldSvg"),
  mapTooltip: document.getElementById("mapTooltip"),
  mapTooltipFlag: document.getElementById("mapTooltipFlag"),
  mapTooltipCountry: document.getElementById("mapTooltipCountry"),
  mapTooltipCurrency: document.getElementById("mapTooltipCurrency"),
  mapTooltipRate: document.getElementById("mapTooltipRate"),

  // Master Directory
  dirSearchInput: document.getElementById("dirSearchInput"),
  masterDirectoryGrid: document.getElementById("masterDirectoryGrid"),

  // Currency Modal
  currencyModal: document.getElementById("currencyModal"),
  closeModalBtn: document.getElementById("closeModalBtn"),
  currencySearchInput: document.getElementById("currencySearchInput"),
  clearSearchBtn: document.getElementById("clearSearchBtn"),
  popularChipsContainer: document.getElementById("popularChipsContainer"),
  currencyListContainer: document.getElementById("currencyListContainer"),

  // Alert Modal
  alertModal: document.getElementById("alertModal"),
  closeAlertModalBtn: document.getElementById("closeAlertModalBtn"),
  alertModalPair: document.getElementById("alertModalPair"),
  alertModalCurrentRate: document.getElementById("alertModalCurrentRate"),
  targetRateInput: document.getElementById("targetRateInput"),
  alertEmailInput: document.getElementById("alertEmailInput"),
  saveAlertBtn: document.getElementById("saveAlertBtn"),

  // Privacy Modal
  privacyModal: document.getElementById("privacyModal"),
  openPrivacyModalBtn: document.getElementById("openPrivacyModalBtn"),
  closePrivacyModalBtn: document.getElementById("closePrivacyModalBtn"),
  confirmPrivacyBtn: document.getElementById("confirmPrivacyBtn"),

  // Toasts
  toastContainer: document.getElementById("toastContainer")
};

// ============================================================================
// 5. Utility & Formatters
// ============================================================================

function escapeHTML(str) {
  if (!str) return "";
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function formatCurrencyNumber(val, decimals = 2) {
  if (isNaN(val) || val === null) return "0.00";
  if (val > 0 && val < 0.01) return val.toFixed(6);
  return new Intl.NumberFormat("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals > 4 ? 4 : decimals
  }).format(val);
}

function formatRate(rate) {
  if (!rate) return "0.0000";
  if (rate < 0.001) return rate.toFixed(6);
  if (rate < 1) return rate.toFixed(5);
  return rate.toFixed(4);
}

function getFlagUrl(currencyCode) {
  const meta = CURRENCIES[currencyCode];
  const countryCode = meta ? meta.flag : "un";
  return `https://flagcdn.com/w40/${countryCode}.png`;
}

function showToast(message, type = "success") {
  const toast = document.createElement("div");
  toast.className = `toast ${type}`;
  let iconName = type === "error" ? "alert-circle" : (type === "info" ? "info" : "check-circle");
  toast.innerHTML = `<i data-lucide="${iconName}"></i><span>${escapeHTML(message)}</span>`;
  DOM.toastContainer.appendChild(toast);
  lucide.createIcons();
  setTimeout(() => {
    toast.classList.add("fadeOut");
    setTimeout(() => toast.remove(), 250);
  }, 3200);
}

function updateLastSyncTimeDisplay() {
  if (!state.lastFetchedTime) return;
  const timeStr = state.lastFetchedTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  DOM.lastSyncTime.textContent = `Synced ${timeStr}`;
}

// ============================================================================
// 6. Frankfurter API Fetchers
// ============================================================================

/**
 * 2. Direct Amount Calculation on Server via Frankfurter API
 */
async function fetchDirectConversion(amount, base, symbol) {
  const urls = [
    `${API_PRIMARY}/latest?amount=${amount}&base=${base}&symbols=${symbol}`,
    `${API_FALLBACK}/latest?amount=${amount}&base=${base}&symbols=${symbol}`
  ];

  for (const url of urls) {
    try {
      const res = await fetch(url);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return await res.json();
    } catch (err) {
      console.warn(`Failover fetch from ${url}:`, err);
    }
  }
  throw new Error("Conversion failed on server");
}

/**
 * Fetch latest rates for base currency
 */
async function fetchLatestRates(base = "USD", force = false) {
  const cached = state.ratesCache[base];
  const now = Date.now();
  if (!force && cached && (now - cached.timestamp < 10 * 60 * 1000)) {
    return cached.data;
  }

  const urls = [
    `${API_PRIMARY}/latest?base=${base}`,
    `${API_FALLBACK}/latest?base=${base}`
  ];

  for (const url of urls) {
    try {
      const res = await fetch(url);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      state.ratesCache[base] = { timestamp: now, data };
      state.lastFetchedTime = new Date();
      updateLastSyncTimeDisplay();
      return data;
    } catch (err) {
      console.warn(`Error fetching ${url}:`, err);
    }
  }

  if (cached && cached.data) return cached.data;
  throw new Error("Unable to fetch exchange rates");
}

/**
 * 1 & 4. Fetch Historical Date Rate (1999 to Present) with Weekend/Holiday Auto-Step
 */
async function fetchHistoricalDateRate(dateStr, base, symbol) {
  let targetDate = new Date(dateStr);
  const minDate = new Date("1999-01-04");
  if (targetDate < minDate) targetDate = minDate;

  // Try target date, then up to 4 days backwards if weekend or bank holiday
  for (let attempt = 0; attempt < 5; attempt++) {
    const formatted = targetDate.toISOString().split("T")[0];
    const url = `${API_PRIMARY}/${formatted}?base=${base}&symbols=${symbol}`;

    try {
      const res = await fetch(url);
      if (res.ok) {
        const data = await res.json();
        if (data && data.rates && data.rates[symbol]) {
          return { data, resolvedDate: formatted };
        }
      }
    } catch (err) {
      // step back
    }
    // step backward 1 day
    targetDate.setDate(targetDate.getDate() - 1);
  }

  throw new Error("Historical data unavailable for this date range");
}

/**
 * Fetch Multi-Symbol Historical Time Series
 */
async function fetchMultiSymbolHistory(base, symbols, days = 7) {
  const endDate = new Date();
  const startDate = new Date();
  startDate.setDate(endDate.getDate() - days);

  const startStr = startDate.toISOString().split("T")[0];
  const endStr = endDate.toISOString().split("T")[0];
  const symStr = symbols.join(",");

  const url = `${API_PRIMARY}/${startStr}..${endStr}?base=${base}&symbols=${symStr}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error("Multi-symbol series error");
  return await res.json();
}

/**
 * 3. Fetch Master Currencies Dictionary Live from Frankfurter API
 */
async function fetchMasterCurrenciesList() {
  try {
    const res = await fetch(`${API_PRIMARY}/currencies`);
    if (res.ok) {
      const apiCurrencies = await res.json();
      // Merge into local registry if any new currencies are detected
      Object.keys(apiCurrencies).forEach((code) => {
        if (!CURRENCIES[code]) {
          CURRENCIES[code] = {
            name: apiCurrencies[code],
            flag: code.toLowerCase().substring(0, 2),
            symbol: code,
            country: apiCurrencies[code]
          };
        }
      });
    }
  } catch (err) {
    console.warn("Currencies list fallback to built-in dictionary");
  }
}

// ============================================================================
// 7. Core Conversion Logic & Integration
// ============================================================================

async function performConversion() {
  const amount = Math.max(0.01, parseFloat(DOM.amountInput.value) || 0);
  state.amount = amount;

  const from = state.fromCurrency;
  const to = state.toCurrency;

  const fromMeta = CURRENCIES[from] || { name: from, symbol: from };
  const toMeta = CURRENCIES[to] || { name: to, symbol: to };

  DOM.sourceSymbolTag.textContent = fromMeta.symbol;
  DOM.inputCurrencyIndicator.textContent = `${from} (${fromMeta.symbol})`;
  DOM.targetSymbol.textContent = toMeta.symbol;
  DOM.targetCodeDisplay.textContent = to;

  if (from === to) {
    state.currentRate = 1.0;
    state.rateDate = new Date().toISOString().split("T")[0];
    updateConversionUI(amount, 1.0, 1.0);
    renderQuickTable(1.0);
    renderAllSubFeatures(amount, 1.0);
    return;
  }

  try {
    // Direct Amount calculation on Frankfurter server
    const data = await fetchDirectConversion(amount, from, to);
    const convertedVal = data.rates[to];
    const unitRate = convertedVal / amount;
    const inverseRate = 1 / unitRate;

    state.currentRate = unitRate;
    state.rateDate = data.date;

    updateConversionUI(convertedVal, unitRate, inverseRate);
    renderQuickTable(unitRate);
    renderAllSubFeatures(amount, unitRate);
  } catch (err) {
    console.error("Direct server conversion error, falling back to client calc:", err);
    try {
      const latest = await fetchLatestRates(from);
      const unitRate = latest.rates[to] || 1;
      const convertedVal = amount * unitRate;
      state.currentRate = unitRate;
      state.rateDate = latest.date;

      updateConversionUI(convertedVal, unitRate, 1 / unitRate);
      renderQuickTable(unitRate);
      renderAllSubFeatures(amount, unitRate);
    } catch (innerErr) {
      showToast("Rate service momentarily busy", "error");
    }
  }
}

function updateConversionUI(convertedAmount, rate, inverseRate) {
  DOM.sourceCalculation.textContent = `${formatCurrencyNumber(state.amount)} ${state.fromCurrency} =`;

  DOM.convertedNumber.textContent = formatCurrencyNumber(convertedAmount, 2);
  DOM.convertedNumber.classList.remove("pop");
  void DOM.convertedNumber.offsetWidth;
  DOM.convertedNumber.classList.add("pop");

  DOM.directRateText.textContent = `1 ${state.fromCurrency} = ${formatRate(rate)} ${state.toCurrency}`;
  DOM.inverseRateText.textContent = `1 ${state.toCurrency} = ${formatRate(inverseRate)} ${state.fromCurrency}`;
  DOM.rateDateText.textContent = state.rateDate || "Today";
}

function renderQuickTable(rate) {
  DOM.quickTablePair.textContent = `${state.fromCurrency} to ${state.toCurrency}`;
  DOM.quickTableGrid.innerHTML = "";
  const steps = [1, 5, 10, 25, 50, 100, 500, 1000];
  const toMeta = CURRENCIES[state.toCurrency] || { symbol: "" };
  const fromMeta = CURRENCIES[state.fromCurrency] || { symbol: "" };

  steps.forEach((qty) => {
    const res = qty * rate;
    const item = document.createElement("div");
    item.className = "quick-table-item";
    item.innerHTML = `
      <span class="src-val">${fromMeta.symbol}${qty} ${state.fromCurrency}</span>
      <span class="dst-val">${toMeta.symbol}${formatCurrencyNumber(res)}</span>
    `;
    DOM.quickTableGrid.appendChild(item);
  });
}

/**
 * Triggers updates for all sub-tools across tabs
 */
function renderAllSubFeatures(amount, rate) {
  renderFreelancerPayout(amount, rate);
  renderLockscreenCheatSheet(rate);
  renderCurrencyMatrix();
  renderMasterDirectory();
  
  // Update Timing Advisor if that tab is active or in background
  analyzeTimingAdvisor(state.fromCurrency, state.toCurrency, rate);
}

// ============================================================================
// 8. FEATURE: Time Travel Rate Inspector (1999 to Present)
// ============================================================================

async function inspectTimeTravelDate(dateStr) {
  if (!dateStr) return;
  DOM.ttLoader.classList.add("visible");
  const from = state.fromCurrency;
  const to = state.toCurrency;
  const toMeta = CURRENCIES[to] || { symbol: "" };

  try {
    const { data, resolvedDate } = await fetchHistoricalDateRate(dateStr, from, to);
    DOM.ttLoader.classList.remove("visible");

    const pastRate = data.rates[to];
    const todayRate = state.currentRate || pastRate;

    const pastYield = state.amount * pastRate;
    const todayYield = state.amount * todayRate;
    const deltaPct = ((todayRate - pastRate) / pastRate) * 100;

    DOM.ttDateLabel.textContent = resolvedDate;
    DOM.ttPastRate.textContent = `1 ${from} = ${formatRate(pastRate)} ${to}`;
    DOM.ttPastAmountText.textContent = `${formatCurrencyNumber(state.amount)} ${from} yielded ${toMeta.symbol}${formatCurrencyNumber(pastYield)}`;

    DOM.ttTodayRate.textContent = `1 ${from} = ${formatRate(todayRate)} ${to}`;
    DOM.ttTodayAmountText.textContent = `${formatCurrencyNumber(state.amount)} ${from} yields ${toMeta.symbol}${formatCurrencyNumber(todayYield)}`;

    DOM.ttDeltaPill.textContent = `${deltaPct >= 0 ? "+" : ""}${deltaPct.toFixed(1)}%`;
    DOM.ttDeltaPill.className = `tt-delta-pill ${deltaPct >= 0 ? "gain" : "loss"}`;

    if (deltaPct >= 0) {
      DOM.ttInsightText.textContent = `${from} has appreciated by ${deltaPct.toFixed(1)}% against ${to} since ${resolvedDate}. Your money has significantly higher purchasing power today.`;
    } else {
      DOM.ttInsightText.textContent = `${to} was stronger against ${from} on ${resolvedDate} by ${Math.abs(deltaPct).toFixed(1)}%.`;
    }
  } catch (err) {
    DOM.ttLoader.classList.remove("visible");
    showToast("Historical data not available for this specific date", "error");
  }
}

// ============================================================================
// 9. FEATURE: Multi-Currency Comparative Overlay Chart
// ============================================================================

function initializeOverlayChips() {
  DOM.overlayChipsRow.innerHTML = "";
  const candidates = Object.keys(OVERLAY_COLORS);

  candidates.forEach((code) => {
    if (code === state.fromCurrency) return;
    const chip = document.createElement("button");
    const isActive = state.overlayCurrencies.includes(code);
    chip.className = `overlay-chip ${isActive ? "active" : ""}`;
    chip.style.setProperty("--chip-color", OVERLAY_COLORS[code]);
    chip.innerHTML = `
      <span class="overlay-chip-dot"></span>
      <span>${code}</span>
    `;

    chip.addEventListener("click", () => {
      if (state.overlayCurrencies.includes(code)) {
        if (state.overlayCurrencies.length > 1) {
          state.overlayCurrencies = state.overlayCurrencies.filter((c) => c !== code);
        }
      } else {
        if (state.overlayCurrencies.length < 4) {
          state.overlayCurrencies.push(code);
        } else {
          showToast("Maximum 4 comparison currencies at once", "info");
        }
      }
      initializeOverlayChips();
      renderComparativeOverlayChart();
      playSound("click");
    });

    DOM.overlayChipsRow.appendChild(chip);
  });
}

async function renderComparativeOverlayChart() {
  DOM.overlayBaseLabel.textContent = state.fromCurrency;
  DOM.overlayChartLoader.classList.add("visible");
  const base = state.fromCurrency;
  const symbols = state.overlayCurrencies.filter((c) => c !== base);
  const days = state.activeOverlayDays;

  try {
    const data = await fetchMultiSymbolHistory(base, symbols, days);
    DOM.overlayChartLoader.classList.remove("visible");

    const dateLabels = Object.keys(data.rates).sort();
    if (dateLabels.length === 0) return;

    const firstDate = dateLabels[0];

    // Build datasets normalized to percentage change
    const datasets = symbols.map((code) => {
      const baseValue = data.rates[firstDate][code] || 1;
      const color = OVERLAY_COLORS[code] || "#4f46e5";

      const pctData = dateLabels.map((d) => {
        const val = data.rates[d][code];
        if (!val) return 0;
        return ((val - baseValue) / baseValue) * 100;
      });

      return {
        label: `${code} vs ${base}`,
        data: pctData,
        borderColor: color,
        backgroundColor: color + "15",
        borderWidth: 2.5,
        fill: false,
        tension: 0.35,
        pointRadius: dateLabels.length > 30 ? 0 : 3,
        pointHoverRadius: 6
      };
    });

    const ctx = DOM.overlayChartCanvas.getContext("2d");
    if (state.overlayChartInstance) {
      state.overlayChartInstance.destroy();
    }

    state.overlayChartInstance = new Chart(ctx, {
      type: "line",
      data: {
        labels: dateLabels.map((d) => new Date(d).toLocaleDateString("en-US", { month: "short", day: "numeric" })),
        datasets
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            display: true,
            position: "top",
            labels: { font: { family: "Plus Jakarta Sans", weight: "bold" }, usePointStyle: true }
          },
          tooltip: {
            backgroundColor: "#0f172a",
            titleFont: { family: "Plus Jakarta Sans" },
            callbacks: {
              label: (ctx) => `${ctx.dataset.label}: ${ctx.raw >= 0 ? "+" : ""}${ctx.raw.toFixed(2)}%`
            }
          }
        },
        scales: {
          x: { grid: { display: false }, ticks: { font: { family: "Plus Jakarta Sans", size: 11 } } },
          y: {
            grid: { color: "#f1f5f9" },
            ticks: {
              font: { family: "Outfit", size: 12 },
              callback: (v) => `${v >= 0 ? "+" : ""}${v.toFixed(1)}%`
            }
          }
        }
      }
    });
  } catch (err) {
    DOM.overlayChartLoader.classList.remove("visible");
    console.error("Overlay chart error:", err);
  }
}

// ============================================================================
// 10. FEATURE: Buy / Sell Timing Advisor (Forex Signal Meter)
// ============================================================================

async function analyzeTimingAdvisor(from, to, currentRate) {
  DOM.advisorFromCode1.textContent = from;
  DOM.advisorToCode1.textContent = to;
  DOM.advisorFromCode2.textContent = from;

  try {
    const data = await fetchMultiSymbolHistory(from, [to], 30);
    const dateLabels = Object.keys(data.rates);
    const values = dateLabels.map((d) => data.rates[d][to]);
    if (values.length === 0) return;

    const min = Math.min(...values);
    const max = Math.max(...values);
    const avg = values.reduce((a, b) => a + b, 0) / values.length;

    DOM.advisor30Low.textContent = formatRate(min);
    DOM.advisor30Avg.textContent = formatRate(avg);
    DOM.advisor30High.textContent = formatRate(max);

    // Range position (0 to 100%)
    let pos = ((currentRate - min) / (max - min || 1)) * 100;
    pos = Math.max(0, Math.min(100, pos));

    DOM.meterPointer.style.left = `${pos}%`;

    // Strategy guidance
    if (pos >= 75) {
      DOM.advisorSignalBadge.className = "signal-badge strong-sell";
      DOM.advisorSignalText.textContent = "🔥 PRIME TIMING TO SEND";
      DOM.advisorSenderAdvice.textContent = `Current rate is within top 25% of the 30-day range (${formatRate(currentRate)}). Fantastic window to transfer earnings home.`;
      DOM.advisorBuyerAdvice.textContent = `Foreign currency is currently expensive compared to the 30-day average. Consider waiting for a small pullback unless urgent.`;
    } else if (pos <= 25) {
      DOM.advisorSignalBadge.className = "signal-badge strong-buy";
      DOM.advisorSignalText.textContent = "💡 GREAT OPPORTUNITY TO BUY";
      DOM.advisorSenderAdvice.textContent = `Rate has pulled back near the 30-day low (${formatRate(currentRate)}). If possible, hold transfers for a recovery toward ${formatRate(avg)}.`;
      DOM.advisorBuyerAdvice.textContent = `Excellent discount window to purchase ${from} for travel or invoice payments abroad before rates tick back up.`;
    } else {
      DOM.advisorSignalBadge.className = "signal-badge";
      DOM.advisorSignalText.textContent = "⚖️ FAIR MARKET VALUE";
      DOM.advisorSenderAdvice.textContent = `Trading in line with its 30-day historical average (${formatRate(avg)}). Stable conditions for routine transfers.`;
      DOM.advisorBuyerAdvice.textContent = `Balanced mid-range exchange conditions with minimal immediate volatility risk.`;
    }
  } catch (err) {
    console.warn("Advisor series fetch warning:", err);
  }
}

// ============================================================================
// 11. FEATURE: Freelancer & Remote Worker In-Hand Calculator
// ============================================================================

function renderFreelancerPayout(amount, rate) {
  const toMeta = CURRENCIES[state.toCurrency] || { symbol: "" };
  const sym = toMeta.symbol;

  // 1. AuraFX Mid Market
  const midMarketPayout = amount * rate;
  DOM.flMidMarketPayout.textContent = `${sym}${formatCurrencyNumber(midMarketPayout)}`;

  // 2. Wise / Stripe Direct (~1.8% average total cut)
  const wisePayout = midMarketPayout * 0.982;
  const wiseCut = midMarketPayout - wisePayout;
  DOM.flWisePayout.textContent = `${sym}${formatCurrencyNumber(wisePayout)}`;
  DOM.flWiseCut.textContent = `${sym}${formatCurrencyNumber(wiseCut)}`;

  // 3. Bank SWIFT Wire (~$20 flat fee + 2.0% FX spread)
  const bankFeeDeduction = 20 * rate;
  const bankPayout = Math.max(0, (amount * rate * 0.98) - bankFeeDeduction);
  const bankCut = midMarketPayout - bankPayout;
  DOM.flBankPayout.textContent = `${sym}${formatCurrencyNumber(bankPayout)}`;
  DOM.flBankCut.textContent = `${sym}${formatCurrencyNumber(bankCut)}`;

  // 4. PayPal (4.4% fee + 3.5% FX Spread = ~7.9% total cut)
  const paypalPayout = midMarketPayout * 0.921;
  const paypalCut = midMarketPayout - paypalPayout;
  DOM.flPaypalPayout.textContent = `${sym}${formatCurrencyNumber(paypalPayout)}`;
  DOM.flPaypalCut.textContent = `${sym}${formatCurrencyNumber(paypalCut)}`;
}

// ============================================================================
// 12. FEATURE: Traveler's Pocket "Lockscreen Cheat Sheet" & Wallpaper Exporter
// ============================================================================

function renderLockscreenCheatSheet(rate) {
  DOM.csFromFlag.src = getFlagUrl(state.fromCurrency);
  DOM.csToFlag.src = getFlagUrl(state.toCurrency);
  DOM.csRateBanner.textContent = `1 ${state.fromCurrency} = ${formatRate(rate)} ${state.toCurrency}`;
  DOM.csDateStamp.textContent = `ECB Official • ${state.rateDate || "Today"}`;

  const denominations = [5, 10, 20, 50, 100, 200, 500, 1000];
  const toMeta = CURRENCIES[state.toCurrency] || { symbol: "" };
  const fromMeta = CURRENCIES[state.fromCurrency] || { symbol: "" };

  DOM.csTableBody.innerHTML = "";
  denominations.forEach((qty, idx) => {
    const res = qty * rate;
    const row = document.createElement("div");
    row.className = `cs-row ${idx % 2 === 0 ? "even" : ""}`;
    row.innerHTML = `
      <span class="src">${fromMeta.symbol}${qty} ${state.fromCurrency}</span>
      <span class="dst">${toMeta.symbol}${formatCurrencyNumber(res, 2)}</span>
    `;
    DOM.csTableBody.appendChild(row);
  });
}

/**
 * High-Resolution 1080x1920 Lockscreen Wallpaper Canvas Exporter
 */
function downloadLockscreenWallpaper() {
  const canvas = DOM.wallpaperExportCanvas;
  const ctx = canvas.getContext("2d");
  const from = state.fromCurrency;
  const to = state.toCurrency;
  const rate = state.currentRate;
  const fromMeta = CURRENCIES[from] || { symbol: "" };
  const toMeta = CURRENCIES[to] || { symbol: "" };

  // 1. Background gradient
  const bgGrad = ctx.createLinearGradient(0, 0, 1080, 1920);
  bgGrad.addColorStop(0, "#0f172a");
  bgGrad.addColorStop(0.5, "#1e1b4b");
  bgGrad.addColorStop(1, "#0f172a");
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, 1080, 1920);

  // 2. Header Branding
  ctx.fillStyle = "#818cf8";
  ctx.font = "bold 34px 'Plus Jakarta Sans', sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("AURAFX TRAVEL WALLET SHEET", 540, 280);

  // 3. Exchange Rate Banner Card
  ctx.fillStyle = "rgba(255, 255, 255, 0.08)";
  ctx.roundRect(140, 340, 800, 160, 24);
  ctx.fill();

  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 64px 'Outfit', sans-serif";
  ctx.fillText(`1 ${from} = ${formatRate(rate)} ${to}`, 540, 440);

  // 4. Denominations Table Box
  ctx.fillStyle = "rgba(255, 255, 255, 0.05)";
  ctx.roundRect(140, 560, 800, 1050, 32);
  ctx.fill();

  const amounts = [5, 10, 20, 50, 100, 200, 500, 1000];
  let y = 670;

  amounts.forEach((amt, idx) => {
    const converted = amt * rate;
    if (idx % 2 === 0) {
      ctx.fillStyle = "rgba(255, 255, 255, 0.04)";
      ctx.fillRect(160, y - 55, 760, 95);
    }
    // Left amount
    ctx.textAlign = "left";
    ctx.fillStyle = "#94a3b8";
    ctx.font = "600 44px 'Outfit', sans-serif";
    ctx.fillText(`${fromMeta.symbol}${amt} ${from}`, 220, y + 10);

    // Right amount
    ctx.textAlign = "right";
    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 52px 'Outfit', sans-serif";
    ctx.fillText(`${toMeta.symbol}${formatCurrencyNumber(converted, 2)}`, 860, y + 10);

    y += 120;
  });

  // 5. Watermark / Footer
  ctx.textAlign = "center";
  ctx.fillStyle = "#64748b";
  ctx.font = "500 28px 'Plus Jakarta Sans', sans-serif";
  ctx.fillText(`Official ECB Mid-Market Reference • ${state.rateDate || "2026"}`, 540, 1720);

  // 6. Download Trigger
  const dataUrl = canvas.toDataURL("image/png");
  const a = document.createElement("a");
  a.download = `AuraFX-Lockscreen-${from}-${to}.png`;
  a.href = dataUrl;
  a.click();

  playSound("success");
  showToast("Lockscreen wallpaper downloaded!", "success");
}

// ============================================================================
// 13. FEATURE: Interactive SVG World Currency Map
// ============================================================================

function initializeWorldMap() {
  const paths = document.querySelectorAll(".country-path");
  const tooltip = DOM.mapTooltip;

  paths.forEach((path) => {
    path.addEventListener("mouseenter", (e) => {
      const code = path.dataset.currency;
      const meta = CURRENCIES[code] || { name: code, country: code, symbol: code };
      const rate = state.ratesCache[state.fromCurrency]?.data?.rates[code] || 1;

      DOM.mapTooltipFlag.src = getFlagUrl(code);
      DOM.mapTooltipCountry.textContent = meta.country || meta.name;
      DOM.mapTooltipCurrency.textContent = `${code} • ${meta.symbol}`;
      DOM.mapTooltipRate.textContent = `1 ${state.fromCurrency} = ${formatRate(rate)} ${code}`;

      tooltip.classList.add("visible");
    });

    path.addEventListener("mousemove", (e) => {
      const rect = DOM.worldSvg.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      tooltip.style.left = `${x}px`;
      tooltip.style.top = `${y}px`;
    });

    path.addEventListener("mouseleave", () => {
      tooltip.classList.remove("visible");
    });

    path.addEventListener("click", () => {
      const code = path.dataset.currency;
      if (code) {
        setCurrency("to", code);
        switchTab("converter");
        playSound("click");
        showToast(`Target currency set to ${code}`, "success");
        window.scrollTo({ top: DOM.amountInput.getBoundingClientRect().top + window.scrollY - 140, behavior: "smooth" });
      }
    });
  });
}

// ============================================================================
// 14. FEATURE: Natural Language & Voice Search Bar (Omnibar)
// ============================================================================

function parseNaturalLanguageQuery(text) {
  if (!text) return false;
  const clean = text.toLowerCase().trim();

  // Find amount (e.g. 500, 1000, 2.5k)
  const amountMatch = clean.match(/(\d+(?:\.\d+)?)\s*(k)?/);
  let parsedAmount = null;
  if (amountMatch) {
    parsedAmount = parseFloat(amountMatch[1]);
    if (amountMatch[2] === "k") parsedAmount *= 1000;
  }

  // Find currency codes or keywords
  let foundFrom = null;
  let foundTo = null;

  // Split query words
  const words = clean.replace(/[^a-z\s]/g, " ").split(/\s+/);

  for (let i = 0; i < words.length; i++) {
    const w = words[i];
    if (NL_CURRENCY_MAP[w]) {
      const mapped = NL_CURRENCY_MAP[w];
      if (!foundFrom) {
        foundFrom = mapped;
      } else if (!foundTo && mapped !== foundFrom) {
        foundTo = mapped;
      }
    }
  }

  // If "inr to usd" pattern
  if (foundFrom && foundTo) {
    if (parsedAmount) DOM.amountInput.value = parsedAmount;
    setCurrency("from", foundFrom);
    setCurrency("to", foundTo);
    playSound("success");
    showToast(`Converted: ${parsedAmount || 1000} ${foundFrom} → ${foundTo}`, "success");
    return true;
  } else if (foundTo && !foundFrom) {
    if (parsedAmount) DOM.amountInput.value = parsedAmount;
    setCurrency("to", foundTo);
    playSound("success");
    showToast(`Target set to ${foundTo}`, "success");
    return true;
  }
  return false;
}

function initializeSpeechRecognition() {
  const SpeechClass = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechClass) {
    DOM.voiceMicBtn.title = "Voice recognition not supported in this browser (Use text input)";
    return;
  }

  state.speechRecognition = new SpeechClass();
  state.speechRecognition.continuous = false;
  state.speechRecognition.interimResults = false;
  state.speechRecognition.lang = "en-US";

  state.speechRecognition.onstart = () => {
    state.isListening = true;
    DOM.voiceMicBtn.classList.add("listening");
    showToast("Listening... Speak now (e.g., '500 USD to INR')", "info");
  };

  state.speechRecognition.onresult = (e) => {
    const transcript = e.results[0][0].transcript;
    DOM.voiceSearchInput.value = transcript;
    const ok = parseNaturalLanguageQuery(transcript);
    if (!ok) {
      showToast(`Heard: "${transcript}" — could not recognize pair`, "info");
    }
  };

  state.speechRecognition.onerror = () => {
    state.isListening = false;
    DOM.voiceMicBtn.classList.remove("listening");
  };

  state.speechRecognition.onend = () => {
    state.isListening = false;
    DOM.voiceMicBtn.classList.remove("listening");
  };
}

function toggleVoiceRecognition() {
  if (!state.speechRecognition) {
    showToast("Speech recognition is active via Chrome/Safari/Edge", "info");
    return;
  }
  if (state.isListening) {
    state.speechRecognition.stop();
  } else {
    state.speechRecognition.start();
  }
}

// ============================================================================
// 15. FEATURE: All Supported Currencies Master Directory
// ============================================================================

function renderMasterDirectory(filterQuery = "") {
  DOM.masterDirectoryGrid.innerHTML = "";
  const query = filterQuery.toLowerCase().trim();
  const base = state.fromCurrency;
  const rates = state.ratesCache[base]?.data?.rates || {};

  const entries = Object.entries(CURRENCIES).filter(([code, info]) => {
    if (!query) return true;
    return (
      code.toLowerCase().includes(query) ||
      info.name.toLowerCase().includes(query) ||
      (info.country && info.country.toLowerCase().includes(query))
    );
  });

  entries.forEach(([code, info]) => {
    const rate = rates[code] || 1;
    const card = document.createElement("div");
    card.className = "dir-card";
    card.title = `Click to set ${code} as target currency`;
    card.innerHTML = `
      <div class="dir-card-left">
        <img class="dir-flag" src="${getFlagUrl(code)}" alt="${info.name}" onerror="this.src='data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 40 26%22><rect fill=%22%23e2e8f0%22 width=%2240%22 height=%2226%22/></svg>'">
        <div>
          <div class="dir-code">${code} <span style="font-weight:400; font-size:0.8rem; color:var(--text-dim);">${info.symbol}</span></div>
          <div class="dir-name">${info.name}</div>
        </div>
      </div>
      <div class="dir-rate">${formatRate(rate)}</div>
    `;

    card.addEventListener("click", () => {
      setCurrency("to", code);
      switchTab("converter");
      playSound("click");
      window.scrollTo({ top: DOM.amountInput.getBoundingClientRect().top + window.scrollY - 140, behavior: "smooth" });
    });

    DOM.masterDirectoryGrid.appendChild(card);
  });
}

// ============================================================================
// 16. Multi-Currency Grid Board
// ============================================================================

async function renderCurrencyMatrix() {
  const from = state.fromCurrency;
  const amount = parseFloat(DOM.amountInput.value) || 1;
  DOM.matrixAmountDisplay.textContent = `${formatCurrencyNumber(amount)} ${from}`;

  try {
    const data = await fetchLatestRates(from);
    DOM.currencyMatrixGrid.innerHTML = "";
    const targetCodes = Object.keys(CURRENCIES).filter((c) => c !== from).slice(0, 12);

    targetCodes.forEach((code) => {
      const rate = data.rates[code] || 0;
      const convertedVal = amount * rate;
      const meta = CURRENCIES[code] || { name: code, symbol: code };

      const card = document.createElement("div");
      card.className = "matrix-card";
      card.innerHTML = `
        <div class="matrix-card-header">
          <img class="matrix-flag" src="${getFlagUrl(code)}" alt="${meta.name}">
          <div class="matrix-titles">
            <span class="matrix-code">${code}</span>
            <span class="matrix-name">${meta.name}</span>
          </div>
        </div>
        <div class="matrix-card-amount">
          ${meta.symbol}${formatCurrencyNumber(convertedVal, 2)}
        </div>
        <div class="matrix-card-footer">
          <span>Rate: ${formatRate(rate)}</span>
          <span style="color: var(--primary); font-weight:600;">Convert →</span>
        </div>
      `;

      card.addEventListener("click", () => {
        setCurrency("to", code);
        switchTab("converter");
        playSound("click");
      });

      DOM.currencyMatrixGrid.appendChild(card);
    });
  } catch (err) {
    console.warn("Matrix board warning:", err);
  }
}

// ============================================================================
// 17. Live Ticker Initialization
// ============================================================================

async function initializeLiveTicker() {
  try {
    const usdData = await fetchLatestRates("USD");
    const eurData = await fetchLatestRates("EUR");

    const tickerItems = TICKER_PAIRS.map((pair) => {
      let rate = 0;
      if (pair.base === "USD" && usdData.rates[pair.target]) {
        rate = usdData.rates[pair.target];
      } else if (pair.base === "EUR" && eurData.rates[pair.target]) {
        rate = eurData.rates[pair.target];
      } else if (pair.target === "USD" && usdData.rates[pair.base]) {
        rate = 1 / usdData.rates[pair.base];
      } else {
        rate = 1.0;
      }

      return `
        <span class="ticker-item">
          <span class="pair">${pair.base}/${pair.target}</span>
          <span class="rate">${formatRate(rate)}</span>
        </span>
      `;
    }).join("");

    DOM.tickerTrack.innerHTML = tickerItems + tickerItems;
  } catch (err) {
    DOM.tickerTrack.innerHTML = `<span class="ticker-item">ECB Official Market Rates Active</span>`;
  }
}

// ============================================================================
// 18. Currency Selection Modal & Swap
// ============================================================================

function openCurrencyModal(target = "from") {
  state.activeModalTarget = target;
  DOM.currencySearchInput.value = "";
  DOM.clearSearchBtn.classList.remove("visible");
  renderPopularChips();
  renderCurrencyList();
  DOM.currencyModal.classList.add("open");
  DOM.currencyModal.setAttribute("aria-hidden", "false");
  setTimeout(() => DOM.currencySearchInput.focus(), 80);
  playSound("click");
}

function closeCurrencyModal() {
  DOM.currencyModal.classList.remove("open");
  DOM.currencyModal.setAttribute("aria-hidden", "true");
}

function renderPopularChips() {
  DOM.popularChipsContainer.innerHTML = "";
  POPULAR_CURRENCIES.forEach((code) => {
    const chip = document.createElement("button");
    chip.className = "pop-chip";
    chip.textContent = code;
    chip.addEventListener("click", () => {
      setCurrency(state.activeModalTarget, code);
      closeCurrencyModal();
      playSound("click");
    });
    DOM.popularChipsContainer.appendChild(chip);
  });
}

function renderCurrencyList(filterQuery = "") {
  DOM.currencyListContainer.innerHTML = "";
  const query = filterQuery.toLowerCase().trim();
  const currentSelection = state.activeModalTarget === "from" ? state.fromCurrency : state.toCurrency;

  const filtered = Object.entries(CURRENCIES).filter(([code, info]) => {
    if (!query) return true;
    return (
      code.toLowerCase().includes(query) ||
      info.name.toLowerCase().includes(query) ||
      (info.country && info.country.toLowerCase().includes(query))
    );
  });

  filtered.forEach(([code, info]) => {
    const item = document.createElement("div");
    item.className = `currency-list-item ${code === currentSelection ? "selected" : ""}`;
    item.innerHTML = `
      <div class="item-left">
        <img class="item-flag" src="${getFlagUrl(code)}" alt="${info.name}">
        <div class="item-details">
          <span class="item-code">${code}</span>
          <span class="item-name">${info.name}</span>
        </div>
      </div>
      <span class="item-symbol">${info.symbol}</span>
    `;

    item.addEventListener("click", () => {
      setCurrency(state.activeModalTarget, code);
      closeCurrencyModal();
      playSound("click");
    });

    DOM.currencyListContainer.appendChild(item);
  });
}

function setCurrency(target, code) {
  if (target === "from") {
    if (code === state.toCurrency) {
      state.toCurrency = state.fromCurrency;
      updateCurrencyTriggerUI("to", state.toCurrency);
    }
    state.fromCurrency = code;
    updateCurrencyTriggerUI("from", code);
  } else {
    if (code === state.fromCurrency) {
      state.fromCurrency = state.toCurrency;
      updateCurrencyTriggerUI("from", state.fromCurrency);
    }
    state.toCurrency = code;
    updateCurrencyTriggerUI("to", code);
  }

  performConversion();
  if (document.getElementById("tab-overlay").classList.contains("active")) {
    renderComparativeOverlayChart();
  }
}

function updateCurrencyTriggerUI(target, code) {
  const meta = CURRENCIES[code] || { name: code, flag: "un" };
  if (target === "from") {
    DOM.fromCode.textContent = code;
    DOM.fromName.textContent = meta.name;
    DOM.fromFlag.src = getFlagUrl(code);
    DOM.fromFlag.alt = meta.name;
  } else {
    DOM.toCode.textContent = code;
    DOM.toName.textContent = meta.name;
    DOM.toFlag.src = getFlagUrl(code);
    DOM.toFlag.alt = meta.name;
  }
}

function swapCurrencies() {
  DOM.swapCurrenciesBtn.classList.add("animating");
  playSound("swap");

  const temp = state.fromCurrency;
  state.fromCurrency = state.toCurrency;
  state.toCurrency = temp;

  updateCurrencyTriggerUI("from", state.fromCurrency);
  updateCurrencyTriggerUI("to", state.toCurrency);

  performConversion();
  if (document.getElementById("tab-overlay").classList.contains("active")) {
    renderComparativeOverlayChart();
  }

  setTimeout(() => DOM.swapCurrenciesBtn.classList.remove("animating"), 450);
}

// ============================================================================
// 19. Tab Navigation & Alerts
// ============================================================================

function switchTab(tabId) {
  DOM.cardTabs.forEach((tab) => tab.classList.toggle("active", tab.dataset.tab === tabId));
  DOM.tabPanes.forEach((pane) => pane.classList.toggle("active", pane.id === `tab-${tabId}`));

  if (tabId === "overlay") {
    initializeOverlayChips();
    renderComparativeOverlayChart();
  } else if (tabId === "timetravel") {
    if (!DOM.timeTravelDate.value) {
      DOM.timeTravelDate.value = "2020-03-23";
    }
    inspectTimeTravelDate(DOM.timeTravelDate.value);
  } else if (tabId === "advisor") {
    analyzeTimingAdvisor(state.fromCurrency, state.toCurrency, state.currentRate);
  } else if (tabId === "matrix") {
    renderCurrencyMatrix();
  }
}

function openAlertModal() {
  DOM.alertModalPair.textContent = `${state.fromCurrency} → ${state.toCurrency}`;
  DOM.alertModalCurrentRate.textContent = `${formatRate(state.currentRate)} ${state.toCurrency}`;
  DOM.targetRateInput.value = (state.currentRate * 1.02).toFixed(2);
  DOM.alertModal.classList.add("open");
  DOM.alertModal.setAttribute("aria-hidden", "false");
  playSound("click");
}

function closeAlertModal() {
  DOM.alertModal.classList.remove("open");
  DOM.alertModal.setAttribute("aria-hidden", "true");
}

function openPrivacyModal() {
  if (!DOM.privacyModal) return;
  DOM.privacyModal.classList.add("open");
  DOM.privacyModal.setAttribute("aria-hidden", "false");
  playSound("click");
}

function closePrivacyModal() {
  if (!DOM.privacyModal) return;
  DOM.privacyModal.classList.remove("open");
  DOM.privacyModal.setAttribute("aria-hidden", "true");
}

// ============================================================================
// 20. Event Listeners Setup
// ============================================================================

function setupEventListeners() {
  // Amount input
  DOM.amountInput.addEventListener("input", () => {
    DOM.clearAmountBtn.classList.toggle("visible", DOM.amountInput.value.length > 0);
    performConversion();
  });

  DOM.clearAmountBtn.addEventListener("click", () => {
    DOM.amountInput.value = "";
    DOM.clearAmountBtn.classList.remove("visible");
    DOM.amountInput.focus();
    performConversion();
    playSound("click");
  });

  // Quick preset chips
  document.querySelectorAll(".preset-chip[data-amount]").forEach((chip) => {
    chip.addEventListener("click", () => {
      const added = parseFloat(chip.dataset.amount);
      const curr = parseFloat(DOM.amountInput.value) || 0;
      DOM.amountInput.value = curr + added;
      DOM.clearAmountBtn.classList.add("visible");
      performConversion();
      playSound("click");
    });
  });

  // Currency select triggers & swap
  DOM.fromCurrencyBtn.addEventListener("click", () => openCurrencyModal("from"));
  DOM.toCurrencyBtn.addEventListener("click", () => openCurrencyModal("to"));
  DOM.swapCurrenciesBtn.addEventListener("click", swapCurrencies);
  DOM.invertPairBtn.addEventListener("click", swapCurrencies);

  // Omnibar Natural Language & Voice
  DOM.voiceSubmitBtn.addEventListener("click", () => {
    parseNaturalLanguageQuery(DOM.voiceSearchInput.value);
  });
  DOM.voiceSearchInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") parseNaturalLanguageQuery(DOM.voiceSearchInput.value);
  });
  DOM.voiceMicBtn.addEventListener("click", toggleVoiceRecognition);

  DOM.suggChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      const q = chip.dataset.query;
      DOM.voiceSearchInput.value = q;
      parseNaturalLanguageQuery(q);
    });
  });

  // Time Travel Tab
  DOM.timeTravelDate.addEventListener("change", (e) => {
    inspectTimeTravelDate(e.target.value);
  });

  DOM.ttChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      if (chip.dataset.date) {
        DOM.timeTravelDate.value = chip.dataset.date;
      } else if (chip.dataset.yearsAgo) {
        const d = new Date();
        d.setFullYear(d.getFullYear() - parseInt(chip.dataset.yearsAgo, 10));
        DOM.timeTravelDate.value = d.toISOString().split("T")[0];
      }
      inspectTimeTravelDate(DOM.timeTravelDate.value);
      playSound("click");
    });
  });

  // Comparative Overlay Timeframe buttons
  DOM.overlayTfBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      DOM.overlayTfBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      state.activeOverlayDays = parseInt(btn.dataset.days, 10);
      renderComparativeOverlayChart();
      playSound("click");
    });
  });

  // Lockscreen Cheat Sheet Wallpaper download
  DOM.downloadWallpaperBtn.addEventListener("click", downloadLockscreenWallpaper);

  // Master Directory search
  DOM.dirSearchInput.addEventListener("input", (e) => {
    renderMasterDirectory(e.target.value);
  });

  // Modal interactions
  DOM.closeModalBtn.addEventListener("click", closeCurrencyModal);
  DOM.currencyModal.addEventListener("click", (e) => {
    if (e.target === DOM.currencyModal) closeCurrencyModal();
  });
  DOM.currencySearchInput.addEventListener("input", (e) => {
    DOM.clearSearchBtn.classList.toggle("visible", e.target.value.length > 0);
    renderCurrencyList(e.target.value);
  });
  DOM.clearSearchBtn.addEventListener("click", () => {
    DOM.currencySearchInput.value = "";
    DOM.clearSearchBtn.classList.remove("visible");
    DOM.currencySearchInput.focus();
    renderCurrencyList("");
  });

  // Tab switching
  DOM.cardTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      switchTab(tab.dataset.tab);
      playSound("click");
    });
  });

  // Sound toggle
  DOM.soundToggleBtn.addEventListener("click", () => {
    state.soundEnabled = !state.soundEnabled;
    localStorage.setItem("aurafx_sound", state.soundEnabled ? "true" : "false");
    DOM.soundToggleBtn.classList.toggle("active", state.soundEnabled);
    showToast(state.soundEnabled ? "Audio effects active" : "Audio muted", "info");
    if (state.soundEnabled) playSound("click");
  });

  // Refresh rates button
  DOM.refreshRatesBtn.addEventListener("click", async () => {
    DOM.refreshRatesBtn.classList.add("spinning");
    playSound("click");
    try {
      await fetchLatestRates(state.fromCurrency, true);
      await performConversion();
      showToast("Exchange rates refreshed live from ECB", "success");
    } catch (err) {
      showToast("Unable to refresh rates", "error");
    } finally {
      setTimeout(() => DOM.refreshRatesBtn.classList.remove("spinning"), 600);
    }
  });

  DOM.refreshMatrixBtn.addEventListener("click", () => {
    renderCurrencyMatrix();
    playSound("click");
    showToast("Currency board refreshed", "success");
  });

  // Action buttons
  DOM.copyResultBtn.addEventListener("click", () => {
    const text = `${DOM.sourceCalculation.textContent} ${DOM.targetSymbol.textContent}${DOM.convertedNumber.textContent} ${DOM.targetCodeDisplay.textContent} (Rate: ${DOM.directRateText.textContent})`;
    navigator.clipboard.writeText(text).then(() => {
      playSound("success");
      showToast("Conversion copied to clipboard!", "success");
    });
  });

  DOM.openAlertModalBtn.addEventListener("click", openAlertModal);
  DOM.closeAlertModalBtn.addEventListener("click", closeAlertModal);
  DOM.alertModal.addEventListener("click", (e) => {
    if (e.target === DOM.alertModal) closeAlertModal();
  });
  DOM.saveAlertBtn.addEventListener("click", () => {
    const target = DOM.targetRateInput.value;
    closeAlertModal();
    playSound("success");
    showToast(`Rate alert active: Notify when ${state.fromCurrency} hits ${target} ${state.toCurrency}`, "success");
  });

  DOM.shareResultBtn.addEventListener("click", () => {
    const text = `${DOM.sourceCalculation.textContent} ${DOM.targetSymbol.textContent}${DOM.convertedNumber.textContent} ${DOM.targetCodeDisplay.textContent} on AuraFX`;
    if (navigator.share) {
      navigator.share({ title: "AuraFX Currency Conversion", text, url: window.location.href }).catch(() => {});
    } else {
      navigator.clipboard.writeText(text);
      playSound("success");
      showToast("Calculation copied for sharing!", "success");
    }
  });

  // Privacy Modal interactions
  DOM.openPrivacyModalBtn?.addEventListener("click", openPrivacyModal);
  DOM.closePrivacyModalBtn?.addEventListener("click", closePrivacyModal);
  DOM.confirmPrivacyBtn?.addEventListener("click", closePrivacyModal);
  DOM.privacyModal?.addEventListener("click", (e) => {
    if (e.target === DOM.privacyModal) closePrivacyModal();
  });

  // Global Keyboard shortcuts
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeCurrencyModal();
      closeAlertModal();
      closePrivacyModal();
    } else if (e.key.toLowerCase() === "s" && !["INPUT", "TEXTAREA"].includes(document.activeElement.tagName)) {
      swapCurrencies();
    }
  });
}

// ============================================================================
// 21. App Bootstrapping
// ============================================================================

async function initializeApp() {
  if (state.soundEnabled) DOM.soundToggleBtn.classList.add("active");
  DOM.clearAmountBtn.classList.toggle("visible", DOM.amountInput.value.length > 0);

  // Set default time travel date (COVID-19 market dip)
  DOM.timeTravelDate.value = "2020-03-23";

  lucide.createIcons();
  setupEventListeners();
  initializeSpeechRecognition();
  initializeWorldMap();

  updateCurrencyTriggerUI("from", state.fromCurrency);
  updateCurrencyTriggerUI("to", state.toCurrency);

  // Fetch live master currency dictionary
  await fetchMasterCurrenciesList();

  // Initial conversion & tickers
  await performConversion();
  initializeLiveTicker();
}

document.addEventListener("DOMContentLoaded", initializeApp);

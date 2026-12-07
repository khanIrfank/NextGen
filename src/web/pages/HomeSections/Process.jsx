import { useState, useEffect } from "react";
// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import {
  HiOutlineChartBar,
  HiOutlineLightningBolt,
  HiOutlineShieldCheck,
  HiOutlineChip,
  HiOutlineArrowRight,
  HiOutlineCheckCircle,
} from "react-icons/hi";

const steps = [
  {
    num: "01",
    line1: "CONCEPT",
    line2: "STRATEGY",
    badge: "Phase 01 · Architecture",
    headline: "Smart Capital & Strategy Blueprint",
    detail:
      "Define your trading objectives, capital tiers, and risk parameters. Our onboarding engine maps an institutional-grade crypto allocation blueprint in seconds.",
    points: [
      "Custom Spot, Futures & Yield Allocation",
      "Dynamic Drawdown & Risk Profiling",
      "Multi-Exchange API & Wallet Sync",
    ],
    metricLabel: "Setup Time",
    metricValue: "< 90 Sec",
    icon: HiOutlineChartBar,
    visualType: "allocation",
  },
  {
    num: "02",
    line1: "AI SIGNAL",
    line2: "ANALYSIS",
    badge: "Phase 02 · Intelligence",
    headline: "Real-Time Neural Market Scanning",
    detail:
      "Deep-learning models analyze order-book depth, whale wallet flows, and multi-timeframe momentum 24/7 to detect high-conviction entries before the crowd.",
    points: [
      "24/7 Whale & Liquidity Flow Tracking",
      "Multi-Timeframe Breakout Detection",
      "94.6% Backtested Signal Precision",
    ],
    metricLabel: "AI Confidence",
    metricValue: "94.6%",
    icon: HiOutlineChip,
    visualType: "chart",
  },
  {
    num: "03",
    line1: "RISK & BOT",
    line2: "AUTOMATION",
    badge: "Phase 03 · Protection",
    headline: "Emotionless Algorithmic Guardrails",
    detail:
      "Automate trailing stop-losses, laddered take-profits, and volatility circuit-breakers so your capital stays protected around the clock — even while you sleep.",
    points: [
      "Trailing Stop-Loss & Auto Take-Profit",
      "Zero-Emotion Algorithmic Triggers",
      "Instant Volatility Hedge Protection",
    ],
    metricLabel: "Max Risk Guard",
    metricValue: "Active 24/7",
    icon: HiOutlineShieldCheck,
    visualType: "guardrails",
  },
  {
    num: "04",
    line1: "PORTFOLIO",
    line2: "EXECUTION",
    badge: "Phase 04 · Live Fills",
    headline: "Sub-Millisecond Trade Execution",
    detail:
      "Route orders across deep liquidity pools with minimal slippage, instant fills, and real-time PnL telemetry inside one unified trading dashboard.",
    points: [
      "12ms Average Order Routing Latency",
      "Zero-Slippage Smart Order Splitting",
      "Live ROI Telemetry & Tax-Ready Logs",
    ],
    metricLabel: "Avg Latency",
    metricValue: "12 ms",
    icon: HiOutlineLightningBolt,
    visualType: "execution",
  },
];

function StepVisual({ type }) {
  if (type === "allocation") {
    const items = [
      { pair: "BTC Core Reserve", pct: 48, color: "from-purple-500 to-fuchsia-500" },
      { pair: "ETH & Layer-2", pct: 32, color: "from-fuchsia-500 to-purple-400" },
      { pair: "AI Alpha Signals", pct: 20, color: "from-[#eaff00] to-amber-400" },
    ];
    return (
      <div className="h-full rounded-xl bg-black/65 border border-purple-500/25 p-5 flex flex-col justify-between">
        <div className="flex items-center justify-between mb-4">
          <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-purple-300">
            Capital Blueprint
          </span>
          <span className="px-2.5 py-0.5 rounded-full bg-[#eaff00]/15 text-[#eaff00] text-[10px] font-bold">
            BALANCED
          </span>
        </div>
        <div className="space-y-4">
          {items.map((item, i) => (
            <div key={item.pair}>
              <div className="flex justify-between text-xs mb-1.5">
                <span className="text-zinc-200 font-medium">{item.pair}</span>
                <span className="font-mono font-bold text-white">{item.pct}%</span>
              </div>
              <div className="w-full h-2 rounded-full bg-white/[0.06] overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${item.pct}%` }}
                  transition={{ duration: 0.7, delay: 0.1 * i, ease: "easeOut" }}
                  className={`h-full rounded-full bg-gradient-to-r ${item.color}`}
                />
              </div>
            </div>
          ))}
        </div>
        <div className="mt-5 pt-3 border-t border-white/[0.07] flex items-center justify-between text-[11px] text-zinc-400">
          <span>Target Risk Ratio</span>
          <span className="font-mono text-[#eaff00] font-semibold">1 : 3.4 R/R</span>
        </div>
      </div>
    );
  }

  if (type === "chart") {
    return (
      <div className="h-full rounded-xl bg-black/65 border border-purple-500/25 p-5 flex flex-col justify-between">
        <div className="flex items-center justify-between mb-2">
          <div>
            <p className="text-xs font-bold text-white font-heading">BTC / USDT</p>
            <p className="text-[10px] font-mono text-zinc-400">15m Neural Signal</p>
          </div>
          <span className="px-2.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 text-[10px] font-bold font-mono">
            STRONG BUY · +4.82%
          </span>
        </div>

        {/* Animated Neon Area Chart */}
        <div className="relative my-2">
          <svg viewBox="0 0 320 110" className="w-full h-28 overflow-visible">
            <defs>
              <linearGradient id="signalFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#c026d3" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#c026d3" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="signalLine" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#a855f7" />
                <stop offset="65%" stopColor="#d946ef" />
                <stop offset="100%" stopColor="#eaff00" />
              </linearGradient>
            </defs>
            {/* Grid lines */}
            <line x1="0" y1="28" x2="320" y2="28" stroke="rgba(255,255,255,0.06)" strokeDasharray="4 4" />
            <line x1="0" y1="62" x2="320" y2="62" stroke="rgba(255,255,255,0.06)" strokeDasharray="4 4" />
            <line x1="0" y1="95" x2="320" y2="95" stroke="rgba(255,255,255,0.06)" strokeDasharray="4 4" />

            <path
              d="M0,88 C35,84 55,66 88,70 C122,74 145,42 182,46 C215,50 240,22 276,26 C295,28 308,14 320,10 L320,110 L0,110 Z"
              fill="url(#signalFill)"
            />
            <motion.path
              d="M0,88 C35,84 55,66 88,70 C122,74 145,42 182,46 C215,50 240,22 276,26 C295,28 308,14 320,10"
              fill="none"
              stroke="url(#signalLine)"
              strokeWidth="3"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1, ease: "easeOut" }}
            />
            {/* Glowing Breakout Node */}
            <circle cx="276" cy="26" r="5" fill="#eaff00" />
            <circle cx="276" cy="26" r="11" fill="#eaff00" opacity="0.22" />
          </svg>
        </div>

        <div className="pt-2 border-t border-white/[0.07] flex items-center justify-between text-[11px]">
          <span className="text-zinc-400">Whale Inflow Detected</span>
          <span className="font-mono text-[#eaff00] font-semibold">+$42.8M</span>
        </div>
      </div>
    );
  }

  if (type === "guardrails") {
    const rules = [
      { name: "Trailing Stop-Loss", val: "-1.8%", status: "ARMED" },
      { name: "Take-Profit Ladder", val: "+6.5%", status: "ACTIVE" },
      { name: "Volatility Auto-Hedge", val: "ON", status: "LOCKED" },
    ];
    return (
      <div className="h-full rounded-xl bg-black/65 border border-purple-500/25 p-5 flex flex-col justify-between">
        <div className="flex items-center justify-between mb-3">
          <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-purple-300">
            Bot Risk Guardrails
          </span>
          <span className="inline-flex items-center gap-1.5 text-[10px] font-bold text-[#eaff00]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#eaff00] animate-pulse" />
            SHIELD ON
          </span>
        </div>

        <div className="space-y-2.5">
          {rules.map((r) => (
            <div
              key={r.name}
              className="flex items-center justify-between rounded-lg bg-white/[0.04] border border-white/[0.07] px-3.5 py-2.5"
            >
              <div>
                <p className="text-xs font-semibold text-white">{r.name}</p>
                <p className="text-[10px] font-mono text-purple-300/80">{r.status}</p>
              </div>
              <span className="px-2.5 py-1 rounded-md bg-purple-600/30 border border-purple-400/40 font-mono text-xs font-bold text-[#eaff00]">
                {r.val}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  const fills = [
    { pair: "BTC/USDT", side: "LONG", price: "$96,420", pnl: "+$1,240" },
    { pair: "ETH/USDT", side: "LONG", price: "$3,685", pnl: "+$680" },
    { pair: "SOL/USDT", side: "LONG", price: "$228.4", pnl: "+$415" },
  ];
  return (
    <div className="h-full rounded-xl bg-black/65 border border-purple-500/25 p-5 flex flex-col justify-between">
      <div className="flex items-center justify-between mb-3">
        <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-purple-300">
          Live Execution Feed
        </span>
        <span className="font-mono text-[10px] font-bold text-[#eaff00]">
          12ms FILL
        </span>
      </div>
      <div className="space-y-2">
        {fills.map((f) => (
          <div
            key={f.pair}
            className="flex items-center justify-between rounded-lg bg-white/[0.04] border border-white/[0.07] px-3 py-2 text-xs"
          >
            <div className="flex items-center gap-2">
              <span className="px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-mono text-[9px] font-bold">
                {f.side}
              </span>
              <span className="font-semibold text-white">{f.pair}</span>
            </div>
            <span className="font-mono text-zinc-400 text-[11px]">{f.price}</span>
            <span className="font-mono font-bold text-[#eaff00]">{f.pnl}</span>
          </div>
        ))}
      </div>
      <div className="mt-3 pt-2.5 border-t border-white/[0.07] flex items-center justify-between text-[11px]">
        <span className="text-zinc-400">Session Fill Rate</span>
        <span className="font-mono font-bold text-white">99.98%</span>
      </div>
    </div>
  );
}

export default function Process() {
  const [activeStep, setActiveStep] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Subtle auto-progression so the pipeline feels kinetic & alive
  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % steps.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [isPaused]);

  const current = steps[activeStep];
  const progressPct = (activeStep / (steps.length - 1)) * 100;

  return (
    <section
      id="process"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      style={{
        background:
          "linear-gradient(180deg, #000000 0%, #07030e 50%, #000000 100%)",
      }}
      className="relative isolate py-20 sm:py-28 overflow-hidden text-white"
    >
      {/* Keep #products anchor working smoothly */}
      <span id="products" className="sr-only" aria-hidden="true" />

      {/* Ambient Cosmic Glows + Subtle Cyber Grid */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.14]"
          style={{
            backgroundImage:
              "radial-gradient(rgba(168,85,247,0.55) 1px, transparent 1px)",
            backgroundSize: "34px 34px",
            maskImage:
              "radial-gradient(ellipse at center, black 35%, transparent 80%)",
            WebkitMaskImage:
              "radial-gradient(ellipse at center, black 35%, transparent 80%)",
          }}
        />
        <div className="absolute -top-24 left-[10%] w-[440px] h-[440px] rounded-full bg-purple-600/18 blur-[145px]" />
        <div className="absolute bottom-0 right-[6%] w-[420px] h-[420px] rounded-full bg-fuchsia-600/16 blur-[145px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[360px] h-[360px] rounded-full bg-[#eaff00]/[0.05] blur-[140px]" />
      </div>

      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        {/* ================= ROW 1: GIANT OUTLINED PILL + TOP-RIGHT INTERACTIVE BADGE ================= */}
        <div className="flex flex-col-reverse sm:flex-row sm:items-start justify-between gap-6">
          {/* Giant Outlined Capsule ("Trading") */}
          <motion.div
            initial={{ opacity: 0, x: -32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="relative w-full sm:w-auto sm:min-w-[360px] md:min-w-[470px] lg:min-w-[590px] rounded-full border-[1.5px] border-purple-400/65 bg-white/[0.02] backdrop-blur-md px-10 sm:px-14 md:px-16 py-5 sm:py-7 md:py-8 shadow-[0_0_45px_rgba(168,85,247,0.16)] overflow-hidden"
          >
            {/* Subtle top highlight gleam */}
            <span className="pointer-events-none absolute inset-x-12 top-0 h-[1px] bg-gradient-to-r from-transparent via-[#eaff00]/70 to-transparent" />

            <div className="flex items-center justify-between gap-4">
              <h2 className="font-heading text-5xl sm:text-6xl md:text-7xl lg:text-[90px] font-extrabold tracking-[-0.04em] leading-none text-white select-none">
                Trading
              </h2>
              <span className="hidden md:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-950/60 border border-purple-400/35 text-[10px] font-mono uppercase tracking-[0.2em] text-[#eaff00] shrink-0">
                <span className="w-1.5 h-1.5 rounded-full bg-[#eaff00] animate-pulse" />
                4-Phase Engine
              </span>
            </div>
          </motion.div>

          {/* Top-Right Interactive Circular Arrow + Pill Tag ("Process") */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.15 }}
            className="flex items-center gap-2.5 self-end sm:self-start pt-1"
          >
            <button
              type="button"
              onClick={() => setActiveStep((prev) => (prev + 1) % steps.length)}
              aria-label="Next trading process step"
              className="group w-11 h-11 rounded-full border-[1.5px] border-purple-400/65 bg-purple-950/40 hover:bg-[#eaff00] hover:border-[#eaff00] flex items-center justify-center text-[#eaff00] hover:text-black shadow-[0_0_20px_rgba(168,85,247,0.3)] transition-all duration-300 cursor-pointer"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                className="w-4 h-4 group-hover:translate-x-0.5 group-hover:translate-y-0.5 transition-transform"
              >
                <path
                  d="M7 7L17 17M17 17H9M17 17V9"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>

            <span className="inline-flex items-center gap-2.5 px-6 py-2.5 rounded-full border-[1.5px] border-purple-400/60 bg-purple-950/30 text-xs sm:text-sm font-medium tracking-[0.14em] uppercase text-purple-100">
              Process
              <span className="font-mono text-[11px] font-bold text-[#eaff00]">
                {current.num}/04
              </span>
            </span>
          </motion.div>
        </div>

        {/* ================= ROW 2: FLOATING CRYPTO MASCOT + EDITORIAL COPY | SOLID NEON PILL ================= */}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-6 items-center mt-8 lg:mt-4">
          {/* Left: Animated Crypto Advisor Mascot + Editorial Paragraph */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.15 }}
            className="lg:col-span-6 flex flex-col sm:flex-row items-center sm:items-center gap-5 sm:gap-6 lg:pr-2"
          >
            {/* Floating Circular Crypto Mascot Showcase */}
            <div className="relative shrink-0">
              {/* Ambient Neon Backlight */}
              <div className="pointer-events-none absolute -inset-3 rounded-full bg-gradient-to-tr from-purple-600/40 via-fuchsia-500/25 to-[#eaff00]/30 blur-xl" />

              {/* Rotating Dashed Orbital Ring */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
                className="pointer-events-none absolute -inset-2 rounded-full border border-dashed border-[#eaff00]/55"
              />

              {/* Floating Character Image */}
              <motion.div
                animate={{ y: [0, -7, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                className="relative w-32 h-32 sm:w-36 sm:h-36 lg:w-40 lg:h-40 rounded-full p-1 bg-gradient-to-br from-purple-500/60 via-fuchsia-500/40 to-[#eaff00]/70 shadow-[0_12px_35px_rgba(168,85,247,0.35)]"
              >
                <div className="w-full h-full rounded-full bg-[#090412] overflow-hidden flex items-center justify-center">
                  <img
                    src="/images/crypto-tradingbnner.png"
                    alt="AI Crypto Trading Advisor"
                    className="w-full h-full object-contain scale-105 select-none"
                    draggable={false}
                  />
                </div>
              </motion.div>

              {/* Floating Live Tag Pill at Bottom Rim */}
              <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-[#0b0416] border border-[#eaff00]/55 text-[9px] font-mono font-bold uppercase tracking-[0.16em] text-[#eaff00] shadow-[0_4px_16px_rgba(0,0,0,0.85)] whitespace-nowrap">
                <span className="w-1.5 h-1.5 rounded-full bg-[#eaff00] animate-pulse" />
                AI Guide
              </span>
            </div>

            {/* Editorial Description */}
            <div className="text-center sm:text-left">
              <p className="inline-flex items-center gap-2 text-[10px] font-mono uppercase tracking-[0.2em] text-purple-300/90 mb-2">
                <span className="w-1.5 h-1.5 rotate-45 bg-[#eaff00]" />
                Guided 4-Step Execution
              </p>
              <p className="text-xs sm:text-sm md:text-[15px] leading-[1.7] text-zinc-300/90 max-w-md">
                Our crypto trading process combines{" "}
                <span className="text-white font-medium">AI-powered research</span>,
                disciplined risk controls, and ultra-fast execution to transform
                market volatility into structured, repeatable outcomes.
              </p>
            </div>
          </motion.div>

          {/* Right Giant Solid Neon Pill Capsule ("Process") */}
          <motion.div
            initial={{ opacity: 0, x: 32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, delay: 0.1, ease: "easeOut" }}
            className="lg:col-span-6 flex lg:justify-end"
          >
            <div className="relative w-full rounded-full bg-gradient-to-r from-[#6b21a8] via-[#a855f7] to-[#d946ef] px-10 sm:px-12 md:px-14 py-5 sm:py-7 md:py-8 shadow-[0_0_60px_rgba(192,38,211,0.45)] border border-purple-300/30 overflow-hidden">
              {/* Glowing neon yellow orb inside right edge */}
              <span className="pointer-events-none absolute -right-8 -top-8 w-44 h-44 rounded-full bg-[#eaff00]/30 blur-2xl" />
              <span className="pointer-events-none absolute left-10 bottom-0 w-40 h-[2px] bg-gradient-to-r from-transparent via-[#eaff00]/80 to-transparent" />

              <div className="relative z-10 flex items-center justify-between gap-4">
                <p className="font-heading text-5xl sm:text-6xl md:text-7xl lg:text-[82px] xl:text-[90px] font-extrabold tracking-[-0.04em] leading-none text-white select-none drop-shadow-[0_4px_20px_rgba(0,0,0,0.35)]">
                  Process
                </p>
                <span className="hidden sm:flex flex-col items-end font-mono text-[10px] uppercase tracking-[0.2em] text-[#eaff00]/95 shrink-0">
                  <span>{current.metricLabel}</span>
                  <span className="text-lg font-bold text-white tracking-tight">
                    {current.metricValue}
                  </span>
                </span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* ================= ROW 3: KINETIC 4-STEP CONNECTED TIMELINE (01 — 04) ================= */}
        <div className="relative mt-14 sm:mt-16 lg:mt-20">
          {/* Base Dashed Track + Animated Glowing Energy Fill Beam */}
          <div
            aria-hidden="true"
            className="hidden md:block pointer-events-none absolute top-[48px] lg:top-[54px] left-[12.5%] right-[12.5%] z-0"
          >
            <div className="w-full border-t-2 border-dashed border-purple-400/35" />
            <motion.div
              className="absolute top-0 left-0 h-[2px] bg-gradient-to-r from-purple-500 via-fuchsia-400 to-[#eaff00] shadow-[0_0_14px_rgba(234,255,0,0.8)]"
              animate={{ width: `${progressPct}%` }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
            />
          </div>

          {/* 4 Interactive Step Circles */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-y-10 gap-x-6 relative z-10">
            {steps.map((step, index) => {
              const isActive = activeStep === index;
              const isCompleted = index < activeStep;
              const StepIcon = step.icon;

              return (
                <motion.button
                  key={step.num}
                  type="button"
                  onClick={() => setActiveStep(index)}
                  onMouseEnter={() => setActiveStep(index)}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: 0.08 * index }}
                  className="group flex flex-col items-center text-center focus:outline-none cursor-pointer"
                >
                  {/* Circle + Rotating Outer Halo on Active */}
                  <div className="relative flex items-center justify-center">
                    {isActive && (
                      <motion.span
                        animate={{ rotate: 360 }}
                        transition={{
                          duration: 14,
                          repeat: Infinity,
                          ease: "linear",
                        }}
                        className="pointer-events-none absolute -inset-2.5 rounded-full border border-dashed border-[#eaff00]/70"
                      />
                    )}

                    <div
                      className={`relative w-[88px] h-[88px] sm:w-[96px] sm:h-[96px] lg:w-[108px] lg:h-[108px] rounded-full flex items-center justify-center transition-all duration-300 ${
                        isActive
                          ? "bg-[#eaff00] text-[#07030e] scale-105 shadow-[0_0_42px_rgba(234,255,0,0.55)]"
                          : isCompleted
                            ? "bg-gradient-to-br from-purple-700 to-fuchsia-700 text-white border-2 border-purple-300/60 shadow-[0_0_24px_rgba(168,85,247,0.4)]"
                            : "bg-[#110620] text-white border-2 border-purple-400/45 shadow-[0_12px_32px_rgba(0,0,0,0.75)] group-hover:border-[#eaff00]/75 group-hover:scale-105"
                      }`}
                    >
                      <span className="font-heading text-2xl sm:text-3xl font-extrabold tracking-tight">
                        {step.num}
                      </span>

                      {/* Floating Micro Icon Badge on Rim */}
                      <span
                        className={`absolute -bottom-1 -right-1 w-8 h-8 rounded-full flex items-center justify-center border shadow-lg transition-colors duration-300 ${
                          isActive
                            ? "bg-[#07030e] text-[#eaff00] border-[#eaff00]/60"
                            : "bg-purple-950 text-purple-200 border-purple-400/50 group-hover:text-[#eaff00]"
                        }`}
                      >
                        <StepIcon className="w-4 h-4" />
                      </span>
                    </div>
                  </div>

                  {/* Bold 2-Line Stacked Uppercase Step Title */}
                  <h3
                    className={`mt-5 font-heading text-xs sm:text-sm md:text-[15px] font-bold uppercase tracking-[0.12em] leading-snug transition-colors duration-300 ${
                      isActive
                        ? "text-[#eaff00]"
                        : "text-white group-hover:text-purple-200"
                    }`}
                  >
                    {step.line1}
                    <br />
                    {step.line2}
                  </h3>
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* ================= ROW 4: INTERACTIVE LIVE PHASE SHOWCASE CARD ================= */}
        <div className="mt-12 sm:mt-14">
          <div className="relative rounded-3xl bg-[#0b0416]/85 backdrop-blur-xl border border-purple-500/25 shadow-[0_20px_70px_rgba(168,85,247,0.16)] overflow-hidden p-6 sm:p-8 lg:p-9">
            {/* Top Neon Accent Line */}
            <span className="pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-purple-400/80 to-transparent" />
            <span className="pointer-events-none absolute left-1/2 -translate-x-1/2 top-0 w-44 h-[2px] bg-gradient-to-r from-transparent via-[#eaff00]/80 to-transparent" />

            <AnimatePresence mode="wait">
              <motion.div
                key={current.num}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.32, ease: "easeOut" }}
                className="grid lg:grid-cols-12 gap-7 lg:gap-10 items-center"
              >
                {/* Left: Phase Details + Checklist + CTA */}
                <div className="lg:col-span-7">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#eaff00]/12 border border-[#eaff00]/35 text-[11px] font-mono font-bold uppercase tracking-[0.16em] text-[#eaff00] mb-4">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#eaff00]" />
                    {current.badge}
                  </div>

                  <h4 className="font-heading text-2xl sm:text-3xl font-bold text-white tracking-tight mb-3">
                    {current.headline}
                  </h4>

                  <p className="text-sm leading-relaxed text-zinc-300/90 max-w-xl mb-5">
                    {current.detail}
                  </p>

                  <div className="grid sm:grid-cols-3 gap-3 mb-6">
                    {current.points.map((pt) => (
                      <div
                        key={pt}
                        className="flex items-start gap-2 rounded-xl bg-white/[0.03] border border-white/[0.07] px-3 py-2.5"
                      >
                        <HiOutlineCheckCircle className="w-4 h-4 text-[#eaff00] shrink-0 mt-0.5" />
                        <span className="text-[11px] leading-snug text-zinc-200">
                          {pt}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-4">
                    <Link
                      to="/registration"
                      className="group inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-[0.15em] bg-gradient-to-r from-purple-600 via-fuchsia-600 to-purple-600 text-white shadow-[0_0_24px_rgba(192,38,211,0.5)] hover:shadow-[0_0_32px_rgba(234,255,0,0.45)] transition-all duration-300"
                    >
                      Launch Phase {current.num}
                      <HiOutlineArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                    </Link>

                    <button
                      type="button"
                      onClick={() =>
                        setActiveStep((prev) => (prev + 1) % steps.length)
                      }
                      className="text-xs font-semibold uppercase tracking-[0.15em] text-zinc-400 hover:text-[#eaff00] transition-colors cursor-pointer"
                    >
                      Next Step →
                    </button>
                  </div>
                </div>

                {/* Right: Live Per-Step Interactive Crypto Widget */}
                <div className="lg:col-span-5 h-full">
                  <StepVisual type={current.visualType} />
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

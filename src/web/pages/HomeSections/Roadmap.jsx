import { useState } from "react";
// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from "framer-motion";
import {
  HiOutlineRocketLaunch,
  HiOutlineCpuChip,
  HiOutlineShieldCheck,
  HiOutlineArrowsRightLeft,
  HiOutlineGlobeAlt,
  HiOutlineCheckCircle,
} from "react-icons/hi2";

const milestones = [
  {
    id: 0,
    quarter: "Q1 2026",
    status: "Live",
    title: "Foundation &",
    subtitle: "Core Launch",
    caption: "Secure wallet architecture, fast KYC & core trading engine live.",
    details: [
      "Multi-chain wallet & instant onboarding",
      "Bank-grade security & 2FA custody",
      "Live market data & core dashboard",
    ],
    icon: HiOutlineRocketLaunch,
    barBg: "from-[#1b0a33] via-[#2b1055] to-[#1f0b3a]",
    barBorder: "border-purple-500/35",
    pose: "stand",
  },
  {
    id: 1,
    quarter: "Q2 2026",
    status: "In Progress",
    title: "AI Signals &",
    subtitle: "Market Intel",
    caption: "Neural breakout alerts, whale tracking & live sentiment scoring.",
    details: [
      "24/7 AI order-book & liquidity scanner",
      "Real-time whale inflow & breakout signals",
      "Multi-timeframe confidence ratings",
    ],
    icon: HiOutlineCpuChip,
    barBg: "from-[#2d0f57] via-[#4c1d95] to-[#3b1270]",
    barBorder: "border-purple-400/45",
    pose: "climb",
  },
  {
    id: 2,
    quarter: "Q3 2026",
    status: "Upcoming",
    title: "Auto-Bot &",
    subtitle: "Risk Engine",
    caption: "Smart grid bots, trailing stop-loss & automated portfolio protection.",
    details: [
      "Zero-emotion algorithmic bot strategies",
      "Trailing stop-loss & laddered take-profits",
      "Automated volatility hedge guardrails",
    ],
    icon: HiOutlineShieldCheck,
    barBg: "from-[#4c1d95] via-[#6d28d9] to-[#581c87]",
    barBorder: "border-purple-400/55",
    pose: "walk",
  },
  {
    id: 3,
    quarter: "Q4 2026",
    status: "Upcoming",
    title: "Spot & Futures",
    subtitle: "Exchange",
    caption: "Deep liquidity pools, perpetual contracts & 12ms institutional fills.",
    details: [
      "Spot, margin & perpetual futures markets",
      "Sub-12ms smart order routing engine",
      "One-click copy trading & earn vaults",
    ],
    icon: HiOutlineArrowsRightLeft,
    barBg: "from-[#6d28d9] via-[#9333ea] to-[#7e22ce]",
    barBorder: "border-fuchsia-400/60",
    pose: "run",
  },
  {
    id: 4,
    quarter: "2027 PEAK",
    status: "Target Vision",
    title: "Global Web3",
    subtitle: "Ecosystem",
    caption: "Cross-border scaling, institutional APIs & global trader dominance.",
    details: [
      "Global expansion across India, UAE & APAC",
      "Institutional prime liquidity & open APIs",
      "Full cross-chain Web3 trading ecosystem",
    ],
    icon: HiOutlineGlobeAlt,
    barBg: "from-[#7e22ce] via-[#a855f7] to-[#c026d3]",
    barBorder: "border-[#eaff00]/65",
    pose: "victory",
  },
];

/* Crisp Vector Climber Silhouettes Matching the 5 Reference Poses */
function ClimberFigure({ pose, active }) {
  const colorClass = active
    ? "text-[#eaff00] drop-shadow-[0_0_14px_rgba(234,255,0,0.8)]"
    : "text-white/90 group-hover:text-[#eaff00] transition-colors duration-300";

  if (pose === "stand") {
    return (
      <svg viewBox="0 0 48 72" fill="currentColor" className={`w-9 h-14 ${colorClass}`}>
        <circle cx="24" cy="11" r="6" />
        <path d="M16 21C16 19.3 17.3 18 19 18H29C30.7 18 32 19.3 32 21V42C32 43.4 30.9 44.5 29.5 44.5H28.5V67C28.5 68.7 27.2 70 25.5 70C23.8 70 22.5 68.7 22.5 67V48H21.5V67C21.5 68.7 20.2 70 18.5 70C16.8 70 15.5 68.7 15.5 67V44.5H15C13.6 44.5 12.5 43.4 12.5 42V25C12.5 22.5 14 21 16 21Z" />
      </svg>
    );
  }

  if (pose === "climb") {
    return (
      <svg viewBox="0 0 64 56" fill="currentColor" className={`w-12 h-11 ${colorClass}`}>
        <circle cx="48" cy="14" r="5.5" />
        <path
          d="M42 20L27 25L18 38L10 47M27 25L35 37L31 50M41 21L49 34L54 34"
          stroke="currentColor"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      </svg>
    );
  }

  if (pose === "walk") {
    return (
      <svg viewBox="0 0 56 72" fill="currentColor" className={`w-11 h-14 ${colorClass}`}>
        <circle cx="31" cy="10" r="5.8" />
        <path
          d="M29 19L24 38M29 22L40 31L46 27M27 23L16 32L12 40M24 38L34 52L39 67M24 38L16 52L11 66"
          stroke="currentColor"
          strokeWidth="5.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      </svg>
    );
  }

  if (pose === "run") {
    return (
      <svg viewBox="0 0 64 70" fill="currentColor" className={`w-12 h-14 ${colorClass}`}>
        <circle cx="42" cy="10" r="5.8" />
        <path
          d="M37 20L27 36M35 22L48 26L53 19M33 23L19 25L14 33M27 36L41 44L47 62M27 36L16 47L7 47"
          stroke="currentColor"
          strokeWidth="5.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      </svg>
    );
  }

  // Victory Pose (Arms Raised High on Peak!)
  return (
    <motion.svg
      viewBox="0 0 64 74"
      fill="currentColor"
      animate={{ y: [0, -5, 0] }}
      transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
      className={`w-12 h-16 ${colorClass}`}
    >
      <circle cx="32" cy="16" r="6" />
      <path
        d="M32 25V46M32 29L15 11M32 29L49 11M28 45V68M36 45V68"
        stroke="currentColor"
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </motion.svg>
  );
}

export default function Roadmap() {
  const [active, setActive] = useState(4);
  const current = milestones[active];

  /* Equal 18% exposed staircase ledges so every climber + callout has clean clearance */
  const leftOffsets = ["0%", "18%", "36%", "54%", "72%"];

  return (
    <section
      id="roadmap"
      style={{
        background:
          "linear-gradient(180deg, #000000 0%, #080312 52%, #000000 100%)",
      }}
      className="relative isolate py-20 sm:py-28 overflow-hidden text-white"
    >
      {/* Subtle Architectural Grid + Cosmic Neon Glows */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "linear-gradient(rgba(168,85,247,0.16) 1px, transparent 1px), linear-gradient(90deg, rgba(168,85,247,0.16) 1px, transparent 1px)",
            backgroundSize: "52px 52px",
            maskImage:
              "radial-gradient(ellipse at center, black 40%, transparent 85%)",
            WebkitMaskImage:
              "radial-gradient(ellipse at center, black 40%, transparent 85%)",
          }}
        />
        <div className="absolute top-10 right-[8%] w-[420px] h-[420px] rounded-full bg-purple-600/20 blur-[140px]" />
        <div className="absolute bottom-10 left-[6%] w-[360px] h-[360px] rounded-full bg-fuchsia-600/14 blur-[140px]" />
        <div className="absolute top-[22%] right-[16%] w-[240px] h-[240px] rounded-full bg-[#eaff00]/[0.08] blur-[120px]" />
      </div>

      <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* ================= HEADER (Left-Aligned — Keeps Top-Right Completely Clear for Peak Step) ================= */}
        <div className="relative z-20 max-w-xl mb-10 lg:mb-0">
          <div className="inline-flex items-center gap-2.5 mb-3">
            <span className="w-2.5 h-2.5 rotate-45 bg-[#eaff00] shadow-[0_0_12px_rgba(234,255,0,0.8)]" />
            <span className="text-xs font-mono uppercase tracking-[0.22em] text-purple-200/90">
              Growth Trajectory
            </span>
          </div>
          <h2 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-none text-white">
            Trading{" "}
            <span className="bg-gradient-to-r from-purple-400 via-fuchsia-400 to-[#eaff00] bg-clip-text text-transparent">
              Roadmap
            </span>
          </h2>
          <p className="mt-4 text-xs sm:text-sm text-zinc-400 max-w-md leading-relaxed">
            Every step builds momentum — from core foundation and AI market
            signals to automated execution and global Web3 crypto scaling.
          </p>

          {/* Compact Interactive Quarter Jump Pills */}
          <div className="mt-5 flex flex-wrap items-center gap-2">
            {milestones.map((m) => {
              const isSelected = active === m.id;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setActive(m.id)}
                  className={`px-3 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-[0.14em] border transition-all duration-300 cursor-pointer ${
                    isSelected
                      ? "bg-[#eaff00] text-[#07030e] border-[#eaff00] shadow-[0_0_18px_rgba(234,255,0,0.45)]"
                      : "bg-white/[0.03] text-zinc-400 border-purple-400/25 hover:border-purple-400/60 hover:text-white"
                  }`}
                >
                  {m.quarter}
                </button>
              );
            })}
          </div>
        </div>

        {/* ================= DESKTOP ASCENDING 5-STEP STAIRCASE (ZERO HEADER OVERLAP) ================= */}
        <div className="hidden lg:block relative pt-36 xl:pt-40 pb-4 lg:-mt-16">
          <div className="relative flex flex-col">
            {/* Render top step (index 4) down to bottom step (index 0) so each sits directly atop the next */}
            {[...milestones].reverse().map((step) => {
              const idx = step.id;
              const isActive = active === idx;
              const StepIcon = step.icon;

              return (
                <motion.div
                  key={step.id}
                  initial={{ opacity: 0, x: 40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.55, delay: idx * 0.08 }}
                  style={{ marginLeft: leftOffsets[idx] }}
                  onMouseEnter={() => setActive(idx)}
                  onClick={() => setActive(idx)}
                  className="group relative cursor-pointer"
                >
                  {/* Climber Figure + Dashed Callout Pin Perched Above the Exposed Left Ledge of This Step */}
                  <div
                    className={`pointer-events-none absolute bottom-full z-30 flex flex-col items-center ${
                      idx === 4 ? "left-1/2 -translate-x-1/2" : "left-2.5 xl:left-4"
                    }`}
                  >
                    {/* Callout Caption Box + Vertical Dashed Connector */}
                    <div className="flex flex-col items-center mb-1">
                      <div
                        className={`rounded-xl px-3 py-2 text-center w-[174px] xl:w-[200px] border backdrop-blur-md transition-all duration-300 ${
                          isActive
                            ? "bg-[#140828]/95 border-[#eaff00]/75 shadow-[0_10px_30px_rgba(234,255,0,0.2)] -translate-y-1"
                            : "bg-[#090414]/90 border-purple-500/30 opacity-85 group-hover:opacity-100"
                        }`}
                      >
                        <span className="block font-mono text-[9px] font-bold uppercase tracking-[0.18em] text-[#eaff00] mb-0.5">
                          {step.quarter}
                        </span>
                        <p className="text-[11px] leading-snug text-zinc-200">
                          {step.caption}
                        </p>
                      </div>

                      {/* Vertical Dashed Pin Line */}
                      <div className="flex flex-col items-center my-0.5">
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${
                            isActive ? "bg-[#eaff00]" : "bg-purple-400/70"
                          }`}
                        />
                        <span
                          className={`w-[1.5px] h-6 border-l border-dashed ${
                            isActive
                              ? "border-[#eaff00]/85"
                              : "border-purple-400/50"
                          }`}
                        />
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${
                            isActive ? "bg-[#eaff00]" : "bg-purple-400/70"
                          }`}
                        />
                      </div>
                    </div>

                    {/* Silhouette Climber Standing / Climbing / Running / Victory on the Step */}
                    <div className="relative -mb-1">
                      {idx === 4 && (
                        <span className="pointer-events-none absolute -inset-4 rounded-full bg-[#eaff00]/20 blur-xl" />
                      )}
                      <ClimberFigure pose={step.pose} active={isActive} />
                    </div>
                  </div>

                  {/* Stepped Horizontal Bar */}
                  <div
                    className={`relative h-[88px] rounded-tl-xl flex items-center justify-between px-6 sm:px-7 bg-gradient-to-r ${step.barBg} border-t border-l ${
                      isActive
                        ? "border-[#eaff00]/80 shadow-[0_-6px_32px_rgba(234,255,0,0.18)]"
                        : `${step.barBorder} opacity-90 hover:opacity-100`
                    } transition-all duration-300 overflow-hidden`}
                  >
                    {/* Active Left Vertical Neon Accent Bar */}
                    <span
                      className={`pointer-events-none absolute inset-y-0 left-0 w-1 transition-opacity duration-300 bg-gradient-to-b from-[#eaff00] via-fuchsia-400 to-purple-500 ${
                        isActive ? "opacity-100" : "opacity-0 group-hover:opacity-60"
                      }`}
                    />

                    {/* Active Neon Top Laser Rim */}
                    {isActive && (
                      <motion.span
                        layoutId="roadmapActiveRim"
                        className="pointer-events-none absolute inset-x-0 top-0 h-[2.5px] bg-gradient-to-r from-[#eaff00] via-fuchsia-300 to-transparent"
                      />
                    )}

                    {/* Left Side of Bar: Circular Icon Badge + 2-Line Milestone Title */}
                    <div className="relative z-10 flex items-center gap-4">
                      <div
                        className={`w-11 h-11 shrink-0 rounded-full flex items-center justify-center border-2 shadow-lg transition-all duration-300 ${
                          isActive
                            ? "bg-[#eaff00] text-[#07030e] border-white scale-110 shadow-[0_0_22px_rgba(234,255,0,0.65)]"
                            : "bg-[#0c051a] text-purple-200 border-purple-300/60 group-hover:border-[#eaff00]"
                        }`}
                      >
                        <StepIcon className="w-5 h-5" />
                      </div>

                      <div>
                        <h3 className="font-heading text-sm xl:text-base font-bold leading-tight text-white">
                          {step.title}
                        </h3>
                        <p
                          className={`font-heading text-xs xl:text-sm font-semibold leading-tight ${
                            isActive ? "text-[#eaff00]" : "text-purple-200/85"
                          }`}
                        >
                          {step.subtitle}
                        </p>
                      </div>
                    </div>

                    {/* Right Side of Bar: Status Tag */}
                    <span
                      className={`relative z-10 hidden xl:inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-[0.16em] border ${
                        isActive
                          ? "bg-black/50 border-[#eaff00]/65 text-[#eaff00]"
                          : "bg-black/25 border-white/15 text-zinc-300"
                      }`}
                    >
                      {step.status === "Live" && (
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      )}
                      {step.status}
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* ================= MOBILE / TABLET RESPONSIVE ASCENDING STAIRCASE ================= */}
        <div className="lg:hidden space-y-4 mt-6">
          {milestones.map((step) => {
            const isActive = active === step.id;
            const StepIcon = step.icon;
            return (
              <motion.button
                key={step.id}
                type="button"
                onClick={() => setActive(step.id)}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: step.id * 0.06 }}
                className={`w-full text-left rounded-2xl bg-gradient-to-r ${step.barBg} border p-4 sm:p-5 transition-all duration-300 ${
                  isActive
                    ? "border-[#eaff00]/75 shadow-[0_10px_30px_rgba(168,85,247,0.3)]"
                    : `${step.barBorder} opacity-90`
                }`}
              >
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <div
                      className={`w-11 h-11 shrink-0 rounded-full flex items-center justify-center border-2 ${
                        isActive
                          ? "bg-[#eaff00] text-black border-white"
                          : "bg-[#0c051a] text-purple-200 border-purple-300/60"
                      }`}
                    >
                      <StepIcon className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#eaff00]">
                        {step.quarter} · {step.status}
                      </span>
                      <h3 className="font-heading text-base font-bold text-white leading-snug">
                        {step.title} {step.subtitle}
                      </h3>
                    </div>
                  </div>
                  <div className="shrink-0 scale-75">
                    <ClimberFigure pose={step.pose} active={isActive} />
                  </div>
                </div>
                <p className="mt-2.5 text-xs text-zinc-200/90 leading-relaxed">
                  {step.caption}
                </p>
              </motion.button>
            );
          })}
        </div>

        {/* ================= ACTIVE STEP DELIVERABLES BAR ================= */}
        <div className="mt-8 sm:mt-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.28 }}
              className="relative rounded-2xl bg-[#0b0416]/85 backdrop-blur-xl border border-purple-500/30 p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5 shadow-[0_16px_50px_rgba(168,85,247,0.14)]"
            >
              <span className="pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-[#eaff00]/70 to-transparent" />

              <div className="shrink-0">
                <span className="inline-flex items-center gap-2 text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-[#eaff00]">
                  <span className="w-1.5 h-1.5 rotate-45 bg-[#eaff00]" />
                  {current.quarter} · {current.status}
                </span>
                <h4 className="font-heading text-lg sm:text-xl font-bold text-white mt-0.5">
                  {current.title} {current.subtitle}
                </h4>
              </div>

              <div className="grid sm:grid-cols-3 gap-3 flex-1 lg:max-w-3xl">
                {current.details.map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-2 rounded-xl bg-white/[0.04] border border-white/[0.08] px-3.5 py-2.5"
                  >
                    <HiOutlineCheckCircle className="w-4 h-4 text-[#eaff00] shrink-0 mt-0.5" />
                    <span className="text-xs text-zinc-200 leading-snug">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

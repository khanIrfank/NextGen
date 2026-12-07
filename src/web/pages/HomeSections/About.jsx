// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  HiOutlineSparkles,
  HiOutlineArrowRight,
} from "react-icons/hi";

export default function About() {
  return (
    <section
      id="about"
      style={{
        background:
          "linear-gradient(180deg, #000000 0%, #07030e 55%, #000000 100%)",
      }}
      className="relative isolate py-20 sm:py-28 overflow-hidden text-white"
    >
      {/* Ambient Cosmic Neon Glows (Hero Palette: Purple + Electric Yellow) */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-24 left-[10%] w-[380px] h-[380px] rounded-full bg-purple-600/18 blur-[135px]" />
        <div className="absolute bottom-8 right-[8%] w-[360px] h-[360px] rounded-full bg-fuchsia-600/15 blur-[135px]" />
        <div className="absolute top-1/2 right-[28%] w-[280px] h-[280px] rounded-full bg-[#eaff00]/[0.06] blur-[130px]" />
      </div>

      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        {/* ================= MAIN EDITORIAL SPLIT SHOWCASE ================= */}
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* LEFT COLUMN: Editorial Typography + Hero-Matched Neon CTA */}
          <motion.div
            initial={{ opacity: 0, x: -28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="lg:col-span-5 relative z-10"
          >
            {/* Eyebrow with Hero Neon Yellow Diamond */}
            <div className="inline-flex items-center gap-2.5 mb-6">
              <span className="w-2.5 h-2.5 rotate-45 bg-[#eaff00] shadow-[0_0_12px_rgba(234,255,0,0.85)] shrink-0" />
              <span className="text-xs sm:text-sm font-medium tracking-[0.12em] uppercase text-purple-200/90">
                Smart Crypto Trading
              </span>
            </div>

            {/* 3-Line Swiss-Modern Display Headline */}
            <h2 className="font-heading text-4xl sm:text-5xl xl:text-[56px] font-light leading-[1.08] tracking-[-0.03em] text-white mb-6">
              AI-driven
              <br />
              Crypto Trading
              <br />
              <span className="font-semibold bg-gradient-to-r from-purple-400 via-fuchsia-400 to-[#eaff00] bg-clip-text text-transparent">
                Solutions
              </span>
            </h2>

            <p className="text-sm sm:text-[15px] leading-relaxed text-zinc-400 max-w-md mb-9">
              Trade digital assets with real-time AI market intelligence, automated execution strategies, and institutional-grade liquidity — built for modern crypto traders.
            </p>

            {/* Bold Pill CTA Button (Hero Neon Purple-Fuchsia Palette) */}
            <div className="flex flex-wrap items-center gap-5">
              <Link
                to="/registration"
                className="group inline-flex items-center gap-3 px-8 py-4 rounded-full bg-gradient-to-r from-purple-600 via-fuchsia-600 to-purple-600 text-white text-[11px] sm:text-xs font-bold uppercase tracking-[0.18em] shadow-[0_0_28px_rgba(192,38,211,0.55)] hover:shadow-[0_0_36px_rgba(234,255,0,0.45)] hover:-translate-y-0.5 transition-all duration-300"
              >
                Start Trading
                <HiOutlineArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>

              <a
                href="#products"
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-zinc-300 hover:text-[#eaff00] transition-colors px-2 py-2"
              >
                Explore Markets
                <span className="w-5 h-[1px] bg-gradient-to-r from-purple-400 to-[#eaff00]" />
              </a>
            </div>
          </motion.div>

          {/* RIGHT COLUMN: Signature Overlapping Geometric Collage (Hero Color Palette) */}
          <div className="lg:col-span-7 relative min-h-[480px] sm:min-h-[550px] flex items-center justify-center">
            <div className="relative w-full max-w-[640px] h-[480px] sm:h-[545px]">
              {/* Subtle Offset Purple-Tinted Geometric Plane Behind Center Intersection */}
              <div className="pointer-events-none absolute top-[45%] left-[36%] w-40 h-28 bg-purple-500/[0.08] border border-purple-400/15 rounded-sm -z-10" />

              {/* 5x5 Architectural Dot Matrix (Upper Right) */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-[22%] right-[16%] sm:right-[18%] grid grid-cols-5 gap-2.5 opacity-60 z-0"
              >
                {Array.from({ length: 25 }).map((_, idx) => (
                  <span
                    key={idx}
                    className="w-1 h-1 rounded-full bg-purple-300/80"
                  />
                ))}
              </div>

              {/* 1. MAIN SHOWCASE VISUAL (about1.jpg) */}
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.7, delay: 0.1 }}
                className="absolute top-4 left-0 sm:left-[2%] w-[64%] sm:w-[58%] z-10"
              >
                {/* Main Crypto Trader Dual-Monitor Image */}
                <div className="relative z-10 overflow-hidden rounded-2xl shadow-[0_24px_60px_rgba(0,0,0,0.8)] border border-purple-400/25 bg-[#090412]">
                  <img
                    src="/images/about1.jpg"
                    alt="Crypto trader analyzing live charts"
                    className="w-full h-[215px] sm:h-[255px] object-cover object-center hover:scale-105 transition-transform duration-700"
                  />
                </div>

                {/* 2. HANGING CONNECTOR PIN + CALLOUT BUBBLE (Aligned Cleanly Left — Zero Overlap with Yellow Square) */}
                <motion.div
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.6, delay: 0.35 }}
                  className="relative pl-1 sm:pl-3"
                >
                  {/* Diamond Anchor Node on Bottom-Left Edge of Image */}
                  <span className="absolute -top-1.5 left-[21px] sm:left-[29px] w-3 h-3 rotate-45 bg-[#eaff00] border-2 border-black shadow-[0_0_10px_rgba(234,255,0,0.8)] z-20" />
                  {/* Vertical Hairline Connector */}
                  <span className="block ml-[22px] w-[1.5px] h-14 sm:h-16 bg-gradient-to-b from-[#eaff00] via-purple-400/80 to-purple-500/20" />

                  {/* Circular Icon Badge + Callout Bubble Sized to End Cleanly Before Yellow Square */}
                  <div className="flex items-start gap-2.5 -mt-1">
                    <div className="w-8 h-8 shrink-0 rounded-full bg-gradient-to-br from-purple-600 to-fuchsia-600 text-[#eaff00] flex items-center justify-center shadow-[0_0_18px_rgba(192,38,211,0.55)] ring-4 ring-black">
                      <HiOutlineSparkles className="w-4 h-4" />
                    </div>
                    <div className="rounded-xl bg-[#0c0618]/90 backdrop-blur-md border border-purple-500/30 px-3.5 py-2.5 w-[180px] sm:w-[210px] shadow-[0_12px_32px_rgba(0,0,0,0.65)]">
                      <p className="text-[11px] sm:text-xs leading-snug text-zinc-200">
                        Trade crypto via a sleek mobile app with built-in AI signals.
                      </p>
                    </div>
                  </div>
                </motion.div>
              </motion.div>

              {/* 3. TOP-RIGHT FLOATING "CRYPTO INNOVATOR" CARD + '26 CIRCULAR BADGE */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: -16 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.65, delay: 0.25 }}
                className="absolute top-[10%] right-0 sm:right-1 z-20"
              >
                <div className="relative w-[106px] sm:w-[122px] h-[112px] sm:h-[126px] bg-[#120822] text-white border border-purple-400/35 shadow-[0_20px_50px_rgba(168,85,247,0.28)] flex flex-col items-center justify-center text-center px-3">
                  {/* Top Neon Accent Line */}
                  <span className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#eaff00] via-fuchsia-400 to-purple-500" />

                  {/* Overlapping Circular '26 Badge */}
                  <span className="absolute -top-4 -left-4 w-10 h-10 rounded-full bg-black text-[#eaff00] border border-[#eaff00]/50 shadow-[0_0_16px_rgba(234,255,0,0.3)] flex items-center justify-center text-xs font-bold tracking-tight">
                    &apos;26
                  </span>

                  {/* Double Chevron Brand Mark */}
                  <div className="flex items-center justify-center text-[#eaff00] mb-2 drop-shadow-[0_0_8px_rgba(234,255,0,0.45)]">
                    <svg viewBox="0 0 36 24" fill="none" className="w-8 h-6">
                      <path
                        d="M5 4L14 12L5 20M18 4L27 12L18 20"
                        stroke="currentColor"
                        strokeWidth="4"
                        strokeLinecap="square"
                      />
                    </svg>
                  </div>

                  <p className="font-heading text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.16em] leading-tight text-purple-100">
                    CRYPTO
                    <br />
                    INNOVATOR
                  </p>
                </div>
              </motion.div>

              {/* 4. BOTTOM-RIGHT OVERLAPPING MOBILE TRADING SHOWCASE (about2.jpg) */}
              <motion.div
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.75, delay: 0.2 }}
                className="absolute bottom-0 right-0 sm:right-[2%] w-[225px] sm:w-[265px] h-[255px] sm:h-[295px] rounded-2xl p-[3px] bg-gradient-to-br from-[#eaff00] via-[#facc15] to-[#a855f7] shadow-[0_24px_65px_rgba(234,255,0,0.22)] z-20"
              >
                <div className="relative w-full h-full rounded-[13px] overflow-hidden bg-[#090412]">
                  <img
                    src="/images/about2.jpg"
                    alt="Mobile crypto trading app with live BTC/USDT chart"
                    className="w-full h-full object-cover object-center hover:scale-105 transition-transform duration-700"
                  />
                  {/* Subtle Live Ticker Chip */}
                  <span className="pointer-events-none absolute top-3 left-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/75 backdrop-blur-md border border-[#eaff00]/50 text-[9px] font-mono font-bold uppercase tracking-[0.14em] text-[#eaff00]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#eaff00] animate-pulse" />
                    BTC/USDT Live
                  </span>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

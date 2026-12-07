import { Link } from "react-router-dom";
// eslint-disable-next-line no-unused-vars
import { motion, useMotionValue, useMotionTemplate } from "framer-motion";
import {
  HiOutlineArrowRight,
  HiOutlineDocumentDownload,
  HiOutlineShieldCheck,
  HiOutlineLightningBolt,
} from "react-icons/hi";

const livePairs = [
  {
    pair: "BTC / USDT",
    price: "$96,420",
    change: "+4.82%",
    spark: "M2,18 L12,15 L20,16 L30,10 L40,12 L52,5 L64,3",
  },
  {
    pair: "ETH / USDT",
    price: "$3,685",
    change: "+3.45%",
    spark: "M2,16 L14,17 L24,12 L34,13 L46,8 L56,9 L64,4",
  },
  {
    pair: "SOL / USDT",
    price: "$228.40",
    change: "+7.19%",
    spark: "M2,19 L14,14 L24,15 L36,9 L46,6 L56,7 L64,2",
  },
];

export default function CTA() {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);

  const spotlight = useMotionTemplate`radial-gradient(520px circle at ${mx}px ${my}px, rgba(192, 38, 211, 0.22), rgba(234, 255, 0, 0.06) 42%, transparent 72%)`;

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mx.set(e.clientX - rect.left);
    my.set(e.clientY - rect.top);
  };

  return (
    <section
      style={{
        background:
          "linear-gradient(180deg, #000000 0%, #06020d 50%, #000000 100%)",
      }}
      className="relative isolate py-16 sm:py-24 overflow-hidden text-white"
    >
      <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          onMouseMove={handleMouseMove}
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="relative rounded-[2rem] bg-[#0a0415] border border-purple-500/35 p-7 sm:p-10 lg:p-14 overflow-hidden shadow-[0_24px_80px_rgba(168,85,247,0.2)]"
        >
          {/* Mouse-Tracking Neon Spotlight */}
          <motion.div
            style={{ background: spotlight }}
            className="pointer-events-none absolute inset-0 z-0"
          />

          {/* Top Neon Laser Hairline */}
          <span className="pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-purple-400/80 to-transparent" />
          <span className="pointer-events-none absolute left-1/2 -translate-x-1/2 top-0 w-56 h-[2px] bg-gradient-to-r from-transparent via-[#eaff00]/85 to-transparent blur-[1px]" />

          {/* Perspective Cyber Grid Floor */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-20 z-0"
            style={{
              backgroundImage:
                "linear-gradient(rgba(168,85,247,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(168,85,247,0.3) 1px, transparent 1px)",
              backgroundSize: "44px 44px",
              maskImage:
                "radial-gradient(ellipse at center, black 35%, transparent 80%)",
              WebkitMaskImage:
                "radial-gradient(ellipse at center, black 35%, transparent 80%)",
            }}
          />

          {/* Ambient Neon Orbs */}
          <div className="pointer-events-none absolute -top-28 -left-24 w-80 h-80 rounded-full bg-purple-600/30 blur-[120px] z-0" />
          <div className="pointer-events-none absolute -bottom-28 -right-20 w-80 h-80 rounded-full bg-fuchsia-600/25 blur-[120px] z-0" />
          <div className="pointer-events-none absolute bottom-10 left-1/2 w-56 h-56 rounded-full bg-[#eaff00]/10 blur-[110px] z-0" />

          {/* Corner Cyber Ticks */}
          <span className="pointer-events-none absolute top-4 left-4 w-4 h-4 border-t-2 border-l-2 border-[#eaff00]/70 rounded-tl-sm z-10" />
          <span className="pointer-events-none absolute top-4 right-4 w-4 h-4 border-t-2 border-r-2 border-purple-400/70 rounded-tr-sm z-10" />
          <span className="pointer-events-none absolute bottom-4 left-4 w-4 h-4 border-b-2 border-l-2 border-purple-400/70 rounded-bl-sm z-10" />
          <span className="pointer-events-none absolute bottom-4 right-4 w-4 h-4 border-b-2 border-r-2 border-[#eaff00]/70 rounded-br-sm z-10" />

          {/* ================= 2-COLUMN CONTENT GRID ================= */}
          <div className="relative z-10 grid lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            {/* LEFT: Headline, Copy & Dual CTAs */}
            <div className="lg:col-span-7 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-950/60 border border-purple-400/35 text-[10px] sm:text-[11px] font-mono font-bold uppercase tracking-[0.2em] text-[#eaff00] mb-6">
                <span className="w-1.5 h-1.5 rounded-full bg-[#eaff00] shadow-[0_0_8px_#eaff00] animate-pulse" />
                AI Trading Engine · Ready
              </div>

              <h2 className="font-heading text-3xl sm:text-5xl xl:text-[56px] font-extrabold tracking-tight leading-[1.08] text-white mb-5">
                Ready to Transform Your{" "}
                <span className="bg-gradient-to-r from-purple-400 via-fuchsia-400 to-[#eaff00] bg-clip-text text-transparent">
                  Crypto Trading?
                </span>
              </h2>

              <p className="text-sm sm:text-base text-zinc-300/90 leading-relaxed max-w-xl mx-auto lg:mx-0 mb-8">
                Launch automated AI market signals, emotionless risk guardrails,
                and sub-12ms trade execution across spot &amp; futures — built
                for traders who demand precision.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4">
                <Link
                  to="/registration"
                  className="group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#eaff00] hover:bg-white text-[#07030e] text-xs sm:text-sm font-extrabold uppercase tracking-[0.14em] shadow-[0_0_32px_rgba(234,255,0,0.45)] hover:shadow-[0_0_40px_rgba(255,255,255,0.45)] hover:-translate-y-0.5 transition-all duration-300"
                >
                  Start Trading Free
                  <HiOutlineArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>

                <a
                  href="/#roadmap"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white/[0.04] hover:bg-purple-600/25 border border-purple-400/40 hover:border-[#eaff00]/70 text-white hover:text-[#eaff00] text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] backdrop-blur-md transition-all duration-300"
                >
                  <HiOutlineDocumentDownload className="w-4 h-4 text-[#eaff00]" />
                  Download Whitepaper
                </a>
              </div>

              {/* Subtle Trust Micro-Row */}
              <div className="mt-7 flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-2 text-[11px] font-mono text-zinc-400">
                <span className="inline-flex items-center gap-1.5">
                  <HiOutlineShieldCheck className="w-4 h-4 text-[#eaff00]" />
                  Non-Custodial API
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <HiOutlineLightningBolt className="w-4 h-4 text-purple-400" />
                  12ms Avg Execution
                </span>
              </div>
            </div>

            {/* RIGHT: Floating Holographic Live Crypto Console */}
            <div className="lg:col-span-5">
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="relative rounded-2xl bg-black/70 backdrop-blur-xl border border-purple-400/30 p-5 sm:p-6 shadow-[0_20px_60px_rgba(0,0,0,0.75)]"
              >
                <span className="pointer-events-none absolute inset-x-6 top-0 h-[2px] rounded-full bg-gradient-to-r from-purple-500 via-fuchsia-400 to-[#eaff00]" />

                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-purple-200">
                      Live Market Pulse
                    </span>
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full bg-[#eaff00]/15 border border-[#eaff00]/40 text-[10px] font-mono font-bold text-[#eaff00]">
                    AI ACTIVE
                  </span>
                </div>

                {/* Live Crypto Pair Rows with Neon Sparklines */}
                <div className="space-y-2.5">
                  {livePairs.map((item) => (
                    <div
                      key={item.pair}
                      className="flex items-center justify-between gap-3 rounded-xl bg-white/[0.03] border border-white/[0.07] hover:border-purple-400/40 px-3.5 py-2.5 transition-colors"
                    >
                      <div>
                        <p className="font-heading text-xs font-bold text-white">
                          {item.pair}
                        </p>
                        <p className="font-mono text-[11px] text-zinc-400">
                          {item.price}
                        </p>
                      </div>

                      <svg
                        viewBox="0 0 66 22"
                        fill="none"
                        className="w-16 h-6 shrink-0"
                      >
                        <path
                          d={item.spark}
                          stroke="#eaff00"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>

                      <span className="px-2 py-0.5 rounded-md bg-emerald-500/15 border border-emerald-400/30 font-mono text-[11px] font-bold text-emerald-300">
                        {item.change}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Mini Performance Strip */}
                <div className="mt-4 pt-4 border-t border-white/[0.08] grid grid-cols-3 gap-2 text-center">
                  <div>
                    <p className="font-heading text-base font-extrabold text-white">
                      12ms
                    </p>
                    <p className="text-[9px] font-mono uppercase tracking-wider text-zinc-400">
                      Latency
                    </p>
                  </div>
                  <div className="border-x border-white/[0.08]">
                    <p className="font-heading text-base font-extrabold text-[#eaff00]">
                      94.6%
                    </p>
                    <p className="text-[9px] font-mono uppercase tracking-wider text-zinc-400">
                      AI Accuracy
                    </p>
                  </div>
                  <div>
                    <p className="font-heading text-base font-extrabold text-purple-300">
                      24/7
                    </p>
                    <p className="text-[9px] font-mono uppercase tracking-wider text-zinc-400">
                      Bot Guard
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

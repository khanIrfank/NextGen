import { useState } from "react";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const cards = [
  {
    num: "01",
    title: "RESEARCH",
    text: "We analyze global crypto liquidity, on-chain whale flows, and macro momentum to uncover high-conviction market setups.",
    circleStyle: "accent",
    icon: (
      <svg viewBox="0 0 36 36" fill="none" className="w-8 h-8">
        <circle
          cx="16"
          cy="16"
          r="8.5"
          stroke="currentColor"
          strokeWidth="2.4"
        />
        <path
          d="M22.5 22.5L29 29"
          stroke="currentColor"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        <path
          d="M12.5 16H19.5M16 12.5V19.5"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          opacity="0.7"
        />
      </svg>
    ),
  },
  {
    num: "02",
    title: "STRATEGY",
    text: "We craft AI-backed trading playbooks tailored to your risk profile, capital goals, and multi-timeframe market structure.",
    circleStyle: "light",
    icon: (
      <svg viewBox="0 0 36 36" fill="none" className="w-8 h-8">
        <circle cx="18" cy="18" r="10.5" stroke="currentColor" strokeWidth="2.2" />
        <circle cx="18" cy="18" r="6" stroke="currentColor" strokeWidth="2.2" />
        <circle cx="18" cy="18" r="2" fill="currentColor" />
        <path
          d="M23 13L29 7M29 7H24.5M29 7V11.5"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    num: "03",
    title: "AUTOMATE",
    text: "We deploy emotionless execution bots, trailing stop-losses, and smart order triggers that protect and trade 24/7.",
    circleStyle: "accent",
    icon: (
      <svg viewBox="0 0 36 36" fill="none" className="w-8 h-8">
        <path
          d="M20 6L9.5 20H18L16 30L26.5 16H18L20 6Z"
          stroke="currentColor"
          strokeWidth="2.3"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    num: "04",
    title: "TRADE & GROW",
    text: "We execute with sub-millisecond fills, track live PnL telemetry, and compound returns with institutional-grade discipline.",
    circleStyle: "light",
    icon: (
      <svg viewBox="0 0 36 36" fill="none" className="w-8 h-8">
        <rect x="7" y="21" width="4.5" height="8" rx="1" stroke="currentColor" strokeWidth="2.1" />
        <rect x="15.5" y="16" width="4.5" height="13" rx="1" stroke="currentColor" strokeWidth="2.1" />
        <rect x="24" y="11" width="4.5" height="18" rx="1" stroke="currentColor" strokeWidth="2.1" />
        <path
          d="M8 15L15 10L20 12.5L27 6.5M27 6.5H22.5M27 6.5V11"
          stroke="currentColor"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
];

export default function WhyChooseUs() {
  const [hovered, setHovered] = useState(null);

  return (
    <section
      id="why-us"
      style={{
        background:
          "linear-gradient(180deg, #2e0752 0%, #150426 36%, #07020e 72%, #000000 100%)",
      }}
      className="relative isolate py-20 sm:py-28 overflow-hidden text-white"
    >
      {/* Architectural Square Grid Overlay (matches reference top-lit grid backdrop) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-35"
        style={{
          backgroundImage:
            "linear-gradient(rgba(192,132,252,0.14) 1px, transparent 1px), linear-gradient(90deg, rgba(192,132,252,0.14) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          maskImage:
            "linear-gradient(to bottom, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.4) 65%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to bottom, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.4) 65%, transparent 100%)",
        }}
      />

      {/* Ambient Cosmic Neon Glows */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-28 left-1/2 -translate-x-1/2 w-[680px] h-[340px] rounded-full bg-fuchsia-600/25 blur-[130px]" />
        <div className="absolute bottom-0 right-[8%] w-[380px] h-[380px] rounded-full bg-[#eaff00]/[0.06] blur-[140px]" />
      </div>

      <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* ================= HEADER: DUAL PEEL-STICKER TYPOGRAPHY ("Why" + "Choose Us") ================= */}
        <div className="flex flex-col items-start w-full">
          {/* Top Tilted White Sticker ("Why") with Continuous Float/Tilt + Peeled Corner Animation */}
          <motion.div
            initial={{ opacity: 0, y: 24, rotate: -7 }}
            whileInView={{ opacity: 1, y: 0, rotate: -4 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.65, ease: "easeOut" }}
            className="relative z-20 inline-block origin-bottom-left"
          >
            <motion.div
              animate={{
                y: [0, -8, 0],
                rotate: [-4.5, -2, -4.5],
              }}
              transition={{
                duration: 4.6,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              whileHover={{ scale: 1.05, rotate: -1, y: -10 }}
              className="relative bg-white text-[#07030e] px-8 sm:px-12 md:px-14 py-3.5 sm:py-5 rounded-2xl shadow-[0_22px_50px_rgba(0,0,0,0.55)] cursor-pointer"
              style={{
                clipPath:
                  "polygon(0 0, calc(100% - 34px) 0, 100% 34px, 100% 100%, 0 100%)",
              }}
            >
              {/* Folded Corner Flap (Top-Right) with subtle peel breath */}
              <motion.span
                aria-hidden="true"
                animate={{ scale: [1, 1.08, 1] }}
                transition={{
                  duration: 3.4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="pointer-events-none absolute top-0 right-0 origin-bottom-left w-[34px] h-[34px] bg-gradient-to-bl from-zinc-300 via-zinc-200 to-zinc-100 shadow-[-3px_4px_10px_rgba(0,0,0,0.22)]"
                style={{
                  clipPath: "polygon(0 0, 0 100%, 100% 100%)",
                }}
              />
              <h2 className="font-heading text-5xl sm:text-7xl md:text-[84px] font-black tracking-[-0.04em] leading-none select-none pr-3">
                Why
              </h2>
            </motion.div>
          </motion.div>

          {/* Bottom Wide Black Sticker ("Choose Us") with Counter-Glide, Shimmer Sweep & Swinging Paperclip */}
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, delay: 0.1, ease: "easeOut" }}
            className="relative z-10 w-full sm:w-[92%] lg:w-[78%] -mt-3 sm:-mt-5 ml-2 sm:ml-6"
          >
            <motion.div
              animate={{
                x: [0, 10, 0],
                y: [0, 4, 0],
              }}
              transition={{
                duration: 5.4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              whileHover={{ scale: 1.015, x: 6 }}
              className="relative"
            >
              {/* Swinging Neon Paperclip Clipped to Top-Right Edge */}
              <motion.svg
                viewBox="0 0 48 64"
                fill="none"
                aria-hidden="true"
                animate={{
                  rotate: [23, 35, 23],
                  y: [0, -4, 0],
                }}
                transition={{
                  duration: 3.2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="pointer-events-none absolute -top-5 -right-2 sm:-right-3 w-10 h-14 text-[#eaff00] origin-top z-30 drop-shadow-[0_4px_14px_rgba(234,255,0,0.55)]"
              >
                <path
                  d="M16 14V44C16 49.5 20.5 54 26 54C31.5 54 36 49.5 36 44V16C36 8.8 30.2 3 23 3C15.8 3 10 8.8 10 16V42"
                  stroke="currentColor"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                />
              </motion.svg>

              <div
                className="relative overflow-hidden bg-[#07030e] text-white border border-purple-400/30 px-8 sm:px-12 md:px-14 py-4 sm:py-6 rounded-2xl shadow-[0_26px_65px_rgba(0,0,0,0.8)] cursor-pointer"
                style={{
                  clipPath:
                    "polygon(0 0, 100% 0, 100% calc(100% - 34px), calc(100% - 34px) 100%, 0 100%)",
                }}
              >
                {/* Animated Diagonal Neon Light Shimmer Sweep */}
                <motion.span
                  aria-hidden="true"
                  animate={{ x: ["-130%", "230%"] }}
                  transition={{
                    duration: 3.6,
                    repeat: Infinity,
                    repeatDelay: 2.2,
                    ease: "easeInOut",
                  }}
                  className="pointer-events-none absolute inset-y-0 left-0 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-purple-400/15 to-transparent"
                />

                {/* Peeled Bottom-Right Neon Yellow/White Corner Curl */}
                <motion.span
                  aria-hidden="true"
                  animate={{ scale: [1, 1.08, 1] }}
                  transition={{
                    duration: 3.8,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="pointer-events-none absolute bottom-0 right-0 origin-top-left w-[34px] h-[34px] bg-gradient-to-tl from-[#eaff00] via-white to-white shadow-[-3px_-3px_10px_rgba(0,0,0,0.35)]"
                  style={{
                    clipPath: "polygon(0 0, 100% 0, 0 100%)",
                  }}
                />

                <p className="relative z-10 font-heading text-5xl sm:text-7xl md:text-[84px] font-black tracking-[-0.04em] leading-none select-none">
                  Choose{" "}
                  <span className="bg-gradient-to-r from-purple-400 via-fuchsia-400 to-[#eaff00] bg-clip-text text-transparent">
                    Us
                  </span>
                </p>
              </div>
            </motion.div>
          </motion.div>

          {/* ================= SUBTITLE ROW + CIRCULAR DOWN ARROW ================= */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="w-full mt-9 sm:mt-11 pl-1 sm:pl-6 flex items-center justify-between gap-6"
          >
            <p className="text-sm sm:text-base md:text-lg leading-relaxed text-zinc-200/90 max-w-xl">
              We blend AI precision with institutional crypto strategy to
              deliver automated trading execution that drives real portfolio
              growth.
            </p>

            <motion.a
              href="#why-us-cards"
              aria-label="Scroll to key reasons"
              animate={{ y: [0, 5, 0] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
              className="group w-12 h-12 shrink-0 rounded-full bg-white text-[#07030e] hover:bg-[#eaff00] flex items-center justify-center shadow-[0_8px_28px_rgba(255,255,255,0.2)] hover:shadow-[0_8px_32px_rgba(234,255,0,0.45)] transition-colors duration-300"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                className="w-5 h-5 group-hover:translate-y-0.5 transition-transform"
              >
                <path
                  d="M12 5V19M12 19L6 13M12 19L18 13"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </motion.a>
          </motion.div>
        </div>

        {/* ================= 4 CONNECTED VERTICAL CARDS WITH DOTTED ARROWS ================= */}
        <div
          id="why-us-cards"
          className="relative mt-14 sm:mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7"
        >
          {cards.map((card, index) => {
            const isAccentCircle = card.circleStyle === "accent";
            const isHovered = hovered === index;

            return (
              <div key={card.num} className="relative flex">
                {/* Animated Dotted Connector Arrow Between Cards (Desktop) */}
                {index < cards.length - 1 && (
                  <motion.div
                    aria-hidden="true"
                    animate={{ x: [0, 5, 0], opacity: [0.6, 1, 0.6] }}
                    transition={{
                      duration: 2,
                      delay: index * 0.3,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="hidden lg:flex pointer-events-none absolute top-[62px] -right-[26px] z-20 items-center text-purple-300/75"
                  >
                    <svg viewBox="0 0 46 16" fill="none" className="w-11 h-4">
                      <line
                        x1="2"
                        y1="8"
                        x2="38"
                        y2="8"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeDasharray="3 4"
                      />
                      <path
                        d="M34 3.5L40.5 8L34 12.5"
                        stroke="#eaff00"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </motion.div>
                )}

                <motion.div
                  onMouseEnter={() => setHovered(index)}
                  onMouseLeave={() => setHovered(null)}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.55, delay: index * 0.09 }}
                  className={`group relative w-full rounded-[28px] bg-[#0b0416]/80 backdrop-blur-md border p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 ${
                    isHovered
                      ? "border-[#eaff00]/65 -translate-y-2 shadow-[0_22px_55px_rgba(168,85,247,0.28)] bg-[#110622]/90"
                      : "border-purple-400/25 shadow-[0_14px_40px_rgba(0,0,0,0.6)]"
                  }`}
                >
                  {/* Subtle Top Hover Sheen */}
                  <span
                    className={`pointer-events-none absolute inset-x-8 top-0 h-[2px] rounded-full bg-gradient-to-r from-purple-500 via-fuchsia-400 to-[#eaff00] transition-opacity duration-300 ${
                      isHovered ? "opacity-100" : "opacity-0"
                    }`}
                  />

                  <div>
                    {/* Top Circular Icon Badge (Alternating Neon Purple & White/Yellow) */}
                    <div className="flex justify-center mb-8 mt-1">
                      <div
                        className={`w-[78px] h-[78px] rounded-full flex items-center justify-center transition-all duration-300 group-hover:scale-110 ${
                          isAccentCircle
                            ? "bg-gradient-to-br from-[#9333ea] via-[#c026d3] to-[#a855f7] text-white shadow-[0_0_32px_rgba(192,38,211,0.5)]"
                            : "bg-white text-[#07030e] shadow-[0_0_28px_rgba(255,255,255,0.22)] group-hover:bg-[#eaff00]"
                        }`}
                      >
                        {card.icon}
                      </div>
                    </div>

                    {/* Step Number */}
                    <p className="font-mono text-sm font-bold tracking-[0.18em] text-[#eaff00] mb-1">
                      {card.num}
                    </p>

                    {/* Uppercase Title */}
                    <h3 className="font-heading text-lg sm:text-xl font-extrabold uppercase tracking-[0.06em] text-white">
                      {card.title}
                    </h3>

                    {/* Short Neon Accent Rule */}
                    <span className="block w-8 h-[2px] bg-gradient-to-r from-purple-400 to-[#eaff00] mt-3 mb-4 transition-all duration-300 group-hover:w-14" />

                    {/* Description */}
                    <p className="text-xs sm:text-[13px] leading-relaxed text-zinc-300/85">
                      {card.text}
                    </p>
                  </div>

                  {/* Bottom Directional Arrow Link */}
                  <Link
                    to="/registration"
                    aria-label={`Learn more about ${card.title}`}
                    className="mt-7 inline-flex items-center gap-2 text-[#eaff00] group-hover:gap-3 transition-all duration-300"
                  >
                    <svg viewBox="0 0 28 16" fill="none" className="w-7 h-4">
                      <path
                        d="M2 8H24M24 8L18 2.5M24 8L18 13.5"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </Link>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

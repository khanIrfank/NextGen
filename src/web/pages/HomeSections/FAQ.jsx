import { useState } from "react";
// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from "framer-motion";
import { HiChevronDown } from "react-icons/hi";

const faqs = [
  {
    q: "How quickly can I start trading with AI signals?",
    a: "Onboarding takes under 2 minutes. Connect your preferred wallet or exchange API, select your risk profile, and start receiving real-time AI breakout alerts and automated execution immediately.",
  },
  {
    q: "Do you provide 24/7 automated risk & stop-loss protection?",
    a: "Yes. Every active strategy includes dynamic trailing stop-losses, laddered take-profit targets, and volatility circuit-breakers that monitor and protect your positions around the clock.",
  },
  {
    q: "Can I use manual trading, automated bots, or both?",
    a: "You have full flexibility. Trade manually using our real-time neural market signals, deploy hands-free algorithmic bots, or combine both approaches inside one unified portfolio dashboard.",
  },
  {
    q: "How secure are my funds and exchange API connections?",
    a: "Your assets always stay in your custody. API keys use trade-only permissions with zero withdrawal access, protected by end-to-end AES-256 encryption and hardware-grade 2FA security.",
  },
  {
    q: "Is the platform built for beginners or institutional desks?",
    a: "Both. New traders can launch with guided strategy blueprints and copy-trading templates, while advanced desks get sub-12ms execution routing, whale-flow analytics, and custom API controls.",
  },
];

function FAQItem({ item, isOpen, onClick, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, delay: index * 0.06 }}
      className={`group rounded-2xl border transition-all duration-300 ${
        isOpen
          ? "bg-[#0d0718]/95 border-purple-500/45 shadow-[0_14px_45px_rgba(124,58,237,0.18)]"
          : "bg-[#080510]/90 border-white/[0.08] hover:border-purple-500/30 hover:bg-[#0b0615]"
      }`}
    >
      <button
        type="button"
        onClick={onClick}
        aria-expanded={isOpen}
        className="w-full flex items-center justify-between gap-4 px-5 sm:px-6 py-5 text-left cursor-pointer focus:outline-none"
      >
        <div className="flex items-center gap-4 min-w-0">
          {/* Left Rounded-Square Question Icon Box (exact reference style) */}
          <span
            className={`w-11 h-11 shrink-0 rounded-xl flex items-center justify-center border transition-all duration-300 ${
              isOpen
                ? "bg-purple-600/20 border-purple-400/50 text-[#eaff00] shadow-[0_0_18px_rgba(139,92,246,0.35)]"
                : "bg-purple-950/35 border-purple-500/20 text-purple-400 group-hover:border-purple-400/40 group-hover:text-purple-300"
            }`}
          >
            <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5">
              <circle
                cx="12"
                cy="12"
                r="9"
                stroke="currentColor"
                strokeWidth="1.8"
              />
              <path
                d="M9.75 9.25C9.75 8 10.75 7.25 12 7.25C13.25 7.25 14.25 8 14.25 9.25C14.25 10.25 13.5 10.8 12.7 11.3C12.2 11.6 12 12 12 12.75"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
              <circle cx="12" cy="16" r="1" fill="currentColor" />
            </svg>
          </span>

          {/* Question Heading */}
          <span
            className={`font-heading text-sm sm:text-base md:text-[17px] font-semibold leading-snug transition-colors duration-200 ${
              isOpen ? "text-white" : "text-zinc-100 group-hover:text-white"
            }`}
          >
            {item.q}
          </span>
        </div>

        {/* Right Circular Chevron Toggle Button (Solid Glowing Purple When Open) */}
        <motion.span
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.28, ease: "easeInOut" }}
          className={`w-9 h-9 shrink-0 rounded-full flex items-center justify-center border transition-all duration-300 ${
            isOpen
              ? "bg-gradient-to-br from-[#7c3aed] via-[#8b5cf6] to-[#a855f7] border-purple-300/40 text-white shadow-[0_0_20px_rgba(139,92,246,0.7)]"
              : "bg-white/[0.03] border-white/15 text-zinc-400 group-hover:border-purple-400/45 group-hover:text-purple-200"
          }`}
        >
          <HiChevronDown className="w-5 h-5" />
        </motion.span>
      </button>

      {/* Smooth Expanding Answer Aligned Directly Under Question Text */}
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="px-5 sm:px-6 pb-6 pt-0.5 pl-[80px] sm:pl-[84px] pr-12 sm:pr-16">
              <p className="text-xs sm:text-sm md:text-[14.5px] leading-[1.75] text-zinc-400">
                {item.a}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function FAQ() {
  const [open, setOpen] = useState(0);

  return (
    <section
      id="faq"
      style={{
        background:
          "linear-gradient(180deg, #000000 0%, #06020d 50%, #000000 100%)",
      }}
      className="relative isolate py-20 sm:py-28 overflow-hidden text-white"
    >
      {/* Subtle Ambient Cosmic Glows */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[540px] h-[280px] rounded-full bg-purple-600/18 blur-[140px]" />
        <div className="absolute bottom-0 right-[12%] w-[320px] h-[320px] rounded-full bg-fuchsia-600/10 blur-[140px]" />
      </div>

      <div className="w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* ================= CENTERED HEADER (Exact Reference Hierarchy) ================= */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-12 sm:mb-14"
        >
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-purple-400 mb-3">
            FAQs
          </p>

          <h2 className="font-heading text-4xl sm:text-5xl lg:text-[54px] font-extrabold tracking-tight leading-[1.08] text-white">
            Frequently Asked
            <br />
            <span className="bg-gradient-to-r from-[#8b5cf6] via-[#a855f7] to-[#c084fc] bg-clip-text text-transparent">
              Questions
            </span>
          </h2>

          <p className="mt-4 text-xs sm:text-sm md:text-[15px] leading-relaxed text-zinc-400 max-w-md mx-auto">
            Here are some common questions about our crypto trading platform, AI
            signals, security, and how we work.
          </p>
        </motion.div>

        {/* ================= ACCORDION LIST ================= */}
        <div className="space-y-3.5">
          {faqs.map((item, i) => (
            <FAQItem
              key={item.q}
              item={item}
              index={i}
              isOpen={open === i}
              onClick={() => setOpen(open === i ? -1 : i)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

import { Link } from "react-router-dom";
// eslint-disable-next-line no-unused-vars
import { motion, useMotionValue, useMotionTemplate } from "framer-motion";
import {
  HiOutlineArrowLeft,
  HiOutlineShieldCheck,
  HiOutlineLightningBolt,
  HiOutlineSparkles,
} from "react-icons/hi";
import { useTheme } from "../../web/components/common/ThemeContext";

const highlights = [
  { icon: HiOutlineShieldCheck, label: "Non-Custodial AES-256 Security" },
  { icon: HiOutlineLightningBolt, label: "Sub-12ms Smart Execution" },
  { icon: HiOutlineSparkles, label: "24/7 AI Signal & Risk Guard" },
];

export default function AuthLayout({ title, subtitle, children, footer }) {
  const { theme } = useTheme();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);

  const spotlight = useMotionTemplate`radial-gradient(560px circle at ${mx}px ${my}px, rgba(192, 38, 211, 0.16), rgba(234, 255, 0, 0.05) 40%, transparent 70%)`;

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mx.set(e.clientX - rect.left);
    my.set(e.clientY - rect.top);
  };

  return (
    <div
      data-theme={theme}
      onMouseMove={handleMouseMove}
      style={{
        background:
          "linear-gradient(180deg, #000000 0%, #07030e 55%, #000000 100%)",
      }}
      className="public-site relative isolate min-h-screen flex items-center justify-center px-4 py-12 sm:py-16 overflow-hidden text-white"
    >
      {/* Interactive Neon Mouse Spotlight */}
      <motion.div
        style={{ background: spotlight }}
        className="pointer-events-none absolute inset-0 -z-10"
      />

      {/* Subtle Cosmic Grid & Ambient Neon Glows */}
      <div className="pointer-events-none absolute inset-0 -z-20 overflow-hidden">
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "linear-gradient(rgba(168,85,247,0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(168,85,247,0.2) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
            maskImage:
              "radial-gradient(ellipse at center, black 35%, transparent 80%)",
            WebkitMaskImage:
              "radial-gradient(ellipse at center, black 35%, transparent 80%)",
          }}
        />
        <div className="absolute -top-24 left-[12%] w-[420px] h-[420px] rounded-full bg-purple-600/20 blur-[140px]" />
        <div className="absolute -bottom-24 right-[10%] w-[420px] h-[420px] rounded-full bg-fuchsia-600/18 blur-[140px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] rounded-full bg-[#eaff00]/[0.05] blur-[130px]" />
      </div>

      {/* Back to Home Pill */}
      <Link
        to="/"
        className="fixed top-5 left-5 z-30 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-black/70 backdrop-blur-xl border border-purple-400/30 hover:border-[#eaff00]/70 text-xs font-semibold uppercase tracking-[0.14em] text-zinc-200 hover:text-[#eaff00] transition-all duration-300"
      >
        <HiOutlineArrowLeft className="w-3.5 h-3.5" />
        Home
      </Link>

      {/* Main Split Auth Card */}
      <motion.div
        initial={{ opacity: 0, y: 26, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="relative w-full max-w-5xl rounded-[2rem] bg-[#0a0415]/90 backdrop-blur-2xl border border-purple-500/30 shadow-[0_28px_90px_rgba(0,0,0,0.85)] overflow-hidden grid lg:grid-cols-12"
      >
        {/* Top Neon Laser Hairline */}
        <span className="pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-purple-400/80 to-transparent z-20" />
        <span className="pointer-events-none absolute left-1/2 -translate-x-1/2 top-0 w-48 h-[2px] bg-gradient-to-r from-transparent via-[#eaff00]/85 to-transparent blur-[1px] z-20" />

        {/* ================= LEFT PANEL: COSMIC VISUAL BRAND SHOWCASE (Desktop) ================= */}
        <div className="hidden lg:flex lg:col-span-5 relative flex-col justify-between p-9 border-r border-purple-500/20 overflow-hidden bg-black">
          {/* Blended Cosmic Banner Art */}
          <div
            className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-55"
            style={{ backgroundImage: "url('/images/baner-image.png')" }}
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/80 via-black/45 to-[#080312]/95" />

          {/* Brand Emblem */}
          <Link to="/" className="relative z-10 inline-flex items-center w-fit">
            <img
              src="/logo.png"
              alt="NextGen Crypto Asset Management"
              className="h-12 w-auto object-contain drop-shadow-[0_0_14px_rgba(168,85,247,0.45)]"
            />
          </Link>

          {/* Bottom Editorial Message + Trust Highlights */}
          <div className="relative z-10 mt-auto pt-24">
            <div className="inline-flex items-center gap-2 mb-3">
              <span className="w-2 h-2 rotate-45 bg-[#eaff00] shadow-[0_0_10px_#eaff00]" />
              <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-purple-200">
                Institutional Access
              </span>
            </div>

            <h2 className="font-heading text-2xl xl:text-3xl font-extrabold leading-tight text-white mb-5">
              Trade Smarter With{" "}
              <span className="bg-gradient-to-r from-purple-400 via-fuchsia-400 to-[#eaff00] bg-clip-text text-transparent">
                AI Precision
              </span>
            </h2>

            <div className="space-y-2.5">
              {highlights.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className="flex items-center gap-2.5 rounded-xl bg-black/60 backdrop-blur-md border border-purple-400/25 px-3.5 py-2.5"
                  >
                    <Icon className="w-4 h-4 text-[#eaff00] shrink-0" />
                    <span className="text-xs text-zinc-200 font-medium">
                      {item.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* ================= RIGHT PANEL: AUTH FORM SLOT ================= */}
        <div className="lg:col-span-7 relative p-7 sm:p-10 md:p-12 flex flex-col justify-center">
          {/* Corner Cyber Ticks */}
          <span className="pointer-events-none absolute top-4 right-4 w-3.5 h-3.5 border-t-2 border-r-2 border-[#eaff00]/65" />
          <span className="pointer-events-none absolute bottom-4 right-4 w-3.5 h-3.5 border-b-2 border-r-2 border-purple-400/65" />

          {/* Mobile Brand Logo */}
          <Link
            to="/"
            className="lg:hidden flex items-center mb-7 w-fit mx-auto"
          >
            <img
              src="/logo.png"
              alt="NextGen Crypto Asset Management"
              className="h-11 w-auto object-contain drop-shadow-[0_0_12px_rgba(168,85,247,0.45)]"
            />
          </Link>

          {/* Header */}
          {(title || subtitle) && (
            <div className="text-center lg:text-left mb-7">
              {title && (
                <h1 className="font-heading text-2xl sm:text-3xl font-extrabold tracking-tight text-white mb-2">
                  {title}
                </h1>
              )}
              {subtitle && (
                <p className="text-zinc-400 text-xs sm:text-sm leading-relaxed">
                  {subtitle}
                </p>
              )}
            </div>
          )}

          {/* Form Children */}
          <div>{children}</div>

          {/* Footer Slot */}
          {footer && (
            <div className="mt-7 pt-5 border-t border-white/[0.08] text-center lg:text-left text-xs sm:text-sm text-zinc-400">
              {footer}
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
}

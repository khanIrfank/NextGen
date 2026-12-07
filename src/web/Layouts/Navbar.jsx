import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from "framer-motion";
import {
  HiMenu,
  HiX,
  HiOutlineArrowRight,
} from "react-icons/hi";

const navLinks = [
  { label: "Home", href: "/#home", id: "home" },
  { label: "About", href: "/#about", id: "about" },
  { label: "Process", href: "/#process", id: "process" },
  { label: "Roadmap", href: "/#roadmap", id: "roadmap" },
  { label: "Why Us", href: "/#why-us", id: "why-us" },
  { label: "Reviews", href: "/#testimonials", id: "testimonials" },
  { label: "FAQ", href: "/#faq", id: "faq" },
  { label: "Contact", href: "/#contact", id: "contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);

      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? Math.min((y / docHeight) * 100, 100) : 0);

      let currentSection = "home";
      for (const link of navLinks) {
        const el = document.getElementById(link.id);
        if (el) {
          const top = el.offsetTop - 160;
          const height = el.offsetHeight;
          if (y >= top && y < top + height) {
            currentSection = link.id;
          }
        }
      }
      setActiveSection(currentSection);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 px-3 sm:px-6 lg:px-8 transition-all duration-300 ${
        scrolled ? "py-2" : "py-3"
      }`}
    >
      <div
        className={`relative mx-auto w-full max-w-[1440px] px-4 sm:px-5 lg:px-6 flex items-center justify-between rounded-2xl transition-all duration-300 overflow-hidden ${
          scrolled
            ? "bg-[#07030e]/85 backdrop-blur-2xl border border-purple-500/30 shadow-[0_14px_45px_rgba(0,0,0,0.75)] py-2.5"
            : "bg-black/45 backdrop-blur-xl border border-white/[0.08] py-2.5"
        }`}
      >
        {/* Top Subtle Neon Gleam */}
        <span className="pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-purple-400/50 to-transparent" />

        {/* Live Scroll Progress Laser Line Along Bottom Edge */}
        <span
          aria-hidden="true"
          style={{ width: `${scrollProgress}%` }}
          className="pointer-events-none absolute bottom-0 left-0 h-[2px] bg-gradient-to-r from-[#7e22ce] via-[#d946ef] to-[#eaff00] shadow-[0_0_10px_rgba(234,255,0,0.7)] transition-[width] duration-150"
        />

        {/* ================= LEFT: BRAND EMBLEM ================= */}
        <Link to="/" className="flex items-center group shrink-0">
          <img
            src="/logo.png"
            alt="NextGen Crypto Asset Management"
            className="h-10 sm:h-12 w-auto object-contain drop-shadow-[0_0_12px_rgba(168,85,247,0.4)] group-hover:scale-[1.03] transition-transform duration-300"
          />
        </Link>

        {/* ================= CENTER: FLOATING SEGMENTED PILL DOCK ================= */}
        <nav className="hidden xl:flex items-center gap-0.5 rounded-full bg-white/[0.03] border border-purple-400/20 p-1">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setActiveSection(link.id)}
                className={`relative px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-wide transition-colors duration-200 ${
                  isActive
                    ? "text-white"
                    : "text-zinc-400 hover:text-white"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="navbarActivePill"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-[#6b21a8]/90 via-[#9333ea]/90 to-[#c026d3]/90 border border-purple-300/30 shadow-[0_0_20px_rgba(168,85,247,0.45)] -z-10"
                  />
                )}
                <span className="relative z-10 flex items-center gap-1.5">
                  {isActive && (
                    <span className="w-1.5 h-1.5 rounded-full bg-[#eaff00] shadow-[0_0_8px_#eaff00]" />
                  )}
                  {link.label}
                </span>
              </a>
            );
          })}
        </nav>

        {/* ================= RIGHT: ACTIONS CLUSTER ================= */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          {/* Login Ghost Pill */}
          <NavLink
            to="/login"
            target="_blank"
            className="hidden md:inline-flex items-center px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-[0.14em] text-zinc-200 border border-purple-400/30 bg-white/[0.03] hover:border-[#eaff00]/70 hover:text-[#eaff00] transition-all duration-300"
          >
            Login
          </NavLink>

          {/* Signature Neon CTA Pill */}
          <Link
            to="/registration"
            target="_blank"
            className="hidden md:inline-flex group items-center gap-1.5 px-5 py-2 rounded-full text-xs font-bold uppercase tracking-[0.14em] bg-gradient-to-r from-[#7e22ce] via-[#a855f7] to-[#d946ef] hover:from-[#9333ea] hover:via-[#c026d3] hover:to-[#eaff00] text-white hover:text-[#07030e] shadow-[0_0_24px_rgba(168,85,247,0.45)] hover:shadow-[0_0_28px_rgba(234,255,0,0.45)] transition-all duration-300"
          >
            Get Started
            <HiOutlineArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
          </Link>

          {/* Mobile Hamburger Toggle */}
          <button
            type="button"
            className="xl:hidden w-9 h-9 rounded-xl bg-purple-950/50 border border-purple-400/35 text-lg text-white hover:text-[#eaff00] hover:border-[#eaff00]/60 cursor-pointer flex items-center justify-center transition-colors"
            onClick={() => setOpen((o) => !o)}
            aria-label="Toggle menu"
          >
            {open ? <HiX /> : <HiMenu />}
          </button>
        </div>
      </div>

      {/* ================= ANIMATED MOBILE DRAWER ================= */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="xl:hidden mx-auto max-w-[1440px] mt-2 bg-[#090414]/95 backdrop-blur-2xl border border-purple-500/30 rounded-2xl overflow-hidden shadow-[0_24px_60px_rgba(0,0,0,0.85)]"
          >
            <div className="flex flex-col p-4 gap-1.5 max-h-[75vh] overflow-y-auto">
              {navLinks.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <a
                    key={link.label}
                    href={link.href}
                    onClick={() => {
                      setActiveSection(link.id);
                      setOpen(false);
                    }}
                    className={`flex items-center justify-between px-4 py-2.5 rounded-xl text-xs sm:text-sm font-medium transition-all ${
                      isActive
                        ? "bg-gradient-to-r from-purple-600/30 to-fuchsia-600/15 text-[#eaff00] font-semibold border-l-2 border-[#eaff00]"
                        : "text-zinc-300 hover:bg-white/[0.04] hover:text-white"
                    }`}
                  >
                    <span>{link.label}</span>
                    {isActive && (
                      <span className="w-1.5 h-1.5 rounded-full bg-[#eaff00] shadow-[0_0_8px_#eaff00]" />
                    )}
                  </a>
                );
              })}

              <div className="grid grid-cols-2 gap-2.5 mt-3 pt-3 border-t border-white/10">
                <Link
                  to="/login"
                  target="_blank"
                  onClick={() => setOpen(false)}
                  className="text-center px-4 py-2.5 rounded-full border border-purple-400/35 text-zinc-200 text-xs font-semibold uppercase tracking-[0.14em] hover:border-[#eaff00] hover:text-[#eaff00] transition-colors"
                >
                  Login
                </Link>
                <Link
                  to="/registration"
                  target="_blank"
                  onClick={() => setOpen(false)}
                  className="text-center px-4 py-2.5 rounded-full bg-gradient-to-r from-[#7e22ce] via-[#a855f7] to-[#d946ef] text-white font-bold text-xs uppercase tracking-[0.14em] shadow-[0_0_20px_rgba(168,85,247,0.45)]"
                >
                  Get Started
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

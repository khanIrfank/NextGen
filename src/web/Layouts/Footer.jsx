import { useState } from "react";
import { Link } from "react-router-dom";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import {
  FaLinkedin,
  FaXTwitter,
  FaFacebookF,
  FaInstagram,
  FaYoutube,
} from "react-icons/fa6";
import {
  HiOutlineArrowRight,
  HiOutlineArrowUp,
  HiOutlineMail,
  HiOutlineCheckCircle,
} from "react-icons/hi";

const socials = [
  { icon: FaLinkedin, href: "https://www.linkedin.com", label: "LinkedIn" },
  { icon: FaXTwitter, href: "https://x.com", label: "X (Twitter)" },
  { icon: FaFacebookF, href: "https://facebook.com", label: "Facebook" },
  { icon: FaInstagram, href: "https://instagram.com", label: "Instagram" },
  { icon: FaYoutube, href: "https://youtube.com", label: "YouTube" },
];

const ecosystemLinks = [
  { label: "AI Signal Engine", href: "/#process" },
  { label: "Bot & Risk Automation", href: "/#process" },
  { label: "Spot & Futures Desk", href: "/#roadmap" },
  { label: "Portfolio Analytics", href: "/#about" },
];

const companyLinks = [
  { label: "About Us", href: "/#about" },
  { label: "Why Choose Us", href: "/#why-us" },
  { label: "Roadmap", href: "/#roadmap" },
  { label: "Testimonials", href: "/#testimonials" },
  { label: "FAQs", href: "/#faq" },
  { label: "Privacy Policy", href: "/privacy", isRoute: true },
];

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
    setTimeout(() => setSubscribed(false), 3500);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer
      style={{
        background:
          "linear-gradient(180deg, #000000 0%, #080312 60%, #030107 100%)",
      }}
      className="relative isolate border-t border-purple-500/20 pt-16 sm:pt-20 pb-8 overflow-hidden text-white"
    >
      {/* Top Glowing Neon Hairline */}
      <span className="pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-purple-400/75 to-transparent" />
      <span className="pointer-events-none absolute left-1/2 -translate-x-1/2 top-0 w-48 h-[2px] bg-gradient-to-r from-transparent via-[#eaff00]/80 to-transparent blur-[1px]" />

      {/* Subtle Ambient Cosmic Glows */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -bottom-32 left-1/2 -translate-x-1/2 w-[720px] h-[300px] rounded-full bg-purple-700/20 blur-[140px]" />
        <div className="absolute top-12 right-[10%] w-[300px] h-[300px] rounded-full bg-fuchsia-600/12 blur-[130px]" />
        <div className="absolute bottom-10 left-[8%] w-[260px] h-[260px] rounded-full bg-[#eaff00]/[0.05] blur-[120px]" />
      </div>

      <div className="relative z-10 w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* ================= TOP PRE-FOOTER LAUNCHPAD BANNER ================= */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="relative rounded-3xl bg-[#0b0416]/90 backdrop-blur-xl border border-purple-500/30 p-6 sm:p-8 lg:p-10 mb-14 sm:mb-16 overflow-hidden shadow-[0_20px_60px_rgba(168,85,247,0.14)]"
        >
          <span className="pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-[#eaff00]/65 to-transparent" />
          <div className="pointer-events-none absolute -right-16 -top-16 w-56 h-56 rounded-full bg-purple-600/20 blur-3xl" />

          <div className="relative z-10 grid lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 mb-2.5">
                <span className="w-2 h-2 rotate-45 bg-[#eaff00] shadow-[0_0_10px_rgba(234,255,0,0.8)]" />
                <span className="text-[10px] font-mono uppercase tracking-[0.22em] text-purple-200/90">
                  Stay Ahead of the Market
                </span>
              </div>
              <h3 className="font-heading text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
                Weekly AI Signals &amp;{" "}
                <span className="bg-gradient-to-r from-purple-400 via-fuchsia-400 to-[#eaff00] bg-clip-text text-transparent">
                  Crypto Insights
                </span>
              </h3>
            </div>

            <div className="lg:col-span-6">
              <form
                onSubmit={handleSubscribe}
                className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 lg:justify-end"
              >
                <div className="relative flex-1 max-w-md">
                  <input
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address..."
                    aria-label="Email address for updates"
                    className="w-full rounded-full bg-black/70 border border-purple-400/30 focus:border-[#eaff00]/75 px-5 py-3 text-xs sm:text-sm text-white placeholder:text-zinc-500 outline-none transition-colors"
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#7e22ce] via-[#a855f7] to-[#d946ef] hover:from-[#9333ea] hover:via-[#c026d3] hover:to-[#eaff00] text-white hover:text-[#07030e] text-xs font-bold uppercase tracking-[0.16em] shadow-[0_0_24px_rgba(168,85,247,0.45)] hover:shadow-[0_0_30px_rgba(234,255,0,0.45)] transition-all duration-300 cursor-pointer shrink-0"
                >
                  {subscribed ? (
                    <>
                      <HiOutlineCheckCircle className="w-4 h-4" />
                      Subscribed
                    </>
                  ) : (
                    <>
                      Subscribe
                      <HiOutlineArrowRight className="w-3.5 h-3.5" />
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </motion.div>

        {/* ================= MAIN 4-COLUMN FOOTER GRID ================= */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12">
          {/* Column 1: Brand Identity + Socials */}
          <div className="lg:col-span-4">
            <Link to="/" className="inline-flex items-center group mb-5">
              <img
                src="/logo.png"
                alt="NextGen Crypto Asset Management"
                className="h-14 sm:h-16 w-auto object-contain drop-shadow-[0_0_14px_rgba(168,85,247,0.4)] group-hover:scale-[1.03] transition-transform duration-300"
              />
            </Link>

            <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed max-w-sm">
              Next-generation AI crypto trading intelligence, automated risk
              guardrails, and high-speed portfolio execution built for modern
              traders and global desks.
            </p>

            {/* Neon Social Icon Pills */}
            <div className="flex flex-wrap gap-2.5 mt-6">
              {socials.map((item) => {
                const SocialIcon = item.icon;
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={item.label}
                    className="w-9 h-9 rounded-full bg-white/[0.04] border border-purple-400/25 flex items-center justify-center text-zinc-300 hover:bg-[#eaff00] hover:text-[#07030e] hover:border-[#eaff00] hover:-translate-y-1 shadow-sm hover:shadow-[0_0_18px_rgba(234,255,0,0.45)] transition-all duration-300"
                  >
                    <SocialIcon size={14} />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Column 2: Ecosystem Links */}
          <div className="lg:col-span-3">
            <h4 className="font-heading text-xs font-bold uppercase tracking-[0.2em] text-[#eaff00] mb-5">
              Ecosystem
            </h4>
            <ul className="space-y-3">
              {ecosystemLinks.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="group inline-flex items-center gap-2 text-xs sm:text-sm text-zinc-400 hover:text-white transition-colors"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-purple-500/70 group-hover:bg-[#eaff00] transition-colors" />
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Quick Links */}
          <div className="lg:col-span-2">
            <h4 className="font-heading text-xs font-bold uppercase tracking-[0.2em] text-[#eaff00] mb-5">
              Company
            </h4>
            <ul className="space-y-3">
              {companyLinks.map((c) => (
                <li key={c.label}>
                  {c.isRoute ? (
                    <Link
                      to={c.href}
                      className="text-xs sm:text-sm text-zinc-400 hover:text-[#eaff00] transition-colors"
                    >
                      {c.label}
                    </Link>
                  ) : (
                    <a
                      href={c.href}
                      className="text-xs sm:text-sm text-zinc-400 hover:text-[#eaff00] transition-colors"
                    >
                      {c.label}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Direct Desk Card */}
          <div className="lg:col-span-3">
            <h4 className="font-heading text-xs font-bold uppercase tracking-[0.2em] text-[#eaff00] mb-5">
              Connect
            </h4>
            <div className="rounded-2xl bg-white/[0.03] border border-purple-500/20 p-5 space-y-4">
              <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                Have a trading strategy question or need an enterprise desk
                onboarding?
              </p>

              <a
                href="mailto:info@mwtoken.live"
                className="inline-flex items-center gap-2.5 text-xs sm:text-sm font-mono text-purple-200 hover:text-[#eaff00] transition-colors"
              >
                <HiOutlineMail className="w-4 h-4 text-[#eaff00] shrink-0" />
                info@mwtoken.live
              </a>

              <div>
                <Link
                  to="/registration"
                  className="group inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#eaff00] hover:text-white transition-colors"
                >
                  Start Trading Now
                  <HiOutlineArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* ================= SIGNATURE GIANT WATERMARK WORDMARK ================= */}
        <div
          aria-hidden="true"
          className="pointer-events-none select-none overflow-hidden py-2 sm:py-4 text-center"
        >
          <p className="font-heading text-[11vw] xl:text-[148px] font-black uppercase tracking-[-0.04em] leading-[0.88] bg-gradient-to-b from-purple-400/20 via-fuchsia-500/10 to-transparent bg-clip-text text-transparent">
            NEXTGEN
          </p>
        </div>

        {/* ================= BOTTOM BAR + BACK TO TOP ================= */}
        <div className="pt-6 border-t border-white/[0.08] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
          <p>
            © {new Date().getFullYear()} NextGen Technologies. All rights
            reserved.
          </p>

          <div className="flex items-center gap-5">
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-400">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              All Systems Operational
            </span>

            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="group w-9 h-9 rounded-full bg-purple-950/60 border border-purple-400/35 hover:bg-[#eaff00] hover:border-[#eaff00] text-purple-200 hover:text-[#07030e] flex items-center justify-center shadow-[0_0_16px_rgba(168,85,247,0.3)] transition-all duration-300 cursor-pointer"
            >
              <HiOutlineArrowUp className="w-4 h-4 group-hover:-translate-y-0.5 transition-transform" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}

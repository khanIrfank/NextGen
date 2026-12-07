import { useState } from "react";
// eslint-disable-next-line no-unused-vars
import { motion, useMotionValue, useMotionTemplate } from "framer-motion";
import { Link } from "react-router-dom";
import { HiOutlineArrowRight } from "react-icons/hi";

const services = [
  {
    id: "01",
    title: "Business\nSetup Support",
    tag: "Launch & Scale",
    href: "#products",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-8 h-8 sm:w-9 sm:h-9">
        <path
          d="M24 5V9M10.5 10.5L13.3 13.3M37.5 10.5L34.7 13.3M6 23H10M38 23H42"
          stroke="#eaff00"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M17.5 31.5C15.2 29.5 14 26.7 14 23.5C14 17.9 18.5 13.5 24 13.5C29.5 13.5 34 17.9 34 23.5C34 26.7 32.8 29.5 30.5 31.5C29.3 32.5 28.5 34 28.5 35.5V36.5H19.5V35.5C19.5 34 18.7 32.5 17.5 31.5Z"
          stroke="#c026d3"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <path
          d="M21 26L24 22L27 26M24 22V31"
          stroke="#eaff00"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M20 40H28M21.5 43H26.5"
          stroke="#a855f7"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    id: "02",
    title: "Social Media\nDesign",
    tag: "Viral Visuals",
    href: "#products",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-8 h-8 sm:w-9 sm:h-9">
        <rect
          x="10"
          y="10"
          width="28"
          height="28"
          rx="8"
          stroke="#c026d3"
          strokeWidth="2.4"
        />
        <circle cx="24" cy="24" r="7" stroke="#eaff00" strokeWidth="2.2" />
        <circle cx="32.5" cy="15.5" r="1.8" fill="#eaff00" />
        <path
          d="M15 38V41M33 38V41"
          stroke="#a855f7"
          strokeWidth="2"
          strokeLinecap="round"
          opacity="0.5"
        />
      </svg>
    ),
  },
  {
    id: "03",
    title: "Website\nDesign",
    tag: "Modern Web UI",
    href: "#products",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-8 h-8 sm:w-9 sm:h-9">
        <rect
          x="7"
          y="10"
          width="34"
          height="23"
          rx="3.5"
          stroke="#c026d3"
          strokeWidth="2.4"
        />
        <path
          d="M19 18L15 21.5L19 25M29 18L33 21.5L29 25M25.5 16.5L22.5 26.5"
          stroke="#eaff00"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M24 33V39M17 39H31"
          stroke="#a855f7"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    id: "04",
    title: "Visual\nIdentity",
    tag: "Iconic Marks",
    href: "#products",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-8 h-8 sm:w-9 sm:h-9">
        <path
          d="M24 8L34 22L28.5 34H19.5L14 22L24 8Z"
          stroke="#c026d3"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <path
          d="M24 8V22"
          stroke="#eaff00"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <circle cx="24" cy="24" r="3" stroke="#eaff00" strokeWidth="2.2" />
        <path
          d="M18 39H30"
          stroke="#a855f7"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    id: "05",
    title: "App\nDesign",
    tag: "iOS & Android",
    href: "#products",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-8 h-8 sm:w-9 sm:h-9">
        <rect
          x="14"
          y="7"
          width="20"
          height="34"
          rx="4"
          stroke="#c026d3"
          strokeWidth="2.4"
        />
        <path
          d="M21 11.5H27"
          stroke="#a855f7"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <rect
          x="18.5"
          y="16"
          width="11"
          height="14"
          rx="2"
          stroke="#eaff00"
          strokeWidth="1.9"
        />
        <circle cx="24" cy="35.5" r="1.6" fill="#eaff00" />
      </svg>
    ),
  },
  {
    id: "06",
    title: "Branding &\nPrint Design",
    tag: "Print & Pack",
    href: "#products",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-8 h-8 sm:w-9 sm:h-9">
        <path
          d="M24 8L38 16V32L24 40L10 32V16L24 8Z"
          stroke="#c026d3"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <path
          d="M10 16L24 24L38 16M24 24V40"
          stroke="#a855f7"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <path
          d="M17 12L31 20"
          stroke="#eaff00"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <circle cx="24" cy="24" r="2.2" fill="#eaff00" />
      </svg>
    ),
  },
];

export default function Hero() {
  const [activeIndex, setActiveIndex] = useState(0);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);

  const spotlight = useMotionTemplate`radial-gradient(620px circle at ${mx}px ${my}px, rgba(192, 38, 211, 0.14), rgba(234, 255, 0, 0.04) 38%, transparent 70%)`;

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mx.set(e.clientX - rect.left);
    my.set(e.clientY - rect.top);
  };

  return (
    <section
      id="home"
      onMouseMove={handleMouseMove}
      style={{ background: "#000000" }}
      className="relative isolate h-screen min-h-[650px] max-h-[960px] flex flex-col justify-between pt-16 sm:pt-20 pb-3 sm:pb-5 overflow-hidden text-white"
    >
      {/* Full-Width 16:9 Widescreen Background Image (Desktop & Tablet — zero sidebars/blur borders) */}
      <div
        className="pointer-events-none hidden sm:block absolute inset-x-0 top-10 md:top-12 bottom-0 -z-20 bg-cover bg-[position:center_22%] bg-no-repeat"
        style={{ backgroundImage: "url('/images/baner-image-wide.jpg')" }}
      />

      {/* Mobile Portrait Background Image */}
      <div
        className="pointer-events-none sm:hidden absolute inset-x-0 top-14 bottom-0 -z-20 bg-cover bg-top bg-no-repeat"
        style={{ backgroundImage: "url('/images/baner-image.png')" }}
      />

      {/* Subtle Top & Bottom Depth Vignettes */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-16 -z-10 bg-gradient-to-b from-black/85 via-black/35 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 sm:h-44 -z-10 bg-gradient-to-t from-black via-black/70 to-transparent" />

      {/* Interactive Neon Mouse Spotlight */}
      <motion.div
        style={{ background: spotlight }}
        className="pointer-events-none absolute inset-0 z-0"
      />

      {/* Top-Right Corner Editorial Tagline ("IDEAS INTO REALITY") + Single CTA Button — no box/bg */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7, delay: 0.2 }}
        className="absolute top-[68px] sm:top-[74px] right-4 sm:right-6 lg:right-7 z-20 flex flex-col items-end text-right"
      >
        <p className="font-heading text-[11px] sm:text-xs font-bold tracking-[0.32em] uppercase leading-[1.45] text-white [text-shadow:0_2px_14px_rgba(0,0,0,0.95),0_0_24px_rgba(0,0,0,0.85)]">
          IDEAS
          <br />
          INTO
          <br />
          <span className="text-[#eaff00] [text-shadow:0_2px_14px_rgba(0,0,0,0.95),0_0_16px_rgba(234,255,0,0.55)]">
            REALITY
          </span>
        </p>

        <div className="mt-1.5 flex items-center justify-end gap-1.5">
          <span className="block w-1.5 h-1.5 rotate-45 bg-[#eaff00]" />
          <span className="block w-9 h-[2px] bg-gradient-to-l from-[#eaff00] via-purple-400 to-transparent" />
        </div>

        <Link
          to="/registration"
          className="mt-2 group inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[10px] font-semibold uppercase tracking-[0.14em] bg-gradient-to-r from-purple-600 via-fuchsia-600 to-purple-600 text-white shadow-[0_0_20px_rgba(192,38,211,0.55)] hover:shadow-[0_0_26px_rgba(234,255,0,0.5)] hover:scale-[1.03] transition-all duration-300 whitespace-nowrap"
        >
          Start Project
          <HiOutlineArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
        </Link>
      </motion.div>

      {/* Main Content Below "xhexo CREATIVE STUDIO" Logo (flush left with bottom grid, zero extra left gap) */}
      <div className="relative z-20 w-full px-4 sm:px-6 lg:px-8 mt-auto mb-5 sm:mb-7">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="max-w-[440px] lg:max-w-[480px] text-center sm:text-left mx-auto sm:mx-0"
        >
          <h1 className="font-heading text-lg sm:text-xl lg:text-[26px] font-bold leading-[1.18] tracking-tight text-white drop-shadow-[0_2px_16px_rgba(0,0,0,0.95)]">
            Crafting Bold Brands &amp;{" "}
            <span className="bg-gradient-to-r from-purple-400 via-fuchsia-400 to-[#eaff00] bg-clip-text text-transparent">
              Digital Experiences
            </span>
          </h1>

          <p className="mt-2 text-[11px] sm:text-xs lg:text-[13px] leading-relaxed text-zinc-300/90 max-w-[410px] mx-auto sm:mx-0">
            Visual identities, viral social media, websites &amp; apps — turning bold concepts into unforgettable brands.
          </p>
        </motion.div>
      </div>

      {/* Bottom Unique 6-Column Neon Service Grid */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, delay: 0.3 }}
        className="relative z-20 w-full px-4 sm:px-6 lg:px-8"
      >
        <div className="relative rounded-2xl bg-[#07030e]/75 backdrop-blur-xl border border-purple-500/25 shadow-[0_-18px_55px_rgba(168,85,247,0.22)] overflow-hidden">
          {/* Glowing Top Hairline Accent */}
          <div className="pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-purple-400/75 to-transparent" />
          <div className="pointer-events-none absolute left-1/2 -translate-x-1/2 top-0 w-44 h-[2px] bg-gradient-to-r from-transparent via-[#eaff00]/80 to-transparent blur-[1px]" />

          {/* 6-Item Responsive Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6">
            {services.map((service, index) => {
              const isActive = activeIndex === index;
              return (
                <motion.a
                  key={service.id}
                  href={service.href}
                  onMouseEnter={() => setActiveIndex(index)}
                  onFocus={() => setActiveIndex(index)}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.35 + index * 0.05 }}
                  className="group relative flex flex-col items-center justify-center text-center px-3 py-3.5 sm:py-4 cursor-pointer transition-colors duration-300 border-b border-r border-white/[0.06] lg:border-b-0 lg:border-r-0"
                >
                  {/* Desktop Crisp Glowing Vertical Divider */}
                  {index !== 0 && (
                    <span className="hidden lg:block pointer-events-none absolute left-0 top-1/2 -translate-y-1/2 h-14 w-[1px] bg-gradient-to-b from-transparent via-white/35 to-transparent group-hover:via-purple-400/90 transition-colors duration-300" />
                  )}

                  {/* Active / Hover Top Laser Bar */}
                  {isActive && (
                    <motion.span
                      layoutId="heroServiceBeam"
                      transition={{ type: "spring", stiffness: 360, damping: 30 }}
                      className="pointer-events-none absolute inset-x-4 top-0 h-[2px] rounded-full bg-gradient-to-r from-purple-500 via-fuchsia-400 to-[#eaff00] shadow-[0_0_14px_rgba(234,255,0,0.65)]"
                    />
                  )}

                  {/* Active / Hover Ambient Cell Glow */}
                  <div
                    className={`pointer-events-none absolute inset-0 transition-opacity duration-300 ${
                      isActive ? "opacity-100" : "opacity-0 group-hover:opacity-100"
                    }`}
                    style={{
                      background:
                        "radial-gradient(circle at 50% 35%, rgba(192,38,211,0.2) 0%, rgba(234,255,0,0.05) 45%, transparent 75%)",
                    }}
                  />

                  {/* Corner Cyber Ticks */}
                  <span
                    className={`pointer-events-none absolute top-2 left-2 w-2 h-2 border-t border-l transition-all duration-300 ${
                      isActive
                        ? "border-[#eaff00]/85 opacity-100"
                        : "border-purple-400/40 opacity-0 group-hover:opacity-100"
                    }`}
                  />
                  <span
                    className={`pointer-events-none absolute bottom-2 right-2 w-2 h-2 border-b border-r transition-all duration-300 ${
                      isActive
                        ? "border-purple-400/85 opacity-100"
                        : "border-purple-400/40 opacity-0 group-hover:opacity-100"
                    }`}
                  />

                  {/* Index Number Badge */}
                  <span
                    className={`absolute top-2 right-2.5 text-[9px] font-mono tracking-widest transition-colors duration-300 ${
                      isActive
                        ? "text-[#eaff00]"
                        : "text-zinc-500 group-hover:text-purple-300"
                    }`}
                  >
                    {service.id}
                  </span>

                  {/* Neon Duotone Icon */}
                  <div
                    className={`relative z-10 mb-2 transition-all duration-300 ${
                      isActive
                        ? "-translate-y-1 scale-110 drop-shadow-[0_0_14px_rgba(192,38,211,0.9)]"
                        : "group-hover:-translate-y-1 group-hover:scale-110 drop-shadow-[0_0_8px_rgba(168,85,247,0.5)]"
                    }`}
                  >
                    {service.icon}
                  </div>

                  {/* Uppercase Tracked Service Label */}
                  <h3 className="relative z-10 font-heading text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.14em] leading-snug text-zinc-100 whitespace-pre-line group-hover:text-white transition-colors">
                    {service.title}
                  </h3>

                  {/* Micro Tag */}
                  <span
                    className={`relative z-10 mt-1 text-[9px] tracking-[0.12em] uppercase transition-all duration-300 ${
                      isActive
                        ? "text-[#eaff00]/90 opacity-100"
                        : "text-purple-300/65 opacity-75 group-hover:opacity-100"
                    }`}
                  >
                    {service.tag}
                  </span>
                </motion.a>
              );
            })}
          </div>
        </div>
      </motion.div>
    </section>
  );
}

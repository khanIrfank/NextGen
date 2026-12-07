

import { HiOutlineArrowUpRight } from "react-icons/hi2";
import SectionHeading from "../../components/common/SectionHeading";
import Reveal from "../../components/common/Reveal";
import FolderCard, { FolderTabHeader } from "../../components/common/FolderCard";

// Graphic Widget 1: Avatar Stack with Floating Annotated Cursors
const AvatarStackGraphic = () => {
  const avatars = [
    { name: "Sarah", border: "#3b82f6", img: "/images/avatar1.webp" },
    { name: "Jessica", border: "#ec4899", img: "/images/avatar2.webp" },
    { name: "Matty", border: "#a855f7", img: "/images/avatar3.webp" }
  ];

  return (
    <div className="absolute inset-0 flex items-center justify-center">
      {/* Cursors */}
      {/* Jessica Cursor (Pink) */}
      <div className="absolute top-6 left-12 flex flex-col items-start gap-1 z-20 animate-float">
        <div className="flex items-center gap-1">
          <svg className="w-3.5 h-3.5 text-pink-500 fill-current drop-shadow-md" viewBox="0 0 24 24">
            <path d="M4.5 3v15.25l3.96-3.96 4.79 4.79 2.12-2.12-4.79-4.79h6.17L4.5 3z" />
          </svg>
          <span className="text-[10px] text-white font-medium px-2 py-0.5 rounded-full bg-pink-500 shadow-md">
            Jessica
          </span>
        </div>
      </div>

      {/* Matty Cursor (Purple) */}
      <div className="absolute top-12 right-12 flex flex-col items-start gap-1 z-20 animate-float-slow">
        <div className="flex items-center gap-1">
          <svg className="w-3.5 h-3.5 text-purple-500 fill-current drop-shadow-md" viewBox="0 0 24 24">
            <path d="M4.5 3v15.25l3.96-3.96 4.79 4.79 2.12-2.12-4.79-4.79h6.17L4.5 3z" />
          </svg>
          <span className="text-[10px] text-white font-medium px-2 py-0.5 rounded-full bg-purple-500 shadow-md">
            Matty
          </span>
        </div>
      </div>

      {/* Sarah Cursor (Blue) */}
      <div className="absolute bottom-6 left-16 flex flex-col items-start gap-1 z-20 animate-pulse">
        <div className="flex items-center gap-1">
          <svg className="w-3.5 h-3.5 text-blue-500 fill-current drop-shadow-md" viewBox="0 0 24 24">
            <path d="M4.5 3v15.25l3.96-3.96 4.79 4.79 2.12-2.12-4.79-4.79h6.17L4.5 3z" />
          </svg>
          <span className="text-[10px] text-white font-medium px-2 py-0.5 rounded-full bg-blue-500 shadow-md">
            Sarah
          </span>
        </div>
      </div>

      {/* Overlapping Avatar Stack */}
      <div className="flex -space-x-4 items-center bg-white/5 p-3 rounded-full border border-white/10 backdrop-blur-md">
        {avatars.map((av, idx) => (
          <div 
            key={idx} 
            className="w-12 h-12 rounded-full overflow-hidden border-2 shadow-lg"
            style={{ borderColor: av.border }}
          >
            <img src={av.img} alt={av.name} className="w-full h-full object-cover" />
          </div>
        ))}
        {/* Additional bubble */}
        <div className="w-12 h-12 rounded-full bg-white/10 border-2 border-white/10 flex items-center justify-center text-ink font-semibold text-sm shadow-lg">
          •••
        </div>
      </div>
    </div>
  );
};

// Graphic Widget 2: Glowing Line Chart Widget
const ChartGraphic = () => {
  return (
    <div className="absolute inset-0 p-6 flex flex-col justify-end">
      <svg className="w-full h-[85%] overflow-visible" viewBox="0 0 220 100" fill="none">
        {/* Horizontal table grid lines */}
        <line x1="10" y1="80" x2="210" y2="80" stroke="rgba(255,255,255,0.06)" strokeWidth="0.75" />
        <line x1="10" y1="50" x2="210" y2="50" stroke="rgba(255,255,255,0.06)" strokeWidth="0.75" />
        <line x1="10" y1="20" x2="210" y2="20" stroke="rgba(255,255,255,0.06)" strokeWidth="0.75" />

        {/* Shading fill below line */}
        <path 
          d="M 15 70 L 60 25 L 110 50 L 150 78 L 150 100 L 15 100 Z" 
          fill="url(#chart-glow-grad)"
          opacity="0.12"
        />

        {/* Solid line */}
        <path 
          d="M 15 70 L 60 25 L 110 50 L 150 78" 
          stroke="#2e5cff" 
          strokeWidth="3.5" 
          strokeLinecap="round" 
          strokeLinejoin="round" 
        />
        
        {/* Dotted extension line */}
        <path 
          d="M 150 78 L 180 66 L 208 35" 
          stroke="#2e5cff" 
          strokeWidth="3" 
          strokeDasharray="4 6" 
          strokeLinecap="round" 
          strokeLinejoin="round"
          opacity="0.75"
        />

        {/* Data point markers */}
        <circle cx="15" cy="70" r="4.5" fill="#05070f" stroke="#2e5cff" strokeWidth="2.5" />
        <circle cx="60" cy="25" r="4.5" fill="#05070f" stroke="#2e5cff" strokeWidth="2.5" />
        <circle cx="110" cy="50" r="4.5" fill="#05070f" stroke="#2e5cff" strokeWidth="2.5" />
        <circle cx="150" cy="78" r="4.5" fill="#05070f" stroke="#2e5cff" strokeWidth="2.5" />

        <defs>
          <linearGradient id="chart-glow-grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#2e5cff" />
            <stop offset="100%" stopColor="transparent" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
};

// Graphic Widget 3: Currency list badges
const CurrencyGraphic = () => {
  return (
    <div className="absolute inset-0 p-6 flex flex-col justify-center gap-3">
      {/* Row 1: Euro */}
      <div className="w-full flex items-center gap-4 border-b border-white/5 pb-2.5">
        <div className="w-9 h-9 rounded-full bg-purple-500/10 border border-purple-500/30 flex items-center justify-center font-heading font-bold text-purple-400 shadow-md">
          €
        </div>
        <div className="h-1.5 w-20 bg-white/10 rounded-full" />
        <div className="h-1.5 w-8 bg-white/5 rounded-full ml-auto" />
      </div>

      {/* Row 2: Yen */}
      <div className="w-full flex items-center gap-4 border-b border-white/5 pb-2.5">
        <div className="w-9 h-9 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center font-heading font-bold text-emerald-400 shadow-md">
          ¥
        </div>
        <div className="h-1.5 w-24 bg-white/10 rounded-full" />
        <div className="h-1.5 w-12 bg-white/5 rounded-full ml-auto" />
      </div>

      {/* Row 3: Dollar */}
      <div className="w-full flex items-center gap-4">
        <div className="w-9 h-9 rounded-full bg-blue-500/10 border border-blue-500/30 flex items-center justify-center font-heading font-bold text-blue-400 shadow-md">
          $
        </div>
        <div className="h-1.5 w-16 bg-white/10 rounded-full" />
        <div className="h-1.5 w-10 bg-white/5 rounded-full ml-auto" />
      </div>
    </div>
  );
};

const plans = [
  {
    name: "Starter",
    tag: "Perfect for Small Teams",
    desc: "Get started with the core essentials — project tracking, attendance, and video meetings for teams just getting off the ground.",
    graphic: AvatarStackGraphic,
    bgImage: "/images/pricing_starter.webp"
  },
  {
    name: "Growth",
    tag: "Scale as You Grow",
    desc: "Unlock the full product suite with advanced monitoring and reporting, built for teams that are scaling fast.",
    graphic: ChartGraphic,
    bgImage: "/images/pricing_growth.webp"
  },
  {
    name: "Enterprise",
    tag: "No Hidden Costs",
    desc: "Custom limits, dedicated support, and enterprise-grade controls — with transparent pricing and no surprises.",
    graphic: CurrencyGraphic,
    bgImage: "/images/pricing_enterprise.webp"
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="relative py-28 overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] rounded-full bg-primary/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full bg-accent/5 blur-3xl pointer-events-none" />

      <div className="max-w-8xl mx-auto px-6 md:px-10 relative z-10">
        <SectionHeading
          eyebrow="Pricing"
          title="Enterprise Power,"
          highlight="Business-Friendly Pricing"
          description="Simple, transparent plans built to grow with you — start small, scale up, and pay only for what your team actually needs."
        />

        <div className="grid lg:grid-cols-3 gap-8 items-stretch mt-12">
          {plans.map((p, i) => {
            const GraphicWidget = p.graphic;
            return (
              <Reveal key={p.name} delay={i * 0.12}>
                <FolderCard 
                  bgImage={p.bgImage} 
                  hoverEffect={true} 
                  className="h-full"
                  innerClassName="!p-6 flex flex-col"
                >
                  {/* Custom Folder Tab Graphic Header */}
                  <FolderTabHeader className="h-48 w-full shrink-0">
                    <GraphicWidget />
                  </FolderTabHeader>

                  {/* Title & Action Row */}
                  <div className="flex justify-between items-center mt-6 mb-4 relative z-10">
                    <div className="flex flex-col">
                      <span className="text-[10px] tracking-wider uppercase font-bold text-primary font-body mb-0.5">
                        {p.tag}
                      </span>
                      <h3 className="text-xl font-heading font-extrabold text-ink leading-tight">
                        {p.name}
                      </h3>
                    </div>

                    <a 
                      href="/#contact"
                      className="px-4 py-2 bg-[#2e5cff] hover:bg-[#1a44e6] text-white text-xs font-semibold rounded-full flex items-center gap-1 transition-all duration-300 shadow-md hover:shadow-lg active:scale-95 shrink-0"
                    >
                      Get Started <HiOutlineArrowUpRight className="text-xs" />
                    </a>
                  </div>

                  {/* Description Box */}
                  <p className="text-muted text-sm leading-relaxed mt-2 flex-1 relative z-10">
                    {p.desc}
                  </p>
                </FolderCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
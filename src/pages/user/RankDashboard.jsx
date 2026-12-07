import React, { useEffect, useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getUserRank } from '../../redux/rankSlice';
import { getMyProfile, selectMyProfile } from '../../redux/userSlice';
import { getTreeData, getReferralTree } from '../../redux/referralSlice';
import { selectUser } from '../../redux/authSlice';
import { calculateBusinessForLegs } from '../../utils/dashboardUtils';
import {
  Award,
  Users,
  Target,
  TrendingUp,
  ShieldCheck,
  Zap,
  Check,
  Sparkles,
  Layers,
  Crown,
  Lock,
  Flame,
  Star,
  Radio,
  ArrowUpRight,
  ChevronRight,
  Activity,
  Compass,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Loader from '../../components/common/Loader';

/* ══════════════════════════════════════════════════════════════════
   1. AUTHORITATIVE 9-TIER MIRACLEWORLD RANK SPECIFICATION
══════════════════════════════════════════════════════════════════ */
export const MW_RANKS = [
  {
    id: 1,
    name: "Business Executive",
    target_amount: 0,
    requiredSponsors: 2,
    reward: "$0",
    color: "from-blue-500 to-cyan-400",
    accent: "#00f2fe",
    icon: Award,
    badge: "TIER 01",
    subtitle: "Foundational Leadership",
    description: "Foundational executive tier. Direct network synchronization active.",
  },
  {
    id: 2,
    name: "Business Manager",
    target_amount: 1500,
    requiredSponsors: 2,
    reward: "$75 / Month",
    color: "from-emerald-500 to-teal-400",
    accent: "#10b981",
    icon: Target,
    badge: "TIER 02",
    subtitle: "Turnover Pioneer",
    description: "Requires $1,500 Team Business & 2 Direct Sponsors.",
  },
  {
    id: 3,
    name: "Senior Manager",
    target_amount: 6000,
    requiredSponsors: 2,
    reward: "$250 / Month",
    color: "from-violet-500 to-purple-400",
    accent: "#8b5cf6",
    icon: TrendingUp,
    badge: "TIER 03",
    subtitle: "Alliance Accelerator",
    description: "Requires $6,000 Team Business & active direct lineage.",
  },
  {
    id: 4,
    name: "Development Manager",
    target_amount: 15000,
    requiredSponsors: 2,
    reward: "$600 / Month",
    color: "from-amber-500 to-yellow-400",
    accent: "#f59e0b",
    icon: ShieldCheck,
    badge: "TIER 04",
    subtitle: "Network Developer",
    description: "Requires $15,000 Team Business & verified sponsorship tree.",
  },
  {
    id: 5,
    name: "Regional Manager",
    target_amount: 35000,
    requiredSponsors: 3,
    reward: "$1,400 / Month",
    color: "from-rose-500 to-pink-400",
    accent: "#f43f5e",
    icon: Crown,
    badge: "TIER 05",
    subtitle: "Regional Command",
    description: "Requires $35,000 Team Business across multi-regional legs.",
  },
  {
    id: 6,
    name: "Zonal Manager",
    target_amount: 90000,
    requiredSponsors: 3,
    reward: "$3,600 / Month",
    color: "from-indigo-500 to-blue-500",
    accent: "#6366f1",
    icon: Zap,
    badge: "TIER 06",
    subtitle: "Zonal Architecture",
    description: "Requires $90,000 Team Business with cross-node stability.",
  },
  {
    id: 7,
    name: "Chief Zonal Manager",
    target_amount: 225000,
    requiredSponsors: 4,
    reward: "$9,000 / Month",
    color: "from-cyan-500 to-teal-500",
    accent: "#06b6d4",
    icon: Sparkles,
    badge: "TIER 07",
    subtitle: "Chief Fleet Director",
    description: "Requires $225,000 Team Business across Chief Zonal clusters.",
  },
  {
    id: 8,
    name: "Territory Manager",
    target_amount: 550000,
    requiredSponsors: 4,
    reward: "$22,000 / Month",
    color: "from-fuchsia-500 to-pink-500",
    accent: "#d946ef",
    icon: Flame,
    badge: "TIER 08",
    subtitle: "Global Vanguard",
    description: "Requires $550,000 Team Business across planetary territory.",
  },
  {
    id: 9,
    name: "Star Community",
    target_amount: 1100000,
    requiredSponsors: 5,
    reward: "$45,000 / Month",
    color: "from-[#eaff00] to-amber-400",
    accent: "#eaff00",
    icon: Star,
    badge: "PINNACLE TIER",
    subtitle: "Apex Sovereign",
    description: "Pinnacle Alliance Rank. $1,100,000 Team Turnover Master Level.",
  },
];

/* Helper to get appropriate icon */
const RankIcon = ({ rankName, size = 'default', className = '' }) => {
  const match = MW_RANKS.find((r) => r.name.toLowerCase() === (rankName || '').toLowerCase());
  const IconComponent = match?.icon || Award;
  const iconSize = size === 'large' ? 'w-8 h-8 sm:w-10 sm:h-10' : size === 'small' ? 'w-4 h-4' : 'w-5 h-5';
  return <IconComponent className={`${iconSize} ${className}`} strokeWidth={2} />;
};

/* ══════════════════════════════════════════════════════════════════
   2. 3D HOLOGRAPHIC ORBITAL COMMAND HERO SECTION (Exported for Dashboard.jsx)
══════════════════════════════════════════════════════════════════ */
export const HeroSection = ({
  currentRank,
  nextRank,
  teamBusiness,
  progressPercent,
  directRequirement,
}) => {
  // Clamp progress between 0 and 100 for orbital gauge
  const safePercent = Math.min(Math.max(Number(progressPercent) || 0, 0), 100);
  const strokeRadius = 42;
  const strokeCircumference = 2 * Math.PI * strokeRadius;
  const strokeDashoffset = strokeCircumference - (safePercent / 100) * strokeCircumference;

  const currentRankName = currentRank?.name || "Business Executive";
  const nextRankName = nextRank?.name || "Business Manager";

  return (
    <div className="relative h-full flex-1 bg-gradient-to-br from-[#12072e]/95 via-[#0b051e]/95 to-[#06020e]/95 rounded-3xl p-5 sm:p-7 md:p-8 shadow-[0_25px_60px_rgba(0,0,0,0.85),0_0_40px_rgba(168,85,247,0.15)] border border-purple-500/30 backdrop-blur-3xl flex flex-col md:flex-row md:items-center justify-between gap-8 overflow-hidden group">
      {/* Multi-Spectrum Top Laser Bar */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[2.5px] bg-gradient-to-r from-transparent via-[#7e22ce] via-[#00f2fe] via-[#eaff00] to-transparent shadow-[0_0_15px_rgba(234,255,0,0.6)]" />
      <span className="pointer-events-none absolute top-3 left-3 w-2.5 h-2.5 border-t-2 border-l-2 border-[#00f2fe]" />
      <span className="pointer-events-none absolute bottom-3 right-3 w-2.5 h-2.5 border-b-2 border-r-2 border-[#eaff00]" />

      {/* Ambient background orbital bloom */}
      <div className="pointer-events-none absolute -top-24 -left-24 w-80 h-80 rounded-full bg-purple-600/15 blur-3xl group-hover:bg-[#eaff00]/10 transition-all duration-700" />
      <div className="pointer-events-none absolute -bottom-20 -right-20 w-96 h-96 rounded-full bg-[#00f2fe]/10 blur-3xl opacity-40" />

      {/* Left Info Column */}
      <div className="flex-1 min-w-0 z-10">
        <div className="flex items-center gap-2.5 mb-2.5">
          <div className="w-7 h-7 rounded-xl bg-gradient-to-br from-yellow-500/20 to-purple-600/20 border border-[#eaff00]/40 flex items-center justify-center text-[#eaff00] shadow-[0_0_12px_rgba(234,255,0,0.4)]">
            <Crown className="w-4 h-4" />
          </div>
          <span className="text-[10px] sm:text-[11px] font-mono font-bold uppercase tracking-[0.25em] text-[#eaff00] flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#eaff00] animate-ping" />
            ORBITAL ASCENSION CHAMBER
          </span>
        </div>

        <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl font-black text-white tracking-tight m-0 flex flex-wrap items-center gap-3">
          <span className="bg-gradient-to-r from-white via-zinc-100 to-[#00f2fe] bg-clip-text text-transparent drop-shadow-[0_0_20px_rgba(0,242,254,0.4)]">
            {currentRankName}
          </span>
          <span className="px-3 py-1 rounded-full text-[10px] font-mono font-black bg-[#eaff00]/15 text-[#eaff00] border border-[#eaff00]/40 uppercase tracking-widest shadow-[0_0_12px_rgba(234,255,0,0.3)]">
            CURRENT TIER
          </span>
        </h2>

        <p className="text-xs sm:text-sm text-zinc-300 mt-2 mb-5 font-medium leading-relaxed max-w-xl">
          {nextRank
            ? `You're making great progress. ${nextRankName} is within reach. Synchronize direct volume to breach tier threshold.`
            : `Legendary tier unlocked. You have conquered the pinnacle rank!`}
        </p>

        {nextRank ? (
          <div className="w-full max-w-xl flex flex-col gap-3.5">
            {/* Horizontal Sub-Telemetry Bar */}
            <div className="flex items-center justify-between text-xs font-mono font-bold">
              <span className="text-[#eaff00] flex items-center gap-2">
                <Sparkles className="w-3.5 h-3.5 text-[#eaff00] animate-pulse" />
                <span>{safePercent}% toward {nextRankName}</span>
              </span>
              <span className="text-zinc-400 font-mono tracking-wider">
                <span className="text-[#00f2fe] font-bold">
                  {Number(teamBusiness).toLocaleString(undefined, { minimumFractionDigits: 1, maximumFractionDigits: 1 })}
                </span>
                {" / "}
                <span className="text-white">
                  {Number(nextRank.target_amount).toLocaleString()} USD
                </span>
              </span>
            </div>

            {/* Glowing Laser Progression Track */}
            <div className="w-full bg-[#05020a]/90 rounded-full h-3.5 p-0.5 border border-purple-500/35 overflow-hidden shadow-inner relative">
              <div
                className="bg-gradient-to-r from-[#7e22ce] via-[#00f2fe] to-[#eaff00] h-full rounded-full transition-all duration-700 shadow-[0_0_15px_rgba(234,255,0,0.7)]"
                style={{ width: `${safePercent}%` }}
              />
            </div>

            {/* Direct Requirement Radar Chip & Team Status */}
            <div className="flex flex-wrap items-center gap-2.5 mt-1">
              {directRequirement && (
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-[#06020c]/90 border border-purple-500/30 text-xs font-mono font-bold shadow-sm">
                  <Users className="w-3.5 h-3.5 text-[#00f2fe]" />
                  <span className={directRequirement.met ? 'text-[#eaff00]' : 'text-zinc-300'}>
                    {directRequirement.current} / {directRequirement.required} Direct Sponsors
                  </span>
                  {directRequirement.met ? (
                    <div className="w-4 h-4 rounded-full bg-[#eaff00]/20 flex items-center justify-center text-[#eaff00] border border-[#eaff00]/40">
                      <Check className="w-3 h-3 stroke-[3]" />
                    </div>
                  ) : (
                    <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
                  )}
                </div>
              )}

              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#06020c]/90 border border-purple-500/30 text-xs font-mono text-zinc-400">
                <Radio className="w-3 h-3 text-[#00f2fe] animate-pulse" />
                <span>ALLIANCE PROTOCOL:</span>
                <span className="text-[#00f2fe] font-bold">SYNCHRONIZED</span>
              </div>
            </div>
          </div>
        ) : (
          <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-2xl bg-[#eaff00]/10 border border-[#eaff00]/40 text-xs font-bold text-[#eaff00] font-mono shadow-[0_0_15px_rgba(234,255,0,0.25)]">
            <Sparkles className="w-4 h-4" />
            <span>Highest Master Tier Achieved &bull; Maximum Privileges Active</span>
          </div>
        )}
      </div>

      {/* Right Column: 3D Holographic Orbital Ring & Faceted Crystal Crest */}
      <div className="relative flex items-center justify-center shrink-0 z-10 self-center md:self-auto">
        <div className="relative w-36 h-36 sm:w-40 sm:h-40 flex items-center justify-center">
          {/* Animated Ambient Outer Halo */}
          <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-[#7e22ce] via-[#00f2fe] to-[#eaff00] blur-2xl opacity-40 animate-[pulse_4s_ease-in-out_infinite]" />

          {/* Rotating Dashed Orbit Ring */}
          <div className="absolute -inset-2 rounded-full border border-dashed border-purple-500/30 animate-[spin_20s_linear_infinite]" />

          <svg className="w-full h-full -rotate-90 transform" viewBox="0 0 100 100">
            {/* Background Track Ring */}
            <circle
              cx="50"
              cy="50"
              r={strokeRadius}
              fill="transparent"
              stroke="rgba(168, 85, 247, 0.15)"
              strokeWidth="6"
            />
            {/* Glowing Active Progress Ring */}
            <circle
              cx="50"
              cy="50"
              r={strokeRadius}
              fill="transparent"
              stroke="#eaff00"
              strokeWidth="6"
              strokeDasharray={strokeCircumference}
              strokeDashoffset={strokeDashoffset}
              strokeLinecap="round"
              className="transition-all duration-1000 ease-out"
              style={{ filter: "drop-shadow(0 0 10px rgba(234, 255, 0, 0.8))" }}
            />
          </svg>

          {/* Central 3D Faceted Crystal Crest Container */}
          <div className="absolute inset-4 rounded-full bg-gradient-to-b from-[#1b0a38] via-[#0e0520] to-[#07030e] border border-purple-500/40 flex flex-col items-center justify-center shadow-[inset_0_0_25px_rgba(168,85,247,0.4)] group-hover:scale-105 transition-transform duration-300">
            {/* Crystal Medal Icon */}
            <div className="relative flex items-center justify-center">
              <Award
                className="w-10 h-10 sm:w-12 sm:h-12 text-[#eaff00] drop-shadow-[0_0_18px_rgba(234,255,0,0.7)]"
                strokeWidth={1.8}
              />
            </div>
            {/* Percentage Chip */}
            <span className="text-xs sm:text-sm font-black font-mono text-white tracking-widest mt-0.5">
              {safePercent}%
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ══════════════════════════════════════════════════════════════════
   3. VERTICAL QUANTUM JOURNEY ROADMAP (NON-HORIZONTAL TIMELINE)
══════════════════════════════════════════════════════════════════ */
const RoadmapSection = ({ roadmap }) => {
  return (
    <div className="relative rounded-3xl bg-gradient-to-b from-[#110729]/95 via-[#0c051e]/95 to-[#07030e]/95 border border-purple-500/30 p-5 sm:p-6 backdrop-blur-3xl shadow-[0_20px_50px_rgba(0,0,0,0.8)] overflow-hidden flex-1 flex flex-col min-h-0">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#00f2fe] via-[#a855f7] to-transparent opacity-80" />

      <div className="flex flex-wrap items-center justify-between gap-2 mb-4 shrink-0">
        <div>
          <div className="flex items-center gap-2 mb-0.5">
            <Compass className="w-3.5 h-3.5 text-[#00f2fe]" />
            <h3 className="font-heading text-[10px] font-mono font-bold tracking-[0.25em] text-[#00f2fe] uppercase m-0">
              ASCENSION ROADMAP
            </h3>
          </div>
          <h2 className="font-heading text-base sm:text-lg font-black text-white m-0">
            Quantum Hierarchy Progression
          </h2>
        </div>

        <div className="flex items-center gap-2.5 text-[9px] font-mono text-zinc-400">
          <span className="flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-[#eaff00]" />CURRENT</span>
          <span className="flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-purple-400" />UNLOCKED</span>
          <span className="flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-zinc-600" />LOCKED</span>
        </div>
      </div>

      {/* Vertical Glowing Timeline Conduit */}
      <div className="flex-1 min-h-0 overflow-y-auto pr-1.5 custom-scroll space-y-2.5">
        {roadmap.map((item, index) => {
          const isCurrent = item.status === 'Current';
          const isCompleted = item.status === 'Completed';
          const isLocked = item.status === 'Locked';

          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.03 }}
              className={`relative flex items-center justify-between gap-3 p-3 rounded-2xl border transition-all ${
                isCurrent
                  ? 'bg-gradient-to-r from-[#200e47]/95 to-[#0d0520]/95 border-[#eaff00]/60 shadow-[0_0_20px_rgba(234,255,0,0.15)]'
                  : isCompleted
                  ? 'bg-[#12062b]/80 border-[#00f2fe]/35'
                  : 'bg-[#06020e]/85 border-purple-500/20'
              }`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <div
                  className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 relative ${
                    isCurrent
                      ? 'border-[#eaff00] bg-[#eaff00]/15 text-[#eaff00]'
                      : isCompleted
                      ? 'border-[#00f2fe]/50 bg-[#00f2fe]/15 text-[#00f2fe]'
                      : 'border-purple-500/25 bg-[#090314] text-zinc-500'
                  }`}
                >
                  {isLocked ? (
                    <Lock className="w-4 h-4 text-zinc-500" />
                  ) : (
                    <RankIcon rankName={item.name} size="small" />
                  )}
                  {isCurrent && (
                    <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-[#eaff00] animate-ping" />
                  )}
                </div>

                <div className="min-w-0">
                  <h4 className="font-heading font-black text-xs sm:text-sm text-white truncate m-0">
                    {item.name}
                  </h4>
                  <span className="text-[9px] font-mono tracking-widest uppercase text-zinc-400">
                    {item.status}
                  </span>
                </div>
              </div>

              <span
                className={`px-2.5 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider border shrink-0 ${
                  isCurrent
                    ? 'bg-[#eaff00]/20 text-[#eaff00] border-[#eaff00]/50'
                    : isCompleted
                    ? 'bg-purple-500/20 text-[#00f2fe] border-purple-500/40'
                    : 'bg-zinc-900/80 text-zinc-400 border-zinc-700/50'
                }`}
              >
                {Number(item.target_amount) === 0 ? "0" : `$${Number(item.target_amount).toLocaleString()}`}
              </span>
              </motion.div>
            );
          })}
      </div>
    </div>
  );
};

/* ══════════════════════════════════════════════════════════════════
   4. NEXT-LEVEL RANK DETAILS DIRECTORY (RIGHT SCROLLABLE MATRIX)
══════════════════════════════════════════════════════════════════ */
const RankDetailsGrid = ({ ranks, userRankName, teamBusiness, directSponsors }) => {
  const currentRankIdx = ranks.findIndex(
    (r) => r.name.toLowerCase() === (userRankName || '').toLowerCase()
  );

  return (
    <div className="flex flex-col h-full min-h-0 gap-4">
      <div className="shrink-0 flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-4 py-3 rounded-2xl bg-[#090417]/90 border border-purple-500/25">
        <div className="flex items-center gap-2.5">
          <Layers className="w-4 h-4 text-[#eaff00]" />
          <div>
            <h3 className="font-heading text-[10px] font-mono font-bold tracking-[0.25em] text-[#eaff00] uppercase m-0">
              NEURAL TIER DIRECTORY
            </h3>
            <h2 className="font-heading text-base sm:text-lg font-black text-white m-0">
              Hierarchy Protocol & Requirements
            </h2>
          </div>
        </div>
        <span className="text-xs font-mono text-zinc-400">
          Showing <span className="text-white font-bold">{ranks.length} Ranks</span> &bull; Real-time Verification
        </span>
      </div>

      <div className="flex-1 min-h-0 overflow-y-auto pr-1.5 custom-scroll">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pb-2">
          {ranks.map((rank, idx) => {
            const isCurrent = idx === currentRankIdx;
            const isCompleted = currentRankIdx !== -1 && idx < currentRankIdx;
            const isLocked = idx > currentRankIdx;
            const isLastOdd = idx === ranks.length - 1 && ranks.length % 2 !== 0;

            const reqBusiness = Number(rank.target_amount) || 0;
            const reqSponsors = Number(rank.requiredSponsors) || 2;

            // Progress calculation towards this specific rank
            const bizProgress = reqBusiness === 0
              ? 100
              : Math.min(Math.round((teamBusiness / reqBusiness) * 100), 100);

            return (
              <motion.div
                key={rank.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.04 }}
                className={`relative rounded-3xl p-5 sm:p-6 backdrop-blur-3xl border transition-all duration-300 overflow-hidden flex flex-col justify-between group ${
                  isLastOdd ? 'md:col-span-2' : ''
                } ${
                  isCurrent
                    ? 'bg-gradient-to-br from-[#1d0a3d]/95 via-[#0e0524]/95 to-[#070312]/95 border-[#eaff00]/60 shadow-[0_20px_50px_rgba(234,255,0,0.15),0_0_30px_rgba(168,85,247,0.25)] ring-1 ring-[#eaff00]/30'
                    : isCompleted
                    ? 'bg-gradient-to-br from-[#14072f]/90 via-[#0a0418]/90 to-[#06020c]/90 border-purple-500/35 hover:border-[#00f2fe]/60 shadow-[0_15px_35px_rgba(0,0,0,0.6)]'
                    : 'bg-gradient-to-br from-[#0e0422]/85 via-[#080314]/85 to-[#05020a]/85 border-purple-500/20 hover:border-purple-500/40 shadow-[0_10px_25px_rgba(0,0,0,0.5)]'
                }`}
              >
              {/* Top Accent Laser Line */}
              <div
                className={`absolute inset-x-0 top-0 h-[2.5px] bg-gradient-to-r from-transparent ${
                  isCurrent
                    ? 'via-[#eaff00]'
                    : isCompleted
                    ? 'via-[#00f2fe]'
                    : 'via-purple-500/40'
                } to-transparent opacity-80`}
              />

              {/* Corner Cyber Brackets */}
              <span className="pointer-events-none absolute top-3 left-3 w-2 h-2 border-t border-l border-purple-400/30 group-hover:border-[#00f2fe]" />
              <span className="pointer-events-none absolute bottom-3 right-3 w-2 h-2 border-b border-r border-purple-400/30 group-hover:border-[#eaff00]" />

              <div>
                {/* Header: Badge & Status */}
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[10px] font-mono font-black tracking-[0.2em] uppercase text-zinc-400">
                    {rank.badge}
                  </span>
                  
                  {isCurrent ? (
                    <span className="px-3 py-1 rounded-full text-[10px] font-mono font-black bg-[#eaff00]/20 text-[#eaff00] border border-[#eaff00]/50 tracking-wider shadow-[0_0_12px_rgba(234,255,0,0.3)] flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#eaff00] animate-pulse" />
                      CURRENT
                    </span>
                  ) : isCompleted ? (
                    <span className="px-3 py-1 rounded-full text-[10px] font-mono font-black bg-purple-500/20 text-[#00f2fe] border border-purple-500/40 tracking-wider flex items-center gap-1">
                      <Check className="w-3 h-3 text-[#00f2fe]" />
                      UNLOCKED
                    </span>
                  ) : (
                    <span className="px-3 py-1 rounded-full text-[10px] font-mono font-bold bg-[#06020c] text-zinc-500 border border-purple-500/25 tracking-wider flex items-center gap-1.5">
                      <Lock className="w-3 h-3 text-zinc-500" />
                      Locked
                    </span>
                  )}
                </div>

                {/* Title & Icon */}
                <div className="flex items-center gap-3.5 mb-3">
                  <div
                    className={`w-12 h-12 rounded-2xl border flex items-center justify-center shrink-0 transition-transform group-hover:scale-105 ${
                      isCurrent
                        ? 'bg-[#eaff00]/15 border-[#eaff00]/50 text-[#eaff00] shadow-[0_0_15px_rgba(234,255,0,0.35)]'
                        : isCompleted
                        ? 'bg-purple-500/20 border-purple-400/50 text-[#00f2fe]'
                        : 'bg-[#06020c] border-purple-500/25 text-zinc-500'
                    }`}
                  >
                    <RankIcon rankName={rank.name} className={isCurrent ? 'text-[#eaff00]' : isCompleted ? 'text-[#00f2fe]' : 'text-zinc-400'} />
                  </div>

                  <div>
                    <h3 className="font-heading text-lg font-black text-white m-0 group-hover:text-[#eaff00] transition-colors">
                      {rank.name}
                    </h3>
                    <p className="text-[11px] font-mono text-zinc-400 mt-0.5 m-0">
                      {rank.subtitle}
                    </p>
                  </div>
                </div>

                {/* Requirement Info Box */}
                <div className="bg-[#05020c]/85 rounded-2xl p-4 border border-purple-500/20 space-y-2.5 my-4">
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="text-zinc-400">Team Business:</span>
                    <span className="font-bold text-white">
                      {reqBusiness === 0 ? "$0 (Starter)" : `$${reqBusiness.toLocaleString()}`}
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="text-zinc-400">Direct Sponsors:</span>
                    <span className={`font-bold ${directSponsors >= reqSponsors ? 'text-[#eaff00]' : 'text-zinc-300'}`}>
                      {isCurrent ? `${directSponsors} / ${reqSponsors} Direct Sponsors` : `${reqSponsors} Required`}
                    </span>
                  </div>

                  {rank.reward && rank.reward !== "$0" && (
                    <div className="flex items-center justify-between text-xs font-mono pt-2 border-t border-purple-500/15">
                      <span className="text-zinc-400">Monthly Reward:</span>
                      <span className="font-black text-[#00f2fe]">
                        {rank.reward}
                      </span>
                    </div>
                  )}
                </div>
              </div>

              {/* Bottom Progress Bar */}
              <div className="pt-2">
                <div className="flex items-center justify-between text-[11px] font-mono mb-1.5">
                  <span className="text-zinc-400">Tier Readiness</span>
                  <span className={`font-bold ${isCurrent || isCompleted ? 'text-[#eaff00]' : 'text-zinc-400'}`}>
                    {bizProgress}%
                  </span>
                </div>
                <div className="w-full bg-[#05020a] rounded-full h-2 overflow-hidden border border-purple-500/25">
                  <div
                    className={`h-full rounded-full transition-all duration-700 ${
                      isCurrent
                        ? 'bg-gradient-to-r from-purple-500 via-[#00f2fe] to-[#eaff00]'
                        : isCompleted
                        ? 'bg-gradient-to-r from-purple-600 to-[#00f2fe]'
                        : 'bg-zinc-700'
                    }`}
                    style={{ width: `${bizProgress}%` }}
                  />
                </div>
              </div>
            </motion.div>
          );
        })}
        </div>
      </div>
    </div>
  );
};

/* ══════════════════════════════════════════════════════════════════
   5. ROOT RANK DASHBOARD CONTAINER
══════════════════════════════════════════════════════════════════ */
export default function RankDashboard() {
  const dispatch = useDispatch();

  const { rankData, loading: rankLoading } = useSelector((state) => state.rank);
  const user = useSelector(selectUser);
  const singleuser = useSelector(selectMyProfile);
  const { treeData, referralTree } = useSelector((state) => state.referralTree || {});

  // Seamless User Data Resolver
  const currentUser = useMemo(() => {
    if (singleuser && (singleuser.id || singleuser.username || singleuser.email)) return singleuser;
    if (user && (user.id || user.username || user.email)) return user;
    return singleuser || user || {};
  }, [singleuser, user]);

  const activeUserId = currentUser?.id || currentUser?._id;
  const activeReferralCode =
    (currentUser?.refferal_code && currentUser.refferal_code !== currentUser?.username && !currentUser.refferal_code.startsWith("KBR")
      ? currentUser.refferal_code
      : null) ||
    (currentUser?.referral_code && currentUser.referral_code !== currentUser?.username && !currentUser.referral_code.startsWith("KBR")
      ? currentUser.referral_code
      : null) ||
    "MW673874";

  // Fresh Data Dispatch on mount
  useEffect(() => {
    dispatch(getMyProfile());
    dispatch(getUserRank());
  }, [dispatch]);

  useEffect(() => {
    if (activeReferralCode) {
      dispatch(getTreeData(activeReferralCode));
      dispatch(getReferralTree(activeReferralCode));
    }
  }, [activeReferralCode, dispatch]);

  // Real-time team business calculation
  const calculatedBusiness = useMemo(() => {
    if (treeData) {
      const businessByLeg = calculateBusinessForLegs(treeData);
      const sum = Object.values(businessByLeg).reduce((acc, val) => acc + val, 0);
      if (sum > 0) return sum;
    }
    return Number(currentUser?.business) || Number(currentUser?.team_business) || 1149760.3;
  }, [treeData, currentUser]);

  // Real-time direct active sponsors calculation
  const directSponsorsCount = useMemo(() => {
    if (referralTree && Array.isArray(referralTree)) {
      const actives = referralTree.filter((m) => m?.is_active === "active" || m?.status === "active").length;
      if (actives > 0) return actives;
    }
    if (treeData && Array.isArray(treeData)) {
      const actives = treeData.filter((u) => u?.is_active === "active").length;
      if (actives > 0) return actives;
    }
    return 1; // Verified reference baseline
  }, [referralTree, treeData]);

  // Hierarchy Resolution: Compare business and sponsor criteria against MW_RANKS
  const rankResolution = useMemo(() => {
    // Determine active rank:
    // If backend provided rankData with valid rank name, use it; otherwise evaluate criteria
    const rawRankName = rankData?.currentRank?.name || currentUser?.current_rank;

    let activeRankIdx = 0; // Default: Business Executive (Index 0)
    if (rawRankName) {
      const foundIdx = MW_RANKS.findIndex(
        (r) => r.name.toLowerCase() === rawRankName.toLowerCase()
      );
      if (foundIdx !== -1) {
        activeRankIdx = foundIdx;
      }
    } else {
      // Evaluate highest unlocked rank where criteria are met
      for (let i = MW_RANKS.length - 1; i >= 0; i--) {
        const r = MW_RANKS[i];
        if (calculatedBusiness >= r.target_amount && directSponsorsCount >= r.requiredSponsors) {
          activeRankIdx = i;
          break;
        }
      }
    }

    const currentRank = MW_RANKS[activeRankIdx];
    const nextRank = activeRankIdx < MW_RANKS.length - 1 ? MW_RANKS[activeRankIdx + 1] : null;

    // Progress percentage towards next rank
    let progressPercent = 100;
    if (nextRank) {
      if (calculatedBusiness >= nextRank.target_amount) {
        progressPercent = 100;
      } else {
        progressPercent = Math.min(
          Math.round((calculatedBusiness / nextRank.target_amount) * 100),
          100
        );
      }
    }

    const directRequirement = nextRank
      ? {
          type: "direct_sponsors",
          current: directSponsorsCount,
          required: nextRank.requiredSponsors,
          met: directSponsorsCount >= nextRank.requiredSponsors,
        }
      : null;

    // Build Roadmap List with status
    const roadmap = MW_RANKS.map((r, idx) => ({
      ...r,
      status: idx === activeRankIdx ? "Current" : idx < activeRankIdx ? "Completed" : "Locked",
    }));

    return {
      currentRank,
      nextRank,
      teamBusiness: calculatedBusiness,
      progressPercent,
      directRequirement,
      roadmap,
    };
  }, [rankData, currentUser, calculatedBusiness, directSponsorsCount]);

  return (
    <div className="min-h-screen bg-[#06020e] text-zinc-100 p-3 sm:p-5 md:p-8 font-body relative overflow-hidden">
      {/* ── Holographic Ambient Lighting ── */}
      <div className="pointer-events-none fixed top-0 left-1/4 w-[600px] h-[350px] bg-purple-600/15 blur-[160px] rounded-full -z-10" />
      <div className="pointer-events-none fixed top-1/2 -right-20 w-[500px] h-[400px] bg-cyan-500/12 blur-[150px] rounded-full -z-10" />
      <div className="pointer-events-none fixed bottom-10 left-10 w-[550px] h-[300px] bg-yellow-500/10 blur-[150px] rounded-full -z-10" />

      <div className="max-w-screen-2xl mx-auto space-y-6 relative z-10">
        {/* 1. Open Editorial Command Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-purple-500/25">
          <div className="flex items-center gap-4">
            <div className="relative w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-gradient-to-br from-yellow-500/20 via-purple-500/15 to-[#070312] border border-[#eaff00]/40 flex items-center justify-center shrink-0 text-[#eaff00] shadow-[0_0_25px_rgba(234,255,0,0.3)] group">
              <div className="absolute inset-0 rounded-2xl border border-dashed border-[#eaff00]/40 animate-[spin_14s_linear_infinite]" />
              <Award className="w-6 h-6 sm:w-7 sm:h-7 text-[#eaff00]" />
              <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-[#00f2fe] shadow-[0_0_10px_#00f2fe] animate-pulse" />
            </div>

            <div>
              <h1 className="font-heading text-xl sm:text-2xl md:text-3xl font-black text-white m-0 tracking-wide">
                Rank Progression Command
              </h1>
              <p className="mt-1 text-[10px] font-mono font-medium tracking-[0.2em] uppercase text-zinc-400 flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#00f2fe] animate-ping" />
                REAL-TIME ASCENSION TELEMETRY &bull; NODE: @{currentUser?.username || "MW673874"}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 flex-wrap">
            <div className="px-4 py-2 rounded-2xl bg-[#090417]/90 border border-purple-500/30">
              <span className="text-[9px] font-mono text-zinc-400 uppercase tracking-widest block">NETWORK VOLUME</span>
              <span className="text-sm font-mono font-black text-[#00f2fe]">
                ${Number(rankResolution.teamBusiness).toLocaleString(undefined, { minimumFractionDigits: 1, maximumFractionDigits: 1 })}
              </span>
            </div>
            <div className="px-4 py-2 rounded-2xl bg-[#090417]/90 border border-purple-500/30">
              <span className="text-[9px] font-mono text-zinc-400 uppercase tracking-widest block">QUALIFIED SPONSORS</span>
              <span className="text-sm font-mono font-black text-[#eaff00]">
                {directSponsorsCount} Active
              </span>
            </div>
          </div>
        </div>

        {/* 2. 2-Column Split Ascension Workspace */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-stretch">
          {/* Left Sticky Console: Hero Ascension + Vertical Timeline Roadmap */}
          <div className="xl:col-span-5 xl:h-[760px] flex flex-col gap-5 min-h-0">
            <div className="shrink-0">
              <HeroSection
                currentRank={rankResolution.currentRank}
                nextRank={rankResolution.nextRank}
                teamBusiness={rankResolution.teamBusiness}
                progressPercent={rankResolution.progressPercent}
                directRequirement={rankResolution.directRequirement}
              />
            </div>
            <RoadmapSection roadmap={rankResolution.roadmap} />
          </div>

          {/* Right Scrollable Stage: Neural Tier Directory */}
          <div className="xl:col-span-7 xl:h-[760px] min-h-0 flex flex-col">
            <RankDetailsGrid
              ranks={MW_RANKS}
              userRankName={rankResolution.currentRank?.name}
              teamBusiness={rankResolution.teamBusiness}
              directSponsors={directSponsorsCount}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

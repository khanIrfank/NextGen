import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Wallet,
  Users,
  Network,
  TrendingUp,
  Trophy,
  RefreshCw,
  Gift,
  ArrowUpRight,
  Zap,
  Sparkles,
  Layers,
  ChevronRight,
  Radio,
  Crown,
  Shield,
  Activity,
  Award,
} from "lucide-react";

const StatsGrid = ({ user, loading = false }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const safeUser = user || {};

  const getUserValue = (u, possibleKeys, defaultValue = 0) => {
    if (!u) return defaultValue;
    for (let key of possibleKeys) {
      if (u[key] !== undefined && u[key] !== null) {
        return u[key];
      }
    }
    return defaultValue;
  };

  const activePlan = getUserValue(safeUser, ['active_plan', 'activePlan', 'plan', 'current_plan', 'investment', 'amount'], 0);
  const directIncome = getUserValue(safeUser, ['direct_income', 'directIncome', 'directEarning', 'direct_earning', 'direct'], 0);
  const overriding = getUserValue(safeUser, ['overriding_income', 'overridingIncome', 'overridingincome', 'overriding'], 0);
  const roiIncome = getUserValue(safeUser, ['roi_income', 'roiIncome', 'roi'], 0);
  const achieverIncome = getUserValue(safeUser, ['achiever_income', 'achieverIncome', 'achiever'], 0);
  const selfTeamTurnoverIncome = getUserValue(safeUser, ['self_team_turnover_income', 'selfTeamTurnoverIncome', 'team_turnover_income'], 0);
  const differencereferral = getUserValue(safeUser, ['difference_referral', 'differencereferral', 'referral_difference'], 0);
  const differenceoverriding = getUserValue(safeUser, ['difference_overriding', 'differenceoverriding', 'overriding_difference'], 0);
  const achieverslot = getUserValue(safeUser, ['achieverslot', 'achiever_slot', 'slot_achiever'], 0);
  const gtoIncome = getUserValue(safeUser, ['gto_income', 'gtoIncome', 'gto'], 0);
  const rewardIncome = getUserValue(safeUser, ['reward', 'reward_income', 'rewardIncome'], 0);

  const fmt = (val) => Number(val || 0).toLocaleString("en-IN", { maximumFractionDigits: 2 });

  return (
    <div className="relative w-full flex flex-col gap-6">
      
      {/* ── TOP SECTION: DUAL ASYMMETRICAL QUANTUM POWER CORES ── */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-stretch">
        
        {/* Core 1: Subscription Plan Vault Core (7 Cols) */}
        <Link
          to="/user/subscription"
          className="lg:col-span-7 group relative overflow-hidden rounded-3xl p-6 sm:p-8 transition-all duration-500 bg-gradient-to-br from-[#120729]/95 via-[#0c051d]/95 to-[#07030e]/95 border border-purple-500/35 hover:border-[#eaff00]/70 shadow-[0_20px_50px_rgba(0,0,0,0.85),0_0_30px_rgba(168,85,247,0.18)] hover:-translate-y-1"
        >
          {/* Top Laser Hairline */}
          <div className="pointer-events-none absolute inset-x-0 top-0 h-[2.5px] bg-gradient-to-r from-transparent via-[#a855f7] via-[#eaff00] to-transparent shadow-[0_0_12px_rgba(234,255,0,0.6)]" />

          {/* Sci-Fi Reticle Brackets */}
          <span className="pointer-events-none absolute top-3 left-3 w-3 h-3 border-t-2 border-l-2 border-[#eaff00]" />
          <span className="pointer-events-none absolute bottom-3 right-3 w-3 h-3 border-b-2 border-r-2 border-purple-400" />

          {/* Ambient Glow */}
          <div className="pointer-events-none absolute -top-20 -right-20 w-60 h-60 rounded-full bg-purple-600/20 blur-3xl group-hover:bg-[#eaff00]/15 transition-all duration-700" />

          <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6 h-full">
            {/* Left Info */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-2">
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase tracking-widest bg-purple-500/20 text-[#eaff00] border border-purple-500/40">
                  REACTOR // 01 &bull; ACTIVE ALLOCATION
                </span>
              </div>

              <h2 className="font-heading text-xl sm:text-2xl font-black text-white tracking-tight m-0 flex items-center gap-2">
                Subscription Plan Vault
                <ArrowUpRight className="w-5 h-5 text-purple-400 group-hover:text-[#eaff00] group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
              </h2>
              <p className="text-xs text-zinc-400 mt-1 mb-4 font-mono">
                Primary validator node allocation &amp; income multiplier tier
              </p>

              <div className="flex items-baseline gap-2">
                <span className="text-3xl sm:text-4xl md:text-5xl font-black font-mono text-white tracking-tight">
                  {fmt(activePlan)}
                </span>
                <span className="text-xl font-bold font-mono text-[#eaff00]">$ USD</span>
              </div>
            </div>

            {/* Center: Interactive Staking Conduit & Multiplier Matrix (Fills the empty space!) */}
            <div className="hidden xl:flex flex-col gap-2.5 px-6 py-3 rounded-2xl bg-[#06020c]/85 border border-purple-500/25 backdrop-blur-md shadow-inner">
              <div className="flex items-center gap-2 text-[10px] font-mono">
                <span className="w-1.5 h-1.5 rounded-full bg-[#eaff00] shadow-[0_0_6px_#eaff00] animate-pulse" />
                <span className="text-zinc-400">MULTIPLIER CAP:</span>
                <span className="text-[#eaff00] font-bold">3.0x ACTIVE</span>
              </div>
              <div className="flex items-center gap-2 text-[10px] font-mono">
                <span className="w-1.5 h-1.5 rounded-full bg-purple-400 shadow-[0_0_6px_#c084fc] animate-pulse" />
                <span className="text-zinc-400">NODE STATUS:</span>
                <span className="text-purple-300 font-bold">SYNCHRONIZED</span>
              </div>
              <div className="flex items-center gap-2 text-[10px] font-mono">
                <span className="w-1.5 h-1.5 rounded-full bg-[#eaff00] shadow-[0_0_6px_#eaff00] animate-pulse" />
                <span className="text-zinc-400">YIELD HARVEST:</span>
                <span className="text-[#eaff00] font-bold">AUTOMATED</span>
              </div>
            </div>

            {/* Right Energy Ring Gauge */}
            <div className="flex sm:flex-col items-center justify-between sm:justify-center gap-3 shrink-0 self-center sm:self-auto sm:border-l sm:border-purple-500/20 sm:pl-6">
              <div className="relative w-20 h-20 sm:w-24 sm:h-24 flex items-center justify-center">
                <div className="absolute inset-0 rounded-full border-2 border-dashed border-purple-500/30 animate-[spin_25s_linear_infinite]" />
                <div className="absolute inset-2 rounded-full border border-purple-500/50 bg-[#07030e] flex flex-col items-center justify-center shadow-inner">
                  <Wallet className="w-6 h-6 sm:w-7 sm:h-7 text-[#eaff00] drop-shadow-[0_0_10px_rgba(234,255,0,0.6)]" />
                </div>
              </div>
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#eaff00] px-3 py-1 rounded-full bg-[#07030e] border border-purple-500/30 shadow-sm">
                TIER 1 ACTIVE
              </span>
            </div>
          </div>
        </Link>

        {/* Core 2: Automated ROI Yield Generator (5 Cols) */}
        <Link
          to="/user/transaction/roi_transaction/invest"
          className="lg:col-span-5 group relative overflow-hidden rounded-3xl p-6 sm:p-8 transition-all duration-500 bg-gradient-to-br from-[#190b38]/95 via-[#0e0521]/95 to-[#07030e]/95 border border-[#eaff00]/45 hover:border-[#eaff00] shadow-[0_20px_50px_rgba(0,0,0,0.85),0_0_35px_rgba(234,255,0,0.18)] hover:-translate-y-1 flex flex-col justify-between"
        >
          {/* Laser Top Line */}
          <div className="pointer-events-none absolute inset-x-0 top-0 h-[2.5px] bg-gradient-to-r from-transparent via-[#eaff00] to-transparent shadow-[0_0_15px_rgba(234,255,0,0.8)]" />

          <span className="pointer-events-none absolute top-3 left-3 w-3 h-3 border-t-2 border-l-2 border-[#eaff00]" />
          <span className="pointer-events-none absolute bottom-3 right-3 w-3 h-3 border-b-2 border-r-2 border-[#eaff00]" />

          <div className="relative z-10 flex flex-col justify-between h-full gap-4">
            <div>
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-black uppercase tracking-widest bg-[#eaff00]/20 text-[#eaff00] border border-[#eaff00]/50 animate-pulse">
                  ⚡ LIVE YIELD STREAM
                </span>
                <span className="text-[10px] font-mono text-zinc-400">AUTO-HARVEST</span>
              </div>

              <h2 className="font-heading text-xl sm:text-2xl font-black text-white tracking-tight m-0 flex items-center justify-between">
                <span>ROI Staking Yield</span>
                <TrendingUp className="w-5 h-5 text-[#eaff00] group-hover:scale-125 transition-transform" />
              </h2>
              <p className="text-xs text-zinc-400 mt-1 font-mono">
                Real-time staking protocol distribution yield
              </p>
            </div>

            {/* Mid Section: Pulsing Oscilloscope Wave SVG */}
            <div className="w-full h-9 flex items-center justify-center overflow-hidden py-1">
              <svg className="w-full h-full text-[#eaff00]/70" viewBox="0 0 300 40" fill="none">
                <path
                  d="M0 20 Q 30 5, 60 20 T 120 20 T 180 5 T 240 35 T 300 20"
                  stroke="#eaff00"
                  strokeWidth="2.5"
                  fill="none"
                  strokeDasharray="6 3"
                  className="animate-pulse"
                />
              </svg>
            </div>

            {/* Bottom Balance Display */}
            <div className="flex items-center justify-between pt-3 border-t border-purple-500/20">
              <div className="flex items-baseline gap-2">
                <span className="text-3xl sm:text-4xl font-black font-mono text-white tracking-tight">
                  {fmt(roiIncome)}
                </span>
                <span className="text-lg font-bold font-mono text-[#eaff00]">$ USD</span>
              </div>
              <span className="text-xs font-mono font-bold text-zinc-300 group-hover:text-[#eaff00] transition-colors flex items-center gap-1">
                View Logs &rarr;
              </span>
            </div>
          </div>
        </Link>
      </div>

      {/* ── MIDDLE SECTION: 3 FUNCTIONAL TACTICAL STREAM SECTORS (NOT IDENTICAL CARDS!) ── */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-stretch">
        
        {/* SECTOR A: SYNDICATE & NETWORK TELEMETRY */}
        <div className="relative rounded-3xl bg-[#090414]/90 backdrop-blur-2xl border border-purple-500/25 p-5 sm:p-6 shadow-[0_15px_40px_rgba(0,0,0,0.8)] flex flex-col justify-between overflow-hidden group">
          <div className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#c084fc] to-transparent" />
          
          <div className="flex items-center justify-between pb-3 mb-4 border-b border-purple-500/20">
            <div className="flex items-center gap-2">
              <div className="p-1.5 rounded-lg bg-purple-500/20 text-[#c084fc]">
                <Users className="w-4 h-4" />
              </div>
              <h3 className="text-xs font-black font-mono uppercase tracking-wider text-white">
                Syndicate Streams
              </h3>
            </div>
            <span className="text-[9px] font-mono font-bold px-2 py-0.5 rounded bg-purple-500/15 text-purple-300 border border-purple-500/30">
              NETWORK
            </span>
          </div>

          {/* 3 Interconnected Stream Rows */}
          <div className="flex flex-col gap-3">
            {/* 1. Referral Income */}
            <Link
              to="/user/transaction/bonus_transaction"
              className="p-3.5 rounded-2xl bg-[#06020c]/90 border border-purple-500/20 hover:border-[#eaff00]/60 transition-all flex items-center justify-between group/row"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-xl bg-purple-500/15 border border-purple-500/30 flex items-center justify-center text-[#c084fc]">
                  <Users className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-[10px] font-mono font-bold text-zinc-400 uppercase tracking-wider group-hover/row:text-zinc-200">
                    Referral Income
                  </p>
                  <p className="text-sm font-black font-mono text-white mt-0.5">
                    {fmt(directIncome)} <span className="text-xs text-[#eaff00]">$</span>
                  </p>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-zinc-500 group-hover/row:text-[#eaff00] group-hover/row:translate-x-1 transition-all" />
            </Link>

            {/* 2. Overriding Income */}
            <Link
              to="/user/transaction/overriding_transaction"
              className="p-3.5 rounded-2xl bg-[#06020c]/90 border border-purple-500/20 hover:border-[#eaff00]/60 transition-all flex items-center justify-between group/row"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-xl bg-purple-500/15 border border-purple-500/30 flex items-center justify-center text-[#a855f7]">
                  <Network className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-[10px] font-mono font-bold text-zinc-400 uppercase tracking-wider group-hover/row:text-zinc-200">
                    Overriding Income
                  </p>
                  <p className="text-sm font-black font-mono text-white mt-0.5">
                    {fmt(overriding)} <span className="text-xs text-[#eaff00]">$</span>
                  </p>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-zinc-500 group-hover/row:text-[#eaff00] group-hover/row:translate-x-1 transition-all" />
            </Link>

            {/* 3. Team Turnover Income */}
            <Link
              to="/user/transaction/self_team_turnover_transaction"
              className="p-3.5 rounded-2xl bg-[#06020c]/90 border border-purple-500/20 hover:border-[#eaff00]/60 transition-all flex items-center justify-between group/row"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-xl bg-purple-500/15 border border-purple-500/30 flex items-center justify-center text-[#d946ef]">
                  <RefreshCw className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-[10px] font-mono font-bold text-zinc-400 uppercase tracking-wider group-hover/row:text-zinc-200">
                    Team Turnover Income
                  </p>
                  <p className="text-sm font-black font-mono text-white mt-0.5">
                    {fmt(selfTeamTurnoverIncome)} <span className="text-xs text-[#eaff00]">$</span>
                  </p>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-zinc-500 group-hover/row:text-[#eaff00] group-hover/row:translate-x-1 transition-all" />
            </Link>
          </div>
        </div>

        {/* SECTOR B: LEADERSHIP & ACHIEVER POOLS */}
        <div className="relative rounded-3xl bg-[#090414]/90 backdrop-blur-2xl border border-purple-500/25 p-5 sm:p-6 shadow-[0_15px_40px_rgba(0,0,0,0.8)] flex flex-col justify-between overflow-hidden group">
          <div className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#eaff00] to-transparent" />
          
          <div className="flex items-center justify-between pb-3 mb-4 border-b border-purple-500/20">
            <div className="flex items-center gap-2">
              <div className="p-1.5 rounded-lg bg-[#eaff00]/15 text-[#eaff00]">
                <Crown className="w-4 h-4" />
              </div>
              <h3 className="text-xs font-black font-mono uppercase tracking-wider text-white">
                Leadership Pools
              </h3>
            </div>
            <span className="text-[9px] font-mono font-bold px-2 py-0.5 rounded bg-[#eaff00]/15 text-[#eaff00] border border-[#eaff00]/30">
              HIGH-TIER
            </span>
          </div>

          {/* 3 Interconnected Stream Rows */}
          <div className="flex flex-col gap-3">
            {/* 1. Achiever Income (in MW) */}
            <Link
              to="/user/transaction/achiever_transaction"
              className="p-3.5 rounded-2xl bg-[#06020c]/90 border border-purple-500/20 hover:border-[#eaff00]/60 transition-all flex items-center justify-between group/row"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-xl bg-[#eaff00]/15 border border-[#eaff00]/30 flex items-center justify-center text-[#eaff00]">
                  <Trophy className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-[10px] font-mono font-bold text-zinc-400 uppercase tracking-wider group-hover/row:text-zinc-200">
                    Achiever Income
                  </p>
                  <p className="text-sm font-black font-mono text-[#eaff00] mt-0.5">
                    {fmt(achieverIncome)} <span className="text-xs text-white">MW</span>
                  </p>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-zinc-500 group-hover/row:text-[#eaff00] group-hover/row:translate-x-1 transition-all" />
            </Link>

            {/* 2. Achiever Slot */}
            <Link
              to="/user/transaction/achiever_transaction"
              className="p-3.5 rounded-2xl bg-[#06020c]/90 border border-purple-500/20 hover:border-[#eaff00]/60 transition-all flex items-center justify-between group/row"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-xl bg-purple-500/15 border border-purple-500/30 flex items-center justify-center text-[#c084fc]">
                  <Award className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-[10px] font-mono font-bold text-zinc-400 uppercase tracking-wider group-hover/row:text-zinc-200">
                    Achiever Slot
                  </p>
                  <p className="text-sm font-black font-mono text-white mt-0.5">
                    {fmt(achieverslot)} <span className="text-xs text-[#eaff00]">$</span>
                  </p>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-zinc-500 group-hover/row:text-[#eaff00] group-hover/row:translate-x-1 transition-all" />
            </Link>

            {/* 3. GTO Income */}
            <Link
              to="/user/transaction/gto_transaction"
              className="p-3.5 rounded-2xl bg-[#06020c]/90 border border-purple-500/20 hover:border-[#eaff00]/60 transition-all flex items-center justify-between group/row"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-xl bg-purple-500/15 border border-purple-500/30 flex items-center justify-center text-[#a855f7]">
                  <Activity className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-[10px] font-mono font-bold text-zinc-400 uppercase tracking-wider group-hover/row:text-zinc-200">
                    GTO Income
                  </p>
                  <p className="text-sm font-black font-mono text-white mt-0.5">
                    {fmt(gtoIncome)} <span className="text-xs text-[#eaff00]">$</span>
                  </p>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-zinc-500 group-hover/row:text-[#eaff00] group-hover/row:translate-x-1 transition-all" />
            </Link>
          </div>
        </div>

        {/* SECTOR C: DIFFERENTIAL & RESERVE BONANZAS */}
        <div className="relative rounded-3xl bg-[#090414]/90 backdrop-blur-2xl border border-purple-500/25 p-5 sm:p-6 shadow-[0_15px_40px_rgba(0,0,0,0.8)] flex flex-col justify-between overflow-hidden group">
          <div className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#d946ef] to-transparent" />
          
          <div className="flex items-center justify-between pb-3 mb-4 border-b border-purple-500/20">
            <div className="flex items-center gap-2">
              <div className="p-1.5 rounded-lg bg-fuchsia-500/20 text-[#d946ef]">
                <Gift className="w-4 h-4" />
              </div>
              <h3 className="text-xs font-black font-mono uppercase tracking-wider text-white">
                Reserve Bonanzas
              </h3>
            </div>
            <span className="text-[9px] font-mono font-bold px-2 py-0.5 rounded bg-fuchsia-500/15 text-fuchsia-300 border border-fuchsia-500/30">
              RESERVES
            </span>
          </div>

          {/* 3 Interconnected Stream Rows */}
          <div className="flex flex-col gap-3">
            {/* 1. Difference Referral */}
            <Link
              to="/user/differencereferral_transaction"
              className="p-3.5 rounded-2xl bg-[#06020c]/90 border border-purple-500/20 hover:border-[#eaff00]/60 transition-all flex items-center justify-between group/row"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-xl bg-purple-500/15 border border-purple-500/30 flex items-center justify-center text-[#c084fc]">
                  <Gift className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-[10px] font-mono font-bold text-zinc-400 uppercase tracking-wider group-hover/row:text-zinc-200">
                    Difference Referral
                  </p>
                  <p className="text-sm font-black font-mono text-white mt-0.5">
                    {fmt(differencereferral)} <span className="text-xs text-[#eaff00]">$</span>
                  </p>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-zinc-500 group-hover/row:text-[#eaff00] group-hover/row:translate-x-1 transition-all" />
            </Link>

            {/* 2. Difference Overriding */}
            <Link
              to="/user/differenceoverriding_transaction"
              className="p-3.5 rounded-2xl bg-[#06020c]/90 border border-purple-500/20 hover:border-[#eaff00]/60 transition-all flex items-center justify-between group/row"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-xl bg-purple-500/15 border border-purple-500/30 flex items-center justify-center text-[#d946ef]">
                  <Gift className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-[10px] font-mono font-bold text-zinc-400 uppercase tracking-wider group-hover/row:text-zinc-200">
                    Difference Overriding
                  </p>
                  <p className="text-sm font-black font-mono text-white mt-0.5">
                    {fmt(differenceoverriding)} <span className="text-xs text-[#eaff00]">$</span>
                  </p>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-zinc-500 group-hover/row:text-[#eaff00] group-hover/row:translate-x-1 transition-all" />
            </Link>

            {/* 3. Reward Income */}
            <Link
              to="/user/transaction/reward_transaction"
              className="p-3.5 rounded-2xl bg-[#06020c]/90 border border-purple-500/20 hover:border-[#eaff00]/60 transition-all flex items-center justify-between group/row"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-xl bg-[#eaff00]/15 border border-[#eaff00]/30 flex items-center justify-center text-[#eaff00]">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-[10px] font-mono font-bold text-zinc-400 uppercase tracking-wider group-hover/row:text-zinc-200">
                    Reward Income
                  </p>
                  <p className="text-sm font-black font-mono text-white mt-0.5">
                    {fmt(rewardIncome)} <span className="text-xs text-[#eaff00]">$</span>
                  </p>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-zinc-500 group-hover/row:text-[#eaff00] group-hover/row:translate-x-1 transition-all" />
            </Link>
          </div>
        </div>

      </div>

    </div>
  );
};

export default StatsGrid;

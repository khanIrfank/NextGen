import {
  TrendingUp,
  DollarSign,
  Users,
  BarChart3,
  Banknote,
  UserCheck,
  Gift,
  Scale,
  ChevronRight,
  Sparkles,
  Wifi,
  Activity,
  ArrowUpRight,
  ShieldCheck,
  Zap,
} from "lucide-react";
import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getMyProfile, clearErrors, clearMessage } from "../../redux/userSlice";
import { getTreeData } from "../../redux/referralSlice";
import { calculateTotalEarnings } from "../../utils/dashboardUtils";
import { motion } from "framer-motion";

export default function IncomeDetails() {
  const dispatch = useDispatch();
  const {
    myprofile: singleuser,
    loading,
    error,
    message,
  } = useSelector((state) => state.users);
  const { auth } = useSelector((state) => state.auth);
  const { treeData } = useSelector((state) => state.referralTree);

  useEffect(() => {
    dispatch(getMyProfile());
    const code =
      auth?.refferal_code ||
      auth?.referral_code ||
      singleuser?.refferal_code ||
      singleuser?.referral_code ||
      auth?.username;
    if (code) {
      dispatch(getTreeData(code));
    }
    if (error) {
      const errorInterval = setInterval(() => dispatch(clearErrors()), 3000);
      return () => clearInterval(errorInterval);
    }
    if (message) {
      const messageInterval = setInterval(() => dispatch(clearMessage()), 3000);
      return () => clearInterval(messageInterval);
    }
  }, [dispatch, auth?.refferal_code, error, message]);

  function analyzeTeamData(treeData) {
    let totalMembers = 0;
    let activeMembers = 0;
    let totalActivePlanAmount = 0;
    let totalInvestmentPlanAmount = 0;
    let queue = Array.isArray(treeData) ? [...treeData] : [treeData];

    while (queue.length > 0) {
      let node = queue.shift();
      if (!node) continue;
      totalMembers++;
      if (node.is_active === "active") {
        activeMembers++;
        totalActivePlanAmount += node.active_plan || 0;
        totalInvestmentPlanAmount += node.investment_plan || 0;
      }
      if (node.referrals && node.referrals.length > 0) {
        queue.push(...node.referrals);
      }
    }
    return {
      totalMembers,
      activeMembers,
      totalActivePlanAmount,
      totalInvestmentPlanAmount,
    };
  }

  const {
    totalMembers,
    activeMembers,
    totalActivePlanAmount,
    totalInvestmentPlanAmount,
  } = analyzeTeamData(treeData);

  const earning = calculateTotalEarnings(singleuser);
  const limit = (singleuser?.limit_plan || 0) * 3;
  const available = Math.max(0, limit - earning);
  const usagePercent =
    limit > 0 ? Math.min(((earning / limit) * 100).toFixed(1), 100) : 0;

  const mainCard = {
    name: "Total Earning",
    value: earning || 0,
    isCurrency: true,
    icon: DollarSign,
    sub: "All revenue streams combined",
  };

  const incomeCards = [
    {
      name: "Roi Income",
      value: singleuser?.roi_income || 0,
      isCurrency: true,
      icon: BarChart3,
      accent: "cyan",
      prefix: "$",
    },
    {
      name: "Overriding Income",
      value: singleuser?.overriding_income || 0,
      isCurrency: true,
      icon: ArrowUpRight,
      accent: "purple",
      prefix: "$",
    },
    {
      name: "Referral Income",
      value: singleuser?.direct_income || 0,
      isCurrency: true,
      icon: TrendingUp,
      accent: "gold",
      prefix: "$",
    },
    {
      name: "Achiever Income",
      value: singleuser?.achiever_income || 0,
      isCurrency: true,
      icon: Banknote,
      accent: "emerald",
      prefix: "mw",
    },
    {
      name: "Activity Rewards",
      value: singleuser?.reward || 0,
      isCurrency: true,
      icon: Gift,
      accent: "gold",
      prefix: "$",
    },
    {
      name: "Self Team Turnover Income",
      value: singleuser?.self_team_turnover_income || 0,
      isCurrency: true,
      icon: Banknote,
      accent: "cyan",
      prefix: "$",
    },
    {
      name: "Gto Income",
      value: singleuser?.gto_income || 0,
      isCurrency: true,
      icon: Banknote,
      accent: "purple",
      prefix: "$",
    },
  ];

  const teamStats = [
    {
      name: "Total Members",
      value: totalMembers || 0,
      isCurrency: false,
      icon: Users,
    },
    {
      name: "Active Members",
      value: activeMembers || 0,
      isCurrency: false,
      icon: UserCheck,
      green: true,
    },
    {
      name: "Team Business",
      value: (totalActivePlanAmount + totalInvestmentPlanAmount) || 0,
      isCurrency: true,
      icon: Sparkles,
      gold: true,
      prefix: "$",
    },
  ];

  const formatCurrency = (val) =>
    `${Number(val).toLocaleString(undefined, { minimumFractionDigits: 2 })} `;

  const StatCard = ({ card }) => {
    const isGold = card.accent === "gold";
    const isCyan = card.accent === "cyan";
    const isEmerald = card.accent === "emerald";

    const accentBorder = isGold
      ? "hover:border-[#eaff00]/60"
      : isCyan
      ? "hover:border-[#00f2fe]/60"
      : isEmerald
      ? "hover:border-emerald-400/60"
      : "hover:border-purple-400/60";

    const topGradient = isGold
      ? "via-[#eaff00]"
      : isCyan
      ? "via-[#00f2fe]"
      : isEmerald
      ? "via-emerald-400"
      : "via-purple-500";

    const textColor = isGold
      ? "text-[#eaff00] drop-shadow-[0_0_10px_rgba(234,255,0,0.4)]"
      : isCyan
      ? "text-[#00f2fe] drop-shadow-[0_0_10px_rgba(0,242,254,0.4)]"
      : isEmerald
      ? "text-emerald-300 drop-shadow-[0_0_10px_rgba(52,211,153,0.4)]"
      : "text-white drop-shadow-[0_0_10px_rgba(255,255,255,0.3)]";

    const Icon = card.icon;

    return (
      <div
        className={`group relative rounded-3xl bg-gradient-to-b from-[#12072e]/90 via-[#0c051e]/90 to-[#070312]/90 border border-purple-500/25 p-5 sm:p-6 backdrop-blur-2xl shadow-[0_15px_30px_rgba(0,0,0,0.6)] overflow-hidden transition-all duration-300 ${accentBorder} hover:-translate-y-1`}
      >
        <div
          className={`absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent ${topGradient} to-transparent opacity-75 group-hover:opacity-100 transition-opacity`}
        />
        <div className="flex items-center justify-between mb-4">
          <div className="w-10 h-10 rounded-2xl bg-purple-500/15 border border-purple-500/30 flex items-center justify-center text-[#00f2fe] group-hover:scale-105 transition-transform">
            <Icon size={18} />
          </div>
          <span className="text-[10px] font-mono font-bold uppercase tracking-[2px] text-zinc-400">
            {card.name}
          </span>
        </div>
        <p className={`font-mono text-2xl sm:text-3xl font-black tracking-tight ${textColor}`}>
          {card.isCurrency ? formatCurrency(card.value) : card.value}{" "}
          <span className="text-xs font-normal text-zinc-400 uppercase tracking-widest">
            {card.prefix || ""}
          </span>
        </p>
        <div className="pointer-events-none absolute -bottom-6 -right-6 w-20 h-20 rounded-full bg-purple-500/10 blur-2xl group-hover:bg-[#00f2fe]/10 transition-colors" />
      </div>
    );
  };

  const limitRingCirc = 2 * Math.PI * 52;
  const limitRingOffset = limitRingCirc - (Number(usagePercent) / 100) * limitRingCirc;

  return (
    <div className="min-h-screen bg-[#06020e] text-zinc-100 p-4 sm:p-6 lg:p-8 font-body relative overflow-hidden">
      {/* Background Holographic Atmosphere */}
      <div className="pointer-events-none absolute -top-24 left-1/4 w-[650px] h-[350px] bg-purple-600/15 blur-[140px] rounded-full -z-10" />
      <div className="pointer-events-none absolute top-48 -right-24 w-[550px] h-[400px] bg-cyan-500/12 blur-[150px] rounded-full -z-10" />
      <div className="pointer-events-none absolute bottom-10 left-10 w-[500px] h-[300px] bg-yellow-500/10 blur-[140px] rounded-full -z-10" />

      <div className="max-w-7xl mx-auto space-y-7 relative z-10">

        {/* ── Open Editorial Header ── */}
        <header className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-5 border-b border-purple-500/25">
          <div className="flex items-center gap-4">
            <div className="relative w-12 h-12 rounded-2xl bg-gradient-to-br from-cyan-500/20 via-purple-500/15 to-[#070312] border border-cyan-400/40 flex items-center justify-center shrink-0 text-[#00f2fe] shadow-[0_0_20px_rgba(0,242,254,0.25)]">
              <span className="font-heading text-xl font-black text-[#00f2fe]">$</span>
            </div>
            <div>
              <p className="text-[10px] font-mono font-bold uppercase tracking-[3px] text-[#00f2fe] m-0">
                NextGen &bull; Income Analytics
              </p>
              <h1 className="font-heading text-2xl sm:text-3xl font-black text-white tracking-tight m-0 mt-0.5">
                Income <span className="text-[#eaff00]">Details</span>
              </h1>
              <p className="text-zinc-400 text-xs font-mono mt-0.5 m-0">
                Real-time performance across 9 revenue streams
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 flex-wrap">
            <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#00f2fe]/10 border border-[#00f2fe]/30">
              <span className="w-1.5 h-1.5 rounded-full bg-[#00f2fe] animate-pulse" />
              <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#00f2fe]">
                Live Ledger
              </span>
            </div>
            <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#eaff00]/10 border border-[#eaff00]/30">
              <span className="w-1.5 h-1.5 rounded-full bg-[#eaff00] animate-pulse" />
              <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#eaff00]">
                Operational
              </span>
            </div>
          </div>
        </header>

        {/* Loading */}
        {loading ? (
          <div className="h-[50vh] flex items-center justify-center">
            <div className="w-12 h-12 border-2 border-purple-500/30 border-t-[#00f2fe] rounded-full animate-spin shadow-[0_0_20px_rgba(0,242,254,0.4)]" />
          </div>
        ) : (
          <div className="space-y-7">
            {/* ── TOP HERO: CIRCULAR 3X LIMIT GAUGE + TOTAL EARNING + TEAM TELEMETRY ── */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              {/* Left (7 cols): Total Earning + Circular 3X Limit Gauge */}
              <div className="lg:col-span-7 relative rounded-3xl bg-gradient-to-br from-[#160736]/95 via-[#0c051e]/95 to-[#06020e]/95 border border-[#eaff00]/35 p-6 sm:p-7 overflow-hidden flex flex-col sm:flex-row items-center justify-between gap-6">
                <div className="absolute inset-x-0 top-0 h-[2.5px] bg-gradient-to-r from-[#00f2fe] via-[#a855f7] to-[#eaff00]" />
                <div className="space-y-3 flex-1 min-w-0">
                  <div className="flex items-center gap-2.5">
                    <div className="w-10 h-10 rounded-xl bg-[#eaff00]/15 border border-[#eaff00]/35 flex items-center justify-center text-[#eaff00]">
                      <DollarSign size={20} />
                    </div>
                    <div>
                      <p className="text-[10px] font-mono font-bold uppercase tracking-[2px] text-zinc-400 m-0">
                        Total Earning
                      </p>
                      <p className="text-xs font-mono text-zinc-500 m-0">{mainCard.sub}</p>
                    </div>
                  </div>

                  <p className="font-mono text-4xl sm:text-5xl font-black text-[#eaff00] tracking-tight drop-shadow-[0_0_15px_rgba(234,255,0,0.4)] m-0">
                    {formatCurrency(mainCard.value)}
                  </p>

                  <p className="text-[11px] font-mono text-zinc-400 leading-relaxed m-0">
                    You have consumed <span className="text-[#eaff00] font-bold">{usagePercent}%</span> of
                    your 3× limit. Reach 100% to trigger renewal requirements.
                  </p>
                </div>

                {/* Circular 3X Limit Gauge */}
                <div className="relative w-32 h-32 shrink-0 flex items-center justify-center">
                  <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120">
                    <circle cx="60" cy="60" r="52" fill="none" stroke="rgba(168,85,247,0.18)" strokeWidth="8" />
                    <circle
                      cx="60"
                      cy="60"
                      r="52"
                      fill="none"
                      stroke="url(#incomeLimitGrad)"
                      strokeWidth="8"
                      strokeLinecap="round"
                      strokeDasharray={limitRingCirc}
                      strokeDashoffset={limitRingOffset}
                      className="transition-all duration-700"
                    />
                    <defs>
                      <linearGradient id="incomeLimitGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#00f2fe" />
                        <stop offset="100%" stopColor="#eaff00" />
                      </linearGradient>
                    </defs>
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                    <span className="font-mono font-black text-[#eaff00] text-xl leading-none">{usagePercent}%</span>
                    <span className="text-[8px] font-mono uppercase tracking-widest text-zinc-400 mt-1">Plan Limit Usage</span>
                  </div>
                </div>
              </div>

              {/* Right (5 cols): Team Summary + Network Status */}
              <div className="lg:col-span-5 rounded-3xl bg-gradient-to-b from-[#12072e]/90 via-[#0c051e]/90 to-[#06020e]/95 border border-purple-500/30 p-6 flex flex-col justify-between gap-4 relative overflow-hidden">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Activity size={16} className="text-[#00f2fe]" />
                    <h3 className="font-mono text-xs font-black uppercase tracking-[3px] text-[#00f2fe] m-0">
                      Team Summary
                    </h3>
                  </div>
                  <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30">
                    <Wifi size={12} className="text-emerald-400" />
                    <span className="text-[9px] font-mono font-bold text-emerald-300 uppercase tracking-widest">
                      Network Status: Operational
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  {teamStats.map((item, idx) => {
                    const Icon = item.icon;
                    return (
                      <div key={idx} className="p-3.5 rounded-2xl bg-[#05010d]/90 border border-purple-500/25 flex flex-col justify-between gap-2">
                        <Icon size={15} className="text-[#00f2fe]" />
                        <div>
                          <span className="text-[9px] font-mono uppercase tracking-wider text-zinc-400 block">
                            {item.name}
                          </span>
                          <span
                            className={`font-mono text-base sm:text-lg font-black block mt-0.5 ${
                              item.green ? "text-emerald-400" : item.gold ? "text-[#eaff00]" : "text-white"
                            }`}
                          >
                            {item.isCurrency ? formatCurrency(item.value) : item.value} {item.prefix || ""}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* ── 8 INCOME STREAM SIGNAL STRIPS (HORIZONTAL RAIL MATRIX) ── */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {incomeCards.map((card, i) => {
                const Icon = card.icon;
                const isGold = card.accent === "gold";
                const isCyan = card.accent === "cyan";
                const isEmerald = card.accent === "emerald";
                const accentHex = isGold ? "#eaff00" : isCyan ? "#00f2fe" : isEmerald ? "#34d399" : "#a855f7";

                return (
                  <div
                    key={i}
                    className="group relative flex items-center justify-between p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-[#11062b]/90 via-[#0a041a]/95 to-[#06020e]/95 border border-purple-500/25 hover:border-[#00f2fe]/55 transition-all overflow-hidden"
                  >
                    <div
                      className="pointer-events-none absolute left-0 top-3 bottom-3 w-[3px] rounded-r-full"
                      style={{ backgroundColor: accentHex }}
                    />
                    <div className="flex items-center gap-3.5 pl-2 min-w-0">
                      <div
                        className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border"
                        style={{
                          borderColor: `color-mix(in srgb, ${accentHex} 40%, transparent)`,
                          background: `color-mix(in srgb, ${accentHex} 12%, transparent)`,
                          color: accentHex,
                        }}
                      >
                        <Icon size={18} />
                      </div>
                      <span className="text-xs font-mono font-bold uppercase tracking-wider text-zinc-300 truncate">
                        {card.name}
                      </span>
                    </div>

                    <div className="text-right shrink-0 pl-3">
                      <span className="font-mono text-xl sm:text-2xl font-black text-white">
                        {card.isCurrency ? formatCurrency(card.value) : card.value}
                      </span>
                      <span className="ml-1 text-xs font-mono uppercase tracking-widest" style={{ color: accentHex }}>
                        {card.prefix || ""}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

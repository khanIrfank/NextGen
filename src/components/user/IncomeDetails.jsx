import {
  DollarSign,
  CreditCard,
  Users,
  Gift,
  Zap,
  Activity,
  ChevronRight,
  TrendingUp,
  BarChart3,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";

const IncomeDetails = ({
  totalBusiness,
  totalWithdrawals,
  totalDeposits,
  totalTeamCount,
  user,
  totalEarning,
}) => {
  const navigate = useNavigate();

  const handleTeamClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      navigate("/user/refferral-tree");
    } catch (error) {
      console.error("Navigation error:", error);
    }
  };

  const handleCardClick = (link, title) => {
    if (!link) {
      console.error(`No link defined for ${title}`);
      return;
    }
    try {
      navigate(link);
    } catch (error) {
      console.error(`Navigation failed for ${link}:`, error);
    }
  };

  const displayTotalBusiness =
    totalBusiness ??
    user?.business ??
    user?.team_business ??
    0;

  const displayTotalTeam =
    totalTeamCount ??
    user?.total_team ??
    0;

  const cardData = [
    {
      title: "Total Business",
      amount: Number(displayTotalBusiness).toLocaleString("en-IN", {
        maximumFractionDigits: 2,
      }),
      icon: DollarSign,
      link: "/user/income",
      color: "#a855f7",
      glowBg: "rgba(168, 85, 247, 0.15)",
      tag: "GLOBAL",
    },
    {
      title: "Activity Reward",
      amount: Number(user?.reward || 0).toLocaleString("en-IN", {
        maximumFractionDigits: 2,
      }),
      icon: Gift,
      link: "/user/transaction/reward_transaction",
      color: "#eaff00",
      glowBg: "rgba(234, 255, 0, 0.15)",
      tag: "PERKS",
    },
    {
      title: "Total Withdrawal",
      amount: Number(totalWithdrawals || 0).toLocaleString("en-IN", {
        maximumFractionDigits: 2,
      }),
      icon: Zap,
      link: "/user/withdrawal",
      color: "#d946ef",
      glowBg: "rgba(217, 70, 239, 0.15)",
      tag: "PAYOUTS",
    },
    {
      title: "Total Deposit",
      amount: Number(totalDeposits || 0).toLocaleString("en-IN", {
        maximumFractionDigits: 2,
      }),
      icon: CreditCard,
      link: "/user/deposit-history",
      color: "#eaff00",
      glowBg: "rgba(234, 255, 0, 0.15)",
      tag: "FUNDED",
    },
    {
      title: "Total Team",
      amount: Number(displayTotalTeam).toLocaleString("en-IN", {
        maximumFractionDigits: 2,
      }),
      icon: Users,
      link: "/user/refferral-tree",
      color: "#c084fc",
      glowBg: "rgba(192, 132, 252, 0.15)",
      onClick: handleTeamClick,
      tag: "NETWORK",
    },
    {
      title: "Total Income",
      amount: Number(totalEarning || 0).toLocaleString("en-IN", {
        maximumFractionDigits: 2,
      }),
      icon: Activity,
      link: "/user/income",
      color: "#f5ff66",
      glowBg: "rgba(245, 255, 102, 0.15)",
      tag: "NET REVENUE",
    },
  ];

  const primaryMetric = cardData[0];
  const secondaryMetrics = cardData.slice(1);
  const PrimaryIcon = primaryMetric.icon;

  return (
    <div className="w-full h-full flex flex-col justify-between bg-gradient-to-br from-[#120729]/95 via-[#0b0518]/95 to-[#06020e]/95 rounded-2xl md:rounded-3xl border border-purple-500/30 p-5 sm:p-6 shadow-[0_15px_45px_rgba(0,0,0,0.8)] overflow-hidden backdrop-blur-2xl relative group">
      {/* Laser Top Line */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[2.5px] bg-gradient-to-r from-[#00f2fe] via-[#a855f7] to-[#eaff00]" />
      <span className="pointer-events-none absolute top-2.5 left-2.5 w-2 h-2 border-t-2 border-l-2 border-[#00f2fe]/80" />
      <span className="pointer-events-none absolute bottom-2.5 right-2.5 w-2 h-2 border-b-2 border-r-2 border-[#eaff00]/80" />

      {/* Header Section */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-[#00f2fe]/15 border border-[#00f2fe]/35 flex items-center justify-center text-[#00f2fe] shadow-[0_0_14px_rgba(0,242,254,0.28)]">
            <BarChart3 className="w-4 h-4" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#00f2fe] shadow-[0_0_8px_#00f2fe] animate-pulse" />
              <h3 className="text-xs sm:text-sm font-extrabold tracking-wider uppercase text-white m-0">
                Performance Analytics
              </h3>
            </div>
            <p className="text-[10px] text-zinc-400 font-mono tracking-widest uppercase mt-0.5">
              Relative distribution of active metrics
            </p>
          </div>
        </div>

        <span className="px-3 py-1 rounded-full text-[10px] font-mono font-bold bg-[#eaff00]/15 text-[#eaff00] border border-[#eaff00]/30 tracking-wider uppercase">
          Live Telemetry
        </span>
      </div>

      {/* Spotlight Primary Metric + Spectrum Equalizer Split */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-3.5 mb-4">
        {/* Featured Primary Metric Pod (Total Business) */}
        <div
          onClick={() => handleCardClick(primaryMetric.link, primaryMetric.title)}
          className="md:col-span-7 group/spot relative flex items-center justify-between p-4 rounded-2xl bg-[#05020a]/95 border border-purple-500/35 hover:border-[#00f2fe]/70 transition-all cursor-pointer overflow-hidden shadow-inner"
        >
          <div className="pointer-events-none absolute left-0 top-2.5 bottom-2.5 w-[3.5px] rounded-r-full bg-gradient-to-b from-[#00f2fe] via-[#a855f7] to-[#eaff00]" />
          <div className="flex items-center gap-3.5 min-w-0 pl-2">
            <div
              className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 border group-hover/spot:scale-105 transition-transform"
              style={{
                borderColor: `color-mix(in srgb, ${primaryMetric.color} 45%, transparent)`,
                background: primaryMetric.glowBg,
              }}
            >
              <PrimaryIcon className="w-6 h-6" style={{ color: primaryMetric.color }} />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-zinc-400">
                  {primaryMetric.title}
                </span>
                <span className="text-[8px] font-mono font-bold px-1.5 py-0.5 rounded bg-purple-500/20 text-[#00f2fe] border border-[#00f2fe]/30">
                  {primaryMetric.tag}
                </span>
              </div>
              <h4 className="text-2xl sm:text-3xl font-black font-mono text-white group-hover/spot:text-[#eaff00] transition-colors tracking-tight truncate mt-0.5">
                {primaryMetric.amount}
              </h4>
            </div>
          </div>

          <div className="w-8 h-8 rounded-xl bg-white/[0.04] border border-purple-500/25 flex items-center justify-center text-zinc-400 group-hover/spot:text-[#00f2fe] group-hover/spot:border-[#00f2fe]/50 transition-all shrink-0">
            <ChevronRight className="w-4 h-4 group-hover/spot:translate-x-0.5 transition-transform" />
          </div>
        </div>

        {/* Vertical Channel Spectrum Analyzer */}
        <div className="md:col-span-5 flex flex-col justify-between p-3.5 rounded-2xl bg-[#05020a]/90 border border-purple-500/25">
          <div className="flex items-center justify-between text-[9px] font-mono font-bold uppercase tracking-widest text-zinc-400 mb-2">
            <span>CHANNEL SPECTRUM</span>
            <span className="text-[#00f2fe]">6 ACTIVE</span>
          </div>
          <div className="flex items-end gap-1.5 h-10">
            {cardData.map((card, idx) => {
              const parseValue = (val) => {
                if (!val) return 1;
                const str = String(val).replace(/,/g, "").trim().toUpperCase();
                let multiplier = 1;
                if (str.endsWith("B")) multiplier = 1e9;
                else if (str.endsWith("M")) multiplier = 1e6;
                else if (str.endsWith("K")) multiplier = 1e3;
                const num = parseFloat(str.replace(/[^0-9.-]+/g, ""));
                return isNaN(num) ? 1 : num * multiplier;
              };
              const rawAmount = parseValue(card.amount);
              const totalAmount = cardData.reduce((acc, curr) => acc + parseValue(curr.amount), 0) || 1;
              const heightPct = Math.max(Math.min((rawAmount / totalAmount) * 100, 100), 18);

              return (
                <div
                  key={idx}
                  onClick={(e) => {
                    if (card.onClick) card.onClick(e);
                    else handleCardClick(card.link, card.title);
                  }}
                  title={`${card.title}: ${card.amount || "0"}`}
                  className="flex-1 h-full flex items-end bg-white/[0.03] rounded-md p-0.5 cursor-pointer group/bar"
                >
                  <div
                    className="w-full rounded-sm transition-all duration-500 group-hover/bar:opacity-85"
                    style={{
                      height: `${heightPct}%`,
                      backgroundColor: card.color,
                      boxShadow: `0 0 8px ${card.color}`,
                    }}
                  />
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* 5 Secondary Signal Rail Tiles (2-column asymmetric strip, not 3x2 grid) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 flex-1">
        {secondaryMetrics.map((card, idx) => {
          const Icon = card.icon;
          const isLastOdd = idx === secondaryMetrics.length - 1;
          return (
            <div
              key={idx}
              onClick={(e) => {
                if (card.onClick) {
                  card.onClick(e);
                } else {
                  handleCardClick(card.link, card.title);
                }
              }}
              className={`group/tile relative flex items-center justify-between px-3.5 py-3 rounded-xl bg-[#07030f]/90 hover:bg-[#14072b]/95 border border-purple-500/20 hover:border-[#eaff00]/55 transition-all duration-300 cursor-pointer overflow-hidden ${
                isLastOdd ? "sm:col-span-2" : ""
              }`}
            >
              <div
                className="pointer-events-none absolute left-0 top-2 bottom-2 w-[2.5px] rounded-r-full opacity-75 group-hover/tile:opacity-100 transition-opacity"
                style={{ backgroundColor: card.color }}
              />

              <div className="flex items-center gap-3 min-w-0 flex-1 pl-1.5">
                <div
                  className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0 border transition-transform duration-300 group-hover/tile:scale-110"
                  style={{
                    borderColor: `color-mix(in srgb, ${card.color} 35%, transparent)`,
                    background: card.glowBg,
                  }}
                >
                  <Icon className="w-4 h-4" style={{ color: card.color }} />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider group-hover/tile:text-zinc-200 transition-colors truncate">
                      {card.title}
                    </span>
                    <span className="text-[8px] font-mono text-zinc-500 hidden xl:inline">
                      [{card.tag}]
                    </span>
                  </div>
                  <h4 className="text-sm sm:text-base font-black font-mono text-white tracking-tight group-hover/tile:text-[#eaff00] transition-colors truncate">
                    {card.amount}
                  </h4>
                </div>
              </div>

              <div className="w-7 h-7 rounded-lg bg-white/[0.03] border border-white/5 flex items-center justify-center text-zinc-500 group-hover/tile:text-[#eaff00] group-hover/tile:border-[#eaff00]/40 transition-all shrink-0 ml-2">
                <ChevronRight className="w-4 h-4 transition-transform group-hover/tile:translate-x-0.5" />
              </div>
            </div>
          );
        })}
      </div>

      {/* Synchronized Telemetry Footer Status */}
      <div className="mt-3.5 pt-3 border-t border-purple-500/15 flex flex-wrap items-center justify-between gap-2 text-[10px] font-mono font-bold text-zinc-400">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#eaff00] shadow-[0_0_8px_#eaff00] animate-pulse" />
          <span className="text-zinc-300">TELEMETRY ENGINE: SYNCHRONIZED</span>
        </div>
        <span className="text-[#eaff00] tracking-widest uppercase">6 CHANNELS ONLINE</span>
      </div>
    </div>
  );
};

export default IncomeDetails;

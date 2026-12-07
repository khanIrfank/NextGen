import React, { useState, useEffect, useMemo } from "react";
import {
  Trophy,
  Lock,
  CheckCircle,
  Clock,
  Gift,
  Star,
  Zap,
  TrendingUp,
  Shield,
  Sparkles,
  Flame,
  Info,
} from "lucide-react";
import {
  fetchUserRewards,
  fetchUserBusiness,
  claimReward,
  updateRewardStatus,
} from "../../redux/rewardSlice";
import { getMyProfile, selectMyProfile } from "../../redux/userSlice";
import { selectUser } from "../../redux/authSlice";
import { useSelector, useDispatch } from "react-redux";

// ─────────────────────────────────────────────────────────
// FORMATTING HELPERS
// ─────────────────────────────────────────────────────────
const fmt = (n) => (Number(n) || 0).toLocaleString();

const getLegState = (leg) => {
  const required = leg.required || 1;
  const total = leg.totalBusiness || 0;
  const rawPct = (total / required) * 100;
  if (!leg.achieved) return "progress";
  if (rawPct >= 150) return "exceeded";
  return "met";
};

// ─────────────────────────────────────────────────────────
// COUNTDOWN TIMER
// ─────────────────────────────────────────────────────────
const CountdownTimer = ({ endDate }) => {
  const [tl, setTl] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const calc = () => {
      const d = new Date(endDate) - new Date();
      return d > 0
        ? {
          days: Math.floor(d / 86400000),
          hours: Math.floor((d / 3600000) % 24),
          minutes: Math.floor((d / 60000) % 60),
          seconds: Math.floor((d / 1000) % 60),
        }
        : { days: 0, hours: 0, minutes: 0, seconds: 0 };
    };
    setTl(calc());
    const id = setInterval(() => setTl(calc()), 1000);
    return () => clearInterval(id);
  }, [endDate]);

  return (
    <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono font-bold bg-[#05020d]/90 border border-[#00f2fe]/40 text-[#00f2fe] shadow-[0_0_15px_rgba(0,242,254,0.2)]">
      <Clock size={13} className="animate-pulse" />
      <span>
        {tl.days}d {tl.hours}h {tl.minutes}m {tl.seconds}s
      </span>
    </div>
  );
};

// ─────────────────────────────────────────────────────────
// SUCCESS MODAL
// ─────────────────────────────────────────────────────────
const SuccessModal = ({ isOpen, onClose, rewardAmount }) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
      <div className="relative rounded-3xl p-6 sm:p-8 w-full max-w-sm overflow-hidden bg-gradient-to-b from-[#160838] to-[#070312] border border-purple-500/40 shadow-[0_25px_60px_rgba(0,0,0,0.9)]">
        <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-[#00f2fe] via-[#eaff00] to-transparent" />
        <div className="flex flex-col items-center text-center relative z-10">
          <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl flex items-center justify-center mb-4 bg-purple-500/20 border border-purple-500/40 text-[#eaff00] shadow-[0_0_20px_rgba(234,255,0,0.3)]">
            <Trophy size={36} />
          </div>
          <h3 className="text-xl font-black font-heading text-white mb-2">Reward Claimed!</h3>
          <p className="text-sm text-zinc-300 mb-6">
            Congratulations 🎉 Your reward of{" "}
            <span className="text-[#eaff00] font-mono font-bold">${rewardAmount || 0}</span> has been successfully unlocked.
          </p>
          <button
            onClick={onClose}
            className="w-full py-3.5 rounded-xl font-mono font-black text-xs uppercase tracking-wider bg-gradient-to-r from-purple-600 via-[#00f2fe] to-[#eaff00] text-slate-950 hover:brightness-110 transition-all shadow-[0_0_25px_rgba(0,242,254,0.4)] cursor-pointer"
          >
            Great, Thanks!
          </button>
        </div>
      </div>
    </div>
  );
};

// ─────────────────────────────────────────────────────────
// SPINNER
// ─────────────────────────────────────────────────────────
const Spinner = ({ label }) => (
  <span className="flex items-center justify-center gap-2">
    <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
    </svg>
    {label}
  </span>
);

// ─────────────────────────────────────────────────────────
// LEG TELEMETRY METER (SLEEK HORIZONTAL BAR - NO HEAVY CARD)
// ─────────────────────────────────────────────────────────
const LegMeter = ({ leg }) => {
  const required = leg.required || 1;
  const total = leg.totalBusiness || 0;
  const rawPct = (total / required) * 100;
  const cappedPct = Math.min(rawPct, 100);
  const state = getLegState(leg);
  const overflow = total - required;

  return (
    <div className="py-4 first:pt-2 last:pb-2 border-b border-purple-500/15 last:border-b-0 group">
      <div className="flex items-center justify-between gap-3 mb-2">
        <div className="flex items-center gap-2.5">
          <span
            className={`w-2 h-2 rounded-full ${state === "exceeded"
              ? "bg-[#eaff00] shadow-[0_0_8px_rgba(234,255,0,0.8)]"
              : state === "met"
                ? "bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]"
                : "bg-[#00f2fe] shadow-[0_0_8px_rgba(0,242,254,0.6)]"
              }`}
          />
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-zinc-300">
            Leg {leg.legId}
          </span>
          <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-500">
            &bull; Leg Business
          </span>
        </div>

        {state === "progress" && (
          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold bg-purple-500/20 text-[#00f2fe] border border-cyan-400/30">
            {Math.round(cappedPct)}%
          </span>
        )}
        {state === "met" && (
          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
            ✓ Goal Met
          </span>
        )}
        {state === "exceeded" && (
          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold bg-[#eaff00]/15 text-[#eaff00] border border-[#eaff00]/40 shadow-[0_0_12px_rgba(234,255,0,0.2)]">
            ✦ Exceeded
          </span>
        )}
      </div>

      <div className="flex items-baseline justify-between gap-4 mb-2.5">
        <p className="text-2xl sm:text-3xl font-black font-mono text-white tracking-tight m-0 group-hover:text-[#00f2fe] transition-colors">
          ${fmt(total)}
        </p>
        <div className="flex items-center gap-3 text-xs font-mono">
          <span className="text-zinc-400">Target: ${fmt(required)}</span>
          {state === "exceeded" ? (
            <span className="font-bold text-[#eaff00] drop-shadow-[0_0_8px_rgba(234,255,0,0.35)]">
              +${fmt(overflow)}
            </span>
          ) : (
            <span className="text-zinc-300">
              ${fmt(total)} / ${fmt(required)}
            </span>
          )}
        </div>
      </div>

      <div className="h-2 w-full bg-[#04010a] rounded-full overflow-hidden border border-purple-500/25 p-[1px]">
        <div
          className={`h-full rounded-full transition-all duration-700 ${state === "progress"
            ? "bg-gradient-to-r from-purple-600 via-[#a855f7] to-[#00f2fe]"
            : "bg-gradient-to-r from-[#00f2fe] via-emerald-400 to-[#eaff00] shadow-[0_0_12px_rgba(234,255,0,0.5)]"
            }`}
          style={{ width: `${cappedPct}%` }}
        />
      </div>
    </div>
  );
};

// ─────────────────────────────────────────────────────────
// JOURNEY NODE (ORBITAL MILESTONE BEACON)
// ─────────────────────────────────────────────────────────
const JourneyNode = ({ reward, isLast, onClick, isSelected }) => {
  const isCompleted = reward.is_completed === 1;
  const isActive = reward.is_active == 1;
  const isLocked = !reward.start_date && !isActive && !isCompleted;

  return (
    <div className="flex items-center">
      <button
        onClick={() => onClick(reward)}
        className={`flex flex-col items-center gap-2 px-3 py-2.5 rounded-2xl transition-all cursor-pointer group relative ${isSelected
          ? "bg-purple-500/20 ring-1 ring-[#00f2fe]/60 shadow-[0_0_20px_rgba(0,242,254,0.25)]"
          : "hover:bg-white/[0.04]"
          }`}
        style={{ minWidth: 96 }}
      >
        <div className="relative">
          {isActive && (
            <span className="absolute -inset-1.5 rounded-2xl border border-dashed border-[#00f2fe]/50 animate-[spin_10s_linear_infinite] pointer-events-none" />
          )}
          <div
            className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all relative z-10 ${isCompleted
              ? "bg-emerald-500/20 text-emerald-400 border border-emerald-400/50 shadow-[0_0_15px_rgba(52,211,153,0.35)]"
              : isActive
                ? "bg-gradient-to-br from-purple-600/40 to-[#00f2fe]/30 text-[#00f2fe] border-2 border-[#00f2fe] shadow-[0_0_22px_rgba(0,242,254,0.45)] scale-105"
                : "bg-[#05020d] text-zinc-500 border border-purple-500/25 group-hover:border-purple-400/50"
              }`}
          >
            {isCompleted ? (
              <CheckCircle size={20} />
            ) : isActive ? (
              <Zap size={20} className="animate-pulse text-[#00f2fe]" />
            ) : isLocked ? (
              <Lock size={16} />
            ) : (
              <Trophy size={18} />
            )}
          </div>
        </div>
        <span
          className={`text-[11px] font-semibold text-center truncate max-w-[88px] mt-1 ${isActive
            ? "text-[#00f2fe] font-bold"
            : isCompleted
              ? "text-emerald-400 font-bold"
              : "text-zinc-400"
            }`}
        >
          {reward.title?.split(" ").slice(0, 2).join(" ") || `Lvl ${reward.level}`}
        </span>
        <span className="text-xs font-mono font-black text-[#eaff00]">
          ${reward.reward_amount}
        </span>
      </button>

      {!isLast && (
        <div className="w-8 sm:w-12 h-[2px] bg-gradient-to-r from-purple-500/50 via-[#00f2fe]/30 to-purple-500/20 mx-0.5 flex-shrink-0" />
      )}
    </div>
  );
};

// ─────────────────────────────────────────────────────────
// ACTIVE REWARD PANEL (PANORAMIC MISSION CONSOLE)
// ─────────────────────────────────────────────────────────
const ActiveRewardPanel = ({
  title,
  rewardAmount,
  businessData,
  rewardId,
  endDate,
  onClaimReward,
  handleCarryForward,
  isClaimLoading,
  isCarryForwardLoading,
  isForwarded,
}) => {
  const qualifies = businessData?.qualifies;
  const totalBusiness = businessData?.totalBusiness || 0;
  const legs = businessData?.legs || [];
  const isDisabled = isClaimLoading || isCarryForwardLoading;

  return (
    <div className="relative rounded-3xl bg-gradient-to-br from-[#14062f]/90 via-[#0b041c]/90 to-[#06020e]/95 border border-purple-500/40 p-5 sm:p-7 shadow-[0_25px_60px_rgba(0,0,0,0.8)] overflow-hidden space-y-6">
      <div className="absolute top-0 inset-x-0 h-[2.5px] bg-gradient-to-r from-transparent via-[#00f2fe] via-[#eaff00] to-transparent shadow-[0_0_15px_rgba(0,242,254,0.6)]" />
      <span className="pointer-events-none absolute top-3 left-3 w-2.5 h-2.5 border-t-2 border-l-2 border-[#00f2fe]" />
      <span className="pointer-events-none absolute bottom-3 right-3 w-2.5 h-2.5 border-b-2 border-r-2 border-[#eaff00]" />

      {/* Header Row with Rotating Reactor Icon */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-purple-500/20">
        <div className="flex items-center gap-4">
          <div className="relative w-14 h-14 flex items-center justify-center flex-shrink-0">
            <div className="absolute inset-0 rounded-2xl border border-dashed border-[#00f2fe]/40 animate-[spin_14s_linear_infinite]" />
            <div className="w-12 h-12 rounded-2xl bg-purple-500/20 border border-purple-400/40 text-[#00f2fe] flex items-center justify-center shadow-[0_0_20px_rgba(0,242,254,0.3)]">
              <Trophy size={24} />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-black uppercase tracking-wider bg-gradient-to-r from-purple-600 to-[#00f2fe] text-slate-950">
                Active Challenge
              </span>
              {isForwarded && (
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider bg-[#eaff00]/20 text-[#eaff00] border border-[#eaff00]/30">
                  Forwarded
                </span>
              )}
            </div>
            <h3 className="text-xl sm:text-2xl font-black font-heading text-white m-0 tracking-tight">
              {title}
            </h3>
            <p className="text-xs text-zinc-300 flex items-center gap-1.5 mt-1 font-mono m-0">
              <Gift size={13} className="text-[#00f2fe]" /> Reward Pool:{" "}
              <span className="font-bold text-[#eaff00]">${rewardAmount}</span>
            </p>
          </div>
        </div>

        {endDate && (
          <div className="flex-shrink-0">
            <CountdownTimer endDate={endDate} />
          </div>
        )}
      </div>

      {/* Target Performance Breakdown (Sleek Linear Meters) */}
      {legs.length > 0 && (
        <div className="space-y-2">
          <div className="flex items-center justify-between pb-2 border-b border-purple-500/15">
            <span className="text-[11px] font-bold uppercase tracking-wider text-zinc-400 flex items-center gap-1.5 font-mono">
              <TrendingUp size={14} className="text-[#00f2fe]" /> Target Performance Breakdown
            </span>
            <span className="text-xs font-mono font-bold text-white">
              Total Volume: ${fmt(totalBusiness)}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
            {legs.map((leg) => (
              <LegMeter key={leg.legId} leg={leg} />
            ))}
          </div>
        </div>
      )}

      {/* Action Footer */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-purple-500/20">
        <div className="flex items-center gap-2">
          <div
            className={`w-2.5 h-2.5 rounded-full ${qualifies
              ? "bg-[#eaff00] shadow-[0_0_10px_rgba(234,255,0,0.9)] animate-pulse"
              : "bg-zinc-600"
              }`}
          />
          <span
            className={`text-xs font-bold font-mono ${qualifies ? "text-[#eaff00]" : "text-zinc-400"
              }`}
          >
            {qualifies ? "✓ Qualification Achieved!" : "Keep building volume to qualify"}
          </span>
        </div>

        {qualifies && (
          <div className="flex items-center gap-3 w-full sm:w-auto">
            <button
              onClick={(e) => {
                e.preventDefault();
                onClaimReward(rewardId, rewardAmount);
              }}
              disabled={isDisabled}
              className="flex-1 sm:flex-none px-6 py-3 rounded-xl font-mono font-black text-xs uppercase tracking-wider bg-gradient-to-r from-purple-600 via-[#00f2fe] to-[#eaff00] text-slate-950 hover:brightness-110 transition-all shadow-[0_0_25px_rgba(0,242,254,0.4)] cursor-pointer disabled:opacity-50"
            >
              {isClaimLoading ? <Spinner label="Claiming..." /> : "Claim Reward"}
            </button>
            <button
              onClick={() => handleCarryForward(totalBusiness, rewardId)}
              disabled={isDisabled}
              className="flex-1 sm:flex-none px-5 py-3 rounded-xl font-mono font-bold text-xs uppercase tracking-wider bg-white/[0.05] hover:bg-white/[0.1] text-white border border-purple-500/35 transition-all cursor-pointer disabled:opacity-50"
            >
              {isCarryForwardLoading ? <Spinner label="Processing..." /> : "Carry Forward"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

// ─────────────────────────────────────────────────────────
// MAIN USER REWARDS COMPONENT (ASYMMETRIC CYBER COCKPIT)
// ─────────────────────────────────────────────────────────
const UserRewardsComponent = ({
  rewards = [],
  businessData,
  user,
  showModal,
  claimedAmount,
  onCloseModal,
}) => {
  const dispatch = useDispatch();
  const userId = user?.id || user?._id;
  const [loadingStates, setLoadingStates] = useState({ claim: {}, carryForward: {} });
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [modalAmount, setModalAmount] = useState(0);
  const [selectedReward, setSelectedReward] = useState(null);

  const refreshData = () => {
    if (userId) {
      dispatch(fetchUserRewards(userId));
      dispatch(fetchUserBusiness(userId));
    }
  };

  const handleClaimReward = async (rewardId, amount) => {
    setLoadingStates((p) => ({ ...p, claim: { ...p.claim, [rewardId]: true } }));
    try {
      const res = await dispatch(claimReward(userId));
      if (res.type === "rewards/claimReward/fulfilled") {
        setModalAmount(amount);
        setShowSuccessModal(true);
        setTimeout(refreshData, 1000);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoadingStates((p) => ({ ...p, claim: { ...p.claim, [rewardId]: false } }));
    }
  };

  const handleCarryForward = async (business, rewardId) => {
    setLoadingStates((p) => ({ ...p, carryForward: { ...p.carryForward, [rewardId]: true } }));
    try {
      const res = await dispatch(updateRewardStatus({ id: userId, data: { business } }));
      if (res.type === "rewards/updateRewardStatus/fulfilled") {
        setShowSuccessModal(true);
        setTimeout(refreshData, 500);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoadingStates((p) => ({ ...p, carryForward: { ...p.carryForward, [rewardId]: false } }));
    }
  };

  const activeRewards = rewards.filter((r) => r.is_active == 1);
  const completedRewards = rewards.filter((r) => r.is_completed === 1);
  const totalRewards = rewards.length;
  const completedCount = completedRewards.length;
  const progressPct = totalRewards > 0 ? Math.round((completedCount / totalRewards) * 100) : 0;

  const totalVolume =
    businessData?.legs?.reduce((s, l) => s + (Number(l.totalBusiness) || 0), 0) ||
    businessData?.totalBusiness ||
    businessData?.totalLifetimeBusiness ||
    0;

  const legsQualified = businessData?.legs?.filter((l) => l.achieved).length || 0;
  const totalLegs = businessData?.legs?.length || 2;

  return (
    <div className="max-w-7xl mx-auto space-y-7 pb-14">

      {/* ── 1. OPEN EDITORIAL COMMAND HEADER + ORBITAL TIER GAUGE ── */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b border-purple-500/20">
        <div className="space-y-3 max-w-2xl">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-purple-500/20 text-[#00f2fe] border border-purple-500/40 font-mono shadow-[0_0_15px_rgba(0,242,254,0.25)]">
            <Sparkles size={12} className="animate-pulse" /> Starter Plan Program
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black font-heading text-white tracking-tight m-0">
            Rewards &{" "}
            <span className="bg-gradient-to-r from-[#00f2fe] via-purple-300 to-[#eaff00] bg-clip-text text-transparent drop-shadow-[0_0_20px_rgba(0,242,254,0.45)]">
              Tier Milestones
            </span>
          </h1>
          <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed m-0 font-medium">
            Achieve business targets across your legs to unlock cash bonuses and tier rewards.
          </p>
        </div>

        {/* Orbital Tier Progress Gauge */}
        <div className="flex items-center gap-4 bg-gradient-to-br from-[#12062c]/90 to-[#070213]/95 border border-purple-500/35 px-5 py-4 rounded-2xl self-start lg:self-auto font-mono shadow-[0_14px_35px_rgba(0,0,0,0.65)]">
          <div className="relative w-14 h-14 flex items-center justify-center shrink-0">
            <svg className="w-14 h-14 -rotate-90" viewBox="0 0 56 56">
              <circle
                cx="28"
                cy="28"
                r="23"
                fill="none"
                stroke="rgba(168,85,247,0.2)"
                strokeWidth="4"
              />
              <circle
                cx="28"
                cy="28"
                r="23"
                fill="none"
                stroke="url(#tierGrad)"
                strokeWidth="4"
                strokeLinecap="round"
                strokeDasharray={144.5}
                strokeDashoffset={144.5 - (144.5 * progressPct) / 100}
              />
              <defs>
                <linearGradient id="tierGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#00f2fe" />
                  <stop offset="100%" stopColor="#eaff00" />
                </linearGradient>
              </defs>
            </svg>
            <Trophy size={18} className="absolute text-[#eaff00]" />
          </div>
          <div>
            <p className="text-[10px] font-bold uppercase tracking-wider text-zinc-400 m-0">
              Tier Progress
            </p>
            <p className="text-lg sm:text-xl font-black text-white m-0 mt-0.5">
              {completedCount} / {totalRewards} Unlocked
            </p>
          </div>
        </div>
      </div>

      {/* ── 2. 4-COLUMN TELEMETRY PODS STRIP ── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* TOTAL VOLUME */}
        <div className="relative rounded-2xl bg-[#0b041c]/90 border border-purple-500/30 p-4 overflow-hidden hover:border-[#00f2fe]/50 transition-colors shadow-[0_12px_30px_rgba(0,0,0,0.45)]">
          <div className="flex items-center justify-between gap-2 mb-2.5">
            <p className="text-[10px] font-bold uppercase tracking-wider text-zinc-400 font-mono m-0">
              Total Volume
            </p>
            <div className="w-8 h-8 rounded-lg bg-purple-500/15 border border-purple-500/30 text-[#00f2fe] flex items-center justify-center shrink-0">
              <TrendingUp size={15} />
            </div>
          </div>
          <p className="text-xl sm:text-2xl font-black font-mono text-white truncate m-0">
            ${fmt(totalVolume)}
          </p>
          <p className="text-[11px] text-zinc-400 font-mono m-0 mt-1 truncate">
            Cumulative leg business
          </p>
        </div>

        {/* REWARDS CLAIMED */}
        <div className="relative rounded-2xl bg-[#0b041c]/90 border border-purple-500/30 p-4 overflow-hidden hover:border-[#eaff00]/50 transition-colors shadow-[0_12px_30px_rgba(0,0,0,0.45)]">
          <div className="flex items-center justify-between gap-2 mb-2.5">
            <p className="text-[10px] font-bold uppercase tracking-wider text-zinc-400 font-mono m-0">
              Rewards Claimed
            </p>
            <div className="w-8 h-8 rounded-lg bg-[#eaff00]/15 border border-[#eaff00]/30 text-[#eaff00] flex items-center justify-center shrink-0">
              <Trophy size={15} />
            </div>
          </div>
          <p className="text-xl sm:text-2xl font-black font-mono text-[#eaff00] truncate m-0">
            {completedCount} / {totalRewards}
          </p>
          <p className="text-[11px] text-zinc-400 font-mono m-0 mt-1 truncate">
            Milestones completed
          </p>
        </div>

        {/* ACTIVE CHALLENGES */}
        <div className="relative rounded-2xl bg-[#0b041c]/90 border border-purple-500/30 p-4 overflow-hidden hover:border-purple-400/50 transition-colors shadow-[0_12px_30px_rgba(0,0,0,0.45)]">
          <div className="flex items-center justify-between gap-2 mb-2.5">
            <p className="text-[10px] font-bold uppercase tracking-wider text-zinc-400 font-mono m-0">
              Active Challenges
            </p>
            <div className="w-8 h-8 rounded-lg bg-purple-500/15 border border-purple-500/30 text-purple-300 flex items-center justify-center shrink-0">
              <Zap size={15} />
            </div>
          </div>
          <p className="text-xl sm:text-2xl font-black font-mono text-purple-300 truncate m-0">
            {activeRewards.length}
          </p>
          <p className="text-[11px] text-zinc-400 font-mono m-0 mt-1 truncate">
            In progress targets
          </p>
        </div>

        {/* LEGS QUALIFIED */}
        <div className="relative rounded-2xl bg-[#0b041c]/90 border border-purple-500/30 p-4 overflow-hidden hover:border-emerald-400/50 transition-colors shadow-[0_12px_30px_rgba(0,0,0,0.45)]">
          <div className="flex items-center justify-between gap-2 mb-2.5">
            <p className="text-[10px] font-bold uppercase tracking-wider text-zinc-400 font-mono m-0">
              Legs Qualified
            </p>
            <div className="w-8 h-8 rounded-lg bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 flex items-center justify-center shrink-0">
              <Flame size={15} />
            </div>
          </div>
          <p className="text-xl sm:text-2xl font-black font-mono text-emerald-400 truncate m-0">
            {legsQualified}
          </p>
          <p className="text-[11px] text-zinc-400 font-mono m-0 mt-1 truncate">
            Out of {totalLegs} legs
          </p>
        </div>
      </div>

      {/* ── 3. SPLIT MISSION CONTROL WORKSPACE ── */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-stretch">

        {/* LEFT WING (xl:col-span-5): Vertical Orbital Roadmap */}
        {rewards.length > 0 && (
          <div className="xl:col-span-5 xl:h-[580px] relative rounded-3xl bg-gradient-to-b from-[#110628]/95 to-[#070214]/95 border border-purple-500/30 p-5 flex flex-col gap-3.5 shadow-[0_20px_50px_rgba(0,0,0,0.65)] overflow-hidden">
            <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-[#00f2fe] to-[#eaff00] opacity-70" />

            <div className="shrink-0 flex items-center justify-between gap-2 pb-3 border-b border-purple-500/20">
              <div className="flex items-center gap-2">
                <Star size={17} className="text-[#eaff00]" />
                <h2 className="text-base font-bold font-heading text-white m-0">
                  Reward Roadmap
                </h2>
              </div>
              <span className="text-[11px] font-bold text-[#00f2fe] font-mono">
                {completedCount} of {totalRewards} Tier Rewards Unlocked
              </span>
            </div>

            {/* Vertical Timeline Track */}
            <div className="relative flex-1 min-h-0 overflow-y-auto custom-scroll pr-1 pl-1 space-y-2">
              {rewards.map((reward, i) => {
                const isCompleted = reward.is_completed;
                const isActive = reward.is_active && !isCompleted;
                const isSelected = selectedReward?.id === reward.id;
                const isLast = i === rewards.length - 1;

                return (
                  <div key={reward.id} className="relative flex items-stretch gap-3 group">
                    {/* Spine + Node */}
                    <div className="relative flex flex-col items-center pt-2.5">
                      {!isLast && (
                        <div
                          className={`absolute top-8 bottom-[-14px] w-[2px] rounded-full ${
                            isCompleted
                              ? "bg-gradient-to-b from-[#eaff00] to-emerald-400/70"
                              : isActive
                                ? "bg-gradient-to-b from-[#00f2fe] to-purple-500/30"
                                : "bg-purple-500/20"
                          }`}
                        />
                      )}

                      <button
                        type="button"
                        onClick={() => setSelectedReward(reward)}
                        className={`relative z-10 w-7 h-7 rounded-full flex items-center justify-center transition-all cursor-pointer shrink-0 ${
                          isCompleted
                            ? "bg-[#eaff00]/15 border-2 border-[#eaff00] text-[#eaff00] shadow-[0_0_16px_rgba(234,255,0,0.35)]"
                            : isActive
                              ? "bg-[#00f2fe]/15 border-2 border-[#00f2fe] text-[#00f2fe] shadow-[0_0_18px_rgba(0,242,254,0.45)]"
                              : "bg-[#090318] border border-purple-500/35 text-zinc-500 group-hover:border-purple-400/60"
                        }`}
                      >
                        {isActive && (
                          <span className="absolute -inset-1 rounded-full border border-[#00f2fe]/50 animate-ping" />
                        )}
                        {isCompleted ? (
                          <CheckCircle size={13} />
                        ) : isActive ? (
                          <Zap size={13} className="animate-pulse" />
                        ) : (
                          <Lock size={11} />
                        )}
                      </button>
                    </div>

                    {/* Milestone Card */}
                    <button
                      type="button"
                      onClick={() => setSelectedReward(reward)}
                      className={`flex-1 text-left rounded-2xl px-3.5 py-2 border transition-all cursor-pointer flex items-center justify-between gap-3 ${
                        isSelected
                          ? "bg-gradient-to-r from-[#00f2fe]/12 via-purple-500/12 to-transparent border-[#00f2fe]/60 shadow-[0_0_22px_rgba(0,242,254,0.16)]"
                          : isActive
                            ? "bg-[#00f2fe]/[0.06] border-[#00f2fe]/35 hover:border-[#00f2fe]/60"
                            : isCompleted
                              ? "bg-[#eaff00]/[0.05] border-[#eaff00]/30 hover:border-[#eaff00]/55"
                              : "bg-white/[0.02] border-purple-500/20 hover:border-purple-400/40"
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 mb-0.5">
                          <span className="text-[10px] font-mono font-bold text-zinc-500 uppercase tracking-wider">
                            Tier {String(i + 1).padStart(2, "0")}
                          </span>
                          <span
                            className={`text-[9px] font-mono font-bold uppercase px-1.5 py-0.5 rounded-md ${
                              isCompleted
                                ? "bg-[#eaff00]/15 text-[#eaff00]"
                                : isActive
                                  ? "bg-[#00f2fe]/15 text-[#00f2fe]"
                                  : "bg-white/[0.04] text-zinc-400"
                            }`}
                          >
                            {isCompleted ? "Completed" : isActive ? "Active Now" : "Locked"}
                          </span>
                        </div>
                        <p
                          className={`text-xs sm:text-sm font-bold truncate m-0 ${
                            isActive
                              ? "text-[#00f2fe]"
                              : isCompleted
                                ? "text-[#eaff00]"
                                : "text-zinc-200"
                          }`}
                        >
                          {reward.title}
                        </p>
                      </div>

                      <div className="text-right shrink-0">
                        <span className="inline-flex items-center px-2.5 py-1 rounded-xl bg-[#06020e]/85 border border-purple-500/30 text-xs font-black font-mono text-[#eaff00]">
                          ${reward.reward_amount}
                        </span>
                      </div>
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* RIGHT WING (xl:col-span-7): Active Milestone Challenges + Selected Reward + Structure Card */}
        <div className={`${rewards.length > 0 ? "xl:col-span-7 xl:h-[580px]" : "xl:col-span-12"} flex flex-col justify-between gap-4`}>
          {activeRewards.length > 0 ? (
            <div className="space-y-4">
              <div className="flex items-center justify-between pb-2 border-b border-purple-500/20">
                <div className="flex items-center gap-2">
                  <Zap size={16} className="text-[#00f2fe]" />
                  <h2 className="text-base sm:text-lg font-bold font-heading text-white m-0">
                    Active Milestone Challenges
                  </h2>
                </div>
                <span className="text-[11px] font-mono text-zinc-400">Updated real-time</span>
              </div>

              <div className="space-y-4">
                {activeRewards.map((reward) => (
                  <ActiveRewardPanel
                    key={reward.id}
                    rewardId={reward.id}
                    title={reward.title}
                    rewardAmount={reward.reward_amount}
                    endDate={reward.end_date}
                    isForwarded={reward.forworded == 1}
                    businessData={businessData}
                    onClaimReward={handleClaimReward}
                    handleCarryForward={handleCarryForward}
                    isClaimLoading={loadingStates.claim[reward.id]}
                    isCarryForwardLoading={loadingStates.carryForward[reward.id]}
                  />
                ))}
              </div>
            </div>
          ) : (
            <div className="space-y-5">
              {/* No Active Challenge */}
              <div className="py-12 px-6 rounded-3xl border border-purple-500/25 bg-[#0a0318]/75 text-center space-y-3">
                <div className="relative w-14 h-14 mx-auto flex items-center justify-center">
                  <div className="absolute inset-0 rounded-full border border-[#00f2fe]/30 animate-ping" />
                  <div className="w-12 h-12 rounded-2xl bg-purple-500/15 border border-purple-500/35 text-[#00f2fe] flex items-center justify-center">
                    <Info size={22} />
                  </div>
                </div>
                <h3 className="text-base font-bold font-heading text-white m-0">
                  No Active Challenge At The Moment
                </h3>
                <p className="text-xs text-zinc-400 max-w-md mx-auto font-mono m-0">
                  You've either completed your current reward milestone or are awaiting the start of the next tier. Keep up the good work!
                </p>
              </div>

              {/* Leg Performance Overview when no active challenge */}
              {businessData?.legs?.length > 0 && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between pb-2 border-b border-purple-500/20">
                    <div className="flex items-center gap-2">
                      <TrendingUp size={16} className="text-[#00f2fe]" />
                      <h2 className="text-base sm:text-lg font-bold font-heading text-white m-0">
                        Leg Performance Overview
                      </h2>
                    </div>
                    <span className="text-[11px] font-mono text-zinc-400">Updated real-time</span>
                  </div>

                  <div className="rounded-3xl bg-[#0a0319]/85 border border-purple-500/30 p-5 sm:p-6 shadow-[0_20px_45px_rgba(0,0,0,0.6)]">
                    <div className="divide-y divide-purple-500/15">
                      {businessData.legs.map((leg) => (
                        <LegMeter key={leg.legId} leg={leg} />
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Selected Roadmap Milestone Card */}
          {selectedReward && (
            <div className="px-5 py-4 rounded-2xl bg-purple-950/35 border border-[#00f2fe]/35 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 rounded-xl bg-purple-500/20 text-[#00f2fe] flex items-center justify-center shrink-0">
                  <Gift size={18} />
                </div>
                <div className="min-w-0">
                  <h4 className="font-bold text-sm text-white truncate m-0">
                    {selectedReward.title}
                  </h4>
                  <p className="text-xs text-zinc-400 m-0">
                    Bonus:{" "}
                    <span className="text-[#eaff00] font-mono font-bold">
                      ${selectedReward.reward_amount}
                    </span>
                  </p>
                </div>
              </div>
              <span className="px-3 py-1 rounded-full text-[11px] font-mono font-bold bg-white/[0.05] text-zinc-300 border border-purple-500/30 shrink-0">
                {selectedReward.is_completed
                  ? "Completed"
                  : selectedReward.is_active
                    ? "Active Now"
                    : "Locked"}
              </span>
            </div>
          )}

          {/* Starter Plan Tier Structure Card */}
          <div className="flex items-center gap-4 p-5 rounded-2xl bg-[#0b041c]/80 border border-purple-500/25">
            <div className="w-10 h-10 rounded-xl bg-purple-500/15 text-[#eaff00] border border-purple-500/30 flex items-center justify-center flex-shrink-0">
              <Shield size={20} />
            </div>
            <div>
              <h4 className="text-sm font-bold font-heading text-white m-0">
                Starter Plan Tier Structure
              </h4>
              <p className="text-xs text-zinc-400 m-0 mt-0.5">
                Track leg achievements and business volumes to continuously progress through starter plan reward tiers.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Modals */}
      {showSuccessModal && (
        <SuccessModal
          isOpen={showSuccessModal}
          onClose={() => {
            setShowSuccessModal(false);
            setModalAmount(0);
            refreshData();
          }}
          rewardAmount={modalAmount}
        />
      )}
      <SuccessModal isOpen={showModal} onClose={onCloseModal} rewardAmount={claimedAmount} />
    </div>
  );
};

// ─────────────────────────────────────────────────────────
// EXPORT ROOT COMPONENT
// ─────────────────────────────────────────────────────────
export default function Rewards() {
  const dispatch = useDispatch();
  const authState = useSelector((s) => s.auth);
  const user = useSelector(selectUser);
  const singleuser = useSelector(selectMyProfile);

  // Seamless User Data Resolver (same robust resolver used in Dashboard.jsx)
  const currentUser = useMemo(() => {
    if (singleuser && (singleuser.id || singleuser.username || singleuser.email)) return singleuser;
    if (user && (user.id || user.username || user.email)) return user;
    if (authState?.auth && (authState.auth.id || authState.auth._id)) return authState.auth;
    if (authState?.user && (authState.user.id || authState.user._id)) return authState.user;
    return singleuser || user || authState?.auth || authState?.user || {};
  }, [singleuser, user, authState]);

  const activeUserId = currentUser?.id || currentUser?._id;

  const { rewards, loading, successMessage, totalBusiness } = useSelector((s) => s.rewards);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [claimedAmount, setClaimedAmount] = useState(0);

  useEffect(() => {
    dispatch(getMyProfile());
  }, [dispatch]);

  useEffect(() => {
    if (activeUserId) {
      dispatch(fetchUserRewards(activeUserId));
      dispatch(fetchUserBusiness(activeUserId));
    }
  }, [dispatch, activeUserId]);

  const handleCloseModal = () => {
    setShowSuccessModal(false);
    if (activeUserId) {
      dispatch(fetchUserRewards(activeUserId));
      dispatch(fetchUserBusiness(activeUserId));
    }
  };

  useEffect(() => {
    if (successMessage) setShowSuccessModal(true);
  }, [successMessage]);

  if (loading && (!rewards || rewards.length === 0)) {
    return (
      <div className="flex justify-center items-center min-h-[400px]">
        <div className="animate-spin rounded-full h-10 w-10 border-2 border-purple-500 border-t-transparent" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#06020e] text-zinc-100 font-body relative overflow-x-hidden px-3 sm:px-6 lg:px-8 py-6 md:py-10">
      <div className="pointer-events-none fixed -top-40 -left-40 w-96 h-96 sm:w-[600px] sm:h-[600px] rounded-full bg-purple-600/15 blur-[180px] -z-10" />
      <div className="pointer-events-none fixed top-1/2 -right-20 w-80 h-80 sm:w-[500px] sm:h-[500px] rounded-full bg-cyan-500/12 blur-[170px] -z-10" />
      <div className="pointer-events-none fixed bottom-10 left-10 w-80 h-80 sm:w-[500px] sm:h-[500px] rounded-full bg-[#eaff00]/8 blur-[160px] -z-10" />

      <UserRewardsComponent
        rewards={rewards}
        businessData={totalBusiness}
        user={currentUser}
        showModal={showSuccessModal}
        claimedAmount={claimedAmount}
        onCloseModal={handleCloseModal}
      />
    </div>
  );
}

import React, { useState, useEffect, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getReferralTree } from "../../redux/referralSlice";
import { getMyProfile } from "../../redux/userSlice";
import { selectUser } from "../../redux/authSlice";
import Loader from "../../components/common/Loader";
import {
  Search,
  Users,
  Activity,
  Clock,
  ShieldCheck,
  Sparkles,
  Radio,
  Copy,
  Check,
  LayoutGrid,
  List,
  Zap,
  Share2,
  ExternalLink,
  ShieldAlert,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import toast from "react-hot-toast";

export default function UserDirectMember() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState("all"); // "all" | "active" | "inactive"
  const [viewMode, setViewMode] = useState("cards"); // "cards" | "table"
  const [copiedLink, setCopiedLink] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);

  const dispatch = useDispatch();

  const auth = useSelector(selectUser);
  const { myprofile } = useSelector((state) => state.users || {});
  const { loading, referralTree } = useSelector((state) => state.referralTree || {});
  const [allRefferal, setAllRefferal] = useState([]);

  // Ensure fresh profile is loaded to avoid stale local sessions
  useEffect(() => {
    dispatch(getMyProfile());
  }, [dispatch]);

  // Robust referral code detection with fallback
  const code =
    myprofile?.refferal_code ||
    myprofile?.referral_code ||
    auth?.refferal_code ||
    auth?.referral_code ||
    myprofile?.username ||
    auth?.username ||
    "MW673874";

  useEffect(() => {
    if (code) {
      dispatch(getReferralTree(code));
    }
  }, [dispatch, code]);

  useEffect(() => {
    setAllRefferal(referralTree || []);
  }, [referralTree]);

  // Filtered referrals by search query & status filter
  const displayedReferrals = useMemo(() => {
    let list = allRefferal || [];
    if (activeFilter === "active") {
      list = list.filter((m) => m?.is_active === "active");
    } else if (activeFilter === "inactive") {
      list = list.filter((m) => m?.is_active !== "active");
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(
        (p) =>
          p.username?.toLowerCase().includes(q) ||
          p.email?.toLowerCase().includes(q)
      );
    }
    return list;
  }, [allRefferal, activeFilter, searchQuery]);

  const activeCount = useMemo(() => {
    return allRefferal?.filter((m) => m?.is_active === "active").length || 0;
  }, [allRefferal]);

  const totalCount = useMemo(() => {
    return allRefferal?.length || 0;
  }, [allRefferal]);

  const inactiveCount = useMemo(() => {
    return Math.max(0, totalCount - activeCount);
  }, [totalCount, activeCount]);

  const activeRatio = totalCount > 0 ? Math.round((activeCount / totalCount) * 100) : 0;

  const referralLink = typeof window !== "undefined"
    ? `${window.location.origin}/registration?refferral=${code}`
    : `https://mwtoken.live/registration?refferral=${code}`;

  const copyToClipboard = (text, type) => {
    navigator.clipboard.writeText(text);
    if (type === "link") {
      setCopiedLink(true);
      toast.success("Magic Link copied to clipboard!");
      setTimeout(() => setCopiedLink(false), 2000);
    } else {
      setCopiedCode(true);
      toast.success("Passcode copied to clipboard!");
      setTimeout(() => setCopiedCode(false), 2000);
    }
  };

  return (
    <>
      <Loader isLoading={loading && !allRefferal.length} />

      <div className="min-h-screen p-4 sm:p-6 md:p-8 bg-[#06020e] font-body text-zinc-100 relative overflow-hidden">
        {/* Ambient Holographic Atmosphere */}
        <div className="pointer-events-none absolute -top-20 left-1/4 w-[650px] h-[350px] bg-purple-600/15 blur-[140px] rounded-full -z-10" />
        <div className="pointer-events-none absolute top-40 -right-20 w-[550px] h-[400px] bg-cyan-500/12 blur-[150px] rounded-full -z-10" />
        <div className="pointer-events-none absolute bottom-10 left-10 w-[500px] h-[300px] bg-yellow-500/10 blur-[140px] rounded-full -z-10" />

        <div className="max-w-screen-2xl mx-auto space-y-6">

          {/* ══════════════════════════════════════════════════════════════
              1. ASYMMETRIC SPLIT HERO: INLINE KPI COMMAND + VIP INVITE PASS
             ══════════════════════════════════════════════════════════════ */}
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-stretch">
            {/* Left (7 cols): Member Directory + Integrated 3-Metric Inline Strip */}
            <div className="xl:col-span-7 relative rounded-3xl bg-gradient-to-br from-[#130630]/95 via-[#0b041c]/95 to-[#06020e]/95 border border-purple-500/30 p-5 sm:p-7 shadow-[0_20px_50px_rgba(0,0,0,0.8)] overflow-hidden flex flex-col justify-between gap-6">
              <div className="pointer-events-none absolute inset-x-0 top-0 h-[2.5px] bg-gradient-to-r from-[#7e22ce] via-[#00f2fe] to-[#eaff00]" />
              <span className="pointer-events-none absolute top-3 left-3 w-2.5 h-2.5 border-t-2 border-l-2 border-[#00f2fe]" />
              <span className="pointer-events-none absolute bottom-3 right-3 w-2.5 h-2.5 border-b-2 border-r-2 border-[#eaff00]" />

              {/* Brand Header */}
              <div className="flex items-center justify-between gap-4 flex-wrap">
                <div className="flex items-center gap-4">
                  <div className="relative w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-gradient-to-br from-cyan-500/20 via-purple-500/15 to-[#070312] border border-cyan-400/40 flex items-center justify-center shrink-0 text-[#00f2fe] shadow-[0_0_24px_rgba(0,242,254,0.3)]">
                    <Users size={24} />
                    <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-[#eaff00] shadow-[0_0_10px_#eaff00] animate-pulse" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2.5 flex-wrap">
                      <h1 className="font-heading text-xl sm:text-2xl md:text-3xl font-black text-white m-0 tracking-wide">
                        Member Directory
                      </h1>
                      <span className="bg-[#00f2fe]/15 text-[#00f2fe] border border-[#00f2fe]/35 px-3 py-0.5 rounded-full font-mono text-[11px] font-bold tracking-widest">
                        {totalCount} Members
                      </span>
                    </div>
                    <p className="mt-1 text-[10px] font-mono font-medium tracking-[0.2em] uppercase text-zinc-400 flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
                      Network Overview &bull; Direct Referrals
                    </p>
                  </div>
                </div>
              </div>

              {/* Integrated 3-Metric Inline Telemetry Strip (No separate boxy cards!) */}
              <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-purple-500/25 rounded-2xl bg-[#05010d]/85 border border-purple-500/25">
                <div className="p-4 flex flex-col justify-between gap-1.5">
                  <span className="text-[9px] font-mono font-bold tracking-widest uppercase text-zinc-400 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#00f2fe] animate-pulse" />
                    TOTAL DIRECT RECRUITS
                  </span>
                  <div className="flex items-baseline gap-2">
                    <span className="font-mono text-2xl sm:text-3xl font-black text-white leading-none">
                      {totalCount}
                    </span>
                    <span className="text-[10px] font-mono text-zinc-400 uppercase">Recruits</span>
                  </div>
                  <span className="text-[9px] font-mono text-[#00f2fe]/80 uppercase">
                    SYNCHRONIZED NODES &bull; 100% ONLINE
                  </span>
                </div>

                <div className="p-4 flex flex-col justify-between gap-1.5">
                  <span className="text-[9px] font-mono font-bold tracking-widest uppercase text-zinc-400 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#eaff00] animate-pulse" />
                    ACTIVE OPERATIVES
                  </span>
                  <div className="flex items-baseline gap-2">
                    <span className="font-mono text-2xl sm:text-3xl font-black text-[#eaff00] leading-none">
                      {activeCount}
                    </span>
                    <span className="text-[9px] font-mono font-bold text-[#eaff00] bg-[#eaff00]/10 border border-[#eaff00]/30 px-1.5 py-0.5 rounded">
                      {activeRatio}% YIELD
                    </span>
                  </div>
                  <span className="text-[9px] font-mono text-[#eaff00]/75 uppercase">
                    ACTIVE STACKING ALLIANCE &bull; TRANSMITTING
                  </span>
                </div>

                <div className="p-4 flex flex-col justify-between gap-1.5">
                  <span className="text-[9px] font-mono font-bold tracking-widest uppercase text-zinc-400 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-rose-400" />
                    INACTIVE / DORMANT
                  </span>
                  <div className="flex items-baseline gap-2">
                    <span className="font-mono text-2xl sm:text-3xl font-black text-rose-400 leading-none">
                      {inactiveCount}
                    </span>
                    <span className="text-[10px] font-mono text-zinc-400 uppercase">Pending Nodes</span>
                  </div>
                  <span className="text-[9px] font-mono text-rose-400/80 uppercase">
                    STANDBY ALLOCATION &bull; UNSTAKED
                  </span>
                </div>
              </div>
            </div>

            {/* Right (5 cols): Dedicated Holographic VIP Invite Passcard */}
            <div className="xl:col-span-5 relative rounded-3xl bg-gradient-to-br from-[#0e0526]/95 via-[#090318]/95 to-[#05010d]/95 border border-[#00f2fe]/35 p-5 sm:p-6 shadow-[0_20px_50px_rgba(0,0,0,0.8)] overflow-hidden flex flex-col justify-between gap-4">
              <div className="pointer-events-none absolute inset-x-0 top-0 h-[2.5px] bg-gradient-to-r from-[#00f2fe] via-[#a855f7] to-[#eaff00]" />

              <div className="flex items-center justify-between gap-3 pb-3 border-b border-dashed border-[#00f2fe]/30">
                <div>
                  <span className="text-[9px] font-mono tracking-[0.22em] uppercase text-[#00f2fe] font-bold block">
                    YOUR PASS CODE
                  </span>
                  <span className="font-mono text-2xl sm:text-3xl font-black text-[#eaff00] tracking-[0.18em] drop-shadow-[0_0_14px_rgba(234,255,0,0.45)] select-all">
                    {code}
                  </span>
                </div>

                <button
                  onClick={() => copyToClipboard(code, "code")}
                  className="px-3.5 py-2 rounded-xl bg-[#00f2fe]/15 border border-[#00f2fe]/40 text-[#00f2fe] hover:bg-[#00f2fe]/25 font-mono text-[10px] font-bold uppercase tracking-wider flex items-center gap-1.5 transition-all cursor-pointer shrink-0"
                  title="Copy Passcode"
                >
                  {copiedCode ? <Check size={14} className="text-[#eaff00]" /> : <Copy size={14} />}
                  <span>{copiedCode ? "COPIED" : "COPY"}</span>
                </button>
              </div>

              <div className="flex flex-col gap-2.5">
                <input
                  type="text"
                  readOnly
                  value={referralLink}
                  className="w-full bg-[#05010d] border border-purple-500/30 rounded-xl px-3.5 py-2.5 text-xs font-mono text-zinc-300 outline-none select-all"
                />
                <button
                  onClick={() => copyToClipboard(referralLink, "link")}
                  className="w-full py-2.5 rounded-xl bg-gradient-to-r from-[#00f2fe] via-[#a855f7] to-[#eaff00] text-black font-mono text-xs font-black tracking-wider uppercase transition-all shadow-[0_0_20px_rgba(0,242,254,0.3)] flex items-center justify-center gap-2 active:scale-95 cursor-pointer"
                >
                  {copiedLink ? <Check size={15} /> : <Share2 size={15} />}
                  <span>{copiedLink ? "COPIED" : "COPY LINK"}</span>
                </button>
              </div>
            </div>
          </div>

          {/* ══════════════════════════════════════════════════════════════
              2. FLOATING COMMAND DOCK: FILTER PILLS + SEARCH + VIEW SWITCH
             ══════════════════════════════════════════════════════════════ */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-3 border-b border-purple-500/20">
            {/* Filter Pills */}
            <div className="flex items-center gap-2 flex-wrap">
              {[
                { key: "all", label: `ALL DIRECT (${totalCount})` },
                { key: "active", label: `ACTIVE (${activeCount})` },
                { key: "inactive", label: `INACTIVE (${inactiveCount})` },
              ].map((f) => (
                <button
                  key={f.key}
                  onClick={() => setActiveFilter(f.key)}
                  className={`px-4 py-2 rounded-full font-mono text-[10px] sm:text-[11px] font-bold tracking-wider uppercase transition-all cursor-pointer ${
                    activeFilter === f.key
                      ? "bg-gradient-to-r from-[#00f2fe] to-[#eaff00] text-black shadow-[0_0_16px_rgba(0,242,254,0.35)]"
                      : "bg-[#090417] text-zinc-400 hover:text-white border border-purple-500/25 hover:border-[#00f2fe]/50"
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>

            {/* Right: Search & View Switcher */}
            <div className="flex items-center gap-3 w-full sm:w-auto">
              <div className="relative flex-1 sm:w-72">
                <Search
                  size={15}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#00f2fe] pointer-events-none"
                />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search username…"
                  className="w-full h-10 pl-10 pr-4 text-xs font-mono text-zinc-100 bg-[#090417] border border-purple-500/30 rounded-full outline-none focus:border-[#00f2fe] focus:shadow-[0_0_15px_rgba(0,242,254,0.25)] transition-all placeholder:text-zinc-500"
                />
              </div>

              {/* View Mode Switcher: Cards vs Table */}
              <div className="flex items-center bg-[#090417] border border-purple-500/30 rounded-full p-1 shrink-0">
                <button
                  onClick={() => setViewMode("cards")}
                  className={`p-2 rounded-full transition-all cursor-pointer ${
                    viewMode === "cards"
                      ? "bg-[#00f2fe]/20 text-[#00f2fe] shadow-[0_0_10px_rgba(0,242,254,0.3)]"
                      : "text-zinc-500 hover:text-zinc-200"
                  }`}
                  title="Cyber Grid Cards View"
                >
                  <LayoutGrid size={15} />
                </button>
                <button
                  onClick={() => setViewMode("table")}
                  className={`p-2 rounded-full transition-all cursor-pointer ${
                    viewMode === "table"
                      ? "bg-[#00f2fe]/20 text-[#00f2fe] shadow-[0_0_10px_rgba(0,242,254,0.3)]"
                      : "text-zinc-500 hover:text-zinc-200"
                  }`}
                  title="Interactive Table View"
                >
                  <List size={15} />
                </button>
              </div>
            </div>
          </div>

          {/* ══════════════════════════════════════════════════════════════
              3. MAIN CONTENT: DOSSIER CARDS OR BORDERLESS LEDGER TABLE
             ══════════════════════════════════════════════════════════════ */}
          {displayedReferrals.length > 0 ? (
            viewMode === "cards" ? (
              /* ── HORIZONTAL CYBER-DOSSIER CARDS (3-COL ON XL) ── */
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
                {displayedReferrals.map((item, index) => {
                  const isActive = item?.is_active === "active";
                  const initial = item?.username?.[0]?.toUpperCase() || "?";
                  const date = item?.created_at
                    ? new Date(item.created_at).toLocaleDateString("en-GB", {
                        day: "2-digit",
                        month: "short",
                        year: "numeric",
                      })
                    : "N/A";

                  return (
                    <motion.div
                      key={item?.id || index}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.25, delay: index * 0.04 }}
                      className="relative rounded-2xl bg-gradient-to-br from-[#12062d]/95 via-[#0a041a]/95 to-[#06020e]/95 border border-purple-500/25 p-5 backdrop-blur-2xl shadow-[0_15px_35px_rgba(0,0,0,0.7)] overflow-hidden group hover:border-[#00f2fe]/60 transition-all flex flex-col justify-between gap-4"
                    >
                      <div
                        className={`pointer-events-none absolute left-0 top-3 bottom-3 w-[3px] rounded-r-full ${
                          isActive
                            ? "bg-gradient-to-b from-[#00f2fe] to-[#eaff00]"
                            : "bg-rose-500/75"
                        }`}
                      />

                      {/* Member Header */}
                      <div className="flex items-center justify-between gap-3 pl-2">
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="relative w-11 h-11 rounded-full bg-gradient-to-br from-purple-600/30 to-[#00f2fe]/20 border border-[#00f2fe]/40 flex items-center justify-center font-heading text-sm font-black text-[#00f2fe] shrink-0 uppercase">
                            {initial}
                            <span
                              className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-[#0d0520] ${
                                isActive
                                  ? "bg-emerald-400 shadow-[0_0_8px_#34d399] animate-pulse"
                                  : "bg-rose-500"
                              }`}
                            />
                          </div>
                          <div className="min-w-0">
                            <span className="text-[9px] font-mono text-zinc-400 font-bold tracking-wider block">
                              #{index + 1} DIRECT NODE
                            </span>
                            <h4 className="font-heading text-base font-black text-white tracking-wide group-hover:text-[#00f2fe] transition-colors m-0 truncate">
                              {item?.username}
                            </h4>
                          </div>
                        </div>

                        <span
                          className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[9px] font-mono font-black uppercase tracking-wider border shrink-0 ${
                            isActive
                              ? "bg-emerald-500/15 text-emerald-300 border-emerald-500/35"
                              : "bg-rose-500/15 text-rose-300 border-rose-500/30"
                          }`}
                        >
                          <span
                            className={`w-1.5 h-1.5 rounded-full ${
                              isActive ? "bg-emerald-400 animate-pulse" : "bg-rose-400"
                            }`}
                          />
                          {item?.is_active}
                        </span>
                      </div>

                      {/* Side-by-Side Split Info Strip (Email + Active Plan) */}
                      <div className="ml-2 grid grid-cols-12 gap-2.5 items-stretch">
                        <div className="col-span-7 bg-[#05010d]/90 border border-purple-500/20 rounded-xl px-3 py-2.5 flex flex-col justify-center min-w-0">
                          <span className="text-[8px] font-mono uppercase tracking-widest text-zinc-500 block">
                            E-MAIL IDENTITY
                          </span>
                          <span className="text-xs font-mono text-zinc-300 truncate block mt-0.5">
                            {item?.email}
                          </span>
                        </div>

                        <div className="col-span-5 bg-[#05010d]/90 border border-purple-500/25 rounded-xl px-3 py-2.5 flex items-center justify-between gap-1.5">
                          <div className="min-w-0">
                            <span className="text-[8px] font-mono uppercase tracking-widest text-zinc-400 block">
                              ACTIVE PLAN
                            </span>
                            <div className="flex items-baseline gap-1 mt-0.5">
                              <span className="font-mono text-base font-black text-white">
                                {item?.active_plan}
                              </span>
                              <span className="text-[10px] font-mono font-black text-[#eaff00] uppercase">
                                MW
                              </span>
                            </div>
                          </div>
                          <Zap size={14} className="text-[#eaff00] shrink-0" />
                        </div>
                      </div>

                      {/* Footer */}
                      <div className="pl-2 pt-2.5 border-t border-purple-500/15 flex items-center justify-between text-[11px] font-mono text-zinc-400">
                        <div className="flex items-center gap-1.5">
                          <Clock size={12} className="text-[#00f2fe]" />
                          <span>Joined {date}</span>
                        </div>
                        <span className="text-[10px] font-mono text-purple-300/80 uppercase font-bold tracking-wider">
                          LEVEL 1
                        </span>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            ) : (
              /* ── BORDERLESS STREAMING TABLE VIEW ── */
              <div className="overflow-x-auto custom-scroll">
                <table className="w-full border-separate border-spacing-0 min-w-[720px]">
                  <thead>
                    <tr className="border-b border-[#00f2fe]/30">
                      {["#", "MEMBER", "STATUS", "E-MAIL", "ACTIVE PLAN", "JOINED"].map((h) => (
                        <th
                          key={h}
                          className="px-4 py-3.5 font-mono text-[9px] font-bold tracking-[2px] uppercase text-zinc-400 border-b border-[#00f2fe]/25 whitespace-nowrap text-left"
                        >
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {displayedReferrals.map((item, index) => {
                      const isActive = item?.is_active === "active";
                      const initial = item?.username?.[0]?.toUpperCase() || "?";
                      const date = item?.created_at
                        ? new Date(item.created_at).toLocaleDateString("en-GB", {
                            day: "2-digit",
                            month: "short",
                            year: "numeric",
                          })
                        : "N/A";

                      return (
                        <motion.tr
                          key={item?.id || index}
                          initial={{ opacity: 0, y: 4 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.2, delay: index * 0.03 }}
                          className="hover:bg-[#00f2fe]/[0.04] transition-all group"
                        >
                          <td className="px-4 py-4 align-middle border-b border-purple-500/15">
                            <span className="font-mono text-xs font-bold text-zinc-500 group-hover:text-[#00f2fe]">
                              {index + 1}
                            </span>
                          </td>

                          <td className="px-4 py-4 align-middle border-b border-purple-500/15">
                            <div className="flex items-center gap-3">
                              <div className="w-9 h-9 rounded-full bg-gradient-to-br from-purple-600/30 to-[#00f2fe]/20 border border-[#00f2fe]/40 flex items-center justify-center shrink-0 font-heading text-xs font-black text-[#00f2fe] uppercase">
                                {initial}
                              </div>
                              <span className="text-xs sm:text-sm font-heading font-black text-white group-hover:text-[#00f2fe] tracking-wide transition-colors">
                                {item?.username}
                              </span>
                            </div>
                          </td>

                          <td className="px-4 py-4 align-middle border-b border-purple-500/15">
                            <span
                              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-mono font-black uppercase tracking-wider border ${
                                isActive
                                  ? "bg-emerald-500/15 text-emerald-300 border-emerald-500/35"
                                  : "bg-rose-500/15 text-rose-300 border-rose-500/30"
                              }`}
                            >
                              <span
                                className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                                  isActive ? "bg-emerald-400 animate-pulse" : "bg-rose-400"
                                }`}
                              />
                              {item?.is_active}
                            </span>
                          </td>

                          <td className="px-4 py-4 align-middle border-b border-purple-500/15">
                            <span className="text-xs font-mono text-zinc-400 group-hover:text-zinc-200 transition-colors">
                              {item?.email}
                            </span>
                          </td>

                          <td className="px-4 py-4 align-middle border-b border-purple-500/15">
                            <span className="font-mono text-sm font-black text-white">
                              {item?.active_plan}{" "}
                              <span className="text-[11px] text-[#eaff00] font-normal uppercase">mw</span>
                            </span>
                          </td>

                          <td className="px-4 py-4 align-middle border-b border-purple-500/15">
                            <div className="flex items-center gap-1.5 text-xs font-mono text-zinc-400">
                              <Clock size={12} className="text-[#00f2fe]" />
                              <span>{date}</span>
                            </div>
                          </td>
                        </motion.tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )
          ) : (
            /* ── EMPTY STATE ── */
            <div className="relative rounded-3xl bg-gradient-to-b from-[#110729]/95 via-[#0c051e]/95 to-[#07030e]/95 border border-purple-500/30 p-12 sm:p-16 text-center backdrop-blur-2xl shadow-[0_20px_50px_rgba(0,0,0,0.8)] overflow-hidden">
              <div className="relative w-20 h-20 mx-auto rounded-3xl bg-purple-500/15 border border-purple-500/40 flex items-center justify-center text-[#00f2fe] shadow-[0_0_35px_rgba(0,242,254,0.3)] mb-5">
                <Users size={36} />
                <span className="absolute inset-0 rounded-3xl border border-cyan-400/40 animate-ping opacity-35" />
              </div>
              <h3 className="font-heading text-lg sm:text-xl font-black text-white tracking-wide m-0">
                No direct members found yet.
              </h3>
              <p className="mt-2 text-xs font-mono text-zinc-400 tracking-widest uppercase m-0 max-w-md mx-auto">
                YOUR REFERRAL NETWORK WILL APPEAR HERE
              </p>
              <div className="mt-6 flex justify-center">
                <button
                  onClick={() => copyToClipboard(referralLink, "link")}
                  className="px-6 py-2.5 rounded-2xl bg-gradient-to-r from-[#00f2fe] to-[#eaff00] text-black font-mono text-xs font-black shadow-[0_0_20px_rgba(0,242,254,0.35)] flex items-center gap-2 hover:opacity-95 transition-all cursor-pointer"
                >
                  <Share2 size={15} />
                  <span>INVITE OPERATIVES TO EXPAND NETWORK</span>
                </button>
              </div>
            </div>
          )}

        </div>
      </div>
    </>
  );
}

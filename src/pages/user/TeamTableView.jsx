import React, { useState, useMemo, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { getTreeData } from "../../redux/referralSlice";
import { getMyProfile } from "../../redux/userSlice";
import TreeLoader from "../../components/common/TreeLoader";
import Pagination from "../../components/common/Pagination";
import { usePagination } from "../../hooks/usePagination";
import {
  Users,
  Activity,
  DollarSign,
  ChevronDown,
  ChevronRight,
  RefreshCw,
  Search,
  Filter,
  Layers,
  Sparkles,
} from "lucide-react";
import { motion } from "framer-motion";

const USERS_PER_PAGE = 30;

// Flatten recursive tree nodes for tabular visualization
const flattenTree = (nodes, parent = null, chain = [], level = 0) => {
  let rows = [];
  if (!nodes) return rows;
  nodes.forEach((n) => {
    const myChain = [...chain, n.username];
    rows.push({
      id: n.id,
      username: n.username,
      email: n.email,
      is_active: n.is_active,
      active_plan: n.active_plan,
      retopup_amount: n.retopup_amount,
      level,
      parent: parent ? parent.username : null,
      parentId: parent ? parent.id : null,
      chain: myChain,
      directReferrals: n.referrals ? n.referrals.length : 0,
    });
    if (n.referrals && n.referrals.length) {
      rows = rows.concat(flattenTree(n.referrals, n, myChain, level + 1));
    }
  });
  return rows;
};

const TeamTableView = ({ data }) => {
  const dispatch = useDispatch();
  const { auth } = useSelector((state) => state.auth || {});
  const { myprofile } = useSelector((state) => state.users || {});
  const { treeData, loading } = useSelector((state) => state.referralTree || {});

  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("");
  const [filterLevel, setFilterLevel] = useState("");
  const [sortCol, setSortCol] = useState("level");
  const [sortDir, setSortDir] = useState(1);
  const [isRefreshing, setIsRefreshing] = useState(false);

  // Fetch fresh profile data on mount if external data isn't provided
  useEffect(() => {
    if (!data) {
      dispatch(getMyProfile());
    }
  }, [dispatch, data]);

  // Fetch tree data using available referral code
  useEffect(() => {
    if (!data) {
      const code =
        myprofile?.refferal_code ||
        myprofile?.referral_code ||
        auth?.refferal_code ||
        auth?.referral_code ||
        myprofile?.username ||
        auth?.username;
      if (code) {
        dispatch(getTreeData(code));
      }
    }
  }, [myprofile, auth, dispatch, data]);

  const handleRefresh = () => {
    setIsRefreshing(true);
    dispatch(getMyProfile());
    const code =
      myprofile?.refferal_code ||
      myprofile?.referral_code ||
      auth?.refferal_code ||
      auth?.referral_code ||
      myprofile?.username ||
      auth?.username;
    if (code) {
      dispatch(getTreeData(code));
    }
    setTimeout(() => setIsRefreshing(false), 700);
  };

  const tableData = useMemo(() => {
    if (data) return data;
    const base = myprofile || auth;
    const rootUser = base ? { ...base, referrals: treeData || [] } : null;
    return rootUser ? flattenTree([rootUser]) : [];
  }, [data, myprofile, auth, treeData]);

  const allLevels = useMemo(
    () => [...new Set(tableData.map((r) => r.level))].sort((a, b) => a - b),
    [tableData]
  );

  const filtered = useMemo(() => {
    let rows = tableData.filter((r) => {
      const q = search.toLowerCase().trim();
      if (
        q &&
        !r.username?.toLowerCase().includes(q) &&
        !r.email?.toLowerCase().includes(q)
      ) {
        return false;
      }
      if (filterStatus && r.is_active !== filterStatus) return false;
      if (filterLevel !== "" && r.level !== parseInt(filterLevel, 10)) return false;
      return true;
    });

    rows.sort((a, b) => {
      let av = a[sortCol] ?? "";
      let bv = b[sortCol] ?? "";

      if (typeof av === "string") av = av.toLowerCase();
      if (typeof bv === "string") bv = bv.toLowerCase();

      return av < bv ? -sortDir : av > bv ? sortDir : 0;
    });

    return rows;
  }, [tableData, search, filterStatus, filterLevel, sortCol, sortDir]);

  const {
    currentPage,
    totalPages,
    paginatedData,
    handlePagination,
    resetPage,
  } = usePagination(filtered, USERS_PER_PAGE);

  useEffect(() => {
    resetPage();
  }, [search, filterStatus, filterLevel, sortCol, sortDir, resetPage]);

  const stats = useMemo(() => {
    const total = filtered.length;
    const active = filtered.filter((r) => r.is_active === "active").length;
    const inactive = filtered.filter((r) => r.is_active !== "active").length;
    const totalBiz = filtered.reduce((s, r) => {
      const planAmount =
        Number(r.retopup_amount) > 0
          ? Number(r.retopup_amount)
          : Number(r.active_plan) || 0;
      return s + planAmount;
    }, 0);
    const maxLevel = filtered.length ? Math.max(...filtered.map((r) => r.level)) : 0;

    return { total, active, inactive, totalBiz, maxLevel };
  }, [filtered]);

  const handleSort = (col) => {
    if (!col) return;
    if (sortCol === col) setSortDir((d) => d * -1);
    else {
      setSortCol(col);
      setSortDir(1);
    }
  };

  const SortIcon = ({ col }) =>
    sortCol === col ? (
      <span className="ml-1 text-[#00f2fe] font-bold">{sortDir === 1 ? "↑" : "↓"}</span>
    ) : (
      <span className="ml-1 opacity-30 text-zinc-500">↕</span>
    );

  const levelColorMap = [
    { bg: "bg-purple-500/15", text: "text-purple-300", border: "border-purple-500/35" },
    { bg: "bg-[#00f2fe]/15", text: "text-[#00f2fe]", border: "border-[#00f2fe]/35" },
    { bg: "bg-[#eaff00]/15", text: "text-[#eaff00]", border: "border-[#eaff00]/35" },
    { bg: "bg-emerald-500/15", text: "text-emerald-300", border: "border-emerald-500/35" },
    { bg: "bg-amber-500/15", text: "text-amber-300", border: "border-amber-500/35" },
    { bg: "bg-rose-500/15", text: "text-rose-300", border: "border-rose-500/35" },
  ];

  if (!data && loading && !tableData.length) {
    return (
      <div className="h-screen flex items-center justify-center bg-[#06020e]">
        <TreeLoader isLoading={true} />
      </div>
    );
  }

  const activeRatio = stats.total > 0 ? Math.round((stats.active / stats.total) * 100) : 0;
  const ringCircumference = 2 * Math.PI * 36;
  const ringOffset = ringCircumference - (activeRatio / 100) * ringCircumference;

  const content = (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-stretch font-body">
      {/* ══════════════════════════════════════════════════════════════════
          LEFT STICKY COMMAND DOCK (RADIAL TELEMETRY + TACTICAL FILTERS)
      ══════════════════════════════════════════════════════════════════ */}
      <aside className="xl:col-span-4 xl:h-[640px] flex flex-col justify-between gap-5">
        {/* 1. Radial Node Ratio & Alliance Telemetry Pod */}
        <div className="relative flex-1 flex flex-col justify-between gap-4 rounded-3xl bg-gradient-to-br from-[#130630]/95 via-[#0b041c]/95 to-[#06020e]/95 border border-[#00f2fe]/30 p-5 sm:p-6 shadow-[0_20px_50px_rgba(0,0,0,0.85),0_0_30px_rgba(0,242,254,0.12)] overflow-hidden">
          <div className="pointer-events-none absolute inset-x-0 top-0 h-[2.5px] bg-gradient-to-r from-[#7e22ce] via-[#00f2fe] to-[#eaff00]" />
          <div className="pointer-events-none absolute -top-16 -right-16 w-44 h-44 rounded-full bg-[#00f2fe]/10 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-16 -left-16 w-44 h-44 rounded-full bg-[#7e22ce]/15 blur-3xl" />
          <span className="pointer-events-none absolute top-3 left-3 w-2.5 h-2.5 border-t-2 border-l-2 border-[#00f2fe]" />
          <span className="pointer-events-none absolute bottom-3 right-3 w-2.5 h-2.5 border-b-2 border-r-2 border-[#eaff00]" />

          {/* Top Radial Gauge + Active/Inactive Split */}
          <div className="relative z-10 flex items-center gap-5 pb-4 border-b border-purple-500/20">
            <div className="relative w-24 h-24 shrink-0 flex items-center justify-center">
              <div className="absolute inset-1 rounded-full bg-[#00f2fe]/10 blur-md" />
              <svg className="w-full h-full -rotate-90 relative z-10" viewBox="0 0 88 88">
                <circle
                  cx="44"
                  cy="44"
                  r="36"
                  fill="none"
                  stroke="rgba(168,85,247,0.18)"
                  strokeWidth="7"
                />
                <circle
                  cx="44"
                  cy="44"
                  r="36"
                  fill="none"
                  stroke="url(#teamActiveGrad)"
                  strokeWidth="7"
                  strokeLinecap="round"
                  strokeDasharray={ringCircumference}
                  strokeDashoffset={ringOffset}
                  className="transition-all duration-700"
                />
                <defs>
                  <linearGradient id="teamActiveGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#00f2fe" />
                    <stop offset="100%" stopColor="#eaff00" />
                  </linearGradient>
                </defs>
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center z-10">
                <span className="text-lg font-heading font-black text-white leading-none">
                  {activeRatio}%
                </span>
                <span className="flex items-center gap-1 text-[8px] font-mono font-bold text-[#eaff00] mt-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#eaff00] animate-ping" />
                  LIVE
                </span>
              </div>
            </div>

            <div className="flex-1 min-w-0 flex flex-col gap-2.5">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-zinc-400">
                    Active
                  </span>
                  <p className="text-2xl font-heading font-black text-[#eaff00] drop-shadow-[0_0_10px_rgba(234,255,0,0.3)] leading-none mt-0.5">
                    {stats.active}
                  </p>
                  <span className="text-[8px] font-mono text-[#eaff00]/75 uppercase">
                    TRANSMITTING NODES
                  </span>
                </div>
                <div className="text-right">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-zinc-400">
                    Inactive
                  </span>
                  <p className="text-2xl font-heading font-black text-rose-400 leading-none mt-0.5">
                    {stats.inactive}
                  </p>
                  <span className="text-[8px] font-mono text-rose-300/75 uppercase">
                    STANDBY NODES
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Middle Visual Telemetry: Dual-Spectrum Node Ratio Bar & Live Pulse Waveform */}
          <div className="relative z-10 flex flex-col justify-center gap-3 py-1">
            <div className="w-full h-2.5 rounded-full bg-[#05010d] border border-purple-500/30 p-0.5 flex gap-1 overflow-hidden shadow-inner">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#00f2fe] to-[#eaff00] shadow-[0_0_10px_rgba(234,255,0,0.5)] transition-all duration-700"
                style={{ width: `${Math.max(activeRatio, 6)}%` }}
              />
              <div
                className="h-full rounded-full bg-rose-500/70 transition-all duration-700"
                style={{ width: `${Math.max(100 - activeRatio, 6)}%` }}
              />
            </div>

            <div className="flex items-end justify-between gap-1.5 h-8 px-1 opacity-75">
              {[35, 65, 45, 90, 55, 80, 40, 95, 60, 75, 50, 85, 45, 70].map((h, i) => (
                <div
                  key={i}
                  className="flex-1 rounded-full animate-pulse"
                  style={{
                    height: `${h}%`,
                    background: i % 3 === 0 ? "#eaff00" : i % 2 === 0 ? "#00f2fe" : "#7e22ce",
                    boxShadow: i % 3 === 0 ? "0 0 6px #eaff00" : i % 2 === 0 ? "0 0 6px #00f2fe" : "none",
                    animationDuration: `${0.8 + (i % 5) * 0.22}s`,
                  }}
                />
              ))}
            </div>
          </div>

          {/* Total Business Spotlight + Total Users & Max Level */}
          <div className="relative z-10 flex flex-col gap-3.5">
            <div className="relative p-4 rounded-2xl bg-gradient-to-r from-[#05010d]/95 via-[#090318]/95 to-[#05010d]/95 border border-[#00f2fe]/35 flex items-center justify-between overflow-hidden shadow-inner">
              <div className="pointer-events-none absolute left-0 top-2.5 bottom-2.5 w-[3px] rounded-r-full bg-gradient-to-b from-[#00f2fe] to-[#eaff00]" />
              <div className="pl-2">
                <span className="text-[9px] font-mono font-bold uppercase tracking-widest text-zinc-400 flex items-center gap-1.5">
                  <DollarSign size={12} className="text-[#00f2fe]" />
                  Total Business
                </span>
                <p className="text-2xl sm:text-3xl font-heading font-black text-[#00f2fe] drop-shadow-[0_0_14px_rgba(0,242,254,0.35)] leading-none mt-1">
                  ${stats.totalBiz.toLocaleString("en-IN")}
                </p>
                <span className="block text-[8px] font-mono text-[#00f2fe]/75 uppercase mt-1">
                  CUMULATIVE ALLIANCE
                </span>
              </div>
              <div className="w-11 h-11 rounded-xl bg-[#00f2fe]/15 border border-[#00f2fe]/40 flex items-center justify-center text-[#00f2fe] shadow-[0_0_15px_rgba(0,242,254,0.2)]">
                <DollarSign size={22} />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="relative p-3.5 rounded-2xl bg-[#05010d]/90 border border-purple-500/30 overflow-hidden">
                <div className="pointer-events-none absolute top-0 inset-x-0 h-[1.5px] bg-gradient-to-r from-transparent via-purple-400/60 to-transparent" />
                <span className="text-[9px] font-mono font-bold uppercase tracking-widest text-zinc-400 flex items-center gap-1">
                  <Users size={11} className="text-purple-400" />
                  Total Users
                </span>
                <p className="text-2xl font-heading font-black text-white leading-none mt-1.5">
                  {stats.total}
                </p>
                <span className="block text-[8px] font-mono text-purple-300/75 uppercase mt-1">
                  SYNCHRONIZED SATELLITES
                </span>
              </div>

              <div className="relative p-3.5 rounded-2xl bg-[#05010d]/90 border border-purple-500/30 overflow-hidden">
                <div className="pointer-events-none absolute top-0 inset-x-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#eaff00]/50 to-transparent" />
                <span className="text-[9px] font-mono font-bold uppercase tracking-widest text-zinc-400 flex items-center gap-1">
                  <Layers size={11} className="text-[#eaff00]" />
                  Max Level
                </span>
                <p className="text-2xl font-heading font-black text-purple-200 leading-none mt-1.5">
                  Level {stats.maxLevel}
                </p>
                <span className="block text-[8px] font-mono text-purple-300/75 uppercase mt-1">
                  GENEALOGY DEPTH
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* 2. Tactical Search & Filter Console */}
        <div className="relative rounded-3xl bg-gradient-to-b from-[#0f0524]/95 to-[#06020e]/95 border border-purple-500/30 p-5 shadow-[0_15px_40px_rgba(0,0,0,0.75)] flex flex-col gap-3.5 overflow-hidden">
          <div className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-purple-500/70 to-transparent" />
          <div className="relative">
            <Search className="w-4 h-4 text-[#00f2fe] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search Username or Email"
              className="w-full h-11 pl-10 pr-4 text-xs font-mono text-zinc-100 bg-[#05010d] border border-purple-500/35 rounded-xl outline-none focus:border-[#00f2fe] focus:shadow-[0_0_15px_rgba(0,242,254,0.2)] transition-all placeholder:text-zinc-500"
            />
          </div>

          {/* Segmented Status Switcher */}
          <div className="grid grid-cols-3 gap-1.5 p-1 rounded-xl bg-[#05010d] border border-purple-500/25">
            {[
              { val: "", label: "All Status" },
              { val: "active", label: "Active" },
              { val: "inactive", label: "Inactive" },
            ].map((opt) => {
              const selected = filterStatus === opt.val;
              return (
                <button
                  key={opt.label}
                  type="button"
                  onClick={() => setFilterStatus(opt.val)}
                  className={`py-2 px-2 rounded-lg text-[10px] font-mono font-bold uppercase tracking-wider transition-all cursor-pointer ${
                    selected
                      ? "bg-gradient-to-r from-[#00f2fe] to-[#eaff00] text-black shadow-[0_0_12px_rgba(0,242,254,0.35)]"
                      : "text-zinc-400 hover:text-white hover:bg-white/[0.04]"
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>

          {/* Level Selector */}
          <div className="relative">
            <select
              value={filterLevel}
              onChange={(e) => setFilterLevel(e.target.value)}
              className="w-full h-10 px-3.5 text-xs font-mono font-bold text-zinc-200 bg-[#05010d] border border-purple-500/35 rounded-xl outline-none focus:border-[#eaff00] transition-all cursor-pointer appearance-none pr-8"
            >
              <option value="">All Levels</option>
              {allLevels.map((l) => (
                <option key={l} value={l}>
                  Level {l}
                </option>
              ))}
            </select>
            <Layers className="w-3.5 h-3.5 text-[#eaff00] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
        </div>
      </aside>

      {/* ══════════════════════════════════════════════════════════════════
          RIGHT STAGE: HOLOGRAPHIC NODE STREAM (CARDS/TIMELINE ROSTER)
      ══════════════════════════════════════════════════════════════════ */}
      <section className="xl:col-span-8 xl:h-[640px] min-h-0 flex flex-col gap-4">
        {/* Interactive Sort Toolbar */}
        <div className="shrink-0 flex flex-wrap items-center justify-between gap-2 px-4 py-3 rounded-2xl bg-[#090417]/90 border border-purple-500/25 overflow-x-auto">
          <div className="flex flex-wrap items-center gap-2">
            {[
              { label: "#", col: null },
              { label: "Username", col: "username" },
              { label: "Email", col: "email" },
              { label: "Level", col: "level" },
              { label: "Plan ($)", col: "active_plan" },
              { label: "Status", col: "is_active" },
              { label: "Direct Parent", col: "parent" },
              { label: "Full Chain (Root → User)", col: null },
            ].map((h, i) => (
              <button
                key={i}
                type="button"
                onClick={() => handleSort(h.col)}
                disabled={!h.col}
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[9px] font-mono font-bold uppercase tracking-widest transition-all ${
                  h.col
                    ? sortCol === h.col
                      ? "bg-[#00f2fe]/15 text-[#00f2fe] border border-[#00f2fe]/40 cursor-pointer"
                      : "bg-white/[0.03] text-zinc-400 border border-purple-500/20 hover:text-white hover:border-purple-400/50 cursor-pointer"
                    : "text-zinc-500 cursor-default"
                }`}
              >
                <span>{h.label}</span>
                {h.col && <SortIcon col={h.col} />}
              </button>
            ))}
          </div>
        </div>

        {/* Sculpted Node Stream Items (Internal Scroll) */}
        <div className="flex-1 min-h-0 overflow-y-auto pr-1.5 custom-scroll">
          {filtered.length === 0 ? (
            <div className="rounded-3xl bg-[#090417]/90 border border-purple-500/25 py-16 text-center text-zinc-400 font-mono text-xs">
              Result not found
            </div>
          ) : (
            <div className="flex flex-col gap-3">
            {paginatedData.map((r, i) => {
              const tablePlan =
                Number(r.retopup_amount) > 0
                  ? Number(r.retopup_amount)
                  : Number(r.active_plan) || 0;
              const lvlTheme = levelColorMap[r.level % levelColorMap.length];
              const initial = r.username?.substring(0, 2).toUpperCase() || "??";
              const isActive = r.is_active === "active";
              const rowNum = (currentPage - 1) * USERS_PER_PAGE + i + 1;

              return (
                <div
                  key={r.id || i}
                  className="group relative rounded-2xl bg-gradient-to-r from-[#11062b]/90 via-[#0a041a]/95 to-[#06020e]/95 border border-purple-500/25 hover:border-[#00f2fe]/60 p-4 sm:px-5 transition-all duration-300 shadow-[0_10px_30px_rgba(0,0,0,0.45)] overflow-hidden"
                >
                  {/* Left Status Laser Edge */}
                  <div
                    className={`pointer-events-none absolute left-0 top-3 bottom-3 w-[3px] rounded-r-full ${
                      isActive
                        ? "bg-gradient-to-b from-[#00f2fe] to-[#eaff00] shadow-[0_0_10px_#eaff00]"
                        : "bg-rose-500/70"
                    }`}
                  />

                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-3.5 pl-2">
                    {/* Left: Index + Avatar + Identity */}
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="w-7 text-center font-mono text-[11px] font-bold text-zinc-500 group-hover:text-[#00f2fe] shrink-0">
                        {String(rowNum).padStart(2, "0")}
                      </span>

                      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500/25 to-[#00f2fe]/15 border border-[#00f2fe]/40 flex items-center justify-center text-xs font-heading font-black text-[#00f2fe] shrink-0 group-hover:scale-105 transition-transform">
                        {initial}
                      </div>

                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-heading font-bold text-white text-sm sm:text-base group-hover:text-[#00f2fe] transition-colors italic truncate">
                            @{r.username}
                          </span>
                          <span
                            className={`inline-block px-2 py-0.5 rounded-full text-[9px] font-mono font-black border uppercase tracking-wider ${lvlTheme.bg} ${lvlTheme.text} ${lvlTheme.border}`}
                          >
                            L{r.level}
                          </span>
                        </div>
                        <p className="text-zinc-400 text-xs font-mono truncate mt-0.5">{r.email}</p>
                      </div>
                    </div>

                    {/* Right: Plan + Status + Direct Parent */}
                    <div className="flex flex-wrap items-center gap-3 sm:gap-5 md:justify-end pl-10 md:pl-0">
                      <div className="flex flex-col md:items-end">
                        <span
                          className={`font-mono font-black text-base ${
                            tablePlan > 0 ? "text-[#eaff00] drop-shadow-[0_0_8px_rgba(234,255,0,0.3)]" : "text-zinc-500"
                          }`}
                        >
                          ${tablePlan.toLocaleString()}
                        </span>
                        {Number(r.retopup_amount) > 0 && (
                          <span className="text-[8px] font-mono font-bold text-[#00f2fe] uppercase tracking-wider">
                            Retopup
                          </span>
                        )}
                      </div>

                      <span
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[9px] font-mono font-black uppercase tracking-wider border ${
                          isActive
                            ? "bg-emerald-500/15 text-emerald-300 border-emerald-500/35 shadow-[0_0_8px_rgba(52,211,153,0.2)]"
                            : "bg-rose-500/15 text-rose-300 border-rose-500/30"
                        }`}
                      >
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${
                            isActive ? "bg-emerald-400 animate-pulse" : "bg-rose-400"
                          }`}
                        />
                        {r.is_active}
                      </span>

                      <div>
                        {r.parent ? (
                          <span className="text-xs font-mono font-bold text-purple-300 group-hover:text-white transition-colors italic">
                            @{r.parent}
                          </span>
                        ) : (
                          <span className="px-2.5 py-0.5 rounded-full text-[8px] font-mono font-bold bg-[#eaff00]/15 text-[#eaff00] border border-[#eaff00]/30 tracking-widest uppercase">
                            ROOT
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Bottom Genealogy Chain Breadcrumb Strip */}
                  <div className="mt-3 pt-2.5 border-t border-purple-500/15 pl-2 flex items-center flex-wrap gap-1.5">
                    {r.chain.map((u, idx) => (
                      <React.Fragment key={idx}>
                        <span
                          className={`text-[10px] font-mono ${
                            idx === r.chain.length - 1
                              ? "font-bold text-[#00f2fe]"
                              : "text-zinc-500"
                          }`}
                        >
                          {u}
                        </span>
                        {idx < r.chain.length - 1 && (
                          <ChevronRight size={10} className="text-purple-400/60 shrink-0" />
                        )}
                      </React.Fragment>
                    ))}
                  </div>
                </div>
              );
            })}
            </div>
          )}
        </div>

        {totalPages > 1 && (
          <div className="shrink-0 pt-2">
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={handlePagination}
            />
          </div>
        )}
      </section>
    </div>
  );

  if (!data) {
    return (
      <div className="w-full min-h-screen bg-[#06020e] text-zinc-100 flex flex-col font-body p-4 sm:p-6 md:p-8 space-y-6 relative overflow-hidden">
        {/* Ambient Glow Lights */}
        <div className="pointer-events-none absolute top-0 left-1/4 w-[600px] h-[300px] bg-purple-600/10 blur-[130px] rounded-full -z-10" />
        <div className="pointer-events-none absolute top-40 right-10 w-[450px] h-[350px] bg-cyan-500/10 blur-[130px] rounded-full -z-10" />

        {/* ── OPEN EDITORIAL COMMAND HEADER (NO BOXY CONTAINER) ── */}
        <div className="max-w-screen-2xl mx-auto w-full flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 pb-4 border-b border-purple-500/20">
          <div>
            <h2 className="text-2xl md:text-3xl font-heading font-black italic tracking-tighter uppercase leading-none text-white">
              Network <span className="bg-gradient-to-r from-[#00f2fe] to-[#eaff00] bg-clip-text text-transparent">Engine</span>
            </h2>
            <p className="text-zinc-400 text-[10px] font-mono mt-2 tracking-[0.2em] uppercase">
              Node Alpha: <strong className="text-white">{myprofile?.username || auth?.username}</strong>
              <span className="mx-2 text-purple-500/60">/</span>
              <span className="text-[#00f2fe]">Node User: {myprofile?.fullname || auth?.fullname}</span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
            <button
              type="button"
              onClick={handleRefresh}
              disabled={isRefreshing}
              className="flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-mono font-bold tracking-wider uppercase text-black bg-gradient-to-r from-[#00f2fe] to-[#eaff00] shadow-[0_0_20px_rgba(0,242,254,0.4)] hover:scale-102 active:scale-95 transition-all cursor-pointer ml-auto sm:ml-0 disabled:opacity-50"
            >
              <RefreshCw size={14} className={isRefreshing ? "animate-spin" : ""} /> REBOOT
            </button>
          </div>
        </div>

        {/* Content Area */}
        <div className="max-w-screen-2xl mx-auto w-full">
          {content}
        </div>
      </div>
    );
  }

  return content;
};

export default TeamTableView;

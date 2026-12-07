import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Loader from "../../common/Loader";
import {
  Search,
  ChevronLeft,
  ChevronRight,
  Activity,
  Zap,
  Shield,
  Sparkles,
  LayoutGrid,
  List,
  Clock,
  Radio,
  ArrowUpRight,
  SlidersHorizontal,
} from "lucide-react";

export default function CyberTransactionLedger({
  variant = "default",
  defaultView = "table",
  title = "Transaction Ledger",
  subtitle = "Live Transaction Stream",
  userInitials = "NG",
  stats = [],
  tabs = [],
  activeTab = "all",
  onTabChange = () => {},
  searchTerm = "",
  onSearchChange = () => {},
  searchPlaceholder = "Search by Ref, Amount, User…",
  headers = [],
  loading = false,
  data = [],
  renderRow,
  renderCard,
  pagination = {
    currentPage: 1,
    totalPages: 1,
    onPrev: () => {},
    onNext: () => {},
    totalFiltered: 0,
  },
}) {
  const [viewMode, setViewMode] = useState(defaultView); // "table" | "grid"

  // Primary revenue stat & remaining stats
  const revenueStat = stats.find((s) => s.label?.toLowerCase().includes("revenue")) || stats[1] || stats[0];
  const otherStats = stats.filter((s) => s !== revenueStat);

  const renderSearchBox = (roundedClass = "rounded-xl") => (
    <div className="relative flex-1 md:w-72">
      <input
        type="text"
        value={searchTerm}
        onChange={(e) => onSearchChange(e.target.value)}
        placeholder={searchPlaceholder}
        className={`w-full h-11 pl-4 pr-10 text-xs font-mono text-zinc-100 bg-[#06020c]/90 border border-purple-500/35 ${roundedClass} outline-none focus:border-[#00f2fe] focus:shadow-[0_0_15px_rgba(0,242,254,0.3)] transition-all placeholder:text-zinc-500`}
      />
      <Search
        size={16}
        className="absolute right-3.5 top-1/2 -translate-y-1/2 text-purple-400 pointer-events-none"
      />
    </div>
  );

  const renderViewToggle = (roundedClass = "rounded-xl") => (
    <div className={`flex items-center bg-[#06020c] border border-purple-500/30 ${roundedClass} p-1 shrink-0`}>
      <button
        onClick={() => setViewMode("table")}
        className={`p-2 rounded-lg transition-all cursor-pointer ${
          viewMode === "table"
            ? "bg-purple-600/40 text-[#00f2fe] shadow-[0_0_10px_rgba(0,242,254,0.3)]"
            : "text-zinc-500 hover:text-zinc-200"
        }`}
        title="Quantum Table View"
      >
        <List size={16} />
      </button>
      <button
        onClick={() => setViewMode("grid")}
        className={`p-2 rounded-lg transition-all cursor-pointer ${
          viewMode === "grid"
            ? "bg-purple-600/40 text-[#00f2fe] shadow-[0_0_10px_rgba(0,242,254,0.3)]"
            : "text-zinc-500 hover:text-zinc-200"
        }`}
        title="Cyber Grid Cards View"
      >
        <LayoutGrid size={16} />
      </button>
    </div>
  );

  const renderTabsBlock = () =>
    tabs.length > 1 ? (
      <div className="flex gap-2 flex-wrap p-2.5 rounded-2xl bg-[#0b051b]/90 border border-purple-500/20 backdrop-blur-xl">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => onTabChange(tab)}
            className={`px-4 py-2 rounded-xl text-[11px] font-mono font-bold uppercase tracking-wider transition-all cursor-pointer ${
              activeTab === tab
                ? "bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-[0_0_15px_rgba(168,85,247,0.4)] border border-purple-400/50"
                : "bg-[#06020c] text-zinc-400 hover:text-white border border-purple-500/20 hover:border-purple-500/40"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>
    ) : null;

  const renderLedgerBody = ({ borderless = false, topLineClass = "via-[#00f2fe] via-[#a855f7]", scrollClass = "" } = {}) => {
    if (loading) {
      return (
        <div className="flex justify-center items-center h-80 rounded-3xl bg-[#0c051e]/80 border border-purple-500/30">
          <Loader />
        </div>
      );
    }
    if (!data.length) {
      return (
        <div className="relative rounded-3xl bg-gradient-to-b from-[#110729]/95 via-[#0c051e]/95 to-[#07030e]/95 border border-purple-500/30 p-12 sm:p-16 text-center backdrop-blur-3xl shadow-[0_20px_50px_rgba(0,0,0,0.85)] overflow-hidden">
          <div className="relative w-20 h-20 mx-auto rounded-3xl bg-purple-500/15 border border-purple-500/40 flex items-center justify-center text-[#00f2fe] shadow-[0_0_35px_rgba(0,242,254,0.3)] mb-5">
            <Zap size={36} />
            <span className="absolute inset-0 rounded-3xl border border-cyan-400/40 animate-ping opacity-30" />
          </div>
          <h3 className="font-heading text-lg sm:text-xl font-black text-white tracking-wide m-0">
            No Settlement Records Located
          </h3>
          <p className="mt-2 text-xs font-mono text-zinc-400 tracking-widest uppercase m-0 max-w-md mx-auto">
            REAL-TIME LEDGER ENGINE IS SYNCHRONIZED AND AWAITING INFLOW
          </p>
        </div>
      );
    }
    if (viewMode === "grid") {
      return (
        <div className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 ${scrollClass}`}>
          {data.map((item, index) => {
            if (renderCard) return renderCard(item, index);
            return (
              <motion.div
                key={item?.id ?? index}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.03 }}
                className="relative rounded-3xl bg-gradient-to-b from-[#13072e]/95 via-[#0d0520]/95 to-[#080312]/95 border border-purple-500/30 p-5 backdrop-blur-2xl shadow-[0_15px_30px_rgba(0,0,0,0.7)] overflow-hidden hover:border-[#00f2fe]/60 transition-all group"
              >
                <div className={`absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent ${topLineClass} to-transparent opacity-75`} />
                <div className="flex items-center justify-between mb-3">
                  <span className="font-mono text-xs font-bold text-zinc-500">REF #{index + 1}</span>
                  <span className="font-mono text-base font-black text-emerald-400 drop-shadow-[0_0_8px_rgba(52,211,153,0.3)]">
                    +{item?.amount ? `$${item.amount}` : "N/A"}
                  </span>
                </div>
                <div className="bg-[#070312]/80 border border-purple-500/20 rounded-xl p-3 my-3">
                  <span className="text-[9px] font-mono uppercase tracking-widest text-zinc-500 block">DETAILS</span>
                  <span className="text-xs font-mono text-zinc-300 font-bold block mt-0.5 truncate">
                    {item?.type || item?.email || item?.transaction_by || "Settlement Record"}
                  </span>
                </div>
                <div className="pt-2 border-t border-purple-500/20 flex items-center justify-between text-xs font-mono text-zinc-400">
                  <span>{item?.percent ? `${item.percent}%` : "100%"}</span>
                  <span>{item?.createdAt ? new Date(item.createdAt).toLocaleDateString() : "Live"}</span>
                </div>
              </motion.div>
            );
          })}
        </div>
      );
    }

    return (
      <div
        className={
          borderless
            ? `overflow-x-auto custom-scroll ${scrollClass}`
            : `relative rounded-3xl bg-gradient-to-b from-[#110729]/95 via-[#0c051e]/95 to-[#07030e]/95 backdrop-blur-3xl border border-purple-500/30 shadow-[0_25px_60px_rgba(0,0,0,0.85)] overflow-hidden ${scrollClass}`
        }
      >
        {!borderless && (
          <div className={`h-[2px] w-full bg-gradient-to-r from-transparent ${topLineClass} to-transparent shrink-0 opacity-75`} />
        )}
        <div className="overflow-x-auto custom-scroll">
          <table className="w-full border-separate border-spacing-0 min-w-[720px]">
            <thead>
              <tr className={borderless ? "border-b border-[#00f2fe]/25" : "bg-[#070312]/95 border-b border-purple-500/20"}>
                {headers.map((h, i) => (
                  <th
                    key={i}
                    className="px-6 py-4 font-mono text-[9px] font-bold tracking-[2px] uppercase text-zinc-400 border-b border-purple-500/20 whitespace-nowrap text-left"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-purple-500/10">
              <AnimatePresence>{data.map((item, index) => renderRow(item, index))}</AnimatePresence>
            </tbody>
          </table>
        </div>
      </div>
    );
  };

  const renderPaginationBlock = () =>
    !loading ? (
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 rounded-2xl bg-[#0b051b]/80 border border-purple-500/20 backdrop-blur-xl">
        <p className="text-xs font-mono font-medium tracking-wider text-zinc-400 m-0">
          VIEWING{" "}
          <span className="text-white font-bold">
            PAGE {pagination.currentPage} OF {pagination.totalPages}
          </span>
        </p>

        <div className="flex items-center gap-2">
          <button
            onClick={pagination.onPrev}
            disabled={pagination.currentPage <= 1}
            className="px-4 py-2 rounded-xl font-mono text-xs font-bold uppercase transition-all flex items-center gap-1.5 bg-[#06020c] text-zinc-300 border border-purple-500/30 hover:border-[#00f2fe] hover:text-[#00f2fe] disabled:opacity-30 disabled:pointer-events-none cursor-pointer"
          >
            <ChevronLeft size={14} />
            <span>PREV</span>
          </button>

          <button
            onClick={pagination.onNext}
            disabled={pagination.currentPage >= pagination.totalPages}
            className="px-4 py-2 rounded-xl font-mono text-xs font-bold uppercase transition-all flex items-center gap-1.5 bg-[#06020c] text-zinc-300 border border-purple-500/30 hover:border-[#00f2fe] hover:text-[#00f2fe] disabled:opacity-30 disabled:pointer-events-none cursor-pointer"
          >
            <span>NEXT</span>
            <ChevronRight size={14} />
          </button>
        </div>
      </div>
    ) : null;

  // ══════════════════════════════════════════════════════════════════════
  // VARIANT 1: "roi" — SPLIT-PANE TRADING TERMINAL (Yield Curve + Equalizer + Scroll Ledger)
  // ══════════════════════════════════════════════════════════════════════
  if (variant === "roi") {
    return (
      <div className="min-h-screen bg-[#06020e] text-zinc-100 p-4 sm:p-6 md:p-8 font-body relative overflow-hidden">
        <div className="pointer-events-none absolute -top-24 left-1/4 w-[650px] h-[350px] bg-purple-600/15 blur-[150px] rounded-full -z-10" />
        <div className="pointer-events-none absolute bottom-10 right-10 w-[500px] h-[300px] bg-cyan-500/10 blur-[140px] rounded-full -z-10" />
        <div className="max-w-screen-2xl mx-auto space-y-5 relative z-10">
          {/* Compact Top Ticker Header */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-[#00f2fe]/25"
          >
            <div className="flex items-center gap-3.5">
              <div className="relative w-12 h-12 rounded-2xl bg-[#00f2fe]/15 border border-[#00f2fe]/40 flex items-center justify-center font-heading font-black text-[#00f2fe] shadow-[0_0_20px_rgba(0,242,254,0.25)]">
                <div className="absolute inset-0 rounded-2xl border border-dashed border-[#00f2fe]/40 animate-[spin_14s_linear_infinite]" />
                {userInitials}
              </div>
              <div>
                <h1 className="font-heading text-xl sm:text-2xl font-black text-white m-0">{title}</h1>
                <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#00f2fe] m-0 flex items-center gap-1.5 mt-0.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#eaff00] animate-ping" />
                  {subtitle}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3 w-full md:w-auto">
              {renderSearchBox("rounded-full")}
              {renderViewToggle("rounded-full")}
            </div>
          </motion.div>

          <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
            <aside className="xl:col-span-4 xl:sticky xl:top-6 flex flex-col gap-4">
              {revenueStat && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="relative rounded-3xl bg-gradient-to-br from-[#160736]/95 via-[#0b041c]/95 to-[#06020e]/95 border border-[#eaff00]/35 p-6 shadow-[0_20px_45px_rgba(0,0,0,0.8)] overflow-hidden"
                >
                  <div className="absolute top-0 inset-x-0 h-[2.5px] bg-gradient-to-r from-[#00f2fe] via-[#a855f7] to-[#eaff00]" />
                  <span className="pointer-events-none absolute top-3 left-3 w-2 h-2 border-t-2 border-l-2 border-[#00f2fe]" />
                  <span className="pointer-events-none absolute bottom-3 right-3 w-2 h-2 border-b-2 border-r-2 border-[#eaff00]" />

                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-zinc-400">
                      {revenueStat.label}
                    </span>
                    <div className="flex items-end gap-1 h-4">
                      {[40, 80, 55, 100, 65].map((h, i) => (
                        <span
                          key={i}
                          className="w-1 rounded-full bg-[#eaff00] animate-pulse"
                          style={{ height: `${h}%`, animationDuration: `${0.7 + i * 0.15}s` }}
                        />
                      ))}
                    </div>
                  </div>

                  <h2 className="font-mono text-3xl sm:text-4xl font-black text-[#eaff00] drop-shadow-[0_0_14px_rgba(234,255,0,0.4)] m-0">
                    {revenueStat.value}
                  </h2>

                  {/* Animated Yield Sparkline */}
                  <svg className="w-full h-10 mt-3 opacity-80" viewBox="0 0 200 40" fill="none">
                    <path
                      d="M0 32 Q 35 10, 70 24 T 140 14 T 200 6"
                      stroke="url(#roiSparkGrad)"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    />
                    <defs>
                      <linearGradient id="roiSparkGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#00f2fe" />
                        <stop offset="100%" stopColor="#eaff00" />
                      </linearGradient>
                    </defs>
                  </svg>

                  <div className="mt-2 pt-3 border-t border-purple-500/20 flex items-center justify-between text-[10px] font-mono text-[#00f2fe]">
                    <span>REAL-TIME SETTLED</span>
                    <span className="text-[#eaff00] font-bold">100% SYNCHRONIZED</span>
                  </div>
                </motion.div>
              )}

              <div className="flex flex-col gap-3">
                {otherStats.map((s, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.06 }}
                    className="relative p-4 rounded-2xl bg-[#0b041c]/90 border border-purple-500/25 hover:border-[#00f2fe]/50 flex items-center justify-between transition-all overflow-hidden"
                  >
                    <div className="absolute left-0 top-2.5 bottom-2.5 w-[3px] rounded-r-full bg-gradient-to-b from-[#00f2fe] to-purple-500" />
                    <span className="pl-2 text-[10px] font-mono font-bold uppercase tracking-widest text-zinc-400">{s.label}</span>
                    <span className="font-mono text-xl font-black text-white">{s.value}</span>
                  </motion.div>
                ))}
              </div>
              {renderTabsBlock()}
            </aside>
            <section className="xl:col-span-8 flex flex-col gap-4">
              {renderLedgerBody({ topLineClass: "via-[#00f2fe] via-[#eaff00]" })}
              {renderPaginationBlock()}
            </section>
          </div>
        </div>
      </div>
    );
  }

  // ══════════════════════════════════════════════════════════════════════
  // VARIANT 2: "referral" — ASYMMETRIC 7+5 SPLIT HERO + ORBITAL MONOGRAM + DOSSIER
  // ══════════════════════════════════════════════════════════════════════
  if (variant === "referral") {
    return (
      <div className="min-h-screen bg-[#06020e] text-zinc-100 p-4 sm:p-6 md:p-8 font-body relative overflow-hidden">
        <div className="pointer-events-none absolute top-20 right-1/4 w-[600px] h-[350px] bg-cyan-500/12 blur-[150px] rounded-full -z-10" />
        <div className="max-w-7xl mx-auto space-y-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="lg:col-span-7 relative rounded-3xl bg-gradient-to-br from-[#120729]/95 to-[#06020e]/95 border border-purple-500/35 p-6 flex flex-col justify-between gap-5 overflow-hidden"
            >
              <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-[#00f2fe] to-transparent" />
              <div className="flex items-center gap-4">
                <div className="relative w-14 h-14 rounded-2xl bg-purple-500/20 border border-[#00f2fe]/40 flex items-center justify-center font-heading font-black text-[#00f2fe] shadow-[0_0_20px_rgba(0,242,254,0.25)]">
                  <div className="absolute inset-0 rounded-2xl border border-dashed border-[#00f2fe]/50 animate-[spin_12s_linear_infinite]" />
                  {userInitials}
                </div>
                <div>
                  <h1 className="font-heading text-2xl sm:text-3xl font-black text-white m-0">{title}</h1>
                  <p className="text-xs font-mono uppercase tracking-widest text-zinc-400 m-0 mt-1 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#00f2fe] animate-ping" />
                    {subtitle}
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-3 divide-x divide-purple-500/25 rounded-2xl bg-[#05010d]/90 border border-purple-500/25">
                {otherStats.map((s, idx) => (
                  <div key={idx} className="p-3.5 hover:bg-white/[0.02] transition-colors">
                    <span className="text-[9px] font-mono uppercase tracking-widest text-zinc-400 block">{s.label}</span>
                    <span className="font-mono text-lg sm:text-2xl font-black text-white mt-1 block">{s.value}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.08 }}
              className="lg:col-span-5 relative rounded-3xl bg-gradient-to-br from-[#18083a]/95 to-[#06020e]/95 border border-[#eaff00]/35 p-6 flex flex-col justify-between gap-4 overflow-hidden"
            >
              <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-[#eaff00] to-transparent" />
              {revenueStat && (
                <div className="flex items-start justify-between">
                  <div>
                    <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#eaff00]">{revenueStat.label}</span>
                    <h2 className="font-mono text-3xl sm:text-4xl font-black text-white drop-shadow-[0_0_12px_rgba(234,255,0,0.35)] m-0 mt-1">{revenueStat.value}</h2>
                  </div>
                  <div className="flex items-end gap-1 h-8 opacity-75">
                    {[45, 90, 60, 100, 70].map((h, i) => (
                      <span
                        key={i}
                        className="w-1 rounded-full bg-[#eaff00] animate-pulse"
                        style={{ height: `${h}%`, animationDuration: `${0.6 + i * 0.15}s` }}
                      />
                    ))}
                  </div>
                </div>
              )}
              <div className="flex items-center gap-2.5">
                {renderSearchBox()}
                {renderViewToggle()}
              </div>
            </motion.div>
          </div>
          {renderTabsBlock()}
          {renderLedgerBody({ borderless: true })}
          {renderPaginationBlock()}
        </div>
      </div>
    );
  }

  // ══════════════════════════════════════════════════════════════════════
  // VARIANT 3: "diff-referral" — OPEN EDITORIAL HEADER + DIVIDED LASER KPI RIBBON
  // ══════════════════════════════════════════════════════════════════════
  if (variant === "diff-referral") {
    return (
      <div className="min-h-screen bg-[#06020e] text-zinc-100 p-4 sm:p-6 md:p-8 font-body relative overflow-hidden">
        <div className="pointer-events-none absolute -top-20 left-1/3 w-[600px] h-[300px] bg-purple-600/15 blur-[140px] rounded-full -z-10" />
        <div className="max-w-7xl mx-auto space-y-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-4 border-b border-purple-500/25"
          >
            <div>
              <span className="text-[10px] font-mono font-bold uppercase tracking-[0.25em] text-[#00f2fe] flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#00f2fe] animate-ping" />
                {subtitle}
              </span>
              <h1 className="font-heading text-2xl sm:text-4xl font-black italic text-white m-0 mt-1">{title}</h1>
            </div>
            <div className="flex items-center gap-3 w-full md:w-auto">
              {renderSearchBox("rounded-full")}
              {renderViewToggle("rounded-full")}
            </div>
          </motion.div>
          <div className="relative grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-purple-500/25 border-b border-purple-500/25 pb-4">
            {stats.map((s, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05 }}
                className="px-4 py-2 group"
              >
                <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-400 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#00f2fe] group-hover:animate-ping" />
                  {s.label}
                </span>
                <span className={`font-mono text-2xl sm:text-3xl font-black mt-1 block ${s.accent === "gold" ? "text-[#eaff00]" : s.accent === "teal" ? "text-[#00f2fe]" : "text-white"}`}>
                  {s.value}
                </span>
              </motion.div>
            ))}
          </div>
          {renderTabsBlock()}
          {renderLedgerBody({ borderless: true })}
          {renderPaginationBlock()}
        </div>
      </div>
    );
  }

  // ══════════════════════════════════════════════════════════════════════
  // VARIANT 4: "overriding" — RIGHT-ANCHORED RADIAL COMMAND SIDEBAR (Ledger Left 8 + Sidebar Right 4)
  // ══════════════════════════════════════════════════════════════════════
  if (variant === "overriding") {
    return (
      <div className="min-h-screen bg-[#06020e] text-zinc-100 p-4 sm:p-6 md:p-8 font-body relative overflow-hidden">
        <div className="pointer-events-none absolute top-20 left-1/4 w-[600px] h-[350px] bg-purple-600/12 blur-[150px] rounded-full -z-10" />
        <div className="max-w-screen-2xl mx-auto grid grid-cols-1 xl:grid-cols-12 gap-6 items-start relative z-10">
          <div className="xl:col-span-8 flex flex-col gap-5 order-2 xl:order-1">
            {renderTabsBlock()}
            {renderLedgerBody({ topLineClass: "via-purple-500 via-[#00f2fe]" })}
            {renderPaginationBlock()}
          </div>
          <aside className="xl:col-span-4 xl:sticky xl:top-6 flex flex-col gap-4 order-1 xl:order-2">
            <motion.div
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              className="relative rounded-3xl bg-gradient-to-b from-[#150732]/95 to-[#06020e]/95 border border-purple-500/35 p-6 space-y-5 overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.8)]"
            >
              <div className="absolute top-0 inset-x-0 h-[2.5px] bg-gradient-to-r from-[#7e22ce] via-[#00f2fe] to-[#eaff00]" />
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="font-heading text-2xl font-black text-white m-0">{title}</h1>
                  <p className="text-[10px] font-mono uppercase tracking-widest text-[#00f2fe] mt-1 m-0 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#eaff00] animate-ping" />
                    {subtitle}
                  </p>
                </div>
                <div className="relative w-12 h-12 rounded-2xl bg-[#00f2fe]/15 border border-[#00f2fe]/40 flex items-center justify-center font-heading font-black text-[#00f2fe]">
                  <div className="absolute inset-0 rounded-2xl border border-dashed border-[#00f2fe]/40 animate-[spin_10s_linear_infinite]" />
                  {userInitials}
                </div>
              </div>
              <div className="flex items-center gap-2">
                {renderSearchBox()}
                {renderViewToggle()}
              </div>
              <div className="space-y-2.5 pt-2 border-t border-purple-500/20">
                {stats.map((s, idx) => (
                  <div key={idx} className="relative flex items-center justify-between p-3.5 rounded-xl bg-[#05010d]/90 border border-purple-500/25 overflow-hidden">
                    <div className="absolute left-0 top-2 bottom-2 w-[3px] rounded-r-full bg-[#00f2fe]" />
                    <span className="pl-2 text-[10px] font-mono uppercase tracking-wider text-zinc-400">{s.label}</span>
                    <span className={`font-mono text-base font-black ${s.accent === "gold" ? "text-[#eaff00]" : "text-white"}`}>{s.value}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </aside>
        </div>
      </div>
    );
  }

  // ══════════════════════════════════════════════════════════════════════
  // VARIANT 5: "diff-overriding" — INVERTED LEDGER-FIRST DECK (Ledger Top, Animated Stats Dock Bottom)
  // ══════════════════════════════════════════════════════════════════════
  if (variant === "diff-overriding") {
    return (
      <div className="min-h-screen bg-[#06020e] text-zinc-100 p-4 sm:p-6 md:p-8 font-body relative overflow-hidden">
        <div className="max-w-7xl mx-auto space-y-5 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            className="relative flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl bg-[#0b041c]/90 border border-purple-500/30 overflow-hidden"
          >
            <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-[#eaff00] via-purple-500 to-[#00f2fe]" />
            <div className="flex items-center gap-3">
              <span className="w-2.5 h-2.5 rounded-full bg-[#eaff00] shadow-[0_0_10px_#eaff00] animate-pulse" />
              <h1 className="font-heading text-xl sm:text-2xl font-black text-white m-0">{title}</h1>
              <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-400 hidden sm:inline">/ {subtitle}</span>
            </div>
            <div className="flex items-center gap-3 w-full sm:w-auto">
              {renderSearchBox()}
              {renderViewToggle()}
            </div>
          </motion.div>
          {renderTabsBlock()}
          {renderLedgerBody({ topLineClass: "via-[#eaff00] via-purple-500" })}
          {renderPaginationBlock()}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {stats.map((s, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05 }}
                className="relative p-4 rounded-2xl bg-gradient-to-r from-[#11062b] to-[#06020e] border border-purple-500/30 overflow-hidden group hover:border-[#eaff00]/50 transition-all"
              >
                <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-[#eaff00]/60 to-transparent" />
                <span className="text-[9px] font-mono uppercase tracking-widest text-zinc-400 block">{s.label}</span>
                <span className={`font-mono text-xl font-black mt-1 block ${s.accent === "gold" ? "text-[#eaff00]" : "text-[#00f2fe]"}`}>{s.value}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // ══════════════════════════════════════════════════════════════════════
  // VARIANT 6: "reward" — CENTERED PRESTIGE SHOWCASE WITH SPINNING ORBITAL CREST
  // ══════════════════════════════════════════════════════════════════════
  if (variant === "reward") {
    return (
      <div className="min-h-screen bg-[#06020e] text-zinc-100 p-4 sm:p-6 md:p-8 font-body relative overflow-hidden">
        <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[300px] bg-emerald-500/12 blur-[140px] rounded-full -z-10" />
        <div className="max-w-7xl mx-auto space-y-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center max-w-2xl mx-auto space-y-3 pt-2"
          >
            <div className="relative w-16 h-16 mx-auto rounded-full bg-gradient-to-br from-emerald-500/25 to-[#eaff00]/20 border border-emerald-400/50 flex items-center justify-center font-heading font-black text-emerald-300 shadow-[0_0_30px_rgba(52,211,153,0.35)]">
              <div className="absolute -inset-1.5 rounded-full border border-dashed border-[#eaff00]/50 animate-[spin_12s_linear_infinite]" />
              {userInitials}
            </div>
            <h1 className="font-heading text-2xl sm:text-4xl font-black text-white m-0">{title}</h1>
            <p className="text-xs font-mono uppercase tracking-[0.25em] text-emerald-300 m-0">{subtitle}</p>
            <div className="flex items-center justify-center gap-3 pt-2">
              {renderSearchBox("rounded-full")}
              {renderViewToggle("rounded-full")}
            </div>
          </motion.div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
            {stats.map((s, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05 }}
                className="px-5 py-4 rounded-full bg-[#0b041c]/90 border border-emerald-500/35 hover:border-[#eaff00]/60 flex items-center justify-between gap-2 transition-all"
              >
                <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-400 truncate">{s.label}</span>
                <span className="font-mono text-base sm:text-lg font-black text-[#eaff00] shrink-0">{s.value}</span>
              </motion.div>
            ))}
          </div>
          {renderTabsBlock()}
          {renderLedgerBody({ topLineClass: "via-emerald-400 via-[#eaff00]" })}
          {renderPaginationBlock()}
        </div>
      </div>
    );
  }

  // ══════════════════════════════════════════════════════════════════════
  // VARIANT 7: "gto" — GLOBAL SPECTRUM METER + ANIMATED PULSE BAR
  // ══════════════════════════════════════════════════════════════════════
  if (variant === "gto") {
    return (
      <div className="min-h-screen bg-[#06020e] text-zinc-100 p-4 sm:p-6 md:p-8 font-body relative overflow-hidden">
        <div className="max-w-7xl mx-auto space-y-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="relative rounded-3xl bg-gradient-to-br from-[#120729]/95 to-[#06020e]/95 border border-[#00f2fe]/35 p-6 space-y-5 overflow-hidden"
          >
            <div className="absolute top-0 inset-x-0 h-[2.5px] bg-gradient-to-r from-[#00f2fe] via-[#a855f7] to-emerald-400" />
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-[#00f2fe] flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#00f2fe] animate-ping" />
                  {subtitle}
                </span>
                <h1 className="font-heading text-2xl sm:text-3xl font-black text-white m-0 mt-1">{title}</h1>
              </div>
              <div className="flex items-center gap-3">
                {renderSearchBox()}
                {renderViewToggle()}
              </div>
            </div>
            <div className="h-3 w-full rounded-full bg-[#05010d] p-0.5 flex gap-1.5 overflow-hidden border border-purple-500/25">
              <div className="h-full w-2/5 rounded-full bg-[#00f2fe] animate-pulse" />
              <div className="h-full w-1/4 rounded-full bg-[#eaff00]" />
              <div className="h-full w-1/5 rounded-full bg-purple-500" />
              <div className="h-full flex-1 rounded-full bg-emerald-400" />
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-1">
              {stats.map((s, idx) => (
                <div key={idx} className="border-l-2 border-[#00f2fe]/60 pl-3">
                  <span className="text-[9px] font-mono uppercase tracking-widest text-zinc-400 block">{s.label}</span>
                  <span className="font-mono text-xl font-black text-white">{s.value}</span>
                </div>
              ))}
            </div>
          </motion.div>
          {renderTabsBlock()}
          {renderLedgerBody({ topLineClass: "via-[#00f2fe] via-emerald-400" })}
          {renderPaginationBlock()}
        </div>
      </div>
    );
  }

  // ══════════════════════════════════════════════════════════════════════
  // VARIANT 8: "turnover" — LEFT COMPACT KPI STACK (3 COLS) + RIGHT LEDGER (9 COLS)
  // ══════════════════════════════════════════════════════════════════════
  if (variant === "turnover") {
    return (
      <div className="min-h-screen bg-[#06020e] text-zinc-100 p-4 sm:p-6 md:p-8 font-body relative overflow-hidden">
        <div className="max-w-screen-2xl mx-auto space-y-5 relative z-10">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-purple-500/20">
            <div>
              <h1 className="font-heading text-2xl sm:text-3xl font-black text-white m-0">{title}</h1>
              <p className="text-[10px] font-mono uppercase tracking-widest text-purple-300 mt-1 m-0 flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-ping" />
                {subtitle}
              </p>
            </div>
            <div className="flex items-center gap-3">
              {renderSearchBox()}
              {renderViewToggle()}
            </div>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-3 flex flex-col gap-3">
              {stats.map((s, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  className="relative p-4 rounded-2xl bg-[#0b041c]/95 border border-purple-500/30 hover:border-[#00f2fe]/50 overflow-hidden transition-all"
                >
                  <div className="absolute left-0 top-2 bottom-2 w-[3px] rounded-r-full bg-gradient-to-b from-purple-400 to-[#00f2fe]" />
                  <div className="pl-2">
                    <span className="text-[9px] font-mono uppercase tracking-widest text-zinc-400 block">{s.label}</span>
                    <span className={`font-mono text-xl font-black mt-1 block ${s.accent === "gold" ? "text-[#eaff00]" : "text-white"}`}>{s.value}</span>
                  </div>
                </motion.div>
              ))}
              {renderTabsBlock()}
            </div>
            <div className="lg:col-span-9 flex flex-col gap-4">
              {renderLedgerBody()}
              {renderPaginationBlock()}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ══════════════════════════════════════════════════════════════════════
  // VARIANT 9: "achiever" — PINNACLE VIP GOLD/LIME BANNER + ORBITAL CREST
  // ══════════════════════════════════════════════════════════════════════
  if (variant === "achiever") {
    return (
      <div className="min-h-screen bg-[#06020e] text-zinc-100 p-4 sm:p-6 md:p-8 font-body relative overflow-hidden">
        <div className="pointer-events-none absolute -top-20 right-1/4 w-[600px] h-[300px] bg-[#eaff00]/10 blur-[150px] rounded-full -z-10" />
        <div className="max-w-7xl mx-auto space-y-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="relative rounded-3xl bg-gradient-to-r from-[#19093a]/95 via-[#0e0522]/95 to-[#06020e]/95 border border-[#eaff00]/40 p-6 sm:p-8 overflow-hidden flex flex-col lg:flex-row lg:items-center justify-between gap-6"
          >
            <div className="absolute top-0 inset-x-0 h-[3px] bg-gradient-to-r from-[#eaff00] via-amber-400 to-[#00f2fe]" />
            <span className="pointer-events-none absolute top-3 left-3 w-2.5 h-2.5 border-t-2 border-l-2 border-[#eaff00]" />
            <span className="pointer-events-none absolute bottom-3 right-3 w-2.5 h-2.5 border-b-2 border-r-2 border-[#00f2fe]" />
            <div className="flex items-center gap-4">
              <div className="relative w-14 h-14 rounded-2xl bg-[#eaff00]/15 border border-[#eaff00]/50 flex items-center justify-center font-heading text-xl font-black text-[#eaff00]">
                <div className="absolute inset-0 rounded-2xl border border-dashed border-[#eaff00]/50 animate-[spin_12s_linear_infinite]" />
                {userInitials}
              </div>
              <div>
                <h1 className="font-heading text-2xl sm:text-3xl font-black text-white m-0">{title}</h1>
                <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#eaff00] m-0 mt-1">{subtitle}</p>
              </div>
            </div>
            {revenueStat && (
              <div className="px-6 py-3 rounded-2xl bg-[#05010d]/90 border border-[#eaff00]/40 flex items-center gap-4">
                <div>
                  <span className="text-[9px] font-mono uppercase tracking-widest text-zinc-400 block">{revenueStat.label}</span>
                  <span className="font-mono text-2xl sm:text-3xl font-black text-[#eaff00]">{revenueStat.value}</span>
                </div>
                <div className="flex items-end gap-1 h-7">
                  {[40, 85, 60, 100].map((h, i) => (
                    <span key={i} className="w-1 rounded-full bg-[#eaff00] animate-pulse" style={{ height: `${h}%` }} />
                  ))}
                </div>
              </div>
            )}
          </motion.div>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="grid grid-cols-3 gap-3 flex-1">
              {otherStats.map((s, idx) => (
                <div key={idx} className="px-4 py-3 rounded-2xl bg-[#0b041c]/90 border border-purple-500/25 hover:border-[#eaff00]/40 transition-all">
                  <span className="text-[9px] font-mono uppercase tracking-widest text-zinc-400 block">{s.label}</span>
                  <span className="font-mono text-lg font-black text-white">{s.value}</span>
                </div>
              ))}
            </div>
            <div className="flex items-center gap-3">
              {renderSearchBox("rounded-full")}
              {renderViewToggle("rounded-full")}
            </div>
          </div>
          {renderTabsBlock()}
          {renderLedgerBody({ topLineClass: "via-[#eaff00] via-amber-400" })}
          {renderPaginationBlock()}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#06020e] text-zinc-100 p-3 sm:p-5 md:p-8 font-body relative overflow-hidden">
      {/* ── Holographic Ambient Lighting ── */}
      <div className="pointer-events-none absolute -top-24 left-1/4 w-[700px] h-[350px] bg-purple-600/15 blur-[150px] rounded-full -z-10" />
      <div className="pointer-events-none absolute top-48 -right-24 w-[550px] h-[400px] bg-cyan-500/12 blur-[150px] rounded-full -z-10" />
      <div className="pointer-events-none absolute bottom-10 left-10 w-[500px] h-[300px] bg-yellow-500/10 blur-[140px] rounded-full -z-10" />

      <div className="max-w-7xl mx-auto space-y-6 sm:space-y-8 relative z-10">

        {/* ══════════════════════════════════════════════════════════════
            1. COCKPIT HEADER BAR
           ══════════════════════════════════════════════════════════════ */}
        <div className="relative rounded-3xl bg-gradient-to-r from-[#110729]/95 via-[#0c051e]/95 to-[#07030e]/95 backdrop-blur-3xl border border-purple-500/30 p-5 sm:p-7 shadow-[0_25px_60px_rgba(0,0,0,0.85)] overflow-hidden">
          {/* Top Multi-Spectrum Laser Bar */}
          <div className="absolute top-0 inset-x-0 h-[2.5px] bg-gradient-to-r from-transparent via-[#7e22ce] via-[#00f2fe] via-[#eaff00] to-transparent shadow-[0_0_15px_rgba(0,242,254,0.6)]" />
          <span className="pointer-events-none absolute top-3 left-3 w-2.5 h-2.5 border-t-2 border-l-2 border-[#00f2fe]" />
          <span className="pointer-events-none absolute bottom-3 right-3 w-2.5 h-2.5 border-b-2 border-r-2 border-[#eaff00]" />

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            {/* Left Brand Details */}
            <div className="flex items-center gap-4 sm:gap-5">
              <div className="relative w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-gradient-to-br from-cyan-500/20 via-purple-500/15 to-[#070312] border border-cyan-400/40 flex items-center justify-center shrink-0 text-[#00f2fe] shadow-[0_0_30px_rgba(0,242,254,0.35)] group">
                <div className="absolute inset-0 rounded-2xl border border-dashed border-[#00f2fe]/40 animate-[spin_14s_linear_infinite]" />
                <span className="font-heading text-lg sm:text-xl font-black text-white leading-none group-hover:scale-110 transition-transform">
                  {userInitials}
                </span>
                <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-[#eaff00] shadow-[0_0_10px_#eaff00] animate-pulse" />
              </div>

              <div>
                <h1 className="font-heading text-xl sm:text-2xl md:text-3xl font-black text-white m-0 tracking-wide flex items-center gap-3">
                  {title}
                </h1>
                <p className="mt-1 text-xs font-mono font-medium tracking-widest uppercase text-zinc-400 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
                  {subtitle}
                </p>
              </div>
            </div>

            {/* Right Telemetry Capsule & Search */}
            <div className="flex items-center gap-3 w-full md:w-auto">
              <div className="relative flex-1 md:w-72">
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => onSearchChange(e.target.value)}
                  placeholder={searchPlaceholder}
                  className="w-full h-11 pl-4 pr-10 text-xs font-mono text-zinc-100 bg-[#06020c]/90 border border-purple-500/35 rounded-xl outline-none focus:border-[#00f2fe] focus:shadow-[0_0_15px_rgba(0,242,254,0.3)] transition-all placeholder:text-zinc-500"
                />
                <Search
                  size={16}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-purple-400 pointer-events-none"
                />
              </div>

              {/* View Switcher: Table vs Cards */}
              <div className="flex items-center bg-[#06020c] border border-purple-500/30 rounded-xl p-1 shrink-0">
                <button
                  onClick={() => setViewMode("table")}
                  className={`p-2 rounded-lg transition-all ${
                    viewMode === "table"
                      ? "bg-purple-600/40 text-[#00f2fe] shadow-[0_0_10px_rgba(0,242,254,0.3)]"
                      : "text-zinc-500 hover:text-zinc-200"
                  }`}
                  title="Quantum Table View"
                >
                  <List size={16} />
                </button>
                <button
                  onClick={() => setViewMode("grid")}
                  className={`p-2 rounded-lg transition-all ${
                    viewMode === "grid"
                      ? "bg-purple-600/40 text-[#00f2fe] shadow-[0_0_10px_rgba(0,242,254,0.3)]"
                      : "text-zinc-500 hover:text-zinc-200"
                  }`}
                  title="Cyber Grid Cards View"
                >
                  <LayoutGrid size={16} />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* ══════════════════════════════════════════════════════════════
            2. ASYMMETRICAL QUANTUM TELEMETRY HUD (UNIQUE NEXT-LEVEL CARDS)
           ══════════════════════════════════════════════════════════════ */}
        {stats.length > 0 && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5">
            {/* Primary Revenue Quantum Core (Spans 5 cols) */}
            {revenueStat && (
              <div className="lg:col-span-5 relative rounded-3xl bg-gradient-to-br from-[#18083a]/95 via-[#0e0524]/95 to-[#070314]/95 border border-purple-500/40 p-6 backdrop-blur-3xl shadow-[0_25px_50px_rgba(0,0,0,0.7)] overflow-hidden group">
                <div className="absolute top-0 inset-x-0 h-[2.5px] bg-gradient-to-r from-transparent via-[#eaff00] to-transparent shadow-[0_0_12px_rgba(234,255,0,0.5)]" />
                <span className="pointer-events-none absolute top-3 left-3 w-2 h-2 border-t border-l border-[#eaff00]" />
                
                {/* Audio Spectrum Equalizer Wave Animation */}
                <div className="absolute right-5 bottom-5 flex items-end gap-1 opacity-25 group-hover:opacity-60 transition-opacity pointer-events-none">
                  <span className="w-1 bg-[#eaff00] rounded-full animate-[pulse_0.9s_ease-in-out_infinite] h-5" />
                  <span className="w-1 bg-[#eaff00] rounded-full animate-[pulse_1.3s_ease-in-out_infinite] h-8" />
                  <span className="w-1 bg-[#eaff00] rounded-full animate-[pulse_0.7s_ease-in-out_infinite] h-4" />
                  <span className="w-1 bg-[#eaff00] rounded-full animate-[pulse_1.1s_ease-in-out_infinite] h-10" />
                  <span className="w-1 bg-[#eaff00] rounded-full animate-[pulse_1.4s_ease-in-out_infinite] h-6" />
                </div>

                <div className="flex items-center justify-between mb-3">
                  <span className="text-[10px] font-mono font-bold tracking-[2px] uppercase text-zinc-400 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#eaff00] animate-pulse" />
                    {revenueStat.label}
                  </span>
                  <div className="px-2.5 py-0.5 rounded-full bg-[#eaff00]/10 border border-[#eaff00]/30 text-[#eaff00] text-[10px] font-mono font-bold tracking-wider">
                    REAL-TIME SETTLED
                  </div>
                </div>

                <h2 className="font-mono text-3xl sm:text-4xl font-black text-[#eaff00] tracking-tight drop-shadow-[0_0_14px_rgba(234,255,0,0.45)] m-0">
                  {revenueStat.value}
                </h2>

                <div className="mt-4 pt-3 border-t border-purple-500/20 flex items-center justify-between text-[11px] font-mono text-zinc-400">
                  <span>DISPATCH ALLOCATION</span>
                  <span className="text-[#00f2fe] font-bold">100% SYNCHRONIZED</span>
                </div>
              </div>
            )}

            {/* Other 3 Telemetry Sensors (Spans 7 cols) */}
            <div className={`grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5 ${revenueStat ? "lg:col-span-7" : "lg:col-span-12"}`}>
              {otherStats.map((s, idx) => {
                const isCyan = s.accent === "teal" || s.accent === "cyan";
                const isBlue = s.accent === "blue";

                const accentBorder = isCyan
                  ? "hover:border-[#00f2fe]/60"
                  : isBlue
                  ? "hover:border-purple-400/60"
                  : "hover:border-zinc-500/60";

                const topGradient = isCyan
                  ? "via-[#00f2fe]"
                  : isBlue
                  ? "via-purple-500"
                  : "via-zinc-500";

                const textColor = isCyan
                  ? "text-[#00f2fe] drop-shadow-[0_0_10px_rgba(0,242,254,0.4)]"
                  : "text-white drop-shadow-[0_0_8px_rgba(255,255,255,0.3)]";

                return (
                  <div
                    key={idx}
                    className={`relative rounded-3xl bg-gradient-to-b from-[#12072e]/90 to-[#080313]/90 border border-purple-500/30 p-5 backdrop-blur-2xl shadow-[0_15px_30px_rgba(0,0,0,0.6)] overflow-hidden transition-all duration-300 ${accentBorder} hover:-translate-y-1 group flex flex-col justify-between`}
                  >
                    <div
                      className={`absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent ${topGradient} to-transparent opacity-75 group-hover:opacity-100 transition-opacity`}
                    />
                    <div>
                      <span className="text-[10px] font-mono font-bold tracking-[2px] uppercase text-zinc-400 block mb-2">
                        {s.label}
                      </span>
                      <h3 className={`font-mono text-2xl sm:text-3xl font-black tracking-tight m-0 ${textColor}`}>
                        {s.value}
                      </h3>
                    </div>

                    <div className="mt-3 pt-2.5 border-t border-purple-500/15 flex items-center justify-between text-[10px] font-mono text-zinc-500">
                      <span>STATUS</span>
                      <span className="text-[#00f2fe] font-bold">ONLINE</span>
                    </div>

                    <div className="pointer-events-none absolute -bottom-6 -right-6 w-16 h-16 rounded-full bg-purple-500/10 blur-xl group-hover:bg-[#00f2fe]/10 transition-colors" />
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ── 3. Filter Tabs (If provided) ── */}
        {tabs.length > 1 && (
          <div className="flex gap-2 flex-wrap p-2.5 rounded-2xl bg-[#0b051b]/90 border border-purple-500/20 backdrop-blur-xl">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => onTabChange(tab)}
                className={`px-4 py-2 rounded-xl text-[11px] font-mono font-bold uppercase tracking-wider transition-all ${
                  activeTab === tab
                    ? "bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-[0_0_15px_rgba(168,85,247,0.4)] border border-purple-400/50"
                    : "bg-[#06020c] text-zinc-400 hover:text-white border border-purple-500/20 hover:border-purple-500/40"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        )}

        {/* ══════════════════════════════════════════════════════════════
            4. MAIN DATA DISPLAY (QUANTUM TABLE OR CYBER CARDS GRID)
           ══════════════════════════════════════════════════════════════ */}
        {loading ? (
          <div className="flex justify-center items-center h-80 rounded-3xl bg-[#0c051e]/80 border border-purple-500/30">
            <Loader />
          </div>
        ) : data.length > 0 ? (
          viewMode === "table" ? (
            /* ── QUANTUM TABLE VIEW ── */
            <div className="relative rounded-3xl bg-gradient-to-b from-[#110729]/95 via-[#0c051e]/95 to-[#07030e]/95 backdrop-blur-3xl border border-purple-500/30 shadow-[0_25px_60px_rgba(0,0,0,0.85)] overflow-hidden">
              <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-[#00f2fe] via-[#a855f7] to-transparent shrink-0 opacity-75 shadow-[0_0_10px_rgba(0,242,254,0.4)]" />

              <div className="overflow-x-auto custom-scroll">
                <table className="w-full border-separate border-spacing-0 min-w-[720px]">
                  <thead>
                    <tr className="bg-[#070312]/95 border-b border-purple-500/20">
                      {headers.map((h, i) => (
                        <th
                          key={i}
                          className="px-6 py-4 font-mono text-[9px] font-bold tracking-[2px] uppercase text-zinc-400 border-b border-purple-500/20 whitespace-nowrap text-left"
                        >
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-purple-500/10">
                    <AnimatePresence>
                      {data.map((item, index) => renderRow(item, index))}
                    </AnimatePresence>
                  </tbody>
                </table>
              </div>
            </div>
          ) : (
            /* ── CYBER CARDS GRID VIEW ── */
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
              {data.map((item, index) => {
                if (renderCard) return renderCard(item, index);
                // Fallback automated card representation
                return (
                  <motion.div
                    key={item?.id ?? index}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.03 }}
                    className="relative rounded-3xl bg-gradient-to-b from-[#13072e]/95 via-[#0d0520]/95 to-[#080312]/95 border border-purple-500/30 p-5 backdrop-blur-2xl shadow-[0_15px_30px_rgba(0,0,0,0.7)] overflow-hidden hover:border-[#00f2fe]/60 transition-all group"
                  >
                    <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-[#00f2fe] to-transparent opacity-75" />
                    <div className="flex items-center justify-between mb-3">
                      <span className="font-mono text-xs font-bold text-zinc-500">
                        REF #{index + 1}
                      </span>
                      <span className="font-mono text-base font-black text-emerald-400 drop-shadow-[0_0_8px_rgba(52,211,153,0.3)]">
                        +{item?.amount ? `$${item.amount}` : "N/A"}
                      </span>
                    </div>
                    <div className="bg-[#070312]/80 border border-purple-500/20 rounded-xl p-3 my-3">
                      <span className="text-[9px] font-mono uppercase tracking-widest text-zinc-500 block">
                        DETAILS
                      </span>
                      <span className="text-xs font-mono text-zinc-300 font-bold block mt-0.5 truncate">
                        {item?.type || item?.email || item?.transaction_by || "Settlement Record"}
                      </span>
                    </div>
                    <div className="pt-2 border-t border-purple-500/20 flex items-center justify-between text-xs font-mono text-zinc-400">
                      <span>{item?.percent ? `${item.percent}%` : "100%"}</span>
                      <span>{item?.createdAt ? new Date(item.createdAt).toLocaleDateString() : "Live"}</span>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          )
        ) : (
          /* ══════════════════════════════════════════════════════════════
              5. ANIMATED HOLOGRAPHIC DRONE RADAR SCANNER (EMPTY STATE)
             ══════════════════════════════════════════════════════════════ */
          <div className="relative rounded-3xl bg-gradient-to-b from-[#110729]/95 via-[#0c051e]/95 to-[#07030e]/95 border border-purple-500/30 p-12 sm:p-16 text-center backdrop-blur-3xl shadow-[0_20px_50px_rgba(0,0,0,0.85)] overflow-hidden">
            <div className="relative w-20 h-20 mx-auto rounded-3xl bg-purple-500/15 border border-purple-500/40 flex items-center justify-center text-[#00f2fe] shadow-[0_0_35px_rgba(0,242,254,0.3)] mb-5">
              <Zap size={36} />
              <span className="absolute inset-0 rounded-3xl border border-cyan-400/40 animate-ping opacity-30" />
            </div>
            <h3 className="font-heading text-lg sm:text-xl font-black text-white tracking-wide m-0">
              No Settlement Records Located
            </h3>
            <p className="mt-2 text-xs font-mono text-zinc-400 tracking-widest uppercase m-0 max-w-md mx-auto">
              REAL-TIME LEDGER ENGINE IS SYNCHRONIZED AND AWAITING INFLOW
            </p>
          </div>
        )}

        {/* ══════════════════════════════════════════════════════════════
            6. CYBER PAGINATION CONTROLS
           ══════════════════════════════════════════════════════════════ */}
        {!loading && (
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 rounded-2xl bg-[#0b051b]/80 border border-purple-500/20 backdrop-blur-xl">
            <p className="text-xs font-mono font-medium tracking-wider text-zinc-400 m-0">
              VIEWING{" "}
              <span className="text-white font-bold">
                PAGE {pagination.currentPage} OF {pagination.totalPages}
              </span>
            </p>

            <div className="flex items-center gap-2">
              <button
                onClick={pagination.onPrev}
                disabled={pagination.currentPage <= 1}
                className="px-4 py-2 rounded-xl font-mono text-xs font-bold uppercase transition-all flex items-center gap-1.5 bg-[#06020c] text-zinc-300 border border-purple-500/30 hover:border-[#00f2fe] hover:text-[#00f2fe] disabled:opacity-30 disabled:pointer-events-none"
              >
                <ChevronLeft size={14} />
                <span>PREV</span>
              </button>

              <button
                onClick={pagination.onNext}
                disabled={pagination.currentPage >= pagination.totalPages}
                className="px-4 py-2 rounded-xl font-mono text-xs font-bold uppercase transition-all flex items-center gap-1.5 bg-[#06020c] text-zinc-300 border border-purple-500/30 hover:border-[#00f2fe] hover:text-[#00f2fe] disabled:opacity-30 disabled:pointer-events-none"
              >
                <span>NEXT</span>
                <ChevronRight size={14} />
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}

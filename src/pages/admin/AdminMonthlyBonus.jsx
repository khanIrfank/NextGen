

import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  generateSelfTeamTurnoverBatch,
  generateGtoBatch,
  getAllBatches,          // ✅ NAYA — month-wise batch list
  getBatchWithDetails,
  selectBonusUsers,
  approveSelfTeamTurnoverBatch,
  approveGtoBatch,
  deleteBonusDetail,
  clearMonthlyBonusErrors,
  clearMonthlyBonusBatch,
} from "../../redux/rankSlice"; // ✅ path apne project ke hisaab se adjust kar lena

// ─────────────────────────────────────────────────────────────
// AdminMonthlyBonus
// Admin panel: Self Team Turnover + GTO batches generate/select/approve.
// Flow: Tab select → Generate → batchId daal ke Load → users select → Approve
// ─────────────────────────────────────────────────────────────
const AdminMonthlyBonus = () => {
  const dispatch = useDispatch();

  const {
    monthlyBonusGenerateLoading,
    monthlyBonusGenerateError,
    monthlyBonusBatch,
    monthlyBonusDetails,
    monthlyBonusDetailsLoading,
    monthlyBonusDetailsError,
    selectBonusUsersLoading,
    selectBonusUsersError,
    monthlyBonusApproveLoading,
    monthlyBonusApproveError,
    deleteBonusDetailLoading,
    // ✅ NAYA — month-wise batch list
    allBatches,
    allBatchesLoading,
    message,
  } = useSelector((state) => state.rank);

  const [activeTab, setActiveTab] = useState("self_team_turnover"); // "self_team_turnover" | "gto"
  const [batchIdInput, setBatchIdInput] = useState("");
  const [selectedIds, setSelectedIds] = useState([]);
  const [toast, setToast] = useState(null);

  // ── Toast dikhane ke liye — message/error jab bhi change ho ──
  useEffect(() => {
    if (message) {
      setToast({ type: "success", text: message });
      const t = setTimeout(() => setToast(null), 3500);
      return () => clearTimeout(t);
    }
  }, [message]);

  useEffect(() => {
    const err =
      monthlyBonusGenerateError ||
      monthlyBonusDetailsError ||
      selectBonusUsersError ||
      monthlyBonusApproveError;
    if (err) {
      setToast({ type: "error", text: err });
      const t = setTimeout(() => {
        setToast(null);
        dispatch(clearMonthlyBonusErrors());
      }, 4500);
      return () => clearTimeout(t);
    }
  }, [
    monthlyBonusGenerateError,
    monthlyBonusDetailsError,
    selectBonusUsersError,
    monthlyBonusApproveError,
    dispatch,
  ]);

  // ── Jab bhi naye batch ke details aayein, checkbox selection reset karo ──
  useEffect(() => {
    if (monthlyBonusDetails?.length) {
      setSelectedIds(
        monthlyBonusDetails.filter((d) => d.selected).map((d) => d.user_id)
      );
    } else {
      setSelectedIds([]);
    }
  }, [monthlyBonusDetails]);

  // ── ✅ NAYA — page load pe saare batches (month-wise) fetch karo ──
  useEffect(() => {
    dispatch(getAllBatches());
  }, [dispatch]);

  const handleGenerate = () => {
    const action =
      activeTab === "self_team_turnover"
        ? generateSelfTeamTurnoverBatch()
        : generateGtoBatch();
    dispatch(action).then((res) => {
      if (!res.error) dispatch(getAllBatches()); // list refresh karo
    });
  };

  const handleLoadBatch = (e) => {
    e.preventDefault();
    if (!batchIdInput.trim()) return;
    dispatch(getBatchWithDetails(batchIdInput.trim()));
  };

  // ── ✅ NAYA — list wali row pe click karke seedha load karo ──
  const handleLoadFromList = (batchId) => {
    setBatchIdInput(String(batchId));
    dispatch(getBatchWithDetails(batchId));
  };

  const toggleUser = (userId) => {
    setSelectedIds((prev) =>
      prev.includes(userId) ? prev.filter((id) => id !== userId) : [...prev, userId]
    );
  };

  const toggleAll = () => {
    if (selectedIds.length === monthlyBonusDetails.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(monthlyBonusDetails.map((d) => d.user_id));
    }
  };

  const handleSaveSelection = () => {
    if (!monthlyBonusBatch?.id) return;
    dispatch(
      selectBonusUsers({ batchId: monthlyBonusBatch.id, userIds: selectedIds })
    );
  };

  const handleApprove = () => {
    if (!monthlyBonusBatch?.id) return;
    const isGto = monthlyBonusBatch.bonus_type === "gto";
    const action = isGto
      ? approveGtoBatch(monthlyBonusBatch.id)
      : approveSelfTeamTurnoverBatch(monthlyBonusBatch.id);
    dispatch(action).then((res) => {
      if (!res.error) {
        setBatchIdInput("");
        dispatch(clearMonthlyBonusBatch());
        dispatch(getAllBatches()); // ✅ list refresh karo — status update dikhega
      }
    });
  };

  const handleDeleteDetail = (detailId) => {
    dispatch(deleteBonusDetail(detailId));
  };

  const tabs = [
    { key: "self_team_turnover", label: "Self Team Turnover" },
    { key: "gto", label: "GTO" },
  ];

  return (
    <div className="min-h-screen bg-[#06020e] p-4 sm:p-6 lg:p-8 text-white">
      <div className="max-w-7xl mx-auto space-y-6">

        {toast && (
          <div
            className={`px-4 py-3 rounded-xl border text-sm font-medium ${
              toast.type === "error"
                ? "bg-rose-500/15 text-rose-300 border-rose-500/40"
                : "bg-emerald-500/15 text-emerald-300 border-emerald-500/40"
            }`}
          >
            {toast.text}
          </div>
        )}

        {/* Top Split Command Dock: Header + Tabs (Left 7) + Step 1 Generate (Right 5) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          <div className="lg:col-span-7 relative flex flex-col justify-between gap-4 overflow-hidden rounded-2xl bg-gradient-to-br from-[#0e0524] via-[#0b041c] to-[#05010d] border border-purple-500/40 p-6 shadow-lg">
            <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-[#00f2fe] via-purple-500 to-[#eaff00]" />
            <span className="absolute top-2.5 left-2.5 w-3 h-3 border-t-2 border-l-2 border-[#00f2fe]/80 rounded-tl-sm" />
            <span className="absolute bottom-2.5 right-2.5 w-3 h-3 border-b-2 border-r-2 border-[#eaff00]/80 rounded-br-sm" />

            <div>
              <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight bg-gradient-to-r from-white via-[#00f2fe] to-purple-400 bg-clip-text text-transparent">
                Monthly Bonus
              </h1>
              <p className="text-sm text-slate-400 mt-1">
                Generate the month's batch, review who qualifies, then approve payouts.
              </p>
            </div>

            <div className="flex flex-wrap gap-2.5">
              {tabs.map((t) => (
                <button
                  key={t.key}
                  onClick={() => setActiveTab(t.key)}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                    activeTab === t.key
                      ? "bg-gradient-to-r from-purple-600 to-[#00f2fe]/80 text-white border border-[#00f2fe]/40 shadow-[0_0_15px_rgba(0,242,254,0.25)]"
                      : "bg-[#05010d] text-slate-400 border border-purple-500/30 hover:text-white"
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          <section className="lg:col-span-5 relative flex flex-col justify-between gap-4 overflow-hidden rounded-2xl bg-[#0b041c] border border-purple-500/35 p-6 shadow-lg">
            <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-[#eaff00]/70 via-[#00f2fe] to-purple-500" />
            <div>
              <h2 className="text-base font-bold text-white">1. Generate this month's batch</h2>
              <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">
                Creates the {activeTab === "gto" ? "GTO" : "Self Team Turnover"} batch for
                the current month. If one already exists, generation is skipped —
                load it by ID below instead.
              </p>
            </div>
            <button
              onClick={handleGenerate}
              disabled={monthlyBonusGenerateLoading}
              className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-purple-600 to-[#00f2fe]/80 hover:from-purple-500 hover:to-[#00f2fe] text-white text-sm font-bold transition-all disabled:opacity-50 cursor-pointer shadow-[0_0_18px_rgba(0,242,254,0.2)]"
            >
              {monthlyBonusGenerateLoading ? "Generating…" : "Generate batch"}
            </button>
          </section>
        </div>

        {/* Middle Asymmetric Split: All Batches (Left 7) + Load & Review (Right 5) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left 7 Cols: All Batches */}
          <section className="lg:col-span-7 relative overflow-hidden rounded-2xl bg-[#0b041c] border border-purple-500/35 p-5 sm:p-6 shadow-lg space-y-4">
            <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-[#00f2fe] via-purple-500 to-transparent" />
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-lg font-bold text-white">All batches</h2>
              <button
                onClick={() => dispatch(getAllBatches())}
                disabled={allBatchesLoading}
                className="px-3.5 py-1.5 rounded-xl bg-[#05010d] border border-purple-500/30 hover:border-[#00f2fe]/50 text-[#00f2fe] text-xs font-semibold transition-all disabled:opacity-50 cursor-pointer"
              >
                {allBatchesLoading ? "Refreshing…" : "Refresh"}
              </button>
            </div>

            {allBatchesLoading && !allBatches?.length ? (
              <p className="text-sm text-slate-400 py-8 text-center">Loading batches…</p>
            ) : !allBatches?.length ? (
              <p className="text-sm text-slate-400 py-8 text-center rounded-xl bg-[#05010d] border border-purple-500/25">No batches generated yet.</p>
            ) : (
              <div className="max-h-[460px] overflow-y-auto pr-1 space-y-3 [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-track]:bg-[#05010d] [&::-webkit-scrollbar-thumb]:bg-purple-500/40 [&::-webkit-scrollbar-thumb]:rounded-full">
                {allBatches.map((b) => (
                  <div
                    key={b.id}
                    className="rounded-xl bg-[#05010d]/90 border border-purple-500/25 hover:border-[#00f2fe]/50 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition-all"
                  >
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-sm font-mono font-bold text-[#00f2fe]">#{b.id}</span>
                        <span className="text-sm font-semibold text-white">{b.month_year}</span>
                        <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-purple-500/15 text-[#00f2fe] border border-[#00f2fe]/30">
                          {b.bonus_type === "gto" ? "GTO" : "Self Team Turnover"}
                        </span>
                        <span
                          className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full capitalize ${
                            b.status === "approved"
                              ? "bg-emerald-500/15 text-emerald-400 border border-emerald-500/30"
                              : "bg-amber-500/15 text-[#eaff00] border border-[#eaff00]/30"
                          }`}
                        >
                          {b.status}
                        </span>
                      </div>
                      <div className="text-xs text-slate-400 flex items-center gap-3 flex-wrap">
                        <span>{b.approvedUsers}/{b.selectedUsers} sel · {b.totalUsers} total</span>
                        <span className="text-[#eaff00] font-semibold">
                          {b.total_pool != null ? `₹${Number(b.total_pool).toLocaleString("en-IN")}` : "—"}
                          {b.percent != null ? ` · ${b.percent}%` : ""}
                        </span>
                      </div>
                    </div>

                    <button
                      onClick={() => handleLoadFromList(b.id)}
                      className="px-4 py-1.5 rounded-xl bg-purple-500/15 hover:bg-purple-500/30 border border-[#00f2fe]/35 text-[#00f2fe] text-xs font-bold transition-all cursor-pointer shrink-0"
                    >
                      Load
                    </button>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* Right 5 Cols: Load Batch + Review Users */}
          <div className="lg:col-span-5 space-y-5">
            <section className="relative overflow-hidden rounded-2xl bg-[#0b041c] border border-purple-500/35 p-5 sm:p-6 shadow-lg space-y-3">
              <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-purple-500 via-[#00f2fe] to-[#eaff00]/70" />
              <h2 className="text-base font-bold text-white">2. Load batch details</h2>
              <form onSubmit={handleLoadBatch} className="flex gap-2.5">
                <input
                  type="text"
                  placeholder="Batch ID"
                  value={batchIdInput}
                  onChange={(e) => setBatchIdInput(e.target.value)}
                  className="flex-1 px-3.5 py-2.5 rounded-xl bg-[#05010d] border border-purple-500/30 text-white text-sm placeholder-slate-500 focus:outline-none focus:border-[#00f2fe]"
                />
                <button
                  type="submit"
                  disabled={monthlyBonusDetailsLoading || !batchIdInput.trim()}
                  className="px-4 py-2.5 rounded-xl bg-[#05010d] border border-[#00f2fe]/35 text-[#00f2fe] hover:bg-purple-500/20 text-sm font-semibold transition-all disabled:opacity-40 cursor-pointer"
                >
                  {monthlyBonusDetailsLoading ? "Loading…" : "Load"}
                </button>
              </form>
            </section>

            {monthlyBonusBatch && (
              <section className="relative overflow-hidden rounded-2xl bg-[#0b041c] border border-purple-500/35 p-5 sm:p-6 shadow-lg space-y-4">
                <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-[#eaff00]/70 via-[#00f2fe] to-purple-500" />
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <h2 className="text-base font-bold text-white">3. Review and select users</h2>
                  <span className="text-xs font-semibold text-[#00f2fe] bg-purple-500/15 border border-[#00f2fe]/30 px-3 py-1 rounded-full">
                    {monthlyBonusBatch.bonus_type === "gto" ? "GTO" : "Self Team Turnover"} ·
                    Batch #{monthlyBonusBatch.id}
                  </span>
                </div>

                {monthlyBonusDetails.length === 0 ? (
                  <p className="text-sm text-slate-400 py-6 text-center rounded-xl bg-[#05010d] border border-purple-500/25">
                    No eligible users found in this batch.
                  </p>
                ) : (
                  <>
                    <div className="flex items-center justify-between px-3 py-2 rounded-xl bg-[#05010d] border border-purple-500/25 text-xs">
                      <label className="flex items-center gap-2 text-slate-300 cursor-pointer">
                        <input
                          type="checkbox"
                          className="w-4 h-4 accent-[#00f2fe]"
                          checked={
                            selectedIds.length === monthlyBonusDetails.length &&
                            monthlyBonusDetails.length > 0
                          }
                          onChange={toggleAll}
                        />
                        <span>{selectedIds.length} of {monthlyBonusDetails.length} selected</span>
                      </label>
                    </div>

                    <div className="max-h-[300px] overflow-y-auto pr-1 space-y-2 [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-track]:bg-[#05010d] [&::-webkit-scrollbar-thumb]:bg-purple-500/40 [&::-webkit-scrollbar-thumb]:rounded-full">
                      {monthlyBonusDetails.map((d) => (
                        <div
                          key={d.id}
                          className="rounded-xl bg-[#05010d]/90 border border-purple-500/25 px-3.5 py-2.5 flex items-center justify-between gap-3"
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <input
                              type="checkbox"
                              className="w-4 h-4 accent-[#00f2fe] shrink-0"
                              checked={selectedIds.includes(d.user_id)}
                              onChange={() => toggleUser(d.user_id)}
                            />
                            <div className="min-w-0">
                              <p className="text-xs font-bold text-white truncate">{d.name || d.user_name || "—"}</p>
                              <p className="text-[11px] font-mono text-slate-400">#{d.user_id}</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-3 shrink-0">
                            <span className="text-xs font-extrabold text-[#eaff00]">{d.amount ?? "—"}</span>
                            <button
                              onClick={() => handleDeleteDetail(d.id)}
                              disabled={deleteBonusDetailLoading}
                              className="text-xs font-semibold text-rose-400 hover:underline cursor-pointer"
                            >
                              Remove
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="flex flex-wrap gap-2.5 pt-2 border-t border-purple-500/20">
                      <button
                        onClick={handleSaveSelection}
                        disabled={selectBonusUsersLoading}
                        className="flex-1 py-2 px-3 rounded-xl bg-[#05010d] border border-purple-500/30 hover:border-[#00f2fe]/50 text-white text-xs font-semibold transition-all cursor-pointer"
                      >
                        {selectBonusUsersLoading ? "Saving…" : "Save selection"}
                      </button>
                      <button
                        onClick={handleApprove}
                        disabled={monthlyBonusApproveLoading || selectedIds.length === 0}
                        className="flex-1 py-2 px-3 rounded-xl bg-gradient-to-r from-emerald-500 to-[#00f2fe]/80 text-[#05010d] text-xs font-bold transition-all disabled:opacity-40 cursor-pointer"
                      >
                        {monthlyBonusApproveLoading ? "Approving…" : "Approve and credit"}
                      </button>
                    </div>
                  </>
                )}
              </section>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminMonthlyBonus;
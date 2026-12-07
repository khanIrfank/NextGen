import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState } from "react";
import Loader from "../../components/common/Loader";
import SuccessAlert from "../../components/common/SuccessAlert";
import ErrorAlert from "../../components/common/ErrorAlert";
import Confirmation from "../../components/modals/Confirmation";
import InvestmentPlans from "./InvestmentPlans";
import {
  deleteTopup,
  getAllTopupByid,
  clearErrors,
  clearMessage,
} from "../../redux/topupSlice";
import { getAllPlans } from "../../redux/planSlice";
import UserTopupModel from "../../components/modals/UserTopupModel";
import {
  Search,
  Clock,
  CheckCircle,
  XCircle,
  TrendingUp,
  RefreshCw,
} from "lucide-react";
import { useAppKitAccount } from "@reown/appkit/react";
import ConnectWalletModal from "../../components/modals/ConnectWalletModal";

export default function UserTopup() {
  const dispatch = useDispatch();
  const { singletopup, loading, error, message } = useSelector(
    (state) => state.alltopup,
  );
  const { auth } = useSelector((state) => state.auth);
  const [deleteID, setDeleteID] = useState();
  const [modalOpen, setModalOpen] = useState(false);
  const [openModel, setOpenModel] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const { isConnected } = useAppKitAccount();

  const [openWalletModal, setOpenWalletModal] = useState(false);

  useEffect(() => {
    if (!isConnected) {
      setOpenWalletModal(true);
    }
  }, [isConnected]);

  useEffect(() => {
    dispatch(getAllPlans());

    if (auth?.id) {
      dispatch(getAllTopupByid(auth.id));
    }
  }, [dispatch, auth?.id]);

  useEffect(() => {
    if (!error) return;

    const timer = setTimeout(() => {
      dispatch(clearErrors());
    }, 3000);

    return () => clearTimeout(timer);
  }, [error, dispatch]);

  useEffect(() => {
    if (!message) return;

    const timer = setTimeout(() => {
      dispatch(clearMessage());
    }, 3000);

    return () => clearTimeout(timer);
  }, [message, dispatch]);

  const handleDelete = (id) => {
    setDeleteID(id);
    setModalOpen(true);
  };

  const isClose = () => setModalOpen(false);
  function modelClose() {
    setOpenModel(false);
  }

  const filteredTopups = singletopup?.filter((item) =>
    item?.userto_email?.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  const getStatusBadge = (status) => {
    switch (status?.toLowerCase()) {
      case "complete":
        return {
          color: "bg-emerald-500/15 text-emerald-400 border-emerald-500/30",
          glow: "shadow-[0_0_10px_rgba(52,211,153,0.2)]",
          icon: <CheckCircle className="w-3 h-3" />,
        };
      case "pending":
        return {
          color: "bg-amber-500/15 text-amber-400 border-amber-500/30",
          glow: "shadow-[0_0_10px_rgba(245,158,11,0.2)]",
          icon: <Clock className="w-3 h-3" />,
        };
      case "rejected":
        return {
          color: "bg-rose-500/15 text-rose-400 border-rose-500/30",
          glow: "shadow-[0_0_10px_rgba(244,63,94,0.2)]",
          icon: <XCircle className="w-3 h-3" />,
        };
      default:
        return {
          color: "bg-slate-500/10 text-slate-400 border-slate-500/20",
          glow: "",
          icon: null,
        };
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return "—";
    const date = new Date(dateString);
    return `${date.toLocaleDateString()} ${date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}`;
  };

  const totalAmount =
    singletopup?.reduce((sum, item) => sum + (item?.amount || 0), 0) || 0;

  const handlePrincipalClaim = async (id, userId) => {
    try {
      setClaimLoader(true);
      const result = await dispatch(
        unFreezeRaw({
          values: {
            freezeId: id,
          },
        }),
      ).unwrap();

      const provider = new ethers.BrowserProvider(walletProvider);
      const signer = await provider.getSigner();
      const topTxn = await signer.sendTransaction({
        data: result?.rawTransaction?.data,
        from: result?.rawTransaction?.from,
        to: result?.rawTransaction?.to,
        value: result?.rawTransaction?.value,
      });
      const txn = await topTxn.wait();
      dispatch(
        unFreezeConfirm({
          values: {
            txn_hash: txn.hash,
            freezeId: id,
          },
        }),
      );
      dispatch(getAllTopupByid(userId));
      toast.success("Transaction successfull", { position: "top-center" });
      setClaimLoader(false);
    } catch (error) {
      console.log(error);
      setClaimLoader(false);
      toast.error(error?.error || "Error occurred", { position: "top-center" });
    }
  };

  const completedCount =
    singletopup?.filter((t) => t?.status?.toLowerCase() === "complete")
      .length || 0;
  const pendingCount =
    singletopup?.filter((t) => t?.status?.toLowerCase() === "pending")
      .length || 0;
  const completionPct = singletopup?.length
    ? Math.round((completedCount / singletopup.length) * 100)
    : 0;

  return (
    <div className="min-h-screen bg-[#06020e] text-zinc-100 font-body relative overflow-x-hidden px-3 sm:px-6 lg:px-8 py-6 md:py-10">
      {/* ── Ambient Holographic Plasma Lighting ── */}
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(#1f0d45_1px,transparent_1px)] [background-size:24px_24px] opacity-30 -z-20" />
      <div className="pointer-events-none fixed -top-40 -left-40 w-96 h-96 sm:w-[600px] sm:h-[600px] rounded-full bg-purple-600/15 blur-[180px] -z-10" />
      <div className="pointer-events-none fixed top-1/2 -right-20 w-80 h-80 sm:w-[500px] sm:h-[500px] rounded-full bg-cyan-500/12 blur-[170px] -z-10" />
      <div className="pointer-events-none fixed bottom-10 left-10 w-80 h-80 sm:w-[500px] sm:h-[500px] rounded-full bg-[#eaff00]/8 blur-[160px] -z-10" />

      {message && <SuccessAlert message={message} />}
      {error && <ErrorAlert error={error} />}
      <Loader isLoading={loading} />

      <div className="max-w-7xl mx-auto space-y-6 sm:space-y-8 relative z-10">
        <InvestmentPlans />

        {/* ── STAKING TERMINAL + CHRONOLOGICAL TIMELINE STREAM ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch pt-2">

          {/* LEFT RAIL (5 Cols): Orbital Portfolio Ring & Staking Console */}
          <div className="lg:col-span-5 relative rounded-3xl bg-gradient-to-b from-[#13062d]/95 via-[#090318]/95 to-[#05010d]/95 border border-purple-500/35 p-6 shadow-[0_24px_60px_rgba(0,0,0,0.85)] overflow-hidden flex flex-col justify-between gap-5">
            <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-[#7e22ce] via-[#00f2fe] to-[#eaff00] opacity-90" />

            <div className="space-y-5">
              {/* Header + Live Beacon */}
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border border-[#eaff00]/35 bg-[#eaff00]/10 mb-2 shadow-[0_0_12px_rgba(234,255,0,0.2)]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#eaff00] animate-ping" />
                    <span className="text-[10px] text-[#eaff00] font-mono font-bold uppercase tracking-wider">
                      Live
                    </span>
                  </div>
                  <h3 className="text-2xl font-black font-heading text-white tracking-tight m-0">
                    Top-Up History
                  </h3>
                  <p className="text-xs font-mono text-zinc-400 mt-1 m-0">
                    Overview of your top-up transactions
                  </p>
                </div>
                <div className="w-11 h-11 rounded-2xl flex items-center justify-center border border-[#00f2fe]/40 bg-cyan-500/15 text-[#00f2fe] shadow-[0_0_20px_rgba(0,242,254,0.28)] shrink-0">
                  <TrendingUp className="w-5 h-5" />
                </div>
              </div>

              {/* Orbital SVG Portfolio Ring */}
              <div className="relative rounded-2xl bg-[#05010d]/90 border border-purple-500/25 p-5 flex items-center justify-between gap-4">
                <div className="relative w-28 h-28 flex items-center justify-center shrink-0">
                  <div className="absolute inset-0 rounded-full border border-dashed border-purple-500/35 animate-[spin_20s_linear_infinite]" />
                  <svg className="w-24 h-24 -rotate-90" viewBox="0 0 96 96">
                    <circle
                      cx="48"
                      cy="48"
                      r="38"
                      fill="none"
                      stroke="rgba(168,85,247,0.18)"
                      strokeWidth="7"
                    />
                    <circle
                      cx="48"
                      cy="48"
                      r="38"
                      fill="none"
                      stroke="url(#topupRingGrad)"
                      strokeWidth="7"
                      strokeLinecap="round"
                      strokeDasharray={238.76}
                      strokeDashoffset={238.76 - (238.76 * completionPct) / 100}
                    />
                    <defs>
                      <linearGradient id="topupRingGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#00f2fe" />
                        <stop offset="100%" stopColor="#eaff00" />
                      </linearGradient>
                    </defs>
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                    <span className="text-lg font-black font-mono text-white leading-none">
                      {completionPct}%
                    </span>
                    <span className="text-[9px] font-mono uppercase tracking-wider text-zinc-400 mt-1">
                      Completed
                    </span>
                  </div>
                </div>

                <div className="flex-1 min-w-0 space-y-2">
                  <p className="text-[10px] font-mono uppercase tracking-widest text-zinc-400 m-0">
                    Total Amount
                  </p>
                  <p className="text-3xl font-black font-mono text-[#eaff00] drop-shadow-[0_0_14px_rgba(234,255,0,0.45)] truncate m-0">
                    {totalAmount.toLocaleString()} $
                  </p>
                  <span className="inline-block text-[10px] font-mono font-bold tracking-widest uppercase px-2.5 py-1 rounded-lg bg-purple-500/15 border border-purple-500/25 text-zinc-300">
                    All Amounts in mw
                  </span>
                </div>
              </div>
            </div>

            {/* Re-Stake Primary CTA */}
            {singletopup?.length > 0 && (
              <button
                type="button"
                onClick={() => setOpenModel(true)}
                className="w-full flex items-center justify-center gap-2 px-6 h-12 rounded-2xl text-xs font-mono uppercase font-black tracking-wider bg-gradient-to-r from-purple-600 via-[#00f2fe] to-[#eaff00] text-slate-950 hover:brightness-110 shadow-[0_0_28px_rgba(0,242,254,0.38)] transition-all duration-200 cursor-pointer transform hover:-translate-y-0.5 active:translate-y-0"
              >
                <RefreshCw className="w-4 h-4" />
                Re-Stake Now
              </button>
            )}
          </div>

          {/* RIGHT STAGE (7 Cols): Search Bar + 3-Col Metric Meters + Chronological Timeline Stream */}
          <div className="lg:col-span-7 flex flex-col gap-4">
            {/* Search & Records Strip */}
            <div className="rounded-2xl bg-[#0b041c]/90 border border-purple-500/30 p-3.5 sm:p-4 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
              <div className="relative flex-1">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#00f2fe]" />
                <input
                  className="w-full h-10 pl-10 pr-4 rounded-xl text-white text-xs sm:text-sm font-mono outline-none transition-all bg-[#05010d]/95 border border-purple-500/30 focus:border-[#00f2fe] focus:shadow-[0_0_15px_rgba(0,242,254,0.22)] placeholder-zinc-500"
                  placeholder="Search by email..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#05010d]/85 border border-purple-500/20 text-xs font-mono text-zinc-300 font-semibold shrink-0">
                <span className="w-2 h-2 rounded-full bg-[#00f2fe] inline-block shadow-[0_0_8px_rgba(0,242,254,0.8)]" />
                Total Records: {filteredTopups?.length || 0}
              </div>
            </div>

            {/* 3-Column Horizontal Metric Meters */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {[
                {
                  label: "Total Top-ups",
                  value: singletopup?.length || 0,
                  color: "text-white",
                  bar: "from-purple-500 to-[#00f2fe]",
                  width: singletopup?.length ? "100%" : "0%",
                },
                {
                  label: "Completed",
                  value: completedCount,
                  color: "text-emerald-400",
                  bar: "from-emerald-500 to-[#eaff00]",
                  width: `${completionPct}%`,
                },
                {
                  label: "Pending",
                  value: pendingCount,
                  color: "text-amber-400",
                  bar: "from-amber-500 to-yellow-300",
                  width: singletopup?.length
                    ? `${Math.round((pendingCount / singletopup.length) * 100)}%`
                    : "0%",
                },
              ].map((m, idx) => (
                <div
                  key={idx}
                  className="rounded-xl bg-[#0b041c]/85 border border-purple-500/25 px-4 py-3 space-y-2"
                >
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="text-zinc-400 uppercase tracking-wider font-bold">
                      {m.label}
                    </span>
                    <span className={`text-sm font-black ${m.color}`}>{m.value}</span>
                  </div>
                  <div className="w-full h-1.5 rounded-full bg-white/5 overflow-hidden">
                    <div
                      className={`h-full rounded-full bg-gradient-to-r ${m.bar} transition-all duration-500`}
                      style={{ width: m.width }}
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Scrollable Transaction Vault Feed (No timeline dot/line) */}
            {filteredTopups?.length > 0 ? (
              <div className="flex-1 max-h-[260px] overflow-y-auto pr-1.5 space-y-3 [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-track]:bg-white/[0.02] [&::-webkit-scrollbar-track]:rounded-full [&::-webkit-scrollbar-thumb]:bg-gradient-to-b [&::-webkit-scrollbar-thumb]:from-[#00f2fe]/60 [&::-webkit-scrollbar-thumb]:to-purple-500/60 [&::-webkit-scrollbar-thumb]:rounded-full hover:[&::-webkit-scrollbar-thumb]:from-[#00f2fe] hover:[&::-webkit-scrollbar-thumb]:to-[#eaff00]">
                {filteredTopups
                  .slice()
                  .reverse()
                  .map((item, index) => {
                    const status = getStatusBadge(item?.status);
                    return (
                      <div
                        key={index}
                        className="group relative rounded-2xl bg-gradient-to-br from-[#140831]/95 via-[#0b031d]/95 to-[#06020e]/95 border border-purple-500/30 hover:border-[#00f2fe]/60 p-4 sm:p-5 shadow-[0_14px_36px_rgba(0,0,0,0.65)] hover:shadow-[0_18px_42px_rgba(0,242,254,0.14)] transition-all duration-200 overflow-hidden space-y-3.5"
                      >
                        <div className="absolute top-0 inset-x-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#00f2fe]/70 to-[#eaff00]/60 opacity-60 group-hover:opacity-100 transition-opacity" />

                        {/* Top Row: # + Status + Date */}
                        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-purple-500/15">
                          <div className="flex items-center gap-2.5">
                            <span className="px-2.5 py-0.5 rounded-lg bg-purple-500/15 border border-purple-500/35 text-xs font-mono font-bold text-[#00f2fe]">
                              #{index + 1}
                            </span>
                            <span
                              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-mono font-bold border ${status.color} ${status.glow}`}
                            >
                              {status.icon}
                              {item?.status}
                            </span>
                          </div>
                          <span className="text-[11px] font-mono text-zinc-400">
                            Request Date: {formatDate(item?.createdAT)}
                          </span>
                        </div>

                        {/* Middle Row: Topup To + Note + Hero Amount */}
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                          <div className="space-y-1.5 min-w-0">
                            <div>
                              <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-500">
                                Topup To
                              </span>
                              <p className="text-sm sm:text-base font-bold text-white group-hover:text-[#00f2fe] transition-colors truncate m-0">
                                {item?.userto_email}
                              </p>
                            </div>
                            <p className="text-xs font-mono text-zinc-400 m-0">
                              Note:{" "}
                              <span className="text-zinc-200 font-medium">
                                {item?.note || "—"}
                              </span>
                            </p>
                          </div>

                          <div className="sm:text-right shrink-0 px-3.5 py-2 rounded-xl bg-[#05010d]/85 border border-[#eaff00]/20">
                            <span className="block text-[10px] font-mono uppercase tracking-wider text-zinc-400">
                              Amount
                            </span>
                            <span className="text-xl sm:text-2xl font-black font-mono text-[#eaff00] drop-shadow-[0_0_10px_rgba(234,255,0,0.35)]">
                              {item?.amount?.toLocaleString()} $
                            </span>
                          </div>
                        </div>

                        {/* Bottom Row: Principal Action */}
                        <div className="pt-3 border-t border-purple-500/15 flex items-center justify-between gap-3">
                          <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-400 font-bold">
                            Principal
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              handlePrincipalClaim(
                                item?.onchain_freeze_id,
                                item?.userby_id,
                              )
                            }
                            disabled={
                              item?.claim_status !== "fully_claimed" ||
                              item?.principle_claim_status === "fully_claimed"
                            }
                            className={`flex items-center justify-center gap-2 px-5 h-9 rounded-xl text-xs font-mono uppercase font-bold transition-all duration-200 ${
                              item?.claim_status !== "fully_claimed" ||
                              item?.principle_claim_status === "fully_claimed"
                                ? "bg-white/[0.06] text-zinc-500 border border-purple-500/20 cursor-not-allowed"
                                : "bg-gradient-to-r from-purple-600 to-[#00f2fe] text-slate-950 hover:brightness-110 shadow-[0_0_15px_rgba(0,242,254,0.35)] cursor-pointer hover:scale-[1.02]"
                            }`}
                          >
                            {item?.principle_claim_status !== "fully_claimed"
                              ? item?.claim_status === "fully_claimed"
                                ? "Claim"
                                : "To be Claim"
                              : "Claimed"}
                          </button>
                        </div>
                      </div>
                    );
                  })}
              </div>
            ) : (
              <div className="flex-1 rounded-3xl bg-[#0a0319]/80 border border-purple-500/30 px-4 py-12 text-center flex items-center justify-center">
                <div className="flex flex-col items-center gap-4">
                  <div className="relative w-24 h-24 flex items-center justify-center">
                    <div className="absolute inset-0 rounded-full border border-dashed border-purple-500/40 animate-[spin_16s_linear_infinite]" />
                    <div className="absolute inset-2 rounded-full border border-[#00f2fe]/35 animate-[spin_10s_linear_infinite_reverse]" />
                    <div className="absolute inset-4 rounded-full border border-[#eaff00]/25 animate-ping" />
                    <div className="w-12 h-12 rounded-2xl flex items-center justify-center border border-[#00f2fe]/40 bg-purple-500/20 text-[#00f2fe] shadow-[0_0_25px_rgba(0,242,254,0.35)] relative z-10">
                      <Search className="w-5 h-5" />
                    </div>
                  </div>
                  <p className="text-sm font-mono text-zinc-300 font-semibold m-0">
                    No top-up data available
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {modalOpen && (
        <Confirmation
          isClose={isClose}
          deletefunction={deleteTopup}
          id={deleteID}
        />
      )}
      {openModel && (
        <UserTopupModel openModel={openModel} modelClose={modelClose} />
      )}
      {openWalletModal && (
        <ConnectWalletModal
          openmdoal={openWalletModal}
          action={"Stake"}
          setOpenWalletModal={setOpenWalletModal}
        />
      )}
    </div>
  );
}

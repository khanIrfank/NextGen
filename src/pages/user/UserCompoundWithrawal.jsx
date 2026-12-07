import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import {
  getAllWithdrawalByid,
  deleteWithdrawal,
  clearErrors,
  clearMessage,
} from "../../redux/withdrawalSlice";
import { getMyProfile } from "../../redux/userSlice";
import {
  Banknote,
  CalendarIcon,
  ClockIcon,
  CreditCard,
  Search,
  CheckCircle,
  AlertCircle,
  TrendingUp,
} from "lucide-react";

import Loader from "../../components/common/Loader";
import SuccessAlert from "../../components/common/SuccessAlert";
import ErrorAlert from "../../components/common/ErrorAlert";

import PrincipleWithdrawal from "../../components/modals/PrincipleWithdrawal";
import BebModal from "../../components/modals/BebModal";
import { selectUser } from "../../redux/authSlice";

export default function UserCompoundWithdrawal() {
  const dispatch = useDispatch();
  const { singleWithdrawal, loading, error, message } = useSelector(
    (state) => state.allwithdrawal
  );
  const { myprofile: singleuser } = useSelector((state) => state.users);
  const auth = useSelector(selectUser);

  // Local state
  const [searchTerm, setSearchTerm] = useState("");
  const [bebModal, setBebModal] = useState(false);

  // Withdrawal modals
  const [withdrawalPrincipleModel, setWithdrawalPrincipleModel] =
    useState(false);

  // Check for pending withdrawals
  const pendingWithdrawals = singleWithdrawal?.filter(
    (item) => item.status === "pending"
  );

  const checkpending = pendingWithdrawals?.length || 0;

  useEffect(() => {
    // Load user data
    dispatch(getMyProfile());
    dispatch(getAllWithdrawalByid());
  }, [dispatch]);

  useEffect(() => {
    // Handle errors and messages
    if (error) {
      const errorInterval = setInterval(() => {
        window.location.reload();
        dispatch(clearErrors());
      }, 3000);
      return () => clearInterval(errorInterval);
    }

    if (message) {
      const messageInterval = setInterval(() => {
        window.location.reload();
        dispatch(clearMessage());
      }, 3000);
      return () => clearInterval(messageInterval);
    }
  }, [dispatch, error, message]);

  // Modal close handlers
  const handleBebClose = () => setBebModal(false);

  const closeAllModals = () => {
    setWithdrawalPrincipleModel(false);
  };

  // Wallet connection check and open appropriate modal
  const openWithdrawalModal = (type) => {
    if (singleuser?.bep20 || singleuser?.trc20) {
      if (type === "compound") {
        setWithdrawalPrincipleModel(true);
      } 
    } else {
      setBebModal(true); // Open wallet connect modal
    }
  };

  // Filter withdrawals based on search term
  const filteredWithdrawals = singleWithdrawal?.filter(
    (item) =>
      item?.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item?.status?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item?.type?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Gets status badge styling
  const getStatusBadge = (status) => {
    switch (status?.toLowerCase()) {
      case "pending":
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest border bg-amber-100 text-amber-600 border-amber-200">
            <ClockIcon className="w-3 h-3" /> Pending
          </span>
        );
      case "completed":
      case "approved":
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest border bg-emerald-100 text-emerald-600 border-emerald-200">
            <CheckCircle className="w-3 h-3" /> Approved
          </span>
        );
      case "rejected":
      case "failed":
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest border bg-rose-100 text-rose-600 border-rose-200">
            <AlertCircle className="w-3 h-3" /> Failed
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest border bg-slate-500/10 text-slate-400 border-slate-500/20">
            {status}
          </span>
        );
    }
  };

  return (
    <>
      {message && <SuccessAlert message={message} />}
      {error && <ErrorAlert error={error} />}
      <Loader isLoading={loading} />

      <div className="w-full max-w-5xl mx-auto px-4 py-6">
        <div className="rounded-2xl overflow-hidden border border-white/10 shadow-[0_0_60px_rgba(11,45,107,0.25)]"
          style={{ background: "linear-gradient(135deg, var(--color-abyss) 0%, var(--color-navy) 100%)" }}>

          {/* Header Section */}
          <div className="px-6 py-5 border-b border-white/5" style={{ background: "rgba(11,45,107,0.2)" }}>
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center border border-primary/20"
                  style={{ background: "rgba(196,166,132,0.12)" }}>
                  <TrendingUp className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-ink tracking-wide">Withdrawal Dashboard</h3>
                  <p className="text-xs mt-0.5 text-muted/60">
                    Manage and track all your withdrawal requests in one place
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Card Section */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6">
            <div className="relative overflow-hidden rounded-3xl border border-white/10 shadow-2xl"
              style={{ background: "var(--color-navy)" }}>
              <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-primary)]/10 via-transparent to-[var(--color-primary)]/10 rounded-3xl blur-xl"></div>
              <div className="relative z-10 p-8 flex flex-col items-center text-center">
                <div className="relative mb-6">
                  <div className="w-20 h-20 bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-navy-light)] rounded-2xl flex items-center justify-center shadow-2xl">
                    <CreditCard className="w-10 h-10 text-primary" />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-navy-light)] rounded-2xl animate-ping opacity-25"></div>
                </div>
                <h2 className="text-2xl font-bold bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-muted)] bg-clip-text text-transparent mb-3">
                  Compound Wallet
                </h2>
                <div className="w-16 h-0.5 bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-primary)] rounded-full mb-4 opacity-60"></div>
                <p className="text-muted text-sm mb-8 leading-relaxed opacity-90">
                  Investment returns and rental income management center
                </p>
                <button
                  onClick={() => openWithdrawalModal("compound")}
                  className="w-full relative group bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-navy-light)] text-ink font-bold py-4 px-6 rounded-2xl transition-all duration-300 shadow-lg hover:shadow-[var(--color-primary)]/30 hover:scale-[1.01]"
                >
                  Withdraw Capital
                </button>
              </div>
            </div>
          </div>

          {/* Search Section */}
          <div className="px-6 pb-5">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted/50" />
              <input
                className="w-full h-10 pl-10 pr-4 text-sm transition duration-200 border rounded-xl outline-none"
                style={{
                  background: "var(--color-abyss)",
                  border: "1px solid var(--color-border-subtle)",
                  color: "var(--color-ink)",
                }}
                placeholder="Search withdrawals..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>

          {/* Table Section */}
          <div className="px-6 pb-6 overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="border-b border-border-subtle">
                  {["ID", "Email", "Amount", "Status", "Request Date", "Type", "Processed On"].map((h) => (
                    <th key={h} className="px-4 py-3 text-left text-sm font-semibold uppercase tracking-widest text-muted">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filteredWithdrawals?.length > 0 ? (
                  filteredWithdrawals
                    .slice()
                    .reverse()
                    .map((item, index) => (
                      <tr
                        key={index}
                        className="group transition-all duration-150 border-b border-border-subtle hover:bg-navy-light/40"
                      >
                        <td className="px-4 py-4 whitespace-nowrap text-sm text-muted/50">
                          #{index + 1}
                        </td>
                        <td className="px-4 py-4 whitespace-nowrap text-sm text-muted font-medium">
                          {item?.email}
                        </td>
                        <td className="px-4 py-4 whitespace-nowrap text-sm font-bold text-primary">
                          ${(item?.amount + item?.deduction).toFixed(2)}
                        </td>
                        <td className="px-4 py-4 whitespace-nowrap text-sm">
                          {getStatusBadge(item?.status)}
                        </td>
                        <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-300">
                          <div className="flex items-center">
                            <CalendarIcon className="w-4 h-4 mr-1 text-gray-400" />
                            {item?.createdAT}
                          </div>
                        </td>
                        <td className="px-4 py-4 whitespace-nowrap text-sm capitalize text-muted">
                          {item?.type === "ROI" ? "Rent" : item?.type}
                        </td>
                        <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-300">
                          {item?.acceptat || "-"}
                        </td>
                      </tr>
                    ))
                ) : (
                  <tr>
                    <td colSpan={7} className="px-4 py-16 text-center">
                      <div className="flex flex-col items-center gap-3">
                        <div className="w-14 h-14 rounded-2xl flex items-center justify-center border border-white/10"
                          style={{ background: "rgba(11,45,107,0.1)" }}>
                          <Search className="w-6 h-6 text-muted/40" />
                        </div>
                        <p className="text-sm text-muted/60">No withdrawal requests found.</p>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

        </div>
      </div>

      {/* Modals */}
      {withdrawalPrincipleModel && (
        <PrincipleWithdrawal
          openModel={withdrawalPrincipleModel}
          modelClose={closeAllModals}
          id={auth?.id}
        />
      )}
      {bebModal && <BebModal handleBebClose={handleBebClose} />}
    </>
  );
}

import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState } from "react";
import Loader from "../../components/common/Loader";
import SuccessAlert from "../../components/common/SuccessAlert";
import ErrorAlert from "../../components/common/ErrorAlert";
import Confirmation from "../../components/modals/Confirmation";
import {
  deleteTopup,
  getAllTopupByid,
  clearErrors,
  clearMessage,
} from "../../redux/topupSlice";
import { getAllPlans } from "../../redux/planSlice";
import UserRetopupModel from "../../components/modals/UserRetopupModel";
import { getMyProfile } from "../../redux/userSlice";
import { Search, Plus, Clock, CheckCircle, XCircle, TrendingUp, RefreshCw } from "lucide-react";

export default function UserRetopup() {
  const dispatch = useDispatch();
  const { singletopup, loading, error, message } = useSelector(
    (state) => state.alltopup
  );
  const { myprofile } = useSelector((state) => state.users);
  const { auth } = useSelector((state) => state.auth);
  const [deleteID, setDeleteID] = useState();
  const [modalOpen, setModalOpen] = useState(false);
  const [openModel, setOpenModel] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    dispatch(getMyProfile());
    dispatch(getAllPlans());
    if (auth?.id) {
      dispatch(getAllTopupByid(auth?.id));
    }
    if (error) {
      const errorInterval = setInterval(() => {
        dispatch(clearErrors());
      }, 3000);
      return () => clearInterval(errorInterval);
    }
    if (message) {
      const messageInterval = setInterval(() => {
        dispatch(clearMessage());
      }, 3000);
      return () => clearInterval(messageInterval);
    }
  }, [dispatch, error, message, auth?.id]);

  const handleDelete = (id) => {
    setDeleteID(id);
    setModalOpen(true);
  };

  const isClose = () => {
    setModalOpen(false);
  };

  function modelClose() {
    setOpenModel(false);
  }

  const filteredTopups = singletopup?.filter((item) =>
    item?.userto_email?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusBadge = (status) => {
    switch (status?.toLowerCase()) {
      case "complete":
      case "completed":
        return {
          color: "bg-emerald-100 text-emerald-600 border-emerald-200",
          glow: "shadow-emerald-500/20",
          icon: <CheckCircle className="w-3 h-3" />
        };
      case "pending":
        return {
          color: "bg-amber-100 text-amber-600 border-amber-200",
          glow: "shadow-amber-500/20",
          icon: <Clock className="w-3 h-3" />
        };
      case "rejected":
        return {
          color: "bg-rose-100 text-rose-600 border-rose-200",
          glow: "shadow-rose-500/20",
          icon: <XCircle className="w-3 h-3" />
        };
      default:
        return {
          color: "bg-slate-500/10 text-[var(--color-text-secondary)] border-slate-500/20",
          glow: "",
          icon: null
        };
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return "—";
    const date = new Date(dateString);
    return `${date.toLocaleDateString()} ${date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`;
  };

  const totalAmount = singletopup?.reduce((sum, item) => sum + (item?.amount || 0), 0) || 0;

  return (
    <>
      {message && <SuccessAlert message={message} />}
      {error && <ErrorAlert error={error} />}
      <Loader isLoading={loading} />

      <div className="w-full max-w-5xl mx-auto px-4 py-6">
        <div className="rounded-2xl overflow-hidden border border-border-subtle shadow-2xl bg-navy backdrop-blur-md">

          {/* ── Header ── */}
          <div className="px-6 py-5 border-b border-border-subtle bg-abyss">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center border border-primary/20 bg-primary/10">
                  <TrendingUp className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h3 className="text-base font-black text-ink tracking-wide">Re-Top-Up History</h3>
                  <p className="text-xs mt-0.5 text-muted">
                    Manage your account top-ups and transfers
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-accent/20 bg-accent/10">
                <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
                <span className="text-xs text-accent font-bold uppercase tracking-wider">Active Protocol</span>
              </div>
            </div>
          </div>

          {/* ── Stats ── */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 px-6 pt-5">
            {[
              { label: "Total Re-Top-ups", value: singletopup?.length || 0, color: "text-ink", border: "border-border-subtle" },
              {
                label: "Completed",
                value: singletopup?.filter(t => t?.status?.toLowerCase() === "complete" || t?.status?.toLowerCase() === "completed").length || 0,
                color: "text-emerald-500",
                border: "border-emerald-500/20"
              },
              {
                label: "Pending",
                value: singletopup?.filter(t => t?.status?.toLowerCase() === "pending").length || 0,
                color: "text-amber-500",
                border: "border-amber-500/20"
              },
              {
                label: "Total Amount",
                value: `$${totalAmount.toLocaleString()}`,
                color: "text-primary",
                border: "border-primary/20"
              },
            ].map((s, i) => (
              <div key={i}
                className={`text-center py-4 px-3 rounded-xl border ${s.border} bg-abyss animate-fade-in`}>
                <p className="text-[10px] uppercase tracking-widest mb-2 font-bold text-muted">
                  {s.label}
                </p>
                <p className={`text-xl font-bold ${s.color}`}>{s.value}</p>
              </div>
            ))}
          </div>

          {/* ── Search + Button ── */}
          <div className="flex flex-col sm:flex-row gap-3 px-6 pt-5">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" />
              <input
                className="w-full h-10 pl-10 pr-4 rounded-xl text-ink text-sm outline-none transition-all bg-[var(--color-input-bg)] border border-[var(--color-input-border)] focus:border-primary placeholder-muted"
                placeholder="Search by email..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <button
              type="button"
              onClick={() => {
                if (myprofile?.business === 0) {
                  alert(
                    "You don't have sufficient balance in your active wallet. Please add sufficient balance first."
                  );
                  return;
                }
                setOpenModel(true);
              }}
              className="flex items-center justify-center gap-2 px-5 h-10 rounded-xl text-xs uppercase font-bold text-[var(--color-text-primary)] hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 bg-primary hover:bg-primary-light shadow-md shadow-primary/20"
            >
              <RefreshCw className="w-4 h-4" />
              Other Top-Up
            </button>
          </div>

          {/* ── Table ── */}
          <div className="px-6 pt-5 pb-4 overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="border-b border-border-subtle bg-abyss">
                  {["#", "Recipient", "Amount", "Status", "Date"].map((h) => (
                    <th key={h}
                      className="px-4 py-3 text-left text-[10px] font-bold uppercase tracking-widest text-muted">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filteredTopups?.length > 0 ? (
                  filteredTopups
                    .slice()
                    .reverse()
                    .map((item, index) => {
                      const status = getStatusBadge(item?.status);
                      return (
                        <tr
                          key={index}
                          className="group transition-all duration-150 border-b border-border-subtle hover:bg-primary/5"
                        >
                          <td className="px-4 py-3.5 text-xs font-mono text-muted">
                            #{index + 1}
                          </td>
                          <td className="px-4 py-3.5 text-sm font-medium">
                            <div className="flex items-center">
                              <div className="flex-shrink-0 h-8 w-8 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold text-xs">
                                {item?.userto_email?.charAt(0)?.toUpperCase()}
                              </div>
                              <div className="ml-3 text-ink">
                                {item?.userto_email}
                              </div>
                            </div>
                          </td>
                          <td className="px-4 py-3.5">
                            <span className="text-sm font-bold text-primary">
                              ${item?.amount?.toLocaleString()}
                            </span>
                          </td>
                          <td className="px-4 py-3.5">
                            <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold border shadow-sm ${status.color} ${status.glow}`}>
                              {status.icon}
                              {item?.status}
                            </span>
                          </td>
                          <td className="px-4 py-3.5 text-sm text-muted">
                            {formatDate(item?.createdAT)}
                          </td>
                        </tr>
                      );
                    })
                ) : (
                  <tr>
                    <td colSpan="5" className="px-4 py-16 text-center">
                      <div className="flex flex-col items-center gap-3">
                        <div className="w-14 h-14 rounded-2xl flex items-center justify-center border border-border-subtle bg-abyss">
                          <Search className="w-6 h-6 text-muted" />
                        </div>
                        <p className="text-sm text-muted font-medium">No transaction records found</p>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* ── Footer ── */}
          <div className="px-6 py-3 flex justify-between items-center border-t border-border-subtle bg-abyss">
            <div className="flex items-center gap-2 text-xs text-muted font-medium">
              <span className="w-1.5 h-1.5 rounded-full bg-primary inline-block shadow-[0_0_8px_var(--color-primary)]" />
              Total Records: {filteredTopups?.length || 0}
            </div>
            <span className="text-[10px] font-bold tracking-widest uppercase text-muted">
              All Amounts in USD
            </span>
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
        <UserRetopupModel openModel={openModel} modelClose={modelClose} />
      )}
    </>
  );
}

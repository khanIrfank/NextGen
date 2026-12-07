import { Link, useLocation } from "react-router-dom";
import AdminPagination from "../../components/common/AdminPagination";
import { useState, useEffect, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import SuccessAlert from "../../components/common/SuccessAlert";
import ErrorAlert from "../../components/common/ErrorAlert";
import {
  getAllWithdrawal,
  deleteWithdrawal,
  clearErrors,
  clearMessage,
  updateROIWithdrawal,
  getAllClaim,
  claimRaw,
  claimConfirm,
  claimStatus,
} from "../../redux/withdrawalSlice";
import Confirmation from "../../components/modals/Confirmation";
import { getAllUsers } from "../../redux/userSlice";
import {
  Check,
  Edit,
  Eye,
  Timer,
  Trash,
  RefreshCw,
  Filter,
  Search,
  AlertCircle,
  CheckCircle,
  XCircle,
  Clock,
  TrendingUp,
  DollarSign,
  X,
} from "lucide-react";
import WagmiCryptoComponent from "../../components/shared/WagmiCryptoComponent";
import { useAppKitProvider } from "@reown/appkit/react";
import { ethers } from "ethers";
import toast from "react-hot-toast";
import MiracleWorldLoader from "../../components/common/LoaderModal";
import RoiRejectModal from "../../components/modals/RoiRejectModal";
import ApproveManual from "../../components/modals/ApproveManualModal";
import Manual from "../../components/modals/ApproveManualModal";

export default function RoiRequest() {
  const location = useLocation();
  const currentPath = location.pathname;
  const pathSegments = currentPath.split("/");
  const currentSegment = pathSegments[pathSegments.length - 1];
  console.log({ currentSegment });

  const pageNames = {
    "roi-request": "ROI",
    "pending-principle-withdrawal-request": "PRINCIPLE",
    "working-request": "WORKING",
    "rewards-request": "REWARDS",
  };
  const headingNames = pageNames[currentSegment];

  const apiTypes = {
    "roi-request": "roi",
    "pending-principle-withdrawal-request": "principle",
    "working-request": "working",
    "rewards-request": "rewards",
  };

  const apiTypesName = apiTypes[currentSegment];

  const dispatch = useDispatch();
  const [editMode, setEditMode] = useState(false);
  const [editableWithdrawal, setEditableWithdrawal] = useState(null);
  const [deleteID, setDeleteID] = useState();
  const [modalOpen, setModalOpen] = useState(false);
  const [filterquery, setFilterquery] = useState("pending");
  const [values, setValues] = useState();
  const [searchQuery, setSearchQuery] = useState("");
  const [refreshing, setRefreshing] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const ITEMS_PER_PAGE = 30;

  const { walletProvider } = useAppKitProvider("eip155");
  const [withdrawalId, setWithdrawalId] = useState([]);
  const [withdrawlLoader, setWithdrawalLoader] = useState(false);
  const [openRejecModal, setOpenRejectModal] = useState(false);
  const [openManual, setOpenManual] = useState(false);
  const [manual, setManual] = useState("");
  // ✅ Sirf ek WagmiCryptoComponent ke liye state
  const [selectedWithdrawal, setSelectedWithdrawal] = useState(null);

  const { allwithdrawal, allClaim, loading, error, message } = useSelector(
    (state) => state.allwithdrawal,
  );

  console.log({ allClaim });

  useEffect(() => {
    fetchData();
  }, [dispatch, filterquery, apiTypesName]);

  const fetchData = async () => {
    setRefreshing(true);
    await Promise.all(
      [dispatch(getAllWithdrawal()), dispatch(getAllUsers())],
      dispatch(
        getAllClaim({ values: { type: apiTypesName, status: filterquery } }),
      ),
    );
    setTimeout(() => setRefreshing(false), 500);
  };

  useEffect(() => {
    if (error) {
      const errorInterval = setTimeout(() => {
        dispatch(clearErrors());
      }, 3000);
      return () => clearTimeout(errorInterval);
    }
    if (message) {
      const messageInterval = setTimeout(() => {
        dispatch(clearMessage());
      }, 3000);
      return () => clearTimeout(messageInterval);
    }
  }, [dispatch, error, message]);

  // const filteredWithdrawals = useMemo(() => {
  //   if (!allClaim?.claims) return [];

  //   return allClaim?.claims;


  // }, [allClaim?.claims, filterquery, searchQuery]);

  // Reset page when filters change
  
  const filteredWithdrawals = useMemo(() => {
  if (!allClaim) return [];
  return allClaim;   // ab allClaim khud array hai
}, [allClaim, filterquery, searchQuery]);

  useEffect(() => {
    setCurrentPage(1);
  }, [filterquery, searchQuery]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredWithdrawals.length / ITEMS_PER_PAGE),
  );
  const paginatedWithdrawals = useMemo(() => {
    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredWithdrawals.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredWithdrawals, currentPage]);

  const handlePageChange = (direction) => {
    if (direction === "prev") setCurrentPage((p) => Math.max(1, p - 1));
    if (direction === "next")
      setCurrentPage((p) => Math.min(totalPages, p + 1));
  };

  const formatDateTime = (isoString) => {
    if (!isoString) return "N/A";
    try {
      const date = new Date(isoString);
      if (isNaN(date.getTime())) return "N/A";
      return date.toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      });
    } catch (e) {
      return "N/A";
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "approved":
        return "bg-[var(--color-success-bg)] text-[var(--color-success-text)] border border-[var(--color-success-text)]/20";
      case "pending":
        return "bg-[var(--color-warning-bg)] text-[var(--color-warning-text)] border border-[var(--color-warning-text)]/20";
      case "inprogress":
        return "bg-[var(--color-info-bg)] text-[var(--color-info-text)] border border-[var(--color-info-text)]/20";
      case "rejected":
        return "bg-[var(--color-error-bg)] text-[var(--color-error-text)] border border-[var(--color-error-text)]/20";
      default:
        return "bg-purple-500/15 text-[var(--color-muted)] border border-[var(--color-navy-light)]";
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case "approved":
        return <CheckCircle className="w-3 h-3 text-[var(--color-success)]" />;
      case "pending":
        return <Clock className="w-3 h-3 text-[var(--color-warning)]" />;
      case "inprogress":
        return <Timer className="w-3 h-3 text-[var(--color-info)]" />;
      case "rejected":
        return <XCircle className="w-3 h-3 text-[var(--color-error)]" />;
      default:
        return null;
    }
  };

  const handleDelete = (id) => {
    setDeleteID(id);
    setModalOpen(true);
  };

  const isClose = () => setModalOpen(false);

  const handleEdit = (item) => {
    setEditableWithdrawal(item);
    setEditMode(true);
    setValues(item.status);
  };

  const handleCancelEdit = () => {
    setEditMode(false);
    setEditableWithdrawal(null);
    setValues(undefined);
  };

  const handleChange = (e) => setValues(e.target.value);

  const handleSaveChange = (id) => {
    if (editableWithdrawal) {
      // dispatch(
      //   updateROIWithdrawal({
      //     id: id,
      //     status: values,
      //     amount: editableWithdrawal?.amount + editableWithdrawal?.deduction,
      //     user_id: editableWithdrawal?.user_id,
      //   }),
      // );

      setEditMode(false);
      setEditableWithdrawal(null);
      setValues(undefined);
    }
  };

  const handleClearFilters = () => {
    setFilterquery("pending");
    setSearchQuery("");
  };

  const totalRequests = filteredWithdrawals.length;
  const totalAmount = filteredWithdrawals.reduce(
    (sum, w) => sum + (w.amount || 0),
    0,
  );
  const pendingCount = filteredWithdrawals.filter(
    (w) => w.status === "pending",
  ).length;
  const completedCount = filteredWithdrawals.filter(
    (w) => w.status === "complete",
  ).length;

  const handleCheckInput = (e, id, amount) => {
    const checked = e.target.checked;

    {
      setWithdrawalId((prev) =>
        checked
          ? [...prev, { id, amount }]
          : prev.filter((item) => item.id !== id),
      );
    }
  };

  let withdrawsId = withdrawalId?.map((item) => item?.id);
  const handleApprove = async () => {
    console.log("what is withdrawal : ", withdrawalId);
    try {
      setWithdrawalLoader(true);
      const result = await dispatch(
        claimRaw({
          values: {
            type: apiTypesName,
            ids: withdrawsId,
          },
        }),
      ).unwrap();

      const provider = new ethers.BrowserProvider(walletProvider);
      const signer = await provider.getSigner();

      if (result?.approvalNeeded) {
        const approval = await signer.sendTransaction({
          data: result?.approveTransaction?.data,
          from: result?.approveTransaction?.from,
          to: result?.approveTransaction?.to,
          value: result?.approveTransaction?.value,
        });

        await approval.wait();
      }

      const topTxn = await signer.sendTransaction({
        data: result?.rawTransaction?.data,
        from: result?.rawTransaction?.from,
        to: result?.rawTransaction?.to,
        value: result?.rawTransaction?.value,
      });
      const txn = await topTxn.wait();

      dispatch(
        claimConfirm({
          values: {
            type: apiTypesName,
            ids: withdrawsId,
            txn_hash: txn.hash,
          },
        }),
      );
      toast.success("Transaction successfull", { position: "top-center" });
      setWithdrawalId([]);
      setWithdrawalLoader(false);
      fetchData();
    } catch (error) {
      setWithdrawalLoader(false);
      console.log(error?.message);
      toast.error(error?.error || "Error occurred", { position: "top-center" });
    }
  };

  const [activeRoiId, setActiveRoiId] = useState(null);
  const activeRoi = paginatedWithdrawals?.find((w) => w?.id === activeRoiId) || paginatedWithdrawals?.[0];

  const isPrinciple = currentSegment === "pending-principle-withdrawal-request";
  const isWorking = currentSegment === "working-request";
  const isRewards = currentSegment === "rewards-request";

  const renderBulkBar = () =>
    withdrawalId?.length > 0 && (
      <div className="rounded-2xl bg-[#0b041c] border border-[#00f2fe]/40 p-3.5 flex items-center flex-wrap gap-2.5 shadow-[0_0_20px_rgba(0,242,254,0.1)]">
        <button
          className="px-4 py-2 bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-500/40 text-emerald-300 font-semibold text-xs rounded-xl cursor-pointer transition-all"
          onClick={() => handleApprove()}
        >
          Approve
        </button>
        <button
          className="px-4 py-2 bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-500/40 text-emerald-300 font-semibold text-xs rounded-xl cursor-pointer transition-all"
          onClick={() => {
            setOpenManual(true);
            setManual("approved");
          }}
        >
          Approve Manually
        </button>
        <button
          className="px-4 py-2 bg-rose-500/20 hover:bg-rose-500/30 border border-rose-500/40 text-rose-300 font-semibold text-xs rounded-xl cursor-pointer transition-all"
          onClick={() => setOpenRejectModal(true)}
        >
          Reject
        </button>
        <button
          className="px-4 py-2 bg-rose-500/20 hover:bg-rose-500/30 border border-rose-500/40 text-rose-300 font-semibold text-xs rounded-xl cursor-pointer transition-all"
          onClick={() => {
            (setOpenManual(true), setManual("rejected"));
          }}
        >
          Reject Manually
        </button>
      </div>
    );

  const renderEmptyState = (accentBorder = "border-[#00f2fe]/35", accentText = "text-[#00f2fe]", ringColor = "border-[#00f2fe]/40") => (
    <div className={`relative flex-1 h-full overflow-hidden rounded-2xl bg-gradient-to-br from-[#0e0524] via-[#080316] to-[#05010d] border ${accentBorder} p-10 flex flex-col items-center justify-center text-center min-h-[340px] shadow-lg`}>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(168,85,247,0.12),transparent_65%)] pointer-events-none" />
      <span className="absolute top-3 left-3 w-4 h-4 border-t-2 border-l-2 border-[#00f2fe]/60 rounded-tl-sm" />
      <span className="absolute bottom-3 right-3 w-4 h-4 border-b-2 border-r-2 border-[#eaff00]/60 rounded-br-sm" />
      <div className="relative mb-5">
        <div className={`w-24 h-24 rounded-full border border-dashed ${ringColor} animate-[spin_14s_linear_infinite] flex items-center justify-center`} />
        <div className={`absolute inset-2 rounded-full border ${accentBorder} flex items-center justify-center bg-[#05010d]/90`}>
          <TrendingUp className={`w-8 h-8 ${accentText}`} />
        </div>
      </div>
      <span className={`px-3 py-1 rounded-full text-[11px] font-mono uppercase tracking-widest bg-[#05010d] border ${accentBorder} ${accentText} mb-3`}>
        Status: {filterquery || "all"} • 0 Active
      </span>
      <p className="text-white font-bold text-lg">No {headingNames} withdrawal requests found</p>
      {(searchQuery || filterquery) && (
        <p className="text-slate-400 text-xs mt-1.5">Try adjusting your filters</p>
      )}
    </div>
  );

  const renderMasterDetailQueue = () => (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
      <div className="lg:col-span-5 lg:h-[420px] flex flex-col justify-between relative overflow-hidden rounded-2xl bg-[#0b041c] border border-purple-500/35 p-4 shadow-lg">
        <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-[#00f2fe] via-purple-500 to-transparent" />
        <div className="flex-1 overflow-y-auto pr-1 space-y-2.5 [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-track]:bg-[#05010d] [&::-webkit-scrollbar-thumb]:bg-purple-500/40 [&::-webkit-scrollbar-thumb]:rounded-full">
          {paginatedWithdrawals.map((item, index) => {
            const isSelected = activeRoi?.id === item?.id;
            return (
              <div
                key={item?.id || index}
                onClick={() => setActiveRoiId(item?.id)}
                className={`flex items-center justify-between gap-3 p-3 rounded-xl border transition-all cursor-pointer ${
                  isSelected
                    ? "bg-gradient-to-r from-purple-600/20 via-[#0e0524] to-[#05010d] border-[#00f2fe]/70"
                    : "bg-[#05010d]/85 border-purple-500/20 hover:border-purple-500/50"
                }`}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  {item?.status === "pending" && (
                    <input
                      type="checkbox"
                      className="w-4 h-4 accent-[#00f2fe] cursor-pointer shrink-0"
                      checked={withdrawalId?.some((data) => data?.id === item?.id)}
                      onClick={(e) => e.stopPropagation()}
                      onChange={(e) => handleCheckInput(e, item?.id, item?.amt_usd)}
                    />
                  )}
                  <div className="min-w-0">
                    <p className={`text-sm font-bold truncate ${isSelected ? "text-[#00f2fe]" : "text-white"}`}>
                      {item?.username || "N/A"}
                    </p>
                    <p className="text-[11px] text-slate-400 truncate">{item?.email || "N/A"}</p>
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <p className="text-sm font-extrabold text-[#eaff00]">
                    ${parseFloat(item?.amount_in_usd)?.toFixed(2) || "0.00"}
                  </p>
                  <span className={`inline-flex items-center gap-1 px-2 py-0.5 text-[10px] font-semibold rounded-full ${getStatusColor(item?.status)}`}>
                    {item?.status || "N/A"}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
        <div className="pt-2 border-t border-purple-500/20">
          <AdminPagination currentPage={currentPage} totalPages={totalPages} onPageChange={handlePageChange} />
        </div>
      </div>

      <div className="lg:col-span-7 lg:h-[420px]">
        {activeRoi && (
          <div className="relative h-full flex flex-col justify-between gap-4 overflow-hidden rounded-2xl bg-gradient-to-br from-[#0e0524] via-[#0b041c] to-[#05010d] border border-purple-500/40 p-5 sm:p-6 shadow-lg">
            <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-[#00f2fe] via-purple-500 to-[#eaff00]" />
            <span className="absolute top-2.5 left-2.5 w-3 h-3 border-t-2 border-l-2 border-[#00f2fe]/80 rounded-tl-sm" />
            <span className="absolute bottom-2.5 right-2.5 w-3 h-3 border-b-2 border-r-2 border-[#eaff00]/80 rounded-br-sm" />

            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="text-xl font-extrabold text-white">{activeRoi?.username || "N/A"}</h2>
                <p className="text-xs text-slate-400 mt-0.5">{activeRoi?.email || "N/A"}</p>
              </div>
              {editMode && editableWithdrawal?.id === activeRoi?.id ? (
                <select
                  value={values}
                  onChange={handleChange}
                  className="px-3 py-1 bg-[#05010d] border border-[#00f2fe]/50 rounded-xl text-white text-xs focus:outline-none"
                >
                  <option value="pending" className="bg-[#0b041c]">Pending</option>
                  <option value="rejected" className="bg-[#0b041c]">Reject</option>
                  <option value="approved" className="bg-[#0b041c]">Approve</option>
                </select>
              ) : (
                <span className={`inline-flex items-center gap-1.5 px-3 py-1 text-xs font-semibold rounded-full ${getStatusColor(activeRoi?.status)}`}>
                  {getStatusIcon(activeRoi?.status)}
                  {activeRoi?.status || "N/A"}
                </span>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
              <div className="rounded-xl bg-[#05010d]/90 border border-purple-500/25 p-4">
                <span className="text-[10px] uppercase tracking-wider text-slate-400 block">USD Amount</span>
                <span className="text-xl font-extrabold text-white mt-1 block">
                  ${parseFloat(activeRoi?.amount_in_usd)?.toFixed(2) || "0.00"}
                </span>
              </div>
              <div className="rounded-xl bg-[#05010d]/90 border border-purple-500/25 p-4">
                <span className="text-[10px] uppercase tracking-wider text-slate-400 block">Token Amount</span>
                <span className="text-xl font-extrabold text-[#00f2fe] mt-1 block">
                  {parseFloat(activeRoi?.amount_in_tokens)?.toFixed(2) || "0.00"}
                </span>
              </div>
              <div className="rounded-xl bg-[#05010d]/90 border border-purple-500/25 p-4">
                <span className="text-[10px] uppercase tracking-wider text-slate-400 block">Total</span>
                <span className="text-xl font-extrabold text-[#eaff00] mt-1 block">
                  ${((activeRoi?.amount || 0) + (activeRoi?.deduction || 0)).toFixed(2)}
                </span>
              </div>
            </div>

            <div className="rounded-xl bg-[#05010d]/85 border border-purple-500/20 px-4 py-3 text-xs text-slate-300 flex flex-wrap items-center justify-between gap-2">
              <span>Request: {formatDateTime(activeRoi?.createdAT)}</span>
              {activeRoi?.acceptat && <span>Action: {formatDateTime(activeRoi?.acceptat)}</span>}
            </div>

            <div className="pt-3 border-t border-purple-500/20 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                {activeRoi.status === "pending" && activeRoi?.bep20 && (
                  <button
                    onClick={() => setSelectedWithdrawal(activeRoi)}
                    className="text-xs bg-gradient-to-r from-purple-600 to-[#00f2fe]/80 text-white px-4 py-2 rounded-xl font-bold cursor-pointer"
                  >
                    Pay
                  </button>
                )}
              </div>
              <div className="flex items-center gap-2">
                <Link
                  to={`/admin/check/profile/${activeRoi?.user_id}`}
                  className="p-2 rounded-xl bg-[#05010d] border border-purple-500/25 text-[#00f2fe] hover:border-[#00f2fe]/60 transition-colors"
                >
                  <Eye className="w-4 h-4" />
                </Link>
                {editMode && editableWithdrawal?.id === activeRoi?.id ? (
                  <>
                    <button onClick={() => handleSaveChange(activeRoi?.id)} className="p-2 rounded-xl bg-emerald-500/15 border border-emerald-500/35 text-emerald-400 cursor-pointer">
                      <Check className="w-4 h-4" />
                    </button>
                    <button onClick={handleCancelEdit} className="p-2 rounded-xl bg-rose-500/15 border border-rose-500/35 text-rose-400 cursor-pointer">
                      <XCircle className="w-4 h-4" />
                    </button>
                  </>
                ) : (
                  <>
                    {activeRoi?.status !== "decline" && activeRoi?.status !== "complete" && (
                      <button onClick={() => handleEdit(activeRoi)} className="p-2 rounded-xl bg-[#05010d] border border-purple-500/25 text-[#00f2fe] hover:border-[#00f2fe]/60 cursor-pointer">
                        <Edit className="w-4 h-4" />
                      </button>
                    )}
                    <button onClick={() => handleDelete(activeRoi?.id)} className="p-2 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-400 hover:bg-rose-500/20 cursor-pointer">
                      <Trash className="w-4 h-4" />
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );

  const renderCardGrid = (accentBorder = "border-purple-500/35") => (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {paginatedWithdrawals.map((item, index) => (
          <div
            key={item?.id || index}
            className={`group relative flex flex-col justify-between gap-3.5 overflow-hidden rounded-2xl bg-gradient-to-br from-[#0e0524] via-[#080316] to-[#05010d] border ${accentBorder} hover:border-[#00f2fe]/60 p-4 sm:p-5 transition-all shadow-lg`}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2.5 min-w-0">
                {item?.status === "pending" && (
                  <input
                    type="checkbox"
                    className="w-4 h-4 accent-[#00f2fe] cursor-pointer shrink-0"
                    checked={withdrawalId?.some((data) => data?.id === item?.id)}
                    onChange={(e) => handleCheckInput(e, item?.id, item?.amt_usd)}
                  />
                )}
                <div className="min-w-0">
                  <p className="text-sm font-bold text-white truncate">{item?.username || "N/A"}</p>
                  <p className="text-xs text-slate-400 truncate">{item?.email || "N/A"}</p>
                </div>
              </div>
              {editMode && editableWithdrawal?.id === item?.id ? (
                <select
                  value={values}
                  onChange={handleChange}
                  className="px-3 py-1 bg-[#05010d] border border-[#00f2fe]/50 rounded-xl text-white text-xs focus:outline-none"
                >
                  <option value="pending" className="bg-[#0b041c]">Pending</option>
                  <option value="rejected" className="bg-[#0b041c]">Reject</option>
                  <option value="approved" className="bg-[#0b041c]">Approve</option>
                </select>
              ) : (
                <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 text-xs font-semibold rounded-full shrink-0 ${getStatusColor(item?.status)}`}>
                  {getStatusIcon(item?.status)}
                  {item?.status || "N/A"}
                </span>
              )}
            </div>

            <div className="grid grid-cols-3 gap-2.5 rounded-xl bg-[#05010d]/90 border border-purple-500/20 p-3">
              <div>
                <span className="text-[10px] uppercase text-slate-400 block">USD</span>
                <span className="text-sm font-extrabold text-white">${parseFloat(item?.amount_in_usd)?.toFixed(2) || "0.00"}</span>
              </div>
              <div>
                <span className="text-[10px] uppercase text-slate-400 block">Tokens</span>
                <span className="text-sm font-extrabold text-[#00f2fe]">{parseFloat(item?.amount_in_tokens)?.toFixed(2) || "0.00"}</span>
              </div>
              <div>
                <span className="text-[10px] uppercase text-slate-400 block">Total</span>
                <span className="text-sm font-extrabold text-[#eaff00]">${((item?.amount || 0) + (item?.deduction || 0)).toFixed(2)}</span>
              </div>
            </div>

            <div className="pt-2 border-t border-purple-500/20 flex items-center justify-between gap-2 text-xs text-slate-400">
              <span>{formatDateTime(item?.createdAT)}</span>
              <div className="flex items-center gap-1.5">
                {item.status === "pending" && item?.bep20 && (
                  <button
                    onClick={() => setSelectedWithdrawal(item)}
                    className="text-xs bg-gradient-to-r from-purple-600 to-[#00f2fe]/80 text-white px-3 py-1 rounded-lg font-bold cursor-pointer"
                  >
                    Pay
                  </button>
                )}
                <Link to={`/admin/check/profile/${item?.user_id}`} className="p-1.5 rounded-lg bg-[#05010d] border border-purple-500/25 text-[#00f2fe]">
                  <Eye className="w-3.5 h-3.5" />
                </Link>
                {editMode && editableWithdrawal?.id === item?.id ? (
                  <>
                    <button onClick={() => handleSaveChange(item?.id)} className="p-1.5 rounded-lg bg-emerald-500/15 text-emerald-400 cursor-pointer">
                      <Check className="w-3.5 h-3.5" />
                    </button>
                    <button onClick={handleCancelEdit} className="p-1.5 rounded-lg bg-rose-500/15 text-rose-400 cursor-pointer">
                      <XCircle className="w-3.5 h-3.5" />
                    </button>
                  </>
                ) : (
                  <>
                    {item?.status !== "decline" && item?.status !== "complete" && (
                      <button onClick={() => handleEdit(item)} className="p-1.5 rounded-lg bg-[#05010d] border border-purple-500/25 text-[#00f2fe] cursor-pointer">
                        <Edit className="w-3.5 h-3.5" />
                      </button>
                    )}
                    <button onClick={() => handleDelete(item?.id)} className="p-1.5 rounded-lg bg-rose-500/10 text-rose-400 cursor-pointer">
                      <Trash className="w-3.5 h-3.5" />
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
      <AdminPagination currentPage={currentPage} totalPages={totalPages} onPageChange={handlePageChange} />
    </div>
  );

  return (
    <>
      {withdrawlLoader && <MiracleWorldLoader isLoading={true} />}
      <div className="min-h-screen bg-[#06020e] p-4 sm:p-6 lg:p-8 text-white">
        <div className="relative max-w-7xl mx-auto space-y-5">
          {message && <SuccessAlert message={message} />}
          {error && <ErrorAlert error={error} />}

          {/* LAYOUT 2: PRINCIPLE — Amber/Gold Vault HUD Banner + Segmented Status Pills */}
          {isPrinciple ? (
            <>
              <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#130a04] via-[#0d051a] to-[#05010d] border border-amber-400/40 p-5 sm:p-6 shadow-lg">
                <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-[#eaff00] via-amber-400 to-purple-500" />
                <span className="absolute top-2.5 left-2.5 w-3 h-3 border-t-2 border-l-2 border-[#eaff00]/80 rounded-tl-sm" />
                <span className="absolute bottom-2.5 right-2.5 w-3 h-3 border-b-2 border-r-2 border-amber-400/80 rounded-br-sm" />

                <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-5">
                  <div className="flex items-center gap-3.5">
                    <div className="w-12 h-12 rounded-2xl bg-amber-500/15 border border-amber-400/40 flex items-center justify-center text-[#eaff00] shrink-0">
                      <DollarSign className="w-6 h-6" />
                    </div>
                    <div>
                      <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight bg-gradient-to-r from-[#eaff00] via-amber-300 to-white bg-clip-text text-transparent font-heading">
                        {headingNames} Withdrawal Requests
                      </h1>
                      <p className="text-slate-400 text-xs sm:text-sm mt-0.5">
                        Manage and process {headingNames} withdrawal requests
                      </p>
                    </div>
                  </div>

                  {/* Unified Segmented Vault HUD Bar */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-amber-500/25 rounded-xl bg-[#05010d]/90 border border-amber-500/30 overflow-hidden">
                    <div className="px-4 py-2.5">
                      <p className="text-[10px] uppercase tracking-wider text-slate-400">Total Requests</p>
                      <p className="text-lg font-extrabold text-white">{totalRequests}</p>
                    </div>
                    <div className="px-4 py-2.5">
                      <p className="text-[10px] uppercase tracking-wider text-slate-400">Total Amount</p>
                      <p className="text-lg font-extrabold text-[#eaff00]">${totalAmount.toFixed(2)}</p>
                    </div>
                    <div className="px-4 py-2.5">
                      <p className="text-[10px] uppercase tracking-wider text-slate-400">Pending</p>
                      <p className="text-lg font-extrabold text-amber-300">{pendingCount}</p>
                    </div>
                    <div className="px-4 py-2.5">
                      <p className="text-[10px] uppercase tracking-wider text-slate-400">Completed</p>
                      <p className="text-lg font-extrabold text-emerald-400">{completedCount}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Segmented Status Switcher + Search + Refresh */}
              <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 rounded-2xl bg-[#0b041c] border border-amber-500/25 p-3">
                <div className="flex flex-wrap items-center gap-2">
                  {[
                    { val: "pending", label: "Pending" },
                    { val: "approved", label: "Approved" },
                    { val: "rejected", label: "Rejected" },
                  ].map((tab) => (
                    <button
                      key={tab.val}
                      onClick={() => setFilterquery(tab.val)}
                      className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer border ${
                        filterquery === tab.val
                          ? "bg-amber-500/20 text-[#eaff00] border-amber-400/60"
                          : "bg-[#05010d] text-slate-400 border-purple-500/20 hover:text-white"
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                <div className="flex flex-1 md:max-w-md items-center gap-2.5">
                  <div className="relative flex-1">
                    <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      type="text"
                      placeholder="Search by name or email..."
                      className="pl-10 pr-4 py-2 bg-[#05010d] border border-amber-500/30 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-[#eaff00] text-sm w-full"
                    />
                  </div>
                  {(filterquery || searchQuery) && (
                    <button onClick={handleClearFilters} className="px-3 py-2 text-xs font-semibold text-slate-300 bg-[#05010d] border border-purple-500/25 rounded-xl cursor-pointer shrink-0">
                      Clear filters
                    </button>
                  )}
                  <button
                    onClick={fetchData}
                    disabled={refreshing}
                    className="flex items-center gap-1.5 px-3.5 py-2 bg-[#05010d] border border-amber-400/40 rounded-xl text-[#eaff00] text-xs font-semibold cursor-pointer shrink-0"
                  >
                    <RefreshCw className={`w-3.5 h-3.5 ${refreshing ? "animate-spin" : ""}`} />
                    <span>{refreshing ? "Refreshing..." : "Refresh"}</span>
                  </button>
                </div>
              </div>

              {renderBulkBar()}
              {loading ? (
                <div className="flex justify-center items-center py-16 rounded-2xl bg-[#0b041c] border border-amber-500/30">
                  <div className="w-10 h-10 border-2 border-amber-400 border-t-[#eaff00] rounded-full animate-spin"></div>
                  <span className="ml-3 text-slate-400 text-sm">Loading data...</span>
                </div>
              ) : filteredWithdrawals.length === 0 ? (
                renderEmptyState("border-amber-400/35", "text-[#eaff00]", "border-amber-400/40")
              ) : (
                renderCardGrid("border-amber-500/35")
              )}
            </>
          ) : isWorking ? (
            /* LAYOUT 3: WORKING — Emerald 3-Column Bento Command Deck */
            <>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
                <div className="lg:col-span-5 relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#031914] via-[#090418] to-[#05010d] border border-emerald-500/40 p-5 flex flex-col justify-between gap-4">
                  <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-emerald-400 via-[#00f2fe] to-transparent" />
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="w-11 h-11 rounded-2xl bg-emerald-500/15 border border-emerald-400/40 flex items-center justify-center text-emerald-400 shrink-0">
                        <TrendingUp className="w-5 h-5" />
                      </div>
                      <div>
                        <h1 className="text-xl sm:text-2xl font-extrabold bg-gradient-to-r from-emerald-300 via-[#00f2fe] to-white bg-clip-text text-transparent font-heading">
                          {headingNames} Withdrawal Requests
                        </h1>
                        <p className="text-slate-400 text-xs mt-0.5">Manage and process {headingNames} withdrawal requests</p>
                      </div>
                    </div>
                    <button
                      onClick={fetchData}
                      disabled={refreshing}
                      className="flex items-center gap-1.5 px-3 py-2 bg-[#05010d] border border-emerald-500/40 rounded-xl text-emerald-400 text-xs font-semibold cursor-pointer shrink-0"
                    >
                      <RefreshCw className={`w-3.5 h-3.5 ${refreshing ? "animate-spin" : ""}`} />
                      <span>{refreshing ? "Refreshing..." : "Refresh"}</span>
                    </button>
                  </div>
                  <div className="flex items-center justify-between text-xs text-emerald-300/80 bg-[#05010d]/80 border border-emerald-500/20 rounded-xl px-3.5 py-2">
                    <span>Live Payout Engine</span>
                    <span className="flex items-center gap-1.5 font-mono"><span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" /> ACTIVE</span>
                  </div>
                </div>

                <div className="lg:col-span-4 rounded-2xl bg-[#0b041c] border border-emerald-500/30 p-4 grid grid-cols-2 gap-3">
                  <div className="rounded-xl bg-[#05010d] border border-emerald-500/20 p-3">
                    <p className="text-[10px] uppercase text-slate-400">Total Requests</p>
                    <p className="text-xl font-extrabold text-[#00f2fe] mt-0.5">{totalRequests}</p>
                  </div>
                  <div className="rounded-xl bg-[#05010d] border border-emerald-500/20 p-3">
                    <p className="text-[10px] uppercase text-slate-400">Total Amount</p>
                    <p className="text-xl font-extrabold text-[#eaff00] mt-0.5">${totalAmount.toFixed(2)}</p>
                  </div>
                  <div className="rounded-xl bg-[#05010d] border border-amber-500/20 p-3">
                    <p className="text-[10px] uppercase text-slate-400">Pending</p>
                    <p className="text-xl font-extrabold text-amber-300 mt-0.5">{pendingCount}</p>
                  </div>
                  <div className="rounded-xl bg-[#05010d] border border-emerald-500/20 p-3">
                    <p className="text-[10px] uppercase text-slate-400">Completed</p>
                    <p className="text-xl font-extrabold text-emerald-400 mt-0.5">{completedCount}</p>
                  </div>
                </div>

                <div className="lg:col-span-3 rounded-2xl bg-[#0b041c] border border-emerald-500/30 p-4 flex flex-col justify-between gap-2.5">
                  <div className="relative">
                    <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-emerald-400" />
                    <select
                      value={filterquery}
                      onChange={(e) => setFilterquery(e.target.value)}
                      className="w-full pl-9 pr-4 py-2 bg-[#05010d] border border-emerald-500/30 rounded-xl text-white text-sm focus:outline-none focus:border-emerald-400 cursor-pointer"
                    >
                      <option value="approved" className="bg-[#0b041c] text-emerald-400">Approved</option>
                      <option value="rejected" className="bg-[#0b041c] text-rose-400">Rejected</option>
                      <option value="pending" className="bg-[#0b041c] text-[#eaff00]">Pending</option>
                    </select>
                  </div>
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      type="text"
                      placeholder="Search by name or email..."
                      className="w-full pl-9 pr-3 py-2 bg-[#05010d] border border-emerald-500/30 rounded-xl text-white text-sm placeholder-slate-500 focus:outline-none focus:border-emerald-400"
                    />
                  </div>
                  {(filterquery || searchQuery) && (
                    <button onClick={handleClearFilters} className="w-full py-1.5 text-xs font-semibold text-slate-300 bg-[#05010d] border border-emerald-500/25 rounded-xl cursor-pointer">
                      Clear filters
                    </button>
                  )}
                </div>
              </div>

              {renderBulkBar()}
              {loading ? (
                <div className="flex justify-center items-center py-16 rounded-2xl bg-[#0b041c] border border-emerald-500/30">
                  <div className="w-10 h-10 border-2 border-emerald-500 border-t-[#00f2fe] rounded-full animate-spin"></div>
                  <span className="ml-3 text-slate-400 text-sm">Loading data...</span>
                </div>
              ) : filteredWithdrawals.length === 0 ? (
                renderEmptyState("border-emerald-500/35", "text-emerald-400", "border-emerald-400/40")
              ) : (
                renderCardGrid("border-emerald-500/35")
              )}
            </>
          ) : isRewards ? (
            /* LAYOUT 4: REWARDS — Centered Fuchsia/Violet Spotlight + Split Filter Stage */
            <>
              <div className="relative overflow-hidden rounded-2xl bg-gradient-to-b from-[#1a0529] via-[#0b041c] to-[#06020e] border border-fuchsia-500/40 p-6 text-center shadow-lg">
                <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-fuchsia-500 via-[#eaff00] to-[#00f2fe]" />
                <div className="flex flex-col items-center gap-3">
                  <div className="relative">
                    <div className="absolute -inset-2 rounded-full border border-dashed border-fuchsia-400/40 animate-[spin_18s_linear_infinite]" />
                    <div className="relative w-12 h-12 rounded-2xl bg-fuchsia-500/15 border border-fuchsia-400/40 flex items-center justify-center text-fuchsia-300">
                      <TrendingUp className="w-6 h-6" />
                    </div>
                  </div>
                  <div>
                    <h1 className="text-2xl md:text-3xl font-extrabold bg-gradient-to-r from-fuchsia-300 via-white to-[#eaff00] bg-clip-text text-transparent font-heading">
                      {headingNames} Withdrawal Requests
                    </h1>
                    <p className="text-slate-400 text-xs sm:text-sm mt-1">
                      Manage and process {headingNames} withdrawal requests
                    </p>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 w-full max-w-3xl pt-2">
                    <div className="rounded-xl bg-[#05010d]/90 border border-fuchsia-500/30 px-3 py-2.5">
                      <p className="text-[10px] uppercase text-slate-400">Total Requests</p>
                      <p className="text-lg font-extrabold text-fuchsia-300">{totalRequests}</p>
                    </div>
                    <div className="rounded-xl bg-[#05010d]/90 border border-fuchsia-500/30 px-3 py-2.5">
                      <p className="text-[10px] uppercase text-slate-400">Total Amount</p>
                      <p className="text-lg font-extrabold text-[#eaff00]">${totalAmount.toFixed(2)}</p>
                    </div>
                    <div className="rounded-xl bg-[#05010d]/90 border border-amber-500/30 px-3 py-2.5">
                      <p className="text-[10px] uppercase text-slate-400">Pending</p>
                      <p className="text-lg font-extrabold text-amber-300">{pendingCount}</p>
                    </div>
                    <div className="rounded-xl bg-[#05010d]/90 border border-emerald-500/30 px-3 py-2.5">
                      <p className="text-[10px] uppercase text-slate-400">Completed</p>
                      <p className="text-lg font-extrabold text-emerald-400">{completedCount}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
                <div className="lg:col-span-3 rounded-2xl bg-[#0b041c] border border-fuchsia-500/30 p-4 flex flex-col justify-between gap-4">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold uppercase tracking-wider text-fuchsia-300">Controls</span>
                      <button onClick={fetchData} disabled={refreshing} className="text-xs text-[#00f2fe] flex items-center gap-1 cursor-pointer">
                        <RefreshCw className={`w-3.5 h-3.5 ${refreshing ? "animate-spin" : ""}`} /> Refresh
                      </button>
                    </div>
                    <select
                      value={filterquery}
                      onChange={(e) => setFilterquery(e.target.value)}
                      className="w-full px-3 py-2 bg-[#05010d] border border-fuchsia-500/30 rounded-xl text-white text-sm focus:outline-none cursor-pointer"
                    >
                      <option value="approved" className="bg-[#0b041c] text-emerald-400">Approved</option>
                      <option value="rejected" className="bg-[#0b041c] text-rose-400">Rejected</option>
                      <option value="pending" className="bg-[#0b041c] text-[#eaff00]">Pending</option>
                    </select>
                    <input
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      type="text"
                      placeholder="Search by name or email..."
                      className="w-full px-3 py-2 bg-[#05010d] border border-fuchsia-500/30 rounded-xl text-white text-sm placeholder-slate-500 focus:outline-none"
                    />
                    {(filterquery || searchQuery) && (
                      <button onClick={handleClearFilters} className="w-full py-2 text-xs font-semibold text-slate-300 bg-[#05010d] border border-purple-500/25 rounded-xl cursor-pointer">
                        Clear filters
                      </button>
                    )}
                  </div>

                  <div className="rounded-xl bg-[#05010d]/90 border border-fuchsia-500/25 p-3.5 space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-slate-400">Active Filter</span>
                      <span className="font-bold uppercase text-fuchsia-300">{filterquery || "All"}</span>
                    </div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-slate-400">Matched</span>
                      <span className="font-bold text-[#eaff00]">{filteredWithdrawals.length}</span>
                    </div>
                    <div className="pt-2 border-t border-fuchsia-500/20 flex items-center justify-between text-[11px] text-slate-400">
                      <span>Stage Sync</span>
                      <span className="flex items-center gap-1.5 text-emerald-400 font-mono">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" /> READY
                      </span>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-9 flex flex-col gap-4">
                  {renderBulkBar()}
                  {loading ? (
                    <div className="flex-1 flex justify-center items-center py-16 rounded-2xl bg-[#0b041c] border border-fuchsia-500/30">
                      <div className="w-10 h-10 border-2 border-fuchsia-500 border-t-[#eaff00] rounded-full animate-spin"></div>
                      <span className="ml-3 text-slate-400 text-sm">Loading data...</span>
                    </div>
                  ) : filteredWithdrawals.length === 0 ? (
                    renderEmptyState("border-fuchsia-500/35", "text-fuchsia-300", "border-fuchsia-400/40")
                  ) : (
                    renderCardGrid("border-fuchsia-500/35")
                  )}
                </div>
              </div>
            </>
          ) : (
            /* LAYOUT 1: ROI — Asymmetric Left Command Rail (4 cols) + Right Live Queue/Radar (8 cols) */
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
              <div className="lg:col-span-4 relative overflow-hidden rounded-2xl bg-gradient-to-b from-[#0e0524] via-[#0b041c] to-[#05010d] border border-[#00f2fe]/35 p-5 flex flex-col justify-between gap-4 shadow-lg">
                <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-[#00f2fe] via-purple-500 to-[#eaff00]" />
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="relative shrink-0">
                      <div className="absolute -inset-1 rounded-2xl border border-dashed border-[#00f2fe]/40 animate-[spin_16s_linear_infinite]" />
                      <div className="relative w-11 h-11 rounded-2xl bg-gradient-to-br from-purple-600/30 to-[#00f2fe]/20 border border-purple-500/40 flex items-center justify-center text-[#00f2fe]">
                        <TrendingUp className="w-5 h-5" />
                      </div>
                    </div>
                    <div>
                      <h1 className="text-xl font-extrabold tracking-tight bg-gradient-to-r from-white via-[#00f2fe] to-purple-400 bg-clip-text text-transparent font-heading">
                        {headingNames} Withdrawal Requests
                      </h1>
                      <p className="text-slate-400 text-xs mt-0.5">
                        Manage and process {headingNames} withdrawal requests
                      </p>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-xl bg-[#05010d]/90 border border-[#00f2fe]/25 p-3">
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">Total Requests</p>
                    <p className="text-xl font-extrabold text-[#00f2fe] mt-0.5">{totalRequests}</p>
                  </div>
                  <div className="rounded-xl bg-[#05010d]/90 border border-purple-500/25 p-3">
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">Total Amount</p>
                    <p className="text-xl font-extrabold text-[#eaff00] mt-0.5">${totalAmount.toFixed(2)}</p>
                  </div>
                  <div className="rounded-xl bg-[#05010d]/90 border border-amber-500/25 p-3">
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">Pending</p>
                    <p className="text-xl font-extrabold text-amber-300 mt-0.5">{pendingCount}</p>
                  </div>
                  <div className="rounded-xl bg-[#05010d]/90 border border-emerald-500/25 p-3">
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">Completed</p>
                    <p className="text-xl font-extrabold text-emerald-400 mt-0.5">{completedCount}</p>
                  </div>
                </div>

                <div className="space-y-2.5 pt-2 border-t border-purple-500/20">
                  <div className="relative">
                    <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#00f2fe]" />
                    <select
                      value={filterquery}
                      onChange={(e) => setFilterquery(e.target.value)}
                      className="w-full pl-9 pr-8 py-2 bg-[#05010d] border border-purple-500/30 rounded-xl text-white focus:outline-none focus:border-[#00f2fe] appearance-none cursor-pointer text-sm"
                    >
                      <option value="approved" className="bg-[#0b041c] text-emerald-400">Approved</option>
                      <option value="rejected" className="bg-[#0b041c] text-rose-400">Rejected</option>
                      <option value="pending" className="bg-[#0b041c] text-[#eaff00]">Pending</option>
                    </select>
                  </div>
                  <div className="relative">
                    <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      type="text"
                      placeholder="Search by name or email..."
                      className="w-full pl-10 pr-4 py-2 bg-[#05010d] border border-purple-500/30 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-[#00f2fe] text-sm"
                    />
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={fetchData}
                      disabled={refreshing}
                      className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 bg-[#05010d] hover:bg-purple-500/20 border border-[#00f2fe]/35 rounded-xl text-[#00f2fe] text-xs font-semibold cursor-pointer"
                    >
                      <RefreshCw className={`w-3.5 h-3.5 ${refreshing ? "animate-spin" : ""}`} />
                      <span>{refreshing ? "Refreshing..." : "Refresh"}</span>
                    </button>
                    {(filterquery || searchQuery) && (
                      <button
                        onClick={handleClearFilters}
                        className="px-3 py-2 text-xs font-semibold text-slate-300 hover:text-white bg-[#05010d] border border-purple-500/25 rounded-xl cursor-pointer"
                      >
                        Clear filters
                      </button>
                    )}
                  </div>
                </div>
              </div>

              <div className="lg:col-span-8 flex flex-col gap-4">
                {renderBulkBar()}
                {loading ? (
                  <div className="flex-1 flex justify-center items-center py-16 rounded-2xl bg-[#0b041c] border border-purple-500/30">
                    <div className="w-10 h-10 border-2 border-purple-500 border-t-[#00f2fe] rounded-full animate-spin"></div>
                    <span className="ml-3 text-slate-400 text-sm">Loading data...</span>
                  </div>
                ) : filteredWithdrawals.length === 0 ? (
                  renderEmptyState("border-[#00f2fe]/35", "text-[#00f2fe]", "border-[#00f2fe]/40")
                ) : (
                  renderMasterDetailQueue()
                )}
              </div>
            </div>
          )}
        </div>

        {/* ✅ Sirf ek WagmiCryptoComponent — Pay button click pe modal open hoga */}
        {selectedWithdrawal && (
          <div className="fixed inset-0 z-50 bg-[#05010d]/85 backdrop-blur-md flex items-center justify-center p-4">
            <div className="relative overflow-hidden bg-[#0b041c] border border-purple-500/40 rounded-2xl shadow-[0_0_50px_rgba(168,85,247,0.2)] w-full max-w-md p-6">
              <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-[#00f2fe] via-purple-500 to-[#eaff00]" />
              <button
                onClick={() => setSelectedWithdrawal(null)}
                className="absolute top-4 right-4 text-slate-400 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
              <WagmiCryptoComponent
                mode="withdrawal"
                val={parseFloat(selectedWithdrawal?.amount || 0)}
                toAddress={selectedWithdrawal?.withdrawal_address}
                user={selectedWithdrawal}
                onTransactionComplete={() => {
                  dispatch(
                    updateROIWithdrawal({
                      id: selectedWithdrawal?.id,
                      status: "complete",
                      amount:
                        selectedWithdrawal?.amount +
                        selectedWithdrawal?.deduction,
                      user_id: selectedWithdrawal?.user_id,
                    }),
                  );
                  setSelectedWithdrawal(null);
                }}
              />
            </div>
          </div>
        )}

        {modalOpen && (
          <Confirmation
            isClose={isClose}
            deletefunction={deleteWithdrawal}
            id={deleteID}
          />
        )}

        {openRejecModal && (
          <RoiRejectModal
            setOpen={setOpenRejectModal}
            open={openRejecModal}
            withdrawsId={withdrawsId}
            setWithdrawalId={setWithdrawalId}
            type={apiTypesName}
            fetchData={fetchData}
          />
        )}

        {openManual && (
          <Manual
            setOpen={setOpenManual}
            open={openManual}
            manual={manual}
            setManual={setManual}
            withdrawsId={withdrawsId}
            setWithdrawalId={setWithdrawalId}
            type={apiTypesName}
            fetchData={fetchData}
          />
        )}
      </div>
    </>
  );
}

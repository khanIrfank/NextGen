import { Link } from "react-router-dom";
import { useState, useEffect, useMemo } from "react";
import AdminPagination from "../../components/common/AdminPagination";
import { useDispatch, useSelector } from "react-redux";
import SuccessAlert from "../../components/common/SuccessAlert";
import ErrorAlert from "../../components/common/ErrorAlert";
import Loader from "../../components/common/Loader";
import { useParams } from "react-router-dom";
import {
  getAllDeposite,
  deleteDeposite,
  clearErrors,
  clearMessage,
  updateDeposite,
} from "../../redux/depositeSlice";
import Confirmation from "../../components/modals/Confirmation";
import { getAllUsers } from "../../redux/userSlice";
import { Check, Edit, Eye, TimerReset, Trash, RefreshCw, Filter, Search, DollarSign, Clock, AlertCircle, CheckCircle, XCircle, User } from "lucide-react";

export default function Deposits() {
  const { action } = useParams();
  const dispatch = useDispatch();
  const [editMode, setEditMode] = useState(false);
  const [editableDeposite, setEditableDeposite] = useState(null);
  const [deleteID, setDeleteID] = useState();
  const [modalOpen, setModalOpen] = useState(false);
  const [filterquery, setFilterquery] = useState("");
  const [values, setValues] = useState();
  const [previewImage, setPreviewImage] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [refreshing, setRefreshing] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [activeDepositId, setActiveDepositId] = useState(null);
  const ITEMS_PER_PAGE = 30;

  const { alldeposite, loading, error, message } = useSelector(
    (state) => state.alldeposite
  );
  const { users } = useSelector((state) => state.users || {});

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setRefreshing(true);
    await Promise.all([
      dispatch(getAllDeposite()),
      dispatch(getAllUsers())
    ]);
    setTimeout(() => setRefreshing(false), 500);
  };

  useEffect(() => {
    if (error) {
      const timer = setTimeout(() => {
        dispatch(clearErrors());
      }, 3000);
      return () => clearTimeout(timer);
    }
    if (message) {
      const timer = setTimeout(() => {
        dispatch(clearMessage());
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [dispatch, error, message]);

  useEffect(() => {
    if (action) {
      setFilterquery(action);
    }
  }, [action]);

  // Memoized filtered data
  const filteredDeposits = useMemo(() => {
    if (!alldeposite || !Array.isArray(alldeposite)) return [];
    
    return alldeposite.filter((item) => {
      const matchesStatus = filterquery ? item?.status === filterquery : true;
      const user = users?.find((u) => u?.id === item?.user_id);
      const matchesSearch = searchQuery 
        ? user?.email?.toLowerCase().includes(searchQuery.toLowerCase()) ||
          item?.amount?.toString().includes(searchQuery)
        : true;
      
      return matchesStatus && matchesSearch;
    });
  }, [alldeposite, filterquery, searchQuery, users]);

  const formatDateTime = (isoString) => {
    if (!isoString) return 'N/A';
    try {
      const date = new Date(isoString);
      if (isNaN(date.getTime())) return 'N/A';
      return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });
    } catch (e) {
      return 'N/A';
    }
  };

  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case 'complete':
        return 'bg-[var(--color-success-bg)] text-[var(--color-success-text)] border-[var(--color-success)]/30';
      case 'pending':
        return 'bg-[var(--color-warning-bg)] text-[var(--color-warning-text)] border-[var(--color-warning)]/30';
      case 'inprogress':
        return 'bg-purple-500/15 text-[#00f2fe] border-[var(--color-primary)]/30';
      case 'decline':
        return 'bg-[var(--color-error-bg)] text-[var(--color-error-text)] border-[var(--color-error)]/30';
      default:
        return 'bg-[var(--color-navy-light)] text-[var(--color-muted)] border-[var(--color-navy-light)]';
    }
  };

  const getStatusIcon = (status) => {
    switch (status?.toLowerCase()) {
      case 'complete':
        return <CheckCircle className="w-3 h-3" />;
      case 'pending':
        return <Clock className="w-3 h-3" />;
      case 'inprogress':
        return <TimerReset className="w-3 h-3" />;
      case 'decline':
        return <XCircle className="w-3 h-3" />;
      default:
        return null;
    }
  };

  const handleDelete = (id) => {
    setDeleteID(id);
    setModalOpen(true);
  };

  const isClose = () => {
    setModalOpen(false);
    setPreviewImage(null);
  };

  const handleEdit = (item) => {
    setEditableDeposite(item);
    setEditMode(true);
    setValues(item.status);
  };

  const handleCancelEdit = () => {
    setEditMode(false);
    setEditableDeposite(null);
    setValues(undefined);
  };

  const handleChange = (e) => {
    setValues(e.target.value);
  };

  const handleSaveChange = (id) => {
    if (editableDeposite) {
      dispatch(
        updateDeposite({
          id: id,
          status: values,
          amount: editableDeposite?.amount,
          user_id: editableDeposite?.user_id,
        })
      );
      setEditMode(false);
      setEditableDeposite(null);
      setValues(undefined);
    }
  };

  const handleImageClick = (imageName) => {
    setPreviewImage(`/uploads/${imageName}`);
  };

  const handleClosePreview = () => {
    setPreviewImage(null);
  };

  const handleClearFilters = () => {
    setFilterquery("");
    setSearchQuery("");
  };

  // Reset page when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [filterquery, searchQuery]);

  const totalPages = Math.max(1, Math.ceil(filteredDeposits.length / ITEMS_PER_PAGE));
  
  const paginatedDeposits = useMemo(() => {
    const reversedDeposits = [...filteredDeposits].reverse();
    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    return reversedDeposits.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredDeposits, currentPage]);

  const handlePageChange = (direction) => {
    if (direction === 'prev') setCurrentPage((p) => Math.max(1, p - 1));
    if (direction === 'next') setCurrentPage((p) => Math.min(totalPages, p + 1));
  };

  // Calculate statistics
  const totalDeposits = filteredDeposits.length;
  const totalAmount = filteredDeposits.reduce((sum, d) => sum + (d.amount || 0), 0);
  const pendingCount = filteredDeposits.filter(d => d.status === 'pending').length;
  const completedCount = filteredDeposits.filter(d => d.status === 'complete').length;

  if (loading && filteredDeposits.length === 0) {
    return <Loader />;
  }

  const activeDeposit = paginatedDeposits?.find((d) => d?.id === activeDepositId) || paginatedDeposits?.[0];
  const activeUser = users?.find((u) => u?.id === activeDeposit?.user_id);

  return (
    <div className="min-h-screen bg-[#06020e] p-4 sm:p-6 lg:p-8 text-white">
      <div className="max-w-7xl mx-auto space-y-5">

        {/* Compact Single-Row HUD Bar */}
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#0e0524] via-[#0b041c] to-[#05010d] border border-[#00f2fe]/35 p-4 sm:p-5 shadow-lg">
          <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-[#00f2fe] via-emerald-400 to-[#eaff00]" />
          <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <div className="w-11 h-11 rounded-2xl bg-emerald-500/15 border border-emerald-400/40 flex items-center justify-center text-emerald-400 shrink-0">
                <DollarSign className="w-5 h-5" />
              </div>
              <div>
                <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight bg-gradient-to-r from-white via-emerald-300 to-[#00f2fe] bg-clip-text text-transparent">
                  Deposit Management
                </h1>
                <p className="text-slate-400 text-xs mt-0.5">Manage and monitor all deposit transactions</p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <div className="px-3.5 py-2 rounded-xl bg-[#05010d] border border-purple-500/30 text-xs">
                <span className="text-slate-400 mr-1.5">Amount:</span>
                <span className="font-extrabold text-[#eaff00]">${totalAmount.toFixed(2)}</span>
              </div>
              <div className="px-3.5 py-2 rounded-xl bg-[#05010d] border border-[#00f2fe]/30 text-xs">
                <span className="text-slate-400 mr-1.5">Total:</span>
                <span className="font-extrabold text-[#00f2fe]">{totalDeposits}</span>
              </div>
              <div className="px-3.5 py-2 rounded-xl bg-[#05010d] border border-amber-500/30 text-xs">
                <span className="text-slate-400 mr-1.5">Pending:</span>
                <span className="font-extrabold text-[#eaff00]">{pendingCount}</span>
              </div>
              <div className="px-3.5 py-2 rounded-xl bg-[#05010d] border border-emerald-500/30 text-xs">
                <span className="text-slate-400 mr-1.5">Completed:</span>
                <span className="font-extrabold text-emerald-400">{completedCount}</span>
              </div>
              <button
                onClick={fetchData}
                disabled={refreshing}
                className="flex items-center gap-1.5 px-3.5 py-2 bg-[#05010d] hover:bg-emerald-500/15 border border-emerald-400/40 rounded-xl text-emerald-400 text-xs font-semibold cursor-pointer"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${refreshing ? 'animate-spin' : ''}`} />
                <span>{refreshing ? 'Refreshing...' : 'Refresh'}</span>
              </button>
            </div>
          </div>
        </div>

        {message && <SuccessAlert message={message} />}
        {error && <ErrorAlert error={error} />}

        {/* 3-Panel Deposit & Receipt Workbench */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* Left 3 Cols: Status Chips & Search */}
          <div className="lg:col-span-3 rounded-2xl bg-[#0b041c] border border-purple-500/35 p-4 flex flex-col justify-between gap-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-[#00f2fe]">Filters</span>
                <span className="text-[11px] text-slate-400">{totalDeposits} deposits</span>
              </div>

              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  type="text"
                  placeholder="Search by email or amount..."
                  className="pl-9 pr-3 py-2 bg-[#05010d] border border-purple-500/30 rounded-xl text-white text-xs placeholder-slate-500 focus:outline-none focus:border-[#00f2fe] w-full"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                {[
                  { val: "", label: "All Status" },
                  { val: "pending", label: "Pending" },
                  { val: "inprogress", label: "In Progress" },
                  { val: "complete", label: "Complete" },
                  { val: "decline", label: "Decline" },
                ].map((st) => (
                  <button
                    key={st.val || "all"}
                    onClick={() => setFilterquery(st.val)}
                    className={`text-left px-3 py-2 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                      filterquery === st.val
                        ? "bg-emerald-500/15 border-emerald-400/60 text-emerald-300"
                        : "bg-[#05010d] border-purple-500/20 text-slate-400 hover:text-white"
                    }`}
                  >
                    {st.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2 pt-2 border-t border-purple-500/20">
              {(filterquery || searchQuery) && (
                <button
                  onClick={handleClearFilters}
                  className="w-full py-2 text-xs font-semibold text-slate-300 hover:text-white bg-[#05010d] border border-purple-500/25 rounded-xl cursor-pointer"
                >
                  Clear filters
                </button>
              )}
              <div className="rounded-xl bg-[#05010d]/90 border border-emerald-500/25 px-3 py-2.5 flex items-center justify-between text-[11px]">
                <span className="text-slate-400">Active View</span>
                <span className="font-bold uppercase text-emerald-400">{filterquery || "All"}</span>
              </div>
            </div>
          </div>

          {/* Middle 4 Cols: Deposit Queue */}
          <div className="lg:col-span-4 lg:h-[430px] flex flex-col overflow-hidden rounded-2xl bg-[#0b041c] border border-purple-500/35 shadow-lg">
            <div className="px-4 py-3 border-b border-purple-500/25 flex items-center justify-between bg-[#0e0524]/80">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-300">Deposit Queue</span>
              <span className="text-[11px] font-mono text-[#00f2fe]">{paginatedDeposits.length} on page</span>
            </div>

            {loading ? (
              <div className="flex-1 flex justify-center items-center py-12">
                <div className="w-8 h-8 border-2 border-purple-500 border-t-[#00f2fe] rounded-full animate-spin"></div>
              </div>
            ) : filteredDeposits.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center p-6 text-center">
                <DollarSign className="w-8 h-8 text-emerald-400/60 mb-2" />
                <p className="text-white text-sm font-semibold">No deposit transactions found</p>
                {(searchQuery || filterquery) && (
                  <p className="text-slate-400 text-xs mt-1">Try adjusting your filters</p>
                )}
              </div>
            ) : (
              <>
                <div className="flex-1 overflow-y-auto p-3 space-y-2 [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-track]:bg-[#05010d] [&::-webkit-scrollbar-thumb]:bg-purple-500/40 [&::-webkit-scrollbar-thumb]:rounded-full">
                  {paginatedDeposits.map((item, index) => {
                    const user = users?.find((u) => u?.id === item?.user_id);
                    const isSelected = activeDeposit?.id === item?.id;
                    return (
                      <button
                        key={item?.id || index}
                        type="button"
                        onClick={() => setActiveDepositId(item?.id)}
                        className={`w-full text-left rounded-xl p-3 border transition-all cursor-pointer ${
                          isSelected
                            ? "bg-gradient-to-r from-emerald-500/20 via-[#0e0524] to-[#00f2fe]/10 border-emerald-400/70"
                            : "bg-[#05010d]/90 border-purple-500/20 hover:border-purple-500/50"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-bold text-white truncate">{user?.username || 'N/A'}</span>
                          <span className="text-xs font-extrabold text-emerald-400 shrink-0">${item?.amount?.toFixed(2) || '0.00'}</span>
                        </div>
                        <div className="mt-1 flex items-center justify-between gap-2">
                          <span className="text-[11px] text-slate-400 truncate">{user?.email || 'N/A'}</span>
                          <span className={`inline-flex items-center gap-1 px-2 py-0.5 text-[10px] font-bold rounded-full border shrink-0 ${getStatusColor(item?.status)}`}>
                            {item?.status || 'N/A'}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
                {totalPages > 1 && (
                  <div className="p-2.5 border-t border-purple-500/25 bg-[#05010d]/60">
                    <AdminPagination currentPage={currentPage} totalPages={totalPages} onPageChange={handlePageChange} />
                  </div>
                )}
              </>
            )}
          </div>

          {/* Right 5 Cols: Live Deposit & Receipt Inspector */}
          <div className="lg:col-span-5 lg:h-[430px] relative flex flex-col justify-between overflow-hidden rounded-2xl bg-gradient-to-br from-[#0e0524] via-[#0b041c] to-[#05010d] border border-emerald-500/35 p-5 shadow-lg">
            <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-emerald-400 via-[#00f2fe] to-[#eaff00]" />

            {activeDeposit ? (
              <>
                <div className="flex flex-wrap items-start justify-between gap-3 pb-3 border-b border-purple-500/25">
                  <Link to={`/admin/check/profile/${activeDeposit?.user_id}`} className="flex items-center gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-xl bg-purple-500/20 text-[#00f2fe] border border-purple-500/35 flex items-center justify-center shrink-0">
                      <span className="font-bold text-sm">{activeUser?.username?.charAt(0)?.toUpperCase() || 'U'}</span>
                    </div>
                    <div className="min-w-0">
                      <div className="text-sm font-extrabold text-white hover:text-[#00f2fe] truncate">{activeUser?.username || 'N/A'}</div>
                      <div className="text-xs text-slate-400 truncate">{activeUser?.email || 'N/A'}</div>
                    </div>
                  </Link>
                  {editMode && editableDeposite?.id === activeDeposit?.id ? (
                    <select
                      value={values}
                      onChange={handleChange}
                      className="px-3 py-1 bg-[#05010d] border border-[#00f2fe]/50 rounded-xl text-white text-xs focus:outline-none"
                    >
                      <option value="pending" className="bg-[#0b041c]">Pending</option>
                      <option value="inprogress" className="bg-[#0b041c]">In Progress</option>
                      <option value="decline" className="bg-[#0b041c]">Decline</option>
                      <option value="complete" className="bg-[#0b041c]">Complete</option>
                    </select>
                  ) : (
                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-bold rounded-full border shrink-0 ${getStatusColor(activeDeposit?.status)}`}>
                      {getStatusIcon(activeDeposit?.status)}
                      {activeDeposit?.status || 'N/A'}
                    </span>
                  )}
                </div>

                <div className="space-y-3 my-auto py-2">
                  <div className="rounded-xl bg-[#05010d]/90 border border-purple-500/25 p-3.5 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] uppercase tracking-wider text-slate-400 block">Amount</span>
                      <span className="text-2xl font-extrabold text-emerald-400">${activeDeposit?.amount?.toFixed(2) || '0.00'}</span>
                    </div>
                    <div className="text-[11px] text-slate-400 text-right space-y-0.5">
                      <div>📅 {formatDateTime(activeDeposit?.createdAT)}</div>
                      {activeDeposit?.acceptat && <div>✅ {formatDateTime(activeDeposit?.acceptat)}</div>}
                    </div>
                  </div>

                  <div className="rounded-xl bg-[#05010d]/90 border border-purple-500/25 p-3 flex flex-col items-center justify-center gap-2">
                    {activeDeposit?.image_name ? (
                      <>
                        <img
                          src={`/uploads/${activeDeposit.image_name}`}
                          alt="Receipt"
                          onClick={() => handleImageClick(activeDeposit?.image_name)}
                          className="h-28 w-full object-cover rounded-lg border border-purple-500/30 cursor-pointer hover:border-[#00f2fe] transition-colors"
                        />
                        <button
                          onClick={() => handleImageClick(activeDeposit?.image_name)}
                          className="text-[#00f2fe] hover:underline text-xs font-semibold cursor-pointer"
                        >
                          📎 View Receipt
                        </button>
                      </>
                    ) : (
                      <span className="text-slate-400 text-xs py-6">No receipt</span>
                    )}
                  </div>
                </div>

                <div className="pt-3 border-t border-purple-500/25 flex items-center justify-between gap-2">
                  <span className="text-xs font-mono text-slate-400">ID #{activeDeposit?.id}</span>
                  <div className="flex items-center gap-2 shrink-0">
                    <Link to={`/user/profile/${activeDeposit?.user_id}`} className="p-2 rounded-lg bg-[#05010d] border border-purple-500/25 text-[#00f2fe] hover:border-[#00f2fe]/60 transition-colors">
                      <Eye className="w-4 h-4" />
                    </Link>
                    {editMode && editableDeposite?.id === activeDeposit?.id ? (
                      <>
                        <button onClick={() => handleSaveChange(activeDeposit?.id)} className="p-2 rounded-lg bg-emerald-500/15 border border-emerald-500/35 text-emerald-400 cursor-pointer">
                          <Check className="w-4 h-4" />
                        </button>
                        <button onClick={handleCancelEdit} className="p-2 rounded-lg bg-rose-500/15 border border-rose-500/35 text-rose-400 cursor-pointer">
                          <TimerReset className="w-4 h-4" />
                        </button>
                      </>
                    ) : null}
                  </div>
                </div>
              </>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-center p-6">
                <div className="w-16 h-16 rounded-2xl border border-dashed border-emerald-400/40 flex items-center justify-center mb-3 bg-[#05010d]">
                  <Eye className="w-7 h-7 text-emerald-400/70" />
                </div>
                <p className="text-sm font-bold text-white">Receipt Inspector Standby</p>
                <p className="text-xs text-slate-400 mt-1">Select a deposit from the queue to inspect receipt</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Image Preview Modal */}
      {previewImage && (
        <div className="fixed inset-0 flex items-center justify-center bg-[#05010d]/85 backdrop-blur-md z-50" onClick={handleClosePreview}>
          <div className="relative max-w-4xl max-h-[90vh] p-4" onClick={(e) => e.stopPropagation()}>
            <img
              src={previewImage}
              alt="Preview"
              className="object-contain max-w-full max-h-[85vh] rounded-2xl border border-purple-500/40 shadow-2xl"
            />
            <button
              onClick={handleClosePreview}
              className="absolute top-2 right-2 p-2 text-white bg-[#0b041c] border border-purple-500/40 hover:border-[#00f2fe] rounded-full transition-all duration-200 cursor-pointer"
            >
              ✕
            </button>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {modalOpen && (
        <Confirmation
          isClose={isClose}
          id={deleteID}
          deletefunction={deleteDeposite}
        />
      )}
    </div>
  );
}









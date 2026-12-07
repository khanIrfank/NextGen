import { Link } from "react-router-dom";
import AdminPagination from "../../components/common/AdminPagination";
import { useState, useEffect, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import SuccessAlert from "../../components/common/SuccessAlert";
import ErrorAlert from "../../components/common/ErrorAlert";
import { useParams } from "react-router-dom";

import {
  getAllWithdrawal,
  deleteWithdrawal,
  clearErrors,
  clearMessage,
  updateWithdrawal,
} from "../../redux/withdrawalSlice";
import Confirmation from "../../components/modals/Confirmation";
import { getAllUsers } from "../../redux/userSlice";
import { Copy, Check, RefreshCw, Filter, Search, Eye, CheckCircle, XCircle, Edit2, Trash2, AlertCircle, X } from "lucide-react";
import WagmiCryptoComponent from "../../components/shared/WagmiCryptoComponent";

const CopyButton = ({ address }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(address);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button
      onClick={handleCopy}
      className="ml-2 inline-flex items-center gap-1 text-[#00f2fe] bg-purple-500/15 border border-[var(--color-primary)]/30 rounded-lg px-2 py-1 text-xs transition-all duration-300"
    >
      {copied ? (
        <>
          <Check size={12} />
          <span>Copied</span>
        </>
      ) : (
        <>
          <Copy size={12} />
          <span>Copy</span>
        </>
      )}
    </button>
  );
};

export default function WithdrawalRequests() {
  const { action } = useParams();
  const dispatch = useDispatch();
  const [editMode, setEditMode] = useState(false);
  const [editableWithdrawal, setEditableWithdrawal] = useState(null);
  const [deleteID, setDeleteID] = useState();
  const [modalOpen, setModalOpen] = useState(false);
  const [values, setValues] = useState();
  const [filterquery, setFilterquery] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const ITEMS_PER_PAGE = 30;
  const [refreshing, setRefreshing] = useState(false);

  // ✅ Sirf ek WagmiCryptoComponent ke liye state
  const [selectedWithdrawal, setSelectedWithdrawal] = useState(null);

  const { allwithdrawal, loading, error, message } = useSelector(
    (state) => state.allwithdrawal
  );

  useEffect(() => {
    fetchData();
  }, [dispatch]);

  const fetchData = async () => {
    setRefreshing(true);
    await Promise.all([
      dispatch(getAllWithdrawal()),
      dispatch(getAllUsers())
    ]);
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

  useEffect(() => {
    if (action) {
      setFilterquery(action);
    }
  }, [action]);

  const filteredWithdrawals = useMemo(() => {
    if (!allwithdrawal) return [];

    return allwithdrawal.filter((item) => {
      const matchesType = item?.type === "working";
      const matchesStatus = filterquery ? item?.status === filterquery : true;
      const matchesSearch = searchQuery
        ? item?.email?.toLowerCase().includes(searchQuery.toLowerCase()) ||
          item?.user_name?.toLowerCase().includes(searchQuery.toLowerCase())
        : true;

      return matchesType && matchesStatus && matchesSearch;
    });
  }, [allwithdrawal, filterquery, searchQuery]);

  // Reset page when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [filterquery, searchQuery]);

  const totalPages = Math.max(1, Math.ceil(filteredWithdrawals.length / ITEMS_PER_PAGE));
  const paginatedWithdrawals = useMemo(() => {
    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredWithdrawals.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredWithdrawals, currentPage]);

  const handlePageChange = (direction) => {
    if (direction === 'prev') setCurrentPage((p) => Math.max(1, p - 1));
    if (direction === 'next') setCurrentPage((p) => Math.min(totalPages, p + 1));
  };

  const formatDateTime = (isoString) => {
    if (!isoString) {
      const now = new Date();
      return now.toLocaleDateString('en-US', {
        year: 'numeric', month: 'short', day: 'numeric',
        hour: '2-digit', minute: '2-digit'
      });
    }
    try {
      const date = new Date(isoString);
      if (isNaN(date.getTime())) return 'N/A';
      return date.toLocaleDateString('en-US', {
        year: 'numeric', month: 'short', day: 'numeric',
        hour: '2-digit', minute: '2-digit'
      });
    } catch (e) {
      return 'N/A';
    }
  };

  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case 'complete': return 'bg-[var(--color-success-bg)] text-[var(--color-success-text)] border border-[var(--color-success-text)]/20';
      case 'pending': return 'bg-[var(--color-warning-bg)] text-[var(--color-warning-text)] border border-[var(--color-warning-text)]/20';
      case 'inprogress': return 'bg-[var(--color-info-bg)] text-[var(--color-info-text)] border border-[var(--color-info-text)]/20';
      case 'decline': return 'bg-[var(--color-error-bg)] text-[var(--color-error-text)] border border-[var(--color-error-text)]/20';
      default: return 'bg-purple-500/15 text-[var(--color-muted)] border border-[var(--color-navy-light)]';
    }
  };

  const getStatusIcon = (status) => {
    switch (status?.toLowerCase()) {
      case 'complete': return <CheckCircle className="w-3 h-3 text-[var(--color-success)]" />;
      case 'pending': return <AlertCircle className="w-3 h-3 text-[var(--color-warning)]" />;
      case 'decline': return <XCircle className="w-3 h-3 text-[var(--color-error)]" />;
      default: return null;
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
      dispatch(updateWithdrawal({
        id: id,
        status: values,
        amount: editableWithdrawal?.amount + editableWithdrawal?.deduction,
        user_id: editableWithdrawal?.user_id,
      }));
      setEditMode(false);
      setEditableWithdrawal(null);
      setValues(undefined);
    }
  };

  const handleClearFilters = () => {
    setFilterquery("");
    setSearchQuery("");
  };

  const totalRequests = filteredWithdrawals.length;
  const totalAmount = filteredWithdrawals.reduce((sum, w) => sum + (w.amount || 0), 0);
  const pendingCount = filteredWithdrawals.filter(w => w.status === 'pending').length;
  const completedCount = filteredWithdrawals.filter(w => w.status === 'complete').length;

  return (
    <div className="min-h-screen bg-[#06020e] p-4 sm:p-6 lg:p-8 text-white">
      <div className="relative max-w-7xl mx-auto space-y-5">

        {/* Open Header + Refresh */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="relative shrink-0">
              <div className="absolute -inset-1.5 rounded-2xl border border-dashed border-[#00f2fe]/40 animate-[spin_16s_linear_infinite]" />
              <div className="relative w-12 h-12 rounded-2xl bg-gradient-to-br from-purple-600/30 to-[#00f2fe]/20 border border-purple-500/40 flex items-center justify-center text-[#00f2fe]">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
            </div>
            <div>
              <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight bg-gradient-to-r from-white via-[#00f2fe] to-purple-400 bg-clip-text text-transparent font-heading">
                Withdrawal Requests
              </h1>
              <p className="text-slate-400 text-xs sm:text-sm mt-0.5">Manage and process withdrawal requests</p>
            </div>
          </div>
          <button
            onClick={fetchData}
            disabled={refreshing}
            className="group self-start sm:self-auto flex items-center gap-2 px-4 py-2 bg-[#0b041c] hover:bg-purple-500/20 border border-[#00f2fe]/35 rounded-xl text-[#00f2fe] text-xs font-semibold transition-all disabled:opacity-50 cursor-pointer"
          >
            <RefreshCw className={`w-3.5 h-3.5 transition-transform duration-500 ${refreshing ? 'animate-spin' : 'group-hover:rotate-180'}`} />
            <span>{refreshing ? 'Refreshing...' : 'Refresh'}</span>
          </button>
        </div>

        {/* 4-Col Asymmetric Metric Ribbon */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
          <div className="rounded-xl bg-gradient-to-r from-[#0e0524] to-[#0b041c] border border-purple-500/35 px-4 py-3.5 flex items-center justify-between">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">Total Amount</p>
              <p className="text-xl font-extrabold text-[#eaff00] mt-0.5">${totalAmount.toFixed(2)}</p>
            </div>
            <span className="w-2 h-2 rounded-full bg-[#eaff00] animate-pulse" />
          </div>
          <div className="rounded-xl bg-[#0b041c] border border-purple-500/30 px-4 py-3.5 flex items-center justify-between">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">Total Requests</p>
              <p className="text-xl font-extrabold text-[#00f2fe] mt-0.5">{totalRequests}</p>
            </div>
            <span className="w-2 h-2 rounded-full bg-[#00f2fe] animate-pulse" />
          </div>
          <div className="rounded-xl bg-[#0b041c] border border-amber-500/30 px-4 py-3.5 flex items-center justify-between">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">Pending</p>
              <p className="text-xl font-extrabold text-amber-300 mt-0.5">{pendingCount}</p>
            </div>
            <AlertCircle className="w-4 h-4 text-amber-300" />
          </div>
          <div className="rounded-xl bg-[#0b041c] border border-emerald-500/30 px-4 py-3.5 flex items-center justify-between">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">Completed</p>
              <p className="text-xl font-extrabold text-emerald-400 mt-0.5">{completedCount}</p>
            </div>
            <CheckCircle className="w-4 h-4 text-emerald-400" />
          </div>
        </div>

        {/* Inline Filter & Search Bar */}
        <div className="rounded-2xl bg-[#0b041c] border border-purple-500/30 p-3.5 flex flex-col sm:flex-row flex-wrap gap-3 items-stretch sm:items-center">
          <div className="relative">
            <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <select
              value={filterquery}
              onChange={(e) => setFilterquery(e.target.value)}
              className="pl-9 pr-8 py-2 bg-[#05010d] border border-purple-500/30 rounded-xl text-white focus:outline-none focus:border-[#00f2fe] appearance-none cursor-pointer text-sm"
            >
              <option value="" className="bg-[#0b041c] text-white">All Status</option>
              <option value="complete" className="bg-[#0b041c] text-emerald-400">Complete</option>
              <option value="decline" className="bg-[#0b041c] text-rose-400">Decline</option>
              <option value="pending" className="bg-[#0b041c] text-[#eaff00]">Pending</option>
              <option value="inprogress" className="bg-[#0b041c] text-[#00f2fe]">In Progress</option>
            </select>
          </div>
          <div className="relative flex-1 min-w-[200px]">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              type="text"
              placeholder="Search by name or email..."
              className="pl-10 pr-4 py-2 bg-[#05010d] border border-purple-500/30 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-[#00f2fe] text-sm w-full"
            />
          </div>
          {(filterquery || searchQuery) && (
            <button onClick={handleClearFilters} className="px-3.5 py-2 text-xs font-semibold text-slate-300 hover:text-white bg-[#05010d] border border-purple-500/25 rounded-xl transition-colors cursor-pointer">
              Clear filters
            </button>
          )}
        </div>

        {message && <SuccessAlert message={message} />}
        {error && <ErrorAlert error={error} />}

        {/* Full-Width Horizontal Cyber Strip Feed */}
        <div className="relative overflow-hidden rounded-2xl bg-[#0b041c] border border-purple-500/30 shadow-lg p-4 sm:p-5 space-y-4">
          <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-[#00f2fe] via-purple-500 to-[#eaff00]/70" />

          {loading ? (
            <div className="flex justify-center items-center py-16">
              <div className="w-10 h-10 border-2 border-purple-500 border-t-[#00f2fe] rounded-full animate-spin"></div>
              <span className="ml-3 text-slate-400 text-sm">Loading data...</span>
            </div>
          ) : filteredWithdrawals.length === 0 ? (
            <div className="text-center py-16 rounded-xl bg-[#05010d] border border-purple-500/25">
              <p className="text-white font-medium text-base">No withdrawal requests found</p>
              {(searchQuery || filterquery) && (
                <p className="text-slate-400 text-xs mt-1">Try adjusting your filters</p>
              )}
            </div>
          ) : (
            <div className="max-h-[580px] overflow-y-auto pr-1 space-y-3 [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-track]:bg-[#05010d] [&::-webkit-scrollbar-thumb]:bg-purple-500/40 [&::-webkit-scrollbar-thumb]:rounded-full">
              {paginatedWithdrawals.map((item, index) => (
                <div
                  key={item?.id || index}
                  className="rounded-xl bg-[#05010d]/90 border border-purple-500/25 hover:border-[#00f2fe]/55 p-4 grid grid-cols-1 lg:grid-cols-12 items-center gap-4 transition-all"
                >
                  <div className="lg:col-span-4 flex items-center gap-3 min-w-0">
                    <span className="text-xs font-mono text-[#00f2fe] bg-purple-500/15 border border-[#00f2fe]/30 px-2 py-0.5 rounded-lg shrink-0">
                      #{(currentPage - 1) * ITEMS_PER_PAGE + index + 1}
                    </span>
                    <div className="min-w-0">
                      <div className="text-sm font-bold text-white truncate">{item?.user_name || 'N/A'}</div>
                      <div className="text-xs text-slate-400 truncate">{item?.email || 'N/A'}</div>
                    </div>
                  </div>

                  <div className="lg:col-span-3 grid grid-cols-3 gap-2 text-xs">
                    <div>
                      <span className="text-[10px] text-slate-400 block">Amount</span>
                      <span className="font-bold text-white">${item?.amount?.toFixed(2) || '0.00'}</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-400 block">Deduction</span>
                      <span className="font-bold text-rose-400">-${item?.deduction?.toFixed(2) || '0.00'}</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-400 block">Total</span>
                      <span className="font-bold text-[#eaff00]">${((item?.amount || 0) + (item?.deduction || 0)).toFixed(2)}</span>
                    </div>
                  </div>

                  <div className="lg:col-span-3 flex flex-col gap-1">
                    {editMode && editableWithdrawal?.id === item?.id ? (
                      <select
                        value={values}
                        onChange={handleChange}
                        className="px-3 py-1 bg-[#0b041c] border border-[#00f2fe]/50 rounded-xl text-white text-xs focus:outline-none w-fit"
                      >
                        <option value="pending" className="bg-[#0b041c]">Pending</option>
                        <option value="inprogress" className="bg-[#0b041c]">In Progress</option>
                        <option value="decline" className="bg-[#0b041c]">Decline</option>
                        <option value="complete" className="bg-[#0b041c]">Complete</option>
                      </select>
                    ) : (
                      <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 text-xs font-semibold rounded-full w-fit ${getStatusColor(item?.status)}`}>
                        {getStatusIcon(item?.status)}
                        {item?.status || 'N/A'}
                      </span>
                    )}
                    <span className="text-[11px] text-slate-400">Request: {formatDateTime(item?.createdAT)}</span>
                  </div>

                  <div className="lg:col-span-2 flex items-center justify-end gap-2">
                    {item.status === 'pending' && item?.bep20 && (
                      <button
                        onClick={() => setSelectedWithdrawal(item)}
                        className="text-xs bg-gradient-to-r from-purple-600 to-[#00f2fe]/80 text-white px-3 py-1.5 rounded-xl font-semibold cursor-pointer"
                      >
                        Pay
                      </button>
                    )}
                    <Link to={`/admin/check/profile/${item?.user_id}`} className="p-1.5 rounded-lg bg-[#0b041c] border border-purple-500/25 text-[#00f2fe] hover:border-[#00f2fe]/60">
                      <Eye className="w-4 h-4" />
                    </Link>
                    {editMode && editableWithdrawal?.id === item?.id ? (
                      <>
                        <button onClick={() => handleSaveChange(item?.id)} className="p-1.5 rounded-lg bg-emerald-500/15 border border-emerald-500/35 text-emerald-400 cursor-pointer">
                          <CheckCircle className="w-4 h-4" />
                        </button>
                        <button onClick={handleCancelEdit} className="p-1.5 rounded-lg bg-rose-500/15 border border-rose-500/35 text-rose-400 cursor-pointer">
                          <XCircle className="w-4 h-4" />
                        </button>
                      </>
                    ) : (
                      <>
                        {item?.status !== "decline" && item?.status !== "complete" && (
                          <button onClick={() => handleEdit(item)} className="p-1.5 rounded-lg bg-[#0b041c] border border-purple-500/25 text-[#00f2fe] hover:border-[#00f2fe]/60 cursor-pointer">
                            <Edit2 className="w-4 h-4" />
                          </button>
                        )}
                        <button onClick={() => handleDelete(item?.id)} className="p-1.5 rounded-lg bg-rose-500/10 border border-rose-500/30 text-rose-400 hover:bg-rose-500/20 cursor-pointer">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}

          {!loading && filteredWithdrawals.length > 0 && (
            <div className="pt-2">
              <AdminPagination currentPage={currentPage} totalPages={totalPages} onPageChange={handlePageChange} />
            </div>
          )}
        </div>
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
    </div>
  );
}

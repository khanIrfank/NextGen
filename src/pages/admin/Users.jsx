

// import React, {
//   useState,
//   useEffect,
//   useCallback,
//   useLayoutEffect,
// } from "react";
// import { useParams } from "react-router-dom";
// import { useDispatch, useSelector } from "react-redux";
// import { useAuth } from "../../hooks/useAuth";
// import { useUsers } from "../../hooks/useUsers";
// import { useUserFiltering } from "../../hooks/useUserFiltering";
// import SearchInput from "../../components/common/SearchInput";
// import UserTable from "../../components/common/UserTable";
// import SuccessAlert from "../../components/common/SuccessAlert";
// import ErrorAlert from "../../components/common/ErrorAlert";
// import Loader from "../../components/common/Loader";
// import AdminCashHandle from "../../components/admin/AdminCashHandle";

// // Updated usePagination hook embedded here for full context
// const usePagination = (data, itemsPerPage = 30) => {
//   const [currentPage, setCurrentPage] = useState(1);

//   const totalPages = React.useMemo(() => {
//     return Math.ceil(data.length / itemsPerPage);
//   }, [data.length, itemsPerPage]);

//   const paginatedData = React.useMemo(() => {
//     const startIndex = (currentPage - 1) * itemsPerPage;
//     return data.slice(startIndex, startIndex + itemsPerPage);
//   }, [data, currentPage, itemsPerPage]);

//   const handlePagination = React.useCallback((page) => {
//     if (page >= 1 && page <= totalPages && page !== currentPage) {
//       setCurrentPage(page);
//     }
//   }, [totalPages, currentPage]);

//   const resetPage = React.useCallback(() => {
//     setCurrentPage(1);
//   }, []);

//   return {
//     currentPage,
//     totalPages,
//     paginatedData,
//     handlePagination,
//     resetPage,
//   };
// };

// // Enhanced Pagination component with better button design
// const Pagination = ({ currentPage, totalPages, onPageChange }) => {
//   if (totalPages <= 1) return null;

//   const getVisiblePages = () => {
//     const maxVisible = 7; // Maximum number of page buttons to show
//     let startPage, endPage;

//     if (totalPages <= maxVisible) {
//       // Show all pages if total pages is less than maxVisible
//       startPage = 1;
//       endPage = totalPages;
//     } else {
//       // Calculate start and end pages
//       const halfVisible = Math.floor(maxVisible / 2);
      
//       if (currentPage <= halfVisible) {
//         startPage = 1;
//         endPage = maxVisible;
//       } else if (currentPage + halfVisible >= totalPages) {
//         startPage = totalPages - maxVisible + 1;
//         endPage = totalPages;
//       } else {
//         startPage = currentPage - halfVisible;
//         endPage = currentPage + halfVisible;
//       }
//     }

//     const pages = [];
//     for (let i = startPage; i <= endPage; i++) {
//       pages.push(i);
//     }
//     return pages;
//   };

//   const visiblePages = getVisiblePages();

//   return (
//     <div className="flex flex-wrap items-center justify-center gap-1 sm:gap-1 mt-6">
//       {/* Previous Button */}
//       <button
//         onClick={() => onPageChange(currentPage - 1)}
//         disabled={currentPage === 1}
//         className="px-3 py-2 text-sm font-medium text-[var(--color-ink)] bg-[var(--color-navy)] border border-purple-500/35 rounded-lg hover:bg-purple-500/20 hover:border-[#00f2fe]/50 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 flex items-center gap-1"
//       >
//         <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
//         </svg>
//         <span className="hidden sm:inline">Previous</span>
//       </button>

//       {/* First page + ellipsis if needed */}
//       {visiblePages[0] > 1 && (
//         <>
//           <button
//             onClick={() => onPageChange(1)}
//             className="px-3 py-2 text-sm font-medium text-[var(--color-ink)] bg-[var(--color-navy)] border border-[var(--color-ink)] rounded-lg hover:bg-[var(--color-primary)] hover:text-[var(--color-primary)] hover:border-[var(--color-primary)] transition-all duration-200"
//           >
//             1
//           </button>
//           {visiblePages[0] > 2 && (
//             <span className="px-2 py-2 text-[var(--color-muted)]">...</span>
//           )}
//         </>
//       )}

//       {/* Page Numbers */}
//       {visiblePages.map((page) => (
//         <button
//           key={page}
//           onClick={() => onPageChange(page)}
//           disabled={page === currentPage}
//           className={`px-3 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${
//             page === currentPage
//               ? "bg-[var(--color-primary-dark)] text-[var(--color-ink)] border border-[var(--color-primary-dark)] shadow-md shadow-blue-500/25"
//               : "text-[var(--color-ink)] bg-[var(--color-navy)] border border-[var(--color-ink)] hover:bg-[var(--color-primary)] hover:text-[var(--color-primary)] hover:border-[var(--color-primary)]"
//           }`}
//         >
//           {page}
//         </button>
//       ))}

//       {/* Last page + ellipsis if needed */}
//       {visiblePages[visiblePages.length - 1] < totalPages && (
//         <>
//           {visiblePages[visiblePages.length - 1] < totalPages - 1 && (
//             <span className="px-2 py-2 text-[var(--color-muted)]">...</span>
//           )}
//           <button
//             onClick={() => onPageChange(totalPages)}
//             className="px-3 py-2 text-sm font-medium text-[var(--color-ink)] bg-[var(--color-navy)] border border-[var(--color-ink)] rounded-lg hover:bg-[var(--color-primary)] hover:text-[var(--color-primary)] hover:border-[var(--color-primary)] transition-all duration-200"
//           >
//             {totalPages}
//           </button>
//         </>
//       )}

//       {/* Next Button */}
//       <button
//         onClick={() => onPageChange(currentPage + 1)}
//         disabled={currentPage === totalPages}
//         className="px-3 py-2 text-sm font-medium text-[var(--color-ink)] bg-[var(--color-navy)] border border-purple-500/35 rounded-lg hover:bg-purple-500/20 hover:border-[#00f2fe]/50 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 flex items-center gap-1"
//       >
//         <span className="hidden sm:inline">Next</span>
//         <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
//         </svg>
//       </button>
//     </div>
//   );
// };

// const Users = () => {
//   const { action } = useParams();
//   const dispatch = useDispatch();
//   const { userLogin } = useAuth();
//   const { users, loading, resetError, resetMessage, fetchAllUsers } =
//     useUsers();
//   const { message, error } = useSelector((state) => state.allwithdrawal);

//   // State management
//   const [searchQuery, setSearchQuery] = useState("");
//   const [modalopen, setModalopen] = useState(false);
//   const [deleteID, setdeleteID] = useState();
//   const [cashHandle, setCashHandle] = useState(null);
//   const [userCashData, setUserCashData] = useState({
//     userId: null,
//     name: null,
//     balance: null,
//     profitWallet: null,
//     roi: null,
//   });

//   // Custom hooks
//   const filteredUsers = useUserFiltering(users, searchQuery, action);
//   const {
//     currentPage,
//     totalPages,
//     paginatedData: paginatedUsers,
//     handlePagination,
//     resetPage,
//   } = usePagination(filteredUsers,30);

//   // Effects
//   useLayoutEffect(() => {
//     fetchAllUsers();
//   }, []);

//   useEffect(() => {
//     if (error) {
//       const errorInterval = setInterval(() => {
//         resetError();
//       }, 3000);
//       return () => clearInterval(errorInterval);
//     }
//     // if (message) {
//     //   const messageInterval = setInterval(() => {
//     //     resetMessage();
//     //   }, 3000);
//     //   return () => clearInterval(messageInterval);
//     // }
//   }, [error, message]);

//   useEffect(() => {
//     resetPage();
//   }, [searchQuery, resetPage]);

//   // Event handlers
//   const handleSearch = useCallback((e) => {
//     setSearchQuery(e.target.value.toLowerCase());
//   }, []);

//   const handleDelete = useCallback((id) => {
//     setdeleteID(id);
//     setModalopen(true);
//   }, []);

//   const handleCash = useCallback((action, user) => {
//     setCashHandle(action);
//     setUserCashData({
//       userId: user?.id,
//       name: user?.username,
//       balance: user?.business,
//       profitWallet:
//         Number(user?.level_month || 0) +
//         Number(user?.direct_income || 0) +
//         Number(user?.salary || 0) +
//         Number(user?.reward || 0),
//       roi: user?.roi_income,
//     });
//   }, []);

//   const handleSession = useCallback(
//     (user) => {
//       const values = { email: user.email, password: user.password };
//       userLogin(values);
//       window.open("/user/dashboard", "_blank");
//     },
//     [dispatch]
//   );

//   const handleCashModelClose = useCallback(() => {
//     setCashHandle(null);
//     setUserCashData({
//       userId: null,
//       name: null,
//       balance: null,
//       profitWallet: null,
//       roi: null,
//     });
//   }, []);

//   return (
//     <div className="p-4 sm:p-6 min-h-screen bg-[var(--color-abyss)] text-[var(--color-ink)] space-y-6">
//       <div className="rounded-2xl bg-[var(--color-navy)] border border-[var(--color-navy-light)] shadow-sm overflow-hidden p-4 sm:p-6">
//         <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-4">
//           <div className="flex items-center gap-2">
//             <h2 className="text-[var(--color-ink)] font-bold text-xl">Users Management</h2>
//             <span className="px-3 py-1 text-xs font-bold rounded-full bg-purple-500/15 text-[#00f2fe] border border-[var(--color-primary)]/30">
//               {filteredUsers?.length || 0} users
//             </span>
//           </div>
//           <SearchInput value={searchQuery} onChange={handleSearch} />
//         </div>

//         {message && <div className="mb-4"><SuccessAlert message={message} /></div>}
//         {error && <div className="mb-4"><ErrorAlert error={error} /></div>}

//         <div className={`${loading ? "h-[560px] items-center" : "h-full"}`}>
//           {loading ? (
//             <div className="flex justify-center items-center py-16">
//               <div className="w-12 h-12 border-3 border-[var(--color-primary)] border-t-blue-500 rounded-full animate-spin"></div>
//               <span className="ml-3 text-[var(--color-muted)]">Loading users...</span>
//             </div>
//           ) : (
//             <UserTable
//               users={paginatedUsers}
//               currentPage={currentPage}
//               itemsPerPage={30}
//               onHandleCash={handleCash}
//               onHandleSession={handleSession}
//               onHandleDelete={handleDelete}
//             />
//           )}
//         </div>

//         {cashHandle && (
//           <AdminCashHandle
//             HandleCashmodel={handleCashModelClose}
//             cashHandle={cashHandle}
//             userId={userCashData.userId}
//             name={userCashData.name}
//             balance={userCashData.balance}
//             profitWallet={userCashData.profitWallet}
//             roi={userCashData.roi}
//           />
//         )}

//         <Pagination
//           currentPage={currentPage}
//           totalPages={totalPages}
//           onPageChange={handlePagination}
//         />
//       </div>
//     </div>
//   );
// };

// export default Users;















































import React, {
  useState,
  useEffect,
  useCallback,
  useLayoutEffect,
  useMemo,
} from "react";
import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { useAuth } from "../../hooks/useAuth";
import { useUsers } from "../../hooks/useUsers";
import { useUserFiltering } from "../../hooks/useUserFiltering";
import SearchInput from "../../components/common/SearchInput";
import UserTable from "../../components/common/UserTable";
import SuccessAlert from "../../components/common/SuccessAlert";
import ErrorAlert from "../../components/common/ErrorAlert";
import Loader from "../../components/common/Loader";
import AdminCashHandle from "../../components/admin/AdminCashHandle";
import api from "../../api/axiosInstance";

// =============================================
// usePagination Hook
// =============================================
const usePagination = (data, itemsPerPage = 30) => {
  const [currentPage, setCurrentPage] = useState(1);

  const safeData = Array.isArray(data) ? data : [];

  const totalPages = React.useMemo(() => {
    return Math.ceil(safeData.length / itemsPerPage);
  }, [safeData.length, itemsPerPage]);

  const paginatedData = React.useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return safeData.slice(startIndex, startIndex + itemsPerPage);
  }, [safeData, currentPage, itemsPerPage]);

  const handlePagination = React.useCallback(
    (page) => {
      if (page >= 1 && page <= totalPages && page !== currentPage) {
        setCurrentPage(page);
      }
    },
    [totalPages, currentPage]
  );

  const resetPage = React.useCallback(() => {
    setCurrentPage(1);
  }, []);

  return {
    currentPage,
    totalPages,
    paginatedData,
    handlePagination,
    resetPage,
  };
};

// =============================================
// Pagination Component
// =============================================
const Pagination = ({ currentPage, totalPages, onPageChange }) => {
  if (totalPages <= 1) return null;

  const getVisiblePages = () => {
    const maxVisible = 7;
    let startPage, endPage;

    if (totalPages <= maxVisible) {
      startPage = 1;
      endPage = totalPages;
    } else {
      const halfVisible = Math.floor(maxVisible / 2);
      if (currentPage <= halfVisible) {
        startPage = 1;
        endPage = maxVisible;
      } else if (currentPage + halfVisible >= totalPages) {
        startPage = totalPages - maxVisible + 1;
        endPage = totalPages;
      } else {
        startPage = currentPage - halfVisible;
        endPage = currentPage + halfVisible;
      }
    }

    const pages = [];
    for (let i = startPage; i <= endPage; i++) {
      pages.push(i);
    }
    return pages;
  };

  const visiblePages = getVisiblePages();

  return (
    <div className="flex flex-wrap items-center justify-center gap-1.5 mt-6">
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className="px-3.5 py-2 text-sm font-medium text-white bg-[#0b041c] border border-purple-500/35 rounded-xl hover:bg-purple-500/20 hover:border-[#00f2fe]/50 disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-200 flex items-center gap-1 cursor-pointer"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
        <span className="hidden sm:inline">Previous</span>
      </button>

      {visiblePages[0] > 1 && (
        <>
          <button
            onClick={() => onPageChange(1)}
            className="px-3.5 py-2 text-sm font-medium text-slate-200 bg-[#0b041c] border border-purple-500/35 rounded-xl hover:bg-purple-500/20 hover:border-[#00f2fe]/50 transition-all duration-200 cursor-pointer"
          >
            1
          </button>
          {visiblePages[0] > 2 && (
            <span className="px-2 py-2 text-slate-400">...</span>
          )}
        </>
      )}

      {visiblePages.map((page) => (
        <button
          key={page}
          onClick={() => onPageChange(page)}
          disabled={page === currentPage}
          className={`px-3.5 py-2 text-sm font-semibold rounded-xl transition-all duration-200 cursor-pointer ${
            page === currentPage
              ? "bg-gradient-to-r from-purple-600 to-[#00f2fe]/80 text-white border border-[#00f2fe]/40 shadow-[0_0_15px_rgba(0,242,254,0.25)]"
              : "text-slate-200 bg-[#0b041c] border border-purple-500/35 hover:bg-purple-500/20 hover:border-[#00f2fe]/50"
          }`}
        >
          {page}
        </button>
      ))}

      {visiblePages[visiblePages.length - 1] < totalPages && (
        <>
          {visiblePages[visiblePages.length - 1] < totalPages - 1 && (
            <span className="px-2 py-2 text-slate-400">...</span>
          )}
          <button
            onClick={() => onPageChange(totalPages)}
            className="px-3.5 py-2 text-sm font-medium text-slate-200 bg-[#0b041c] border border-purple-500/35 rounded-xl hover:bg-purple-500/20 hover:border-[#00f2fe]/50 transition-all duration-200 cursor-pointer"
          >
            {totalPages}
          </button>
        </>
      )}

      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="px-3.5 py-2 text-sm font-medium text-white bg-[#0b041c] border border-purple-500/35 rounded-xl hover:bg-purple-500/20 hover:border-[#00f2fe]/50 disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-200 flex items-center gap-1 cursor-pointer"
      >
        <span className="hidden sm:inline">Next</span>
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </button>
    </div>
  );
};

// =============================================
// TotalBusinessCard Component
// ✅ FIX: Ab API se data lega — users array mein active_plan nahi tha
// =============================================
const TotalBusinessCard = () => {
  const [filter, setFilter] = useState("all");
  const [dashboardData, setDashboardData] = useState(null);
  const [loadingStats, setLoadingStats] = useState(true);

  const filters = [
    { key: "all", label: "All Time" },
    { key: "today", label: "Today" },
    { key: "week", label: "This Week" },
    { key: "month", label: "This Month" },
    { key: "year", label: "This Year" },
  ];

  useEffect(() => {
    const fetchStats = async () => {
      try {
        setLoadingStats(true);
        const response = await api.get("/admin/dashboard");
        if (response.data?.success) {
          setDashboardData(response.data.data);
        }
      } catch (err) {
        console.error("TotalBusinessCard fetch error:", err);
      } finally {
        setLoadingStats(false);
      }
    };
    fetchStats();
  }, []);

  // Active investors from planStats (755 — matches DB)
  const activeInvestors = useMemo(() => {
    if (!dashboardData?.planStats) return 0;
    return dashboardData.planStats.reduce((sum, p) => sum + (p.users || 0), 0);
  }, [dashboardData]);

  // Business volume from investmentStats (matches DB)
  const businessVolume = useMemo(() => {
    return Number(dashboardData?.investmentStats?.total || 0);
  }, [dashboardData]);

  // Filter by date — userStats se today/month/year ke liye
  const getFilteredStats = useMemo(() => {
    if (!dashboardData) return { count: 0, totalBusiness: 0 };

    if (filter === "all") {
      return { count: activeInvestors, totalBusiness: businessVolume };
    }

    // Date-filtered — userStats se new users count use karo
    const { userStats } = dashboardData;
    switch (filter) {
      case "today":
        return {
          count: userStats?.newUsersToday || 0,
          totalBusiness: 0, // Date-wise business API mein nahi hai abhi
        };
      case "month":
        return {
          count: userStats?.newUsersThisMonth || 0,
          totalBusiness: 0,
        };
      default:
        return { count: activeInvestors, totalBusiness: businessVolume };
    }
  }, [dashboardData, filter, activeInvestors, businessVolume]);

  const formatAmount = (num) => Number(num).toFixed(2);

  return (
    <div className="relative h-full flex flex-col justify-between overflow-hidden rounded-2xl bg-gradient-to-br from-[#0e0524] via-[#0b041c] to-[#05010d] border border-purple-500/40 shadow-[0_0_30px_rgba(168,85,247,0.1)] p-5 sm:p-6">
      <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-[#00f2fe] via-purple-500 to-[#eaff00]" />
      <span className="absolute top-2.5 left-2.5 w-3 h-3 border-t-2 border-l-2 border-[#00f2fe]/80 rounded-tl-sm" />
      <span className="absolute bottom-2.5 right-2.5 w-3 h-3 border-b-2 border-r-2 border-[#eaff00]/80 rounded-br-sm" />

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-5">
        <div className="flex items-center gap-3">
          <div className="relative shrink-0">
            <div className="absolute -inset-1 rounded-xl border border-dashed border-[#00f2fe]/40 animate-[spin_16s_linear_infinite]" />
            <div className="relative w-10 h-10 rounded-xl bg-purple-500/20 border border-[#00f2fe]/30 flex items-center justify-center">
              <svg
                className="w-5 h-5 text-[#00f2fe]"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
          </div>
          <h2 className="text-white font-bold text-lg">
            Total Business
          </h2>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap gap-1.5">
          {filters.map((f) => (
            <button
              key={f.key}
              onClick={() => setFilter(f.key)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-xl transition-all duration-200 cursor-pointer ${
                filter === f.key
                  ? "bg-gradient-to-r from-purple-600 to-[#00f2fe]/80 text-white border border-[#00f2fe]/40 shadow-[0_0_12px_rgba(0,242,254,0.25)]"
                  : "bg-[#05010d] text-slate-400 border border-purple-500/25 hover:text-white hover:border-[#00f2fe]/40"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* Stats */}
      {loadingStats ? (
        <div className="flex justify-center items-center py-8">
          <div className="w-8 h-8 border-2 border-purple-500 border-t-[#00f2fe] rounded-full animate-spin"></div>
          <span className="ml-3 text-slate-400 text-sm">Loading...</span>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Active Users Count */}
          <div className="rounded-xl bg-[#05010d]/90 border border-purple-500/25 hover:border-[#00f2fe]/50 transition-all p-4 flex flex-col justify-between">
            <div className="flex items-center justify-between mb-1">
              <p className="text-slate-400 text-xs font-semibold uppercase tracking-wider">
                Active Investors
              </p>
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            </div>
            <p className="text-white text-2xl font-extrabold">
              {getFilteredStats.count.toLocaleString()}
            </p>
            <p className="text-slate-400 text-xs mt-1">
              {filter === "all"
                ? "All time"
                : filters.find((f) => f.key === filter)?.label}
            </p>
          </div>

          {/* Total Business Amount */}
          <div className="rounded-xl bg-[#05010d]/90 border border-purple-500/25 hover:border-[#eaff00]/50 transition-all p-4 flex flex-col justify-between">
            <div className="flex items-center justify-between mb-1">
              <p className="text-slate-400 text-xs font-semibold uppercase tracking-wider">
                Business Volume
              </p>
              <div className="flex items-end gap-0.5 h-3">
                <span className="w-1 h-1.5 rounded-full bg-[#00f2fe] animate-pulse" />
                <span className="w-1 h-3 rounded-full bg-purple-400 animate-pulse [animation-delay:150ms]" />
                <span className="w-1 h-2 rounded-full bg-[#eaff00] animate-pulse [animation-delay:300ms]" />
              </div>
            </div>
            <p className="text-[#00f2fe] text-2xl font-extrabold break-all">
              ${formatAmount(getFilteredStats.totalBusiness)}
            </p>
            <p className="text-slate-400 text-xs mt-1">
              {filter === "all"
                ? "All time"
                : filters.find((f) => f.key === filter)?.label}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

// =============================================
// Users Page
// =============================================
const Users = () => {
  const { action } = useParams();
  const dispatch = useDispatch();
  const { userLogin } = useAuth();
  const { users, loading, resetError, resetMessage, fetchAllUsers } =
    useUsers();
  const { message, error } = useSelector((state) => state.allwithdrawal);

  const [searchQuery, setSearchQuery] = useState("");
  const [modalopen, setModalopen] = useState(false);
  const [deleteID, setdeleteID] = useState();
  const [cashHandle, setCashHandle] = useState(null);
  const [userCashData, setUserCashData] = useState({
    userId: null,
    name: null,
    balance: null,
    profitWallet: null,
    roi: null,
  });

  const safeUsers = Array.isArray(users) ? users : [];
  const filteredUsers = useUserFiltering(safeUsers, searchQuery, action);
  const safeFilteredUsers = Array.isArray(filteredUsers) ? filteredUsers : [];

  const {
    currentPage,
    totalPages,
    paginatedData: paginatedUsers,
    handlePagination,
    resetPage,
  } = usePagination(safeFilteredUsers, 30);

  useLayoutEffect(() => {
    fetchAllUsers();
  }, []);

  useEffect(() => {
    if (error) {
      const errorInterval = setInterval(() => {
        resetError();
      }, 3000);
      return () => clearInterval(errorInterval);
    }
  }, [error, message]);

  useEffect(() => {
    resetPage();
  }, [searchQuery, resetPage]);

  const handleSearch = useCallback((e) => {
    setSearchQuery(e.target.value.toLowerCase());
  }, []);

  const handleDelete = useCallback((id) => {
    setdeleteID(id);
    setModalopen(true);
  }, []);

  const handleCash = useCallback((action, user) => {
    setCashHandle(action);
    setUserCashData({
      userId: user?.id,
      name: user?.username,
      balance: user?.business,
      profitWallet:
        Number(user?.level_month || 0) +
        Number(user?.direct_income || 0) +
        Number(user?.salary || 0) +
        Number(user?.reward || 0),
      roi: user?.roi_income,
    });
  }, []);

  const handleSession = useCallback(
    (user) => {
      const values = { email: user.email, password: user.password };
      userLogin(values);
      window.open("/user/dashboard", "_blank");
    },
    [dispatch]
  );

  const handleCashModelClose = useCallback(() => {
    setCashHandle(null);
    setUserCashData({
      userId: null,
      name: null,
      balance: null,
      profitWallet: null,
      roi: null,
    });
  }, []);

  return (
    <div className="p-4 sm:p-6 lg:p-8 min-h-screen bg-[#06020e] text-white space-y-6">
      <div className="max-w-7xl mx-auto space-y-6">

        {/* Top Asymmetric Command Dock: TotalBusinessCard (Left 7) + Search & Live Directory Pulse (Right 5) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          <div className="lg:col-span-7">
            <TotalBusinessCard />
          </div>

          <div className="lg:col-span-5 relative flex flex-col justify-between gap-4 overflow-hidden rounded-2xl bg-[#0b041c] border border-purple-500/35 p-5 sm:p-6 shadow-lg">
            <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-[#eaff00]/80 via-[#00f2fe] to-purple-500" />
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-[#00f2fe]/15 border border-[#00f2fe]/30 flex items-center justify-center text-[#00f2fe]">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <h2 className="text-white font-bold text-xl">
                  Users Management
                </h2>
              </div>
              <span className="px-3 py-1 text-xs font-bold rounded-full bg-purple-500/15 text-[#00f2fe] border border-[#00f2fe]/30 shrink-0">
                {safeFilteredUsers?.length || 0} users
              </span>
            </div>

            <div className="rounded-xl bg-[#05010d] border border-purple-500/25 p-2.5">
              <SearchInput value={searchQuery} onChange={handleSearch} />
            </div>

            <div className="flex items-center justify-between pt-1">
              <div className="flex items-end gap-1 h-4">
                <span className="w-1 h-2 rounded-full bg-[#00f2fe] animate-pulse" />
                <span className="w-1 h-4 rounded-full bg-purple-400 animate-pulse [animation-delay:150ms]" />
                <span className="w-1 h-2.5 rounded-full bg-[#eaff00] animate-pulse [animation-delay:300ms]" />
                <span className="w-1 h-3.5 rounded-full bg-[#00f2fe] animate-pulse [animation-delay:450ms]" />
              </div>
              <span className="text-xs font-mono text-slate-400">
                {currentPage} / {totalPages || 1}
              </span>
            </div>
          </div>
        </div>

        {message && (
          <div>
            <SuccessAlert message={message} />
          </div>
        )}
        {error && (
          <div>
            <ErrorAlert error={error} />
          </div>
        )}

        {/* Users Identity Matrix */}
        <div className="relative overflow-hidden rounded-2xl bg-[#0b041c] border border-purple-500/30 shadow-lg p-4 sm:p-6">
          <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-[#00f2fe] via-purple-500 to-[#eaff00]/70" />
          <div className={`${loading ? "h-[420px] flex items-center justify-center" : ""}`}>
            {loading ? (
              <div className="flex justify-center items-center py-16">
                <div className="w-12 h-12 border-4 border-purple-500 border-t-[#00f2fe] rounded-full animate-spin"></div>
                <span className="ml-3 text-slate-300 font-medium">
                  Loading users...
                </span>
              </div>
            ) : (
              <UserTable
                users={paginatedUsers}
                currentPage={currentPage}
                itemsPerPage={30}
                onHandleCash={handleCash}
                onHandleSession={handleSession}
                onHandleDelete={handleDelete}
              />
            )}
          </div>

          {cashHandle && (
            <AdminCashHandle
              HandleCashmodel={handleCashModelClose}
              cashHandle={cashHandle}
              userId={userCashData.userId}
              name={userCashData.name}
              balance={userCashData.balance}
              profitWallet={userCashData.profitWallet}
              roi={userCashData.roi}
            />
          )}

          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handlePagination}
          />
        </div>
      </div>
    </div>
  );
};

export default Users;
















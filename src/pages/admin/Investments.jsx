// import { useState, useEffect } from 'react';
// import { Search, ChevronLeft, ChevronRight, TrendingUp, AlertCircle, Eye, Calendar, DollarSign } from 'lucide-react';
//  import api from "../../api/axiosInstance";

// export default function InvestmentDashboard() {
//   const [investments, setInvestments] = useState([]);
//   const [pagination, setPagination] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [currentPage, setCurrentPage] = useState(1);
//   const [limit, setLimit] = useState(10);
//   const [search, setSearch] = useState('');
//   const [searchInput, setSearchInput] = useState('');
//   const [selectedInvestment, setSelectedInvestment] = useState(null);

//   useEffect(() => {
//     fetchInvestments();
//   }, [currentPage, limit, search]);


// const fetchInvestments = async () => {
//   try {
//     setLoading(true);
//     setError("");

//     const params = {
//       page: currentPage,
//       limit: limit,
//       ...(search && { search }),
//     };

//     const res = await api.get("/investments", { params });
//     const result = res.data;

//     if (result?.success) {
//       setInvestments(result.data);
//       setPagination(result.pagination);
//     } else {
//       throw new Error(result?.message || "Failed to fetch investments");
//     }
//   } catch (err) {
//     const msg =
//       err?.response?.data?.message ||
//       err?.response?.data?.error ||
//       err?.message ||
//       "Failed to fetch investments";

//     setError(msg);
//   } finally {
//     setLoading(false);
//   }
// };

//   const handleSearch = (e) => {
//     e.preventDefault();
//     setSearch(searchInput);
//     setCurrentPage(1);
//   };

//   const handlePageChange = (newPage) => {
//     if (newPage >= 1 && newPage <= pagination.totalPages) {
//       setCurrentPage(newPage);
//     }
//   };

//   const formatCurrency = (amount) => {
//     return new Intl.NumberFormat('en-US', {
//       style: 'currency',
//       currency: 'USD',
//       minimumFractionDigits: 2
//     }).format(amount);
//   };

//   const formatDate = (dateString) => {
//     if (!dateString) return 'N/A';
//     return new Date(dateString).toLocaleDateString('en-US', {
//       year: 'numeric',
//       month: 'short',
//       day: 'numeric'
//     });
//   };

//   const getStatusColor = (status) => {
//     switch (status.toLowerCase()) {
//       case 'active':
//         return 'bg-green-100 text-green-800';
//       case 'completed':
//         return 'bg-blue-100 text-blue-800';
//       case 'pending':
//         return 'bg-yellow-100 text-yellow-800';
//       case 'cancelled':
//         return 'bg-red-100 text-red-800';
//       default:
//         return 'bg-[var(--color-ink)] text-gray-800';
//     }
//   };

//   if (loading && investments.length === 0) {
//     return (
//       <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center">
//         <div className="text-center">
//           <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-[var(--color-primary-dark)]"></div>
//           <p className="mt-4 text-[var(--color-muted)] font-medium">Loading investments...</p>
//         </div>
//       </div>
//     );
//   }

//   if (error && investments.length === 0) {
//     return (
//       <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center p-4">
//         <div className="bg-[var(--color-ink)] rounded-lg shadow-lg p-8 max-w-md w-full">
//           <div className="flex items-center justify-center w-12 h-12 bg-red-100 rounded-full mx-auto mb-4">
//             <AlertCircle className="w-6 h-6 text-[var(--color-error-text)]" />
//           </div>
//           <h2 className="text-xl font-bold text-center text-slate-800 mb-2">Error Loading Data</h2>
//           <p className="text-center text-[var(--color-muted)] mb-4">{error}</p>
//           <button
//             onClick={fetchInvestments}
//             className="w-full bg-[var(--color-primary-dark)] hover:bg-[var(--color-primary-dark)] text-[var(--color-ink)] font-medium py-2 px-4 rounded-lg transition-colors"
//           >
//             Try Again
//           </button>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-4 md:p-8">
//       <div className="max-w-7xl mx-auto">
//         {/* Header */}
//         <div className="mb-6">
//           <h1 className="text-3xl md:text-4xl font-bold text-slate-800 mb-2">Investment Management</h1>
//           <p className="text-[var(--color-muted)]">Manage and monitor all investments</p>
//         </div>

//         {/* Search and Filters */}
//         <div className="bg-[var(--color-ink)] rounded-lg shadow-md p-4 mb-6">
//           <div className="flex flex-col md:flex-row gap-4">
//             <form onSubmit={handleSearch} className="flex-1 flex gap-2">
//               <div className="relative flex-1">
//                 <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[var(--color-muted)] w-5 h-5" />
//                 <input
//                   type="text"
//                   placeholder="Search by name, email, or plan..."
//                   value={searchInput}
//                   onChange={(e) => setSearchInput(e.target.value)}
//                   className="w-full pl-10 pr-4 py-2 border border-[var(--color-muted)] rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]"
//                 />
//               </div>
//               <button
//                 type="submit"
//                 className="px-6 py-2 bg-[var(--color-primary-dark)] hover:bg-[var(--color-primary-dark)] text-[var(--color-ink)] font-medium rounded-lg transition-colors"
//               >
//                 Search
//               </button>
//             </form>
            
//             <div className="flex items-center gap-2">
//               <label className="text-sm text-[var(--color-muted)] whitespace-nowrap">Per page:</label>
//               <select
//                 value={limit}
//                 onChange={(e) => {
//                   setLimit(parseInt(e.target.value));
//                   setCurrentPage(1);
//                 }}
//                 className="px-3 py-2 border border-[var(--color-muted)] rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]"
//               >
//                 <option value="10">10</option>
//                 <option value="25">25</option>
//                 <option value="50">50</option>
//                 <option value="100">100</option>
//               </select>
//             </div>
//           </div>

//           {search && (
//             <div className="mt-3 flex items-center gap-2">
//               <span className="text-sm text-[var(--color-muted)]">Searching for: <strong>{search}</strong></span>
//               <button
//                 onClick={() => {
//                   setSearch('');
//                   setSearchInput('');
//                   setCurrentPage(1);
//                 }}
//                 className="text-sm text-[#00f2fe] hover:text-[#00f2fe] font-medium"
//               >
//                 Clear
//               </button>
//             </div>
//           )}
//         </div>

//         {/* Stats Cards */}
//         <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
//           <div className="bg-[var(--color-ink)] rounded-lg shadow-md p-4">
//             <div className="flex items-center justify-between">
//               <div>
//                 <p className="text-sm text-[var(--color-muted)] mb-1">Total Investments</p>
//                 <p className="text-2xl font-bold text-slate-800">{pagination?.total || 0}</p>
//               </div>
//               <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
//                 <TrendingUp className="w-6 h-6 text-[#00f2fe]" />
//               </div>
//             </div>
//           </div>

//           <div className="bg-[var(--color-ink)] rounded-lg shadow-md p-4">
//             <div className="flex items-center justify-between">
//               <div>
//                 <p className="text-sm text-[var(--color-muted)] mb-1">Total Invested</p>
//                 <p className="text-2xl font-bold text-slate-800">
//                   {formatCurrency(investments.reduce((sum, inv) => sum + parseFloat(inv.invested_amount), 0))}
//                 </p>
//               </div>
//               <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
//                 <DollarSign className="w-6 h-6 text-[var(--color-success-text)]" />
//               </div>
//             </div>
//           </div>

//           <div className="bg-[var(--color-ink)] rounded-lg shadow-md p-4">
//             <div className="flex items-center justify-between">
//               <div>
//                 <p className="text-sm text-[var(--color-muted)] mb-1">Current Value</p>
//                 <p className="text-2xl font-bold text-slate-800">
//                   {formatCurrency(investments.reduce((sum, inv) => sum + parseFloat(inv.current_value), 0))}
//                 </p>
//               </div>
//               <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
//                 <TrendingUp className="w-6 h-6 text-[#00f2fe]" />
//               </div>
//             </div>
//           </div>

//           <div className="bg-[var(--color-ink)] rounded-lg shadow-md p-4">
//             <div className="flex items-center justify-between">
//               <div>
//                 <p className="text-sm text-[var(--color-muted)] mb-1">Total Earned</p>
//                 <p className="text-2xl font-bold text-slate-800">
//                   {formatCurrency(investments.reduce((sum, inv) => sum + parseFloat(inv.total_earned), 0))}
//                 </p>
//               </div>
//               <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center">
//                 <DollarSign className="w-6 h-6 text-[var(--color-success-text)]" />
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Table */}
//         <div className="bg-[var(--color-ink)] rounded-lg shadow-md overflow-hidden">
//           <div className="overflow-x-auto">
//             <table className="w-full">
//               <thead className="bg-slate-50 border-b border-[var(--color-ink)]">
//                 <tr>
//                   <th className="px-6 py-3 text-left text-xs font-medium text-[var(--color-muted)] uppercase tracking-wider">ID</th>
//                   <th className="px-6 py-3 text-left text-xs font-medium text-[var(--color-muted)] uppercase tracking-wider">Investor</th>
//                   <th className="px-6 py-3 text-left text-xs font-medium text-[var(--color-muted)] uppercase tracking-wider">Plan</th>
//                   <th className="px-6 py-3 text-left text-xs font-medium text-[var(--color-muted)] uppercase tracking-wider">Invested</th>
//                   <th className="px-6 py-3 text-left text-xs font-medium text-[var(--color-muted)] uppercase tracking-wider">Current Value</th>
//                   <th className="px-6 py-3 text-left text-xs font-medium text-[var(--color-muted)] uppercase tracking-wider">Earned</th>
//                   <th className="px-6 py-3 text-left text-xs font-medium text-[var(--color-muted)] uppercase tracking-wider">ROI</th>
//                   <th className="px-6 py-3 text-left text-xs font-medium text-[var(--color-muted)] uppercase tracking-wider">Status</th>
//                   <th className="px-6 py-3 text-left text-xs font-medium text-[var(--color-muted)] uppercase tracking-wider">Start Date</th>
//                   <th className="px-6 py-3 text-left text-xs font-medium text-[var(--color-muted)] uppercase tracking-wider">Actions</th>
//                 </tr>
//               </thead>
//               <tbody className="divide-y divide-[var(--color-ink)]">
//                 {loading ? (
//                   <tr>
//                     <td colSpan="10" className="px-6 py-12 text-center">
//                       <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-[var(--color-primary-dark)]"></div>
//                     </td>
//                   </tr>
//                 ) : investments.length === 0 ? (
//                   <tr>
//                     <td colSpan="10" className="px-6 py-12 text-center text-[var(--color-muted)]">
//                       No investments found
//                     </td>
//                   </tr>
//                 ) : (
//                   investments.map((investment) => (
//                     <tr key={investment.id} className="hover:bg-slate-50 transition-colors">
//                       <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-900">
//                         #{investment.id}
//                       </td>
//                       <td className="px-6 py-4 whitespace-nowrap">
//                         <div className="text-sm">
//                           <div className="font-medium text-slate-900">{investment.user_name}</div>
//                           <div className="text-[var(--color-muted)]">{investment.user_email}</div>
//                           <div className="text-[var(--color-muted)]">{investment.user_phone}</div>
//                         </div>
//                       </td>
//                       <td className="px-6 py-4">
//                         <div className="text-sm font-medium text-slate-900">{investment.plan_name}</div>
//                         <div className="text-xs text-[var(--color-muted)]">
//                           {formatCurrency(investment.min)} - {formatCurrency(investment.max)}
//                         </div>
//                       </td>
//                       <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-slate-900">
//                         {formatCurrency(investment.invested_amount)}
//                       </td>
//                       <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-[#00f2fe]">
//                         {formatCurrency(investment.current_value)}
//                       </td>
//                       <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-[var(--color-success-text)]">
//                         {formatCurrency(investment.total_earned)}
//                       </td>
//                       <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-900">
//                         {investment.roi_percentage}%
//                       </td>
//                       <td className="px-6 py-4 whitespace-nowrap">
//                         <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(investment.status)}`}>
//                           {investment.status.charAt(0).toUpperCase() + investment.status.slice(1)}
//                         </span>
//                       </td>
//                       <td className="px-6 py-4 whitespace-nowrap text-sm text-[var(--color-muted)]">
//                         {formatDate(investment.start_date)}
//                       </td>
//                       <td className="px-6 py-4 whitespace-nowrap text-sm">
//                         <button
//                           onClick={() => setSelectedInvestment(investment)}
//                           className="text-[#00f2fe] hover:text-blue-800 font-medium flex items-center gap-1"
//                         >
//                           <Eye className="w-4 h-4" />
//                           View
//                         </button>
//                       </td>
//                     </tr>
//                   ))
//                 )}
//               </tbody>
//             </table>
//           </div>

//           {/* Pagination */}
//           {pagination && pagination.totalPages > 1 && (
//             <div className="px-6 py-4 border-t border-[var(--color-ink)] flex items-center justify-between">
//               <div className="text-sm text-[var(--color-muted)]">
//                 Showing {((currentPage - 1) * limit) + 1} to {Math.min(currentPage * limit, pagination.total)} of {pagination.total} results
//               </div>
//               <div className="flex items-center gap-2">
//                 <button
//                   onClick={() => handlePageChange(currentPage - 1)}
//                   disabled={currentPage === 1}
//                   className="p-2 rounded-lg border border-[var(--color-muted)] hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
//                 >
//                   <ChevronLeft className="w-5 h-5" />
//                 </button>
                
//                 <div className="flex items-center gap-1">
//                   {[...Array(pagination.totalPages)].map((_, i) => {
//                     const page = i + 1;
//                     if (
//                       page === 1 ||
//                       page === pagination.totalPages ||
//                       (page >= currentPage - 1 && page <= currentPage + 1)
//                     ) {
//                       return (
//                         <button
//                           key={page}
//                           onClick={() => handlePageChange(page)}
//                           className={`px-3 py-1 rounded-lg text-sm font-medium transition-colors ${
//                             currentPage === page
//                               ? 'bg-[var(--color-primary-dark)] text-[var(--color-ink)]'
//                               : 'text-[var(--color-muted)] hover:bg-[var(--color-ink)]'
//                           }`}
//                         >
//                           {page}
//                         </button>
//                       );
//                     } else if (page === currentPage - 2 || page === currentPage + 2) {
//                       return <span key={page} className="px-2 text-[var(--color-muted)]">...</span>;
//                     }
//                     return null;
//                   })}
//                 </div>

//                 <button
//                   onClick={() => handlePageChange(currentPage + 1)}
//                   disabled={currentPage === pagination.totalPages}
//                   className="p-2 rounded-lg border border-[var(--color-muted)] hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
//                 >
//                   <ChevronRight className="w-5 h-5" />
//                 </button>
//               </div>
//             </div>
//           )}
//         </div>
//       </div>

//       {/* Detail Modal */}
//       {selectedInvestment && (
//         <div className="fixed inset-0 bg-[var(--color-abyss)] bg-opacity-50 flex items-center justify-center p-4 z-50" onClick={() => setSelectedInvestment(null)}>
//           <div className="bg-[var(--color-ink)] rounded-lg shadow-xl max-w-3xl w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
//             <div className="bg-gradient-to-r from-blue-600 to-blue-700 p-6 text-[var(--color-ink)]">
//               <div className="flex justify-between items-start">
//                 <div>
//                   <h2 className="text-2xl font-bold mb-1">Investment Details</h2>
//                   <p className="text-blue-100">ID: #{selectedInvestment.id}</p>
//                 </div>
//                 <button
//                   onClick={() => setSelectedInvestment(null)}
//                   className="text-[var(--color-ink)] hover:bg-[var(--color-ink)] hover:bg-opacity-20 rounded-lg p-2 transition-colors"
//                 >
//                   ✕
//                 </button>
//               </div>
//             </div>

//             <div className="p-6">
//               <div className="grid grid-cols-2 gap-6 mb-6">
//                 <div className="bg-green-50 rounded-lg p-4">
//                   <p className="text-sm text-[var(--color-success-text)] mb-1">Invested Amount</p>
//                   <p className="text-2xl font-bold text-green-800">{formatCurrency(selectedInvestment.invested_amount)}</p>
//                 </div>
//                 <div className="bg-blue-50 rounded-lg p-4">
//                   <p className="text-sm text-[#00f2fe] mb-1">Current Value</p>
//                   <p className="text-2xl font-bold text-blue-800">{formatCurrency(selectedInvestment.current_value)}</p>
//                 </div>
//                 <div className="bg-purple-50 rounded-lg p-4">
//                   <p className="text-sm text-[#00f2fe] mb-1">Total Earned</p>
//                   <p className="text-2xl font-bold text-purple-800">{formatCurrency(selectedInvestment.total_earned)}</p>
//                 </div>
//                 <div className="bg-orange-50 rounded-lg p-4">
//                   <p className="text-sm text-[var(--color-warning-text)] mb-1">ROI Percentage</p>
//                   <p className="text-2xl font-bold text-orange-800">{selectedInvestment.roi_percentage}%</p>
//                 </div>
//               </div>

//               <div className="space-y-4">
//                 <div>
//                   <h3 className="text-lg font-semibold text-slate-800 mb-3">Plan Information</h3>
//                   <div className="grid grid-cols-2 gap-4 text-sm">
//                     <div>
//                       <p className="text-[var(--color-muted)]">Plan Name</p>
//                       <p className="font-medium text-slate-900">{selectedInvestment.plan_name}</p>
//                     </div>
//                     <div>
//                       <p className="text-[var(--color-muted)]">Investment Range</p>
//                       <p className="font-medium text-slate-900">
//                         {formatCurrency(selectedInvestment.min)} - {formatCurrency(selectedInvestment.max)}
//                       </p>
//                     </div>
//                   </div>
//                 </div>

//                 <div>
//                   <h3 className="text-lg font-semibold text-slate-800 mb-3">Investor Information</h3>
//                   <div className="grid grid-cols-2 gap-4 text-sm">
//                     <div>
//                       <p className="text-[var(--color-muted)]">Name</p>
//                       <p className="font-medium text-slate-900">{selectedInvestment.user_name}</p>
//                     </div>
//                     <div>
//                       <p className="text-[var(--color-muted)]">Email</p>
//                       <p className="font-medium text-slate-900">{selectedInvestment.user_email}</p>
//                     </div>
//                     <div>
//                       <p className="text-[var(--color-muted)]">Phone</p>
//                       <p className="font-medium text-slate-900">{selectedInvestment.user_phone}</p>
//                     </div>
//                     <div>
//                       <p className="text-[var(--color-muted)]">User ID</p>
//                       <p className="font-medium text-slate-900">#{selectedInvestment.user_id}</p>
//                     </div>
//                   </div>
//                 </div>

//                 <div>
//                   <h3 className="text-lg font-semibold text-slate-800 mb-3">Timeline</h3>
//                   <div className="grid grid-cols-2 gap-4 text-sm">
//                     <div>
//                       <p className="text-[var(--color-muted)]">Start Date</p>
//                       <p className="font-medium text-slate-900">{formatDate(selectedInvestment.start_date)}</p>
//                     </div>
//                     <div>
//                       <p className="text-[var(--color-muted)]">End Date</p>
//                       <p className="font-medium text-slate-900">{formatDate(selectedInvestment.end_date)}</p>
//                     </div>
//                     <div>
//                       <p className="text-[var(--color-muted)]">Last ROI Date</p>
//                       <p className="font-medium text-slate-900">{formatDate(selectedInvestment.last_roi_date)}</p>
//                     </div>
//                     <div>
//                       <p className="text-[var(--color-muted)]">Created At</p>
//                       <p className="font-medium text-slate-900">{formatDate(selectedInvestment.created_at)}</p>
//                     </div>
//                   </div>
//                 </div>

//                 <div>
//                   <h3 className="text-lg font-semibold text-slate-800 mb-3">Status</h3>
//                   <span className={`inline-flex px-3 py-1 text-sm font-semibold rounded-full ${getStatusColor(selectedInvestment.status)}`}>
//                     {selectedInvestment.status.charAt(0).toUpperCase() + selectedInvestment.status.slice(1)}
//                   </span>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }



















import { useState, useEffect } from 'react';
import { Search, ChevronLeft, ChevronRight, TrendingUp, AlertCircle, Eye, Calendar, DollarSign, RefreshCw, Filter, X, User, Wallet, PieChart, Award } from 'lucide-react';
import api from "../../api/axiosInstance";

export default function InvestmentDashboard() {
  const [investments, setInvestments] = useState([]);
  const [pagination, setPagination] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [search, setSearch] = useState('');
  const [searchInput, setSearchInput] = useState('');
  const [selectedInvestment, setSelectedInvestment] = useState(null);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    fetchInvestments();
  }, [currentPage, limit, search]);

  const fetchInvestments = async () => {
    try {
      setLoading(true);
      setError("");

      const params = {
        page: currentPage,
        limit: limit,
        ...(search && { search }),
      };

      const res = await api.get("/investments", { params });
      const result = res.data;

      if (result?.success) {
        setInvestments(result.data);
        setPagination(result.pagination);
      } else {
        throw new Error(result?.message || "Failed to fetch investments");
      }
    } catch (err) {
      const msg = err?.response?.data?.message || err?.response?.data?.error || err?.message || "Failed to fetch investments";
      setError(msg);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    await fetchInvestments();
  };

  const handleSearch = (e) => {
    e.preventDefault();
    setSearch(searchInput);
    setCurrentPage(1);
  };

  const handleClearSearch = () => {
    setSearch('');
    setSearchInput('');
    setCurrentPage(1);
  };

  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= pagination.totalPages) {
      setCurrentPage(newPage);
    }
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2
    }).format(amount);
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case 'active':
        return 'bg-[var(--color-success-bg)] text-[var(--color-success-text)] border border-[var(--color-success)]/30';
      case 'completed':
        return 'bg-purple-500/15 text-[#00f2fe] border border-[var(--color-primary)]/30';
      case 'pending':
        return 'bg-[var(--color-warning-bg)] text-[var(--color-warning-text)] border border-[var(--color-warning)]/30';
      case 'cancelled':
        return 'bg-[var(--color-error-bg)] text-[var(--color-error-text)] border border-[var(--color-error)]/30';
      default:
        return 'bg-[var(--color-navy-light)] text-[var(--color-muted)] border border-[var(--color-navy-light)]';
    }
  };

  // Calculate statistics
  const totalInvestments = pagination?.total || 0;
  const totalInvested = investments.reduce((sum, inv) => sum + parseFloat(inv.invested_amount || 0), 0);
  const totalCurrentValue = investments.reduce((sum, inv) => sum + parseFloat(inv.current_value || 0), 0);
  const totalEarned = investments.reduce((sum, inv) => sum + parseFloat(inv.total_earned || 0), 0);

  const statsCards = [
    { title: "Total Investments", value: totalInvestments, icon: PieChart, color: "blue", gradient: "from-blue-600 to-indigo-600" },
    { title: "Total Invested", value: formatCurrency(totalInvested), icon: Wallet, color: "emerald", gradient: "from-emerald-600 to-teal-600" },
    { title: "Current Value", value: formatCurrency(totalCurrentValue), icon: TrendingUp, color: "purple", gradient: "from-purple-600 to-pink-600" },
    { title: "Total Earned", value: formatCurrency(totalEarned), icon: Award, color: "amber", gradient: "from-amber-600 to-orange-600" },
  ];

  if (loading && investments.length === 0) {
    return (
      <div className="min-h-screen bg-[var(--color-abyss)] flex items-center justify-center p-4">
        <div className="flex flex-col items-center gap-4 bg-[var(--color-navy)] px-10 py-8 rounded-2xl border border-[var(--color-navy-light)] shadow-sm">
          <div className="w-12 h-12 border-3 border-[var(--color-primary)] border-t-[var(--color-primary-dark)] rounded-full animate-spin"></div>
          <p className="text-[var(--color-ink)] font-medium">Loading investments...</p>
        </div>
      </div>
    );
  }

  if (error && investments.length === 0) {
    return (
      <div className="min-h-screen bg-[var(--color-abyss)] flex items-center justify-center p-4">
        <div className="bg-[var(--color-navy)] rounded-2xl border border-[var(--color-error)]/30 p-8 max-w-md w-full shadow-sm">
          <div className="flex items-center justify-center w-14 h-14 bg-[var(--color-error-bg)] rounded-full mx-auto mb-4">
            <AlertCircle className="w-7 h-7 text-[var(--color-error-text)]" />
          </div>
          <h2 className="text-xl font-bold text-center text-[var(--color-ink)] mb-2">Error Loading Data</h2>
          <p className="text-center text-[var(--color-muted)] mb-6">{error}</p>
          <button
            onClick={fetchInvestments}
            className="w-full bg-[var(--color-error-bg)] border border-[var(--color-error)]/30 text-[var(--color-error-text)] font-bold py-2.5 px-4 rounded-xl hover:opacity-80 transition-all"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[var(--color-abyss)] p-4 sm:p-6 lg:p-8 space-y-6 text-[var(--color-ink)]">
      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl flex items-center justify-center bg-purple-500/15 border border-[var(--color-primary)]/30 text-[var(--color-primary)]">
              <TrendingUp className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-[var(--color-ink)]">
                Investment Management
              </h1>
              <p className="text-[var(--color-muted)] text-sm mt-0.5">Manage and monitor all investments</p>
            </div>
          </div>
          <button 
            onClick={handleRefresh}
            disabled={refreshing}
            className="group flex items-center gap-2 px-4 py-2 bg-purple-500/15 hover:bg-purple-500/15/80 border border-[var(--color-primary)]/30 rounded-xl text-[#00f2fe] font-medium transition-all duration-300 disabled:opacity-50"
          >
            <RefreshCw className={`w-4 h-4 transition-transform duration-500 ${refreshing ? 'animate-spin' : 'group-hover:rotate-180'}`} />
            <span>{refreshing ? 'Refreshing...' : 'Refresh'}</span>
          </button>
        </div>

        {/* Search and Filters */}
        <div className="rounded-2xl bg-[var(--color-navy)] border border-[var(--color-navy-light)] p-5 shadow-sm">
          <div className="flex flex-col md:flex-row gap-4">
            <form onSubmit={handleSearch} className="flex-1 flex gap-2">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[var(--color-muted)] w-4 h-4" />
                <input
                  type="text"
                  placeholder="Search by name, email, or plan..."
                  value={searchInput}
                  onChange={(e) => setSearchInput(e.target.value)}
                  className="w-full pl-9 pr-4 py-2 bg-[var(--color-abyss)] border border-[var(--color-navy-light)] rounded-xl text-[var(--color-ink)] text-sm placeholder-[var(--color-muted)] focus:outline-none focus:border-[var(--color-primary)] transition-all"
                />
              </div>
              <button
                type="submit"
                className="px-5 py-2 bg-[var(--color-primary-dark)] text-white font-bold rounded-xl hover:opacity-90 transition-all text-sm shadow-sm"
              >
                Search
              </button>
            </form>
            
            <div className="flex items-center gap-3">
              <label className="text-sm text-[var(--color-muted)] whitespace-nowrap font-medium">Per page:</label>
              <select
                value={limit}
                onChange={(e) => {
                  setLimit(parseInt(e.target.value));
                  setCurrentPage(1);
                }}
                className="px-3 py-2 bg-[var(--color-abyss)] border border-[var(--color-navy-light)] rounded-xl text-[var(--color-ink)] text-sm focus:outline-none focus:border-[var(--color-primary)] cursor-pointer"
              >
                <option value="10">10</option>
                <option value="25">25</option>
                <option value="50">50</option>
                <option value="100">100</option>
              </select>
            </div>
          </div>

          {search && (
            <div className="mt-3 flex items-center gap-2">
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-purple-500/15 border border-[var(--color-primary)]/30">
                <Filter className="w-3.5 h-3.5 text-[#00f2fe]" />
                <span className="text-sm text-[var(--color-ink)]">Searching for: <span className="text-[#00f2fe] font-bold">{search}</span></span>
              </div>
              <button
                onClick={handleClearSearch}
                className="text-sm text-[var(--color-muted)] hover:text-[var(--color-ink)] transition-colors flex items-center gap-1 font-medium"
              >
                <X className="w-3.5 h-3.5" />
                Clear
              </button>
            </div>
          )}
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {statsCards.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <div key={idx} className="relative overflow-hidden rounded-2xl bg-[var(--color-navy)] border border-[var(--color-navy-light)] p-5 shadow-sm hover:-translate-y-0.5 transition-all">
                <div className="relative flex items-center justify-between">
                  <div>
                    <p className="text-[var(--color-muted)] text-xs font-medium uppercase tracking-wider mb-1">{stat.title}</p>
                    <p className="text-2xl font-bold text-[var(--color-ink)]">{stat.value}</p>
                  </div>
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-purple-500/15 border border-[var(--color-primary)]/30 text-[var(--color-primary)]">
                    <Icon className="w-5 h-5" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Table */}
        <div className="rounded-2xl bg-[var(--color-navy)] border border-[var(--color-navy-light)] shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-[var(--color-navy-light)]/40 border-b border-[var(--color-navy-light)]">
                <tr>
                  <th className="px-5 py-3 text-left text-xs font-semibold text-[var(--color-muted)] uppercase tracking-wider">ID</th>
                  <th className="px-5 py-3 text-left text-xs font-semibold text-[var(--color-muted)] uppercase tracking-wider">Investor</th>
                  <th className="px-5 py-3 text-left text-xs font-semibold text-[var(--color-muted)] uppercase tracking-wider">Plan</th>
                  <th className="px-5 py-3 text-left text-xs font-semibold text-[var(--color-muted)] uppercase tracking-wider">Invested</th>
                  <th className="px-5 py-3 text-left text-xs font-semibold text-[var(--color-muted)] uppercase tracking-wider">Current</th>
                  <th className="px-5 py-3 text-left text-xs font-semibold text-[var(--color-muted)] uppercase tracking-wider">Earned</th>
                  <th className="px-5 py-3 text-left text-xs font-semibold text-[var(--color-muted)] uppercase tracking-wider">ROI</th>
                  <th className="px-5 py-3 text-left text-xs font-semibold text-[var(--color-muted)] uppercase tracking-wider">Status</th>
                  <th className="px-5 py-3 text-left text-xs font-semibold text-[var(--color-muted)] uppercase tracking-wider">Start Date</th>
                  <th className="px-5 py-3 text-left text-xs font-semibold text-[var(--color-muted)] uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--color-navy-light)]">
                {loading ? (
                  <tr>
                    <td colSpan="10" className="px-5 py-12 text-center">
                      <div className="inline-block animate-spin rounded-full h-6 w-6 border-2 border-[var(--color-primary)] border-t-transparent"></div>
                      <p className="text-[var(--color-muted)] text-sm mt-2">Loading...</p>
                    </td>
                  </tr>
                ) : investments.length === 0 ? (
                  <tr>
                    <td colSpan="10" className="px-5 py-12 text-center">
                      <div className="flex flex-col items-center gap-2">
                        <div className="w-12 h-12 rounded-full bg-[var(--color-navy-light)]/40 flex items-center justify-center">
                          <Search className="w-6 h-6 text-[var(--color-muted)]" />
                        </div>
                        <p className="text-[var(--color-ink)] font-semibold">No investments found</p>
                      </div>
                    </td>
                  </tr>
                ) : (
                  investments.map((investment, idx) => (
                    <tr key={investment.id} className="hover:bg-purple-500/15/30 transition-all duration-200">
                      <td className="px-5 py-3 whitespace-nowrap text-sm font-bold text-[#00f2fe]">
                        #{investment.id}
                      </td>
                      <td className="px-5 py-3">
                        <div className="text-sm">
                          <div className="font-medium text-[var(--color-ink)]">{investment.user_name}</div>
                          <div className="text-[var(--color-muted)] text-xs">{investment.user_email}</div>
                          <div className="text-[var(--color-muted)] text-xs">{investment.user_phone}</div>
                        </div>
                      </td>
                      <td className="px-5 py-3">
                        <div className="text-sm font-medium text-[var(--color-ink)]">{investment.plan_name}</div>
                        <div className="text-xs text-[var(--color-muted)]">
                          {formatCurrency(investment.min)} - {formatCurrency(investment.max)}
                        </div>
                      </td>
                      <td className="px-5 py-3 whitespace-nowrap text-sm font-bold text-[var(--color-ink)]">
                        {formatCurrency(investment.invested_amount)}
                      </td>
                      <td className="px-5 py-3 whitespace-nowrap text-sm font-bold text-[var(--color-success-text)]">
                        {formatCurrency(investment.current_value)}
                      </td>
                      <td className="px-5 py-3 whitespace-nowrap text-sm font-bold text-[var(--color-warning-text)]">
                        {formatCurrency(investment.total_earned)}
                      </td>
                      <td className="px-5 py-3 whitespace-nowrap text-sm font-medium text-[var(--color-ink)]">
                        {investment.roi_percentage}%
                      </td>
                      <td className="px-5 py-3 whitespace-nowrap">
                        <span className={`inline-flex px-2.5 py-1 text-xs font-bold rounded-full ${getStatusColor(investment.status)}`}>
                          {investment.status.charAt(0).toUpperCase() + investment.status.slice(1)}
                        </span>
                      </td>
                      <td className="px-5 py-3 whitespace-nowrap text-sm text-[var(--color-muted)]">
                        {formatDate(investment.start_date)}
                      </td>
                      <td className="px-5 py-3 whitespace-nowrap text-sm">
                        <button
                          onClick={() => setSelectedInvestment(investment)}
                          className="text-[#00f2fe] hover:opacity-80 font-medium flex items-center gap-1 transition-all"
                        >
                          <Eye className="w-4 h-4" />
                          View
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          {pagination && pagination.totalPages > 1 && (
            <div className="px-5 py-4 border-t border-[var(--color-navy-light)] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="text-sm text-[var(--color-muted)]">
                Showing {((currentPage - 1) * limit) + 1} to {Math.min(currentPage * limit, pagination.total)} of {pagination.total} results
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => handlePageChange(currentPage - 1)}
                  disabled={currentPage === 1}
                  className="p-2 rounded-lg border border-[var(--color-navy-light)] bg-[var(--color-abyss)] hover:bg-purple-500/15/50 disabled:opacity-50 disabled:cursor-not-allowed transition-all text-[var(--color-ink)]"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                
                <div className="flex items-center gap-1">
                  {[...Array(pagination.totalPages)].map((_, i) => {
                    const page = i + 1;
                    if (
                      page === 1 ||
                      page === pagination.totalPages ||
                      (page >= currentPage - 1 && page <= currentPage + 1)
                    ) {
                      return (
                        <button
                          key={page}
                          onClick={() => handlePageChange(page)}
                          className={`px-3 py-1 rounded-lg text-sm font-bold transition-all duration-200 ${
                            currentPage === page
                              ? 'bg-purple-500/15 text-[#00f2fe] border border-[var(--color-primary)]/30 shadow-sm'
                              : 'text-[var(--color-muted)] hover:text-[var(--color-ink)] hover:bg-purple-500/15/50'
                          }`}
                        >
                          {page}
                        </button>
                      );
                    } else if (page === currentPage - 2 || page === currentPage + 2) {
                      return <span key={page} className="px-1 text-[var(--color-muted)]">...</span>;
                    }
                    return null;
                  })}
                </div>

                <button
                  onClick={() => handlePageChange(currentPage + 1)}
                  disabled={currentPage === pagination.totalPages}
                  className="p-2 rounded-lg border border-[var(--color-navy-light)] bg-[var(--color-abyss)] hover:bg-purple-500/15/50 disabled:opacity-50 disabled:cursor-not-allowed transition-all text-[var(--color-ink)]"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Detail Modal */}
      {selectedInvestment && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50" onClick={() => setSelectedInvestment(null)}>
          <div className="bg-[var(--color-navy)] rounded-2xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto border border-[var(--color-navy-light)] text-[var(--color-ink)]" onClick={(e) => e.stopPropagation()}>
            <div className="bg-purple-500/15 p-6 text-[var(--color-ink)] rounded-t-2xl border-b border-[var(--color-primary)]/30">
              <div className="flex justify-between items-start">
                <div>
                  <h2 className="text-2xl font-bold mb-1 text-[var(--color-ink)]">Investment Details</h2>
                  <p className="text-[#00f2fe] font-bold text-sm">ID: #{selectedInvestment.id}</p>
                </div>
                <button
                  onClick={() => setSelectedInvestment(null)}
                  className="text-[var(--color-muted)] hover:text-[var(--color-ink)] rounded-lg p-2 transition-all duration-200"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="p-6 space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-[var(--color-success-bg)] rounded-xl p-4 border border-[var(--color-success)]/30">
                  <p className="text-xs font-semibold text-[var(--color-success-text)] mb-1">Invested Amount</p>
                  <p className="text-2xl font-bold text-[var(--color-success-text)]">{formatCurrency(selectedInvestment.invested_amount)}</p>
                </div>
                <div className="bg-purple-500/15 rounded-xl p-4 border border-[var(--color-primary)]/30">
                  <p className="text-xs font-semibold text-[#00f2fe] mb-1">Current Value</p>
                  <p className="text-2xl font-bold text-[#00f2fe]">{formatCurrency(selectedInvestment.current_value)}</p>
                </div>
                <div className="bg-purple-500/15 rounded-xl p-4 border border-[var(--color-primary)]/30">
                  <p className="text-xs font-semibold text-[#00f2fe] mb-1">Total Earned</p>
                  <p className="text-2xl font-bold text-[#00f2fe]">{formatCurrency(selectedInvestment.total_earned)}</p>
                </div>
                <div className="bg-[var(--color-warning-bg)] rounded-xl p-4 border border-[var(--color-warning)]/30">
                  <p className="text-xs font-semibold text-[var(--color-warning-text)] mb-1">ROI Percentage</p>
                  <p className="text-2xl font-bold text-[var(--color-warning-text)]">{selectedInvestment.roi_percentage}%</p>
                </div>
              </div>

              <div className="space-y-5">
                <div>
                  <h3 className="text-lg font-semibold text-[var(--color-ink)] mb-3 flex items-center gap-2">
                    <PieChart className="w-4 h-4 text-[#00f2fe]" />
                    Plan Information
                  </h3>
                  <div className="grid grid-cols-2 gap-4 text-sm bg-[var(--color-abyss)] border border-[var(--color-navy-light)] rounded-xl p-4">
                    <div>
                      <p className="text-[var(--color-muted)] text-xs">Plan Name</p>
                      <p className="font-semibold text-[var(--color-ink)]">{selectedInvestment.plan_name}</p>
                    </div>
                    <div>
                      <p className="text-[var(--color-muted)] text-xs">Investment Range</p>
                      <p className="font-semibold text-[var(--color-ink)]">
                        {formatCurrency(selectedInvestment.min)} - {formatCurrency(selectedInvestment.max)}
                      </p>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-[var(--color-ink)] mb-3 flex items-center gap-2">
                    <User className="w-4 h-4 text-[#00f2fe]" />
                    Investor Information
                  </h3>
                  <div className="grid grid-cols-2 gap-4 text-sm bg-[var(--color-abyss)] border border-[var(--color-navy-light)] rounded-xl p-4">
                    <div>
                      <p className="text-[var(--color-muted)] text-xs">Name</p>
                      <p className="font-semibold text-[var(--color-ink)]">{selectedInvestment.user_name}</p>
                    </div>
                    <div>
                      <p className="text-[var(--color-muted)] text-xs">Email</p>
                      <p className="font-semibold text-[var(--color-ink)]">{selectedInvestment.user_email}</p>
                    </div>
                    <div>
                      <p className="text-[var(--color-muted)] text-xs">Phone</p>
                      <p className="font-semibold text-[var(--color-ink)]">{selectedInvestment.user_phone}</p>
                    </div>
                    <div>
                      <p className="text-[var(--color-muted)] text-xs">User ID</p>
                      <p className="font-semibold text-[var(--color-ink)]">#{selectedInvestment.user_id}</p>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-[var(--color-ink)] mb-3 flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-[#00f2fe]" />
                    Timeline
                  </h3>
                  <div className="grid grid-cols-2 gap-4 text-sm bg-[var(--color-abyss)] border border-[var(--color-navy-light)] rounded-xl p-4">
                    <div>
                      <p className="text-[var(--color-muted)] text-xs">Start Date</p>
                      <p className="font-semibold text-[var(--color-ink)]">{formatDate(selectedInvestment.start_date)}</p>
                    </div>
                    <div>
                      <p className="text-[var(--color-muted)] text-xs">End Date</p>
                      <p className="font-semibold text-[var(--color-ink)]">{formatDate(selectedInvestment.end_date)}</p>
                    </div>
                    <div>
                      <p className="text-[var(--color-muted)] text-xs">Last ROI Date</p>
                      <p className="font-semibold text-[var(--color-ink)]">{formatDate(selectedInvestment.last_roi_date)}</p>
                    </div>
                    <div>
                      <p className="text-[var(--color-muted)] text-xs">Created At</p>
                      <p className="font-semibold text-[var(--color-ink)]">{formatDate(selectedInvestment.created_at)}</p>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-[var(--color-ink)] mb-3">Status</h3>
                  <span className={`inline-flex px-3 py-1.5 text-sm font-bold rounded-full ${getStatusColor(selectedInvestment.status)}`}>
                    {selectedInvestment.status.charAt(0).toUpperCase() + selectedInvestment.status.slice(1)}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

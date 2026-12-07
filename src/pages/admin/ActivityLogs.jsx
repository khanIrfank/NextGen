// import React, { useState, useEffect } from 'react';
// import { AlertCircle, Activity, RefreshCw, Search, Filter, X, Calendar, User, FileText } from 'lucide-react';
// import api from '../../api/axiosInstance';
// export default function ActivityLogDashboard() {
//   const [data, setData] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [searchTerm, setSearchTerm] = useState('');
//   const [userIdFilter, setUserIdFilter] = useState('');
//   const [actionTypeFilter, setActionTypeFilter] = useState('');
//   const [startDate, setStartDate] = useState('');
//   const [endDate, setEndDate] = useState('');
//   const [expandedRow, setExpandedRow] = useState(null);

//   const fetchData = async () => {
//     setLoading(true);
//     setError(null);
//     try {
//       const response = await api.get('/activity');
//       setData(response.data);

//     } catch (err) {
//       setError(err.message);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchData();
//   }, []);

//   const formatDate = (dateString) => {
//     return new Date(dateString).toLocaleString('en-US', {
//       year: 'numeric',
//       month: 'short',
//       day: 'numeric',
//       hour: '2-digit',
//       minute: '2-digit',
//       second: '2-digit'
//     });
//   };

//   const getActionBadgeColor = (action) => {
//     switch (action) {
//       case 'CREATE':
//         return 'bg-green-100 text-green-800 border-[var(--color-success-bg)]';
//       case 'UPDATE':
//         return 'bg-blue-100 text-blue-800 border-[var(--color-primary-light)]';
//       case 'DELETE':
//         return 'bg-red-100 text-red-800 border-[var(--color-error-bg)]';
//       default:
//         return 'bg-[var(--color-ink)] text-gray-800 border-[var(--color-ink)]';
//     }
//   };

//   const clearFilters = () => {
//     setSearchTerm('');
//     setUserIdFilter('');
//     setActionTypeFilter('');
//     setStartDate('');
//     setEndDate('');
//   };

//   const filteredData = data?.data?.filter(activity => {
//     // Search term filter (searches in description, email, etc.)
//     const searchLower = searchTerm.toLowerCase();
//     const matchesSearch = searchTerm === '' || 
//       activity.description.toLowerCase().includes(searchLower) ||
//       activity.ip_address.toLowerCase().includes(searchLower) ||
//       JSON.stringify(activity.metadata).toLowerCase().includes(searchLower);

//     // User ID filter
//     const matchesUserId = userIdFilter === '' || 
//       activity.user_id.toString() === userIdFilter;

//     // Action type filter
//     const matchesActionType = actionTypeFilter === '' || 
//       activity.action_type === actionTypeFilter;

//     // Date range filter
//     const activityDate = new Date(activity.created_at);
//     const matchesStartDate = startDate === '' || 
//       activityDate >= new Date(startDate);
//     const matchesEndDate = endDate === '' || 
//       activityDate <= new Date(endDate + 'T23:59:59');

//     return matchesSearch && matchesUserId && matchesActionType && 
//            matchesStartDate && matchesEndDate;
//   }) || [];

//   const uniqueUserIds = [...new Set(data?.data?.map(a => a.user_id) || [])];
//   const uniqueActionTypes = [...new Set(data?.data?.map(a => a.action_type) || [])];

//   const getChangesFromRequestBody = (activity) => {
//     const requestBody = activity.metadata?.requestBody;
//     if (!requestBody) return null;

//     return Object.entries(requestBody).map(([key, value]) => ({
//       field: key,
//       value: typeof value === 'object' ? JSON.stringify(value) : value
//     }));
//   };

//   if (loading) {
//     return (
//       <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center p-4">
//         <div className="text-center">
//           <RefreshCw className="w-12 h-12 text-[var(--color-primary)] animate-spin mx-auto mb-4" />
//           <p className="text-[var(--color-muted)] text-lg">Loading activity logs...</p>
//         </div>
//       </div>
//     );
//   }

//   if (error) {
//     return (
//       <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center p-4">
//         <div className="bg-[var(--color-ink)] rounded-xl shadow-lg p-8 max-w-md">
//           <AlertCircle className="w-12 h-12 text-[var(--color-error)] mx-auto mb-4" />
//           <h3 className="text-xl font-semibold text-gray-900 mb-2 text-center">Error Loading Data</h3>
//           <p className="text-[var(--color-muted)] text-center mb-4">{error}</p>
//           <button
//             onClick={fetchData}
//             className="w-full bg-[var(--color-primary)] hover:bg-[var(--color-primary-dark)] text-[var(--color-ink)] font-medium py-2 px-4 rounded-lg transition-colors"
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
//         <div className="bg-[var(--color-ink)] rounded-xl shadow-lg p-6 mb-6">
//           <div className="flex items-center justify-between flex-wrap gap-4">
//             <div className="flex items-center gap-3">
//               <div className="bg-[var(--color-primary)] p-3 rounded-lg">
//                 <Activity className="w-6 h-6 text-[var(--color-ink)]" />
//               </div>
//               <div>
//                 <h1 className="text-2xl font-bold text-gray-900">Admin Activity Log</h1>
//                 <p className="text-[var(--color-muted)]">Monitor all user activities</p>
//               </div>
//             </div>
//             <button
//               onClick={fetchData}
//               className="flex items-center gap-2 bg-[var(--color-primary)] hover:bg-[var(--color-primary-dark)] text-[var(--color-ink)] font-medium py-2 px-4 rounded-lg transition-colors"
//             >
//               <RefreshCw className="w-4 h-4" />
//               Refresh
//             </button>
//           </div>
//         </div>

//         {/* Filters */}
//         <div className="bg-[var(--color-ink)] rounded-xl shadow-lg p-6 mb-6">
//           <div className="flex items-center gap-2 mb-4">
//             <Filter className="w-5 h-5 text-[var(--color-muted)]" />
//             <h2 className="text-lg font-semibold text-gray-900">Filters</h2>
//             {(searchTerm || userIdFilter || actionTypeFilter || startDate || endDate) && (
//               <button
//                 onClick={clearFilters}
//                 className="ml-auto flex items-center gap-1 text-sm text-[var(--color-error-text)] hover:text-[var(--color-error-text)]"
//               >
//                 <X className="w-4 h-4" />
//                 Clear All
//               </button>
//             )}
//           </div>
          
//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
//             {/* Search */}
//             <div className="relative">
//               <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-[var(--color-muted)]" />
//               <input
//                 type="text"
//                 placeholder="Search..."
//                 value={searchTerm}
//                 onChange={(e) => setSearchTerm(e.target.value)}
//                 className="w-full pl-10 pr-4 py-2 border border-[var(--color-muted)] rounded-lg focus:ring-2 focus:ring-[var(--color-primary)] focus:border-transparent"
//               />
//             </div>

//             {/* User ID Filter */}
//             <div className="relative">
//               <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-[var(--color-muted)]" />
//               <select
//                 value={userIdFilter}
//                 onChange={(e) => setUserIdFilter(e.target.value)}
//                 className="w-full pl-10 pr-4 py-2 border border-[var(--color-muted)] rounded-lg focus:ring-2 focus:ring-[var(--color-primary)] focus:border-transparent appearance-none"
//               >
//                 <option value="">All Users</option>
//                 {uniqueUserIds.map(id => (
//                   <option key={id} value={id}>User {id}</option>
//                 ))}
//               </select>
//             </div>

//             {/* Action Type Filter */}
//             <div className="relative">
//               <FileText className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-[var(--color-muted)]" />
//               <select
//                 value={actionTypeFilter}
//                 onChange={(e) => setActionTypeFilter(e.target.value)}
//                 className="w-full pl-10 pr-4 py-2 border border-[var(--color-muted)] rounded-lg focus:ring-2 focus:ring-[var(--color-primary)] focus:border-transparent appearance-none"
//               >
//                 <option value="">All Actions</option>
//                 {uniqueActionTypes.map(type => (
//                   <option key={type} value={type}>{type}</option>
//                 ))}
//               </select>
//             </div>

//             {/* Start Date */}
//             <div className="relative">
//               <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-[var(--color-muted)]" />
//               <input
//                 type="date"
//                 value={startDate}
//                 onChange={(e) => setStartDate(e.target.value)}
//                 className="w-full pl-10 pr-4 py-2 border border-[var(--color-muted)] rounded-lg focus:ring-2 focus:ring-[var(--color-primary)] focus:border-transparent"
//                 placeholder="Start Date"
//               />
//             </div>

//             {/* End Date */}
//             <div className="relative">
//               <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-[var(--color-muted)]" />
//               <input
//                 type="date"
//                 value={endDate}
//                 onChange={(e) => setEndDate(e.target.value)}
//                 className="w-full pl-10 pr-4 py-2 border border-[var(--color-muted)] rounded-lg focus:ring-2 focus:ring-[var(--color-primary)] focus:border-transparent"
//                 placeholder="End Date"
//               />
//             </div>
//           </div>
//         </div>

//         {/* Stats */}
//         <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
//           <div className="bg-[var(--color-ink)] rounded-xl shadow-md p-6">
//             <p className="text-[var(--color-muted)] text-sm mb-1">Total Activities</p>
//             <p className="text-3xl font-bold text-gray-900">{data?.pagination?.total || 0}</p>
//           </div>
//           <div className="bg-[var(--color-ink)] rounded-xl shadow-md p-6">
//             <p className="text-[var(--color-muted)] text-sm mb-1">Filtered Results</p>
//             <p className="text-3xl font-bold text-[#00f2fe]">{filteredData.length}</p>
//           </div>
//           <div className="bg-[var(--color-ink)] rounded-xl shadow-md p-6">
//             <p className="text-[var(--color-muted)] text-sm mb-1">Unique Users</p>
//             <p className="text-3xl font-bold text-gray-900">{uniqueUserIds.length}</p>
//           </div>
//           <div className="bg-[var(--color-ink)] rounded-xl shadow-md p-6">
//             <p className="text-[var(--color-muted)] text-sm mb-1">Action Types</p>
//             <p className="text-3xl font-bold text-gray-900">{uniqueActionTypes.length}</p>
//           </div>
//         </div>

//         {/* Activity Table */}
//         <div className="bg-[var(--color-ink)] rounded-xl shadow-lg overflow-hidden">
//           <div className="overflow-x-auto">
//             <table className="w-full">
//               <thead className="bg-gradient-to-r from-slate-700 to-slate-800 text-[var(--color-ink)]">
//                 <tr>
//                   <th className="px-6 py-4 text-left text-sm font-semibold">ID</th>
//                   <th className="px-6 py-4 text-left text-sm font-semibold">User ID</th>
//                   <th className="px-6 py-4 text-left text-sm font-semibold">Action</th>
//                   <th className="px-6 py-4 text-left text-sm font-semibold">Description</th>
//                   <th className="px-6 py-4 text-left text-sm font-semibold">Status</th>
//                   <th className="px-6 py-4 text-left text-sm font-semibold">IP Address</th>
//                   <th className="px-6 py-4 text-left text-sm font-semibold">Timestamp</th>
//                   <th className="px-6 py-4 text-left text-sm font-semibold">Details</th>
//                 </tr>
//               </thead>
//               <tbody className="divide-y divide-[var(--color-ink)]">
//                 {filteredData.length === 0 ? (
//                   <tr>
//                     <td colSpan="8" className="px-6 py-12 text-center text-[var(--color-muted)]">
//                       No activities found matching your filters
//                     </td>
//                   </tr>
//                 ) : (
//                   filteredData.map((activity, index) => (
//                     <React.Fragment key={activity.id}>
//                       <tr
//                         className={`hover:bg-slate-50 transition-colors ${
//                           index % 2 === 0 ? 'bg-[var(--color-ink)]' : 'bg-slate-50'
//                         } ${expandedRow === activity.id ? 'border-l-4 border-[var(--color-primary)]' : ''}`}
//                       >
//                         <td className="px-6 py-4 text-sm font-medium text-gray-900">
//                           #{activity.id}
//                         </td>
//                         <td className="px-6 py-4 text-sm font-semibold text-[#00f2fe]">
//                           {activity.user_id}
//                         </td>
//                         <td className="px-6 py-4">
//                           <span
//                             className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold border ${getActionBadgeColor(
//                               activity.action_type
//                             )}`}
//                           >
//                             {activity.action_type}
//                           </span>
//                         </td>
//                         <td className="px-6 py-4 text-sm text-gray-900 font-mono">
//                           {activity.description}
//                         </td>
//                         <td className="px-6 py-4">
//                           <span
//                             className={`inline-flex items-center px-2 py-1 rounded text-xs font-semibold ${
//                               activity.metadata?.statusCode === 200
//                                 ? 'bg-green-100 text-green-800'
//                                 : 'bg-red-100 text-red-800'
//                             }`}
//                           >
//                             {activity.metadata?.statusCode || 'N/A'}
//                           </span>
//                         </td>
//                         <td className="px-6 py-4 text-sm text-[var(--color-muted)] font-mono">
//                           {activity.ip_address}
//                         </td>
//                         <td className="px-6 py-4 text-sm text-[var(--color-muted)]">
//                           {formatDate(activity.created_at)}
//                         </td>
//                         <td className="px-6 py-4">
//                           <button
//                             onClick={() => setExpandedRow(expandedRow === activity.id ? null : activity.id)}
//                             className="text-[#00f2fe] hover:text-blue-800 text-sm font-medium"
//                           >
//                             {expandedRow === activity.id ? 'Hide' : 'View'}
//                           </button>
//                         </td>
//                       </tr>
                      
//                       {/* Expanded Row Details */}
//                       {expandedRow === activity.id && (
//                         <tr className="bg-[var(--color-ink)]">
//                           <td colSpan="8" className="px-6 py-6">
//                             <div className="space-y-4">
//                               {/* User Agent */}
//                               <div>
//                                 <h4 className="text-sm font-semibold text-gray-900 mb-2">User Agent</h4>
//                                 <p className="text-sm text-gray-700 bg-[var(--color-ink)] p-3 rounded border border-[var(--color-ink)] font-mono text-xs">
//                                   {activity.user_agent}
//                                 </p>
//                               </div>

//                               {/* Request Details */}
//                               {activity.metadata && (
//                                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                                   <div>
//                                     <h4 className="text-sm font-semibold text-gray-900 mb-2">Request Info</h4>
//                                     <div className="bg-[var(--color-ink)] p-3 rounded border border-[var(--color-ink)] space-y-1 text-sm">
//                                       <p><span className="font-semibold">Method:</span> <span className="text-[#00f2fe]">{activity.metadata.method}</span></p>
//                                       <p><span className="font-semibold">Path:</span> <span className="text-gray-700">{activity.metadata.path}</span></p>
//                                       <p><span className="font-semibold">Status:</span> <span className="text-[var(--color-success-text)]">{activity.metadata.statusCode}</span></p>
//                                     </div>
//                                   </div>

//                                   {/* Changes Made */}
//                                   {activity.metadata.requestBody && (
//                                     <div>
//                                       <h4 className="text-sm font-semibold text-gray-900 mb-2">Changes Made by User</h4>
//                                       <div className="bg-[var(--color-ink)] p-3 rounded border border-[var(--color-ink)]">
//                                         <div className="space-y-2">
//                                           {getChangesFromRequestBody(activity)?.map((change, idx) => (
//                                             <div key={idx} className="flex items-start gap-2 text-sm">
//                                               <span className="font-semibold text-gray-700 min-w-24">{change.field}:</span>
//                                               <span className="text-[#00f2fe] break-all">{change.value}</span>
//                                             </div>
//                                           ))}
//                                         </div>
//                                       </div>
//                                     </div>
//                                   )}
//                                 </div>
//                               )}

//                               {/* Full Request Body JSON */}
//                               {activity.metadata?.requestBody && (
//                                 <div>
//                                   <h4 className="text-sm font-semibold text-gray-900 mb-2">Full Request Body (JSON)</h4>
//                                   <div className="bg-[var(--color-navy)] p-4 rounded border border-[var(--color-navy-light)] overflow-x-auto">
//                                     <pre className="text-xs text-[var(--color-success)] font-mono">
//                                       {JSON.stringify(activity.metadata.requestBody, null, 2)}
//                                     </pre>
//                                   </div>
//                                 </div>
//                               )}
//                             </div>
//                           </td>
//                         </tr>
//                       )}
//                     </React.Fragment>
//                   ))
//                 )}
//               </tbody>
//             </table>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }























// import React, { useState, useEffect } from 'react';
// import { AlertCircle, Activity, RefreshCw, Search, Filter, X, Calendar, User, FileText, ChevronDown, ChevronUp, Server, Clock, Globe, Database } from 'lucide-react';
// import api from '../../api/axiosInstance';

// export default function ActivityLogDashboard() {
//   const [data, setData] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [searchTerm, setSearchTerm] = useState('');
//   const [userIdFilter, setUserIdFilter] = useState('');
//   const [actionTypeFilter, setActionTypeFilter] = useState('');
//   const [startDate, setStartDate] = useState('');
//   const [endDate, setEndDate] = useState('');
//   const [expandedRow, setExpandedRow] = useState(null);
//   const [refreshing, setRefreshing] = useState(false);

//   const fetchData = async () => {
//     setLoading(true);
//     setError(null);
//     try {
//       const response = await api.get('/activity');
//       setData(response.data);
//     } catch (err) {
//       setError(err.message);
//     } finally {
//       setLoading(false);
//       setRefreshing(false);
//     }
//   };

//   useEffect(() => {
//     fetchData();
//   }, []);

//   const handleRefresh = async () => {
//     setRefreshing(true);
//     await fetchData();
//   };

//   const formatDate = (dateString) => {
//     if (!dateString) return 'N/A';
//     try {
//       const date = new Date(dateString);
//       if (isNaN(date.getTime())) return 'N/A';
//       return date.toLocaleString('en-US', {
//         year: 'numeric',
//         month: 'short',
//         day: 'numeric',
//         hour: '2-digit',
//         minute: '2-digit',
//         second: '2-digit'
//       });
//     } catch {
//       return 'N/A';
//     }
//   };

//   const getActionBadgeColor = (action) => {
//     switch (action) {
//       case 'CREATE':
//         return 'bg-[var(--color-success)] text-[var(--color-success)] border-[var(--color-success)]';
//       case 'UPDATE':
//         return 'bg-[var(--color-primary)] text-[var(--color-primary)] border-[var(--color-primary)]';
//       case 'DELETE':
//         return 'bg-[var(--color-error)] text-[var(--color-error)] border-[var(--color-error)]';
//       default:
//         return 'bg-[var(--color-muted)] text-[var(--color-muted)] border-[var(--color-muted)]';
//     }
//   };

//   const clearFilters = () => {
//     setSearchTerm('');
//     setUserIdFilter('');
//     setActionTypeFilter('');
//     setStartDate('');
//     setEndDate('');
//   };

//   const filteredData = data?.data?.filter(activity => {
//     const searchLower = searchTerm.toLowerCase();
//     const matchesSearch = searchTerm === '' || 
//       activity.description?.toLowerCase().includes(searchLower) ||
//       activity.ip_address?.toLowerCase().includes(searchLower) ||
//       JSON.stringify(activity.metadata).toLowerCase().includes(searchLower);

//     const matchesUserId = userIdFilter === '' || 
//       activity.user_id?.toString() === userIdFilter;

//     const matchesActionType = actionTypeFilter === '' || 
//       activity.action_type === actionTypeFilter;

//     const activityDate = new Date(activity.created_at);
//     const matchesStartDate = startDate === '' || 
//       activityDate >= new Date(startDate);
//     const matchesEndDate = endDate === '' || 
//       activityDate <= new Date(endDate + 'T23:59:59');

//     return matchesSearch && matchesUserId && matchesActionType && 
//            matchesStartDate && matchesEndDate;
//   }) || [];

//   const uniqueUserIds = [...new Set(data?.data?.map(a => a.user_id) || [])];
//   const uniqueActionTypes = [...new Set(data?.data?.map(a => a.action_type) || [])];

//   const getChangesFromRequestBody = (activity) => {
//     const requestBody = activity.metadata?.requestBody;
//     if (!requestBody) return null;

//     return Object.entries(requestBody).map(([key, value]) => ({
//       field: key,
//       value: typeof value === 'object' ? JSON.stringify(value) : value
//     }));
//   };

//   if (loading && !refreshing) {
//     return (
//       <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950/30 to-slate-950 flex items-center justify-center">
//         <div className="relative">
//           <div className="absolute inset-0 bg-[var(--color-primary)] rounded-full blur-2xl animate-ping"></div>
//           <div className="relative flex flex-col items-center gap-4 bg-[var(--color-ink)] backdrop-blur-2xl px-10 py-8 rounded-2xl border border-[var(--color-primary)]">
//             <div className="relative">
//               <div className="w-12 h-12 border-3 border-[var(--color-primary)] border-t-blue-500 rounded-full animate-spin"></div>
//             </div>
//             <p className="text-[var(--color-ink)] font-medium">Loading activity logs...</p>
//           </div>
//         </div>
//       </div>
//     );
//   }

//   if (error) {
//     return (
//       <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950/30 to-slate-950 flex items-center justify-center p-4">
//         <div className="bg-[var(--color-ink)] backdrop-blur-2xl rounded-2xl border border-[var(--color-error)] p-8 max-w-md w-full">
//           <AlertCircle className="w-16 h-16 text-[var(--color-error)] mx-auto mb-4" />
//           <h3 className="text-xl font-semibold text-[var(--color-ink)] mb-2 text-center">Error Loading Data</h3>
//           <p className="text-[var(--color-muted)] text-center mb-6">{error}</p>
//           <button
//             onClick={fetchData}
//             className="w-full bg-gradient-to-r from-rose-600 to-rose-500 hover:from-rose-500 hover:to-rose-600 text-[var(--color-ink)] font-medium py-2.5 px-4 rounded-xl transition-all duration-300"
//           >
//             Try Again
//           </button>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950/30 to-slate-950 p-4 md:p-6">
//       {/* Animated Background */}
//       <div className="fixed inset-0 overflow-hidden pointer-events-none">
//         <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[var(--color-primary-dark)] rounded-full blur-3xl animate-pulse"></div>
//         <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[var(--color-primary-dark)] rounded-full blur-3xl animate-pulse delay-1000"></div>
//         <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-cyan-600/5 rounded-full blur-3xl"></div>
//       </div>

//       <div className="relative max-w-[1600px] mx-auto space-y-6">
        
//         {/* Header */}
//         <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
//           <div className="flex items-center gap-3">
//             <div className="p-3 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-600 shadow-lg shadow-blue-500/30">
//               <Activity className="w-6 h-6 text-[var(--color-ink)]" />
//             </div>
//             <div>
//               <h1 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-white via-blue-100 to-blue-300 bg-clip-text text-transparent">
//                 Activity Log Dashboard
//               </h1>
//               <p className="text-[var(--color-muted)] text-sm mt-1">Monitor all user activities</p>
//             </div>
//           </div>
//           <button
//             onClick={handleRefresh}
//             disabled={refreshing}
//             className="group flex items-center gap-2 px-4 py-2 bg-[var(--color-ink)] hover:bg-[var(--color-ink)] border border-[var(--color-ink)] rounded-xl text-[var(--color-ink)] font-medium transition-all duration-300 hover:scale-105 disabled:opacity-50"
//           >
//             <RefreshCw className={`w-4 h-4 transition-transform duration-500 ${refreshing ? 'animate-spin' : 'group-hover:rotate-180'}`} />
//             <span>{refreshing ? 'Refreshing...' : 'Refresh'}</span>
//           </button>
//         </div>

//         {/* Filters Panel */}
//         <div className="rounded-2xl bg-[var(--color-ink)] backdrop-blur-md border border-[var(--color-ink)] p-5">
//           <div className="flex items-center justify-between mb-4">
//             <div className="flex items-center gap-2">
//               <Filter className="w-5 h-5 text-[var(--color-primary)]" />
//               <h2 className="text-lg font-semibold text-[var(--color-ink)]">Filters</h2>
//             </div>
//             {(searchTerm || userIdFilter || actionTypeFilter || startDate || endDate) && (
//               <button
//                 onClick={clearFilters}
//                 className="flex items-center gap-1 text-sm text-[var(--color-error)] hover:text-[var(--color-error-bg)] transition-colors"
//               >
//                 <X className="w-4 h-4" />
//                 Clear All
//               </button>
//             )}
//           </div>
          
//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
//             {/* Search */}
//             <div className="relative">
//               <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-[var(--color-muted)]" />
//               <input
//                 type="text"
//                 placeholder="Search..."
//                 value={searchTerm}
//                 onChange={(e) => setSearchTerm(e.target.value)}
//                 className="w-full pl-9 pr-4 py-2 bg-[var(--color-ink)] border border-[var(--color-ink)] rounded-xl text-[var(--color-ink)] placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]"
//               />
//             </div>

//             {/* User ID Filter */}
//             <div className="relative">
//               <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-[var(--color-muted)]" />
//               <select
//                 value={userIdFilter}
//                 onChange={(e) => setUserIdFilter(e.target.value)}
//                 className="w-full pl-9 pr-4 py-2 bg-[var(--color-ink)] border border-[var(--color-ink)] rounded-xl text-[var(--color-ink)] focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] appearance-none cursor-pointer"
//               >
//                 <option value="">All Users</option>
//                 {uniqueUserIds.map(id => (
//                   <option key={id} value={id}>User {id}</option>
//                 ))}
//               </select>
//             </div>

//             {/* Action Type Filter */}
//             <div className="relative">
//               <FileText className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-[var(--color-muted)]" />
//               <select
//                 value={actionTypeFilter}
//                 onChange={(e) => setActionTypeFilter(e.target.value)}
//                 className="w-full pl-9 pr-4 py-2 bg-[var(--color-ink)] border border-[var(--color-ink)] rounded-xl text-[var(--color-ink)] focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] appearance-none cursor-pointer"
//               >
//                 <option value="">All Actions</option>
//                 {uniqueActionTypes.map(type => (
//                   <option key={type} value={type}>{type}</option>
//                 ))}
//               </select>
//             </div>

//             {/* Start Date */}
//             <div className="relative">
//               <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-[var(--color-muted)]" />
//               <input
//                 type="date"
//                 value={startDate}
//                 onChange={(e) => setStartDate(e.target.value)}
//                 className="w-full pl-9 pr-4 py-2 bg-[var(--color-ink)] border border-[var(--color-ink)] rounded-xl text-[var(--color-ink)] focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]"
//               />
//             </div>

//             {/* End Date */}
//             <div className="relative">
//               <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-[var(--color-muted)]" />
//               <input
//                 type="date"
//                 value={endDate}
//                 onChange={(e) => setEndDate(e.target.value)}
//                 className="w-full pl-9 pr-4 py-2 bg-[var(--color-ink)] border border-[var(--color-ink)] rounded-xl text-[var(--color-ink)] focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]"
//               />
//             </div>
//           </div>
//         </div>

//         {/* Stats Cards */}
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
//           <div className="relative overflow-hidden rounded-2xl bg-[var(--color-ink)] backdrop-blur-md border border-[var(--color-ink)] p-5 hover:scale-105 transition-all duration-300 group">
//             <div className="absolute inset-0 bg-gradient-to-br from-blue-600 to-blue-500 opacity-0 group-hover:opacity-10 transition-opacity" />
//             <div className="relative flex items-center justify-between">
//               <div>
//                 <p className="text-[var(--color-muted)] text-sm font-medium mb-1">Total Activities</p>
//                 <p className="text-2xl font-bold text-[var(--color-ink)]">{data?.pagination?.total || 0}</p>
//               </div>
//               <div className="p-3 rounded-xl bg-[var(--color-primary)]">
//                 <Database className="w-6 h-6 text-[var(--color-primary)]" />
//               </div>
//             </div>
//           </div>

//           <div className="relative overflow-hidden rounded-2xl bg-[var(--color-ink)] backdrop-blur-md border border-[var(--color-ink)] p-5 hover:scale-105 transition-all duration-300 group">
//             <div className="absolute inset-0 bg-gradient-to-br from-emerald-600 to-emerald-500 opacity-0 group-hover:opacity-10 transition-opacity" />
//             <div className="relative flex items-center justify-between">
//               <div>
//                 <p className="text-[var(--color-muted)] text-sm font-medium mb-1">Filtered Results</p>
//                 <p className="text-2xl font-bold text-[var(--color-success)]">{filteredData.length}</p>
//               </div>
//               <div className="p-3 rounded-xl bg-[var(--color-success)]">
//                 <Filter className="w-6 h-6 text-[var(--color-success)]" />
//               </div>
//             </div>
//           </div>

//           <div className="relative overflow-hidden rounded-2xl bg-[var(--color-ink)] backdrop-blur-md border border-[var(--color-ink)] p-5 hover:scale-105 transition-all duration-300 group">
//             <div className="absolute inset-0 bg-gradient-to-br from-purple-600 to-purple-500 opacity-0 group-hover:opacity-10 transition-opacity" />
//             <div className="relative flex items-center justify-between">
//               <div>
//                 <p className="text-[var(--color-muted)] text-sm font-medium mb-1">Unique Users</p>
//                 <p className="text-2xl font-bold text-[var(--color-primary)]">{uniqueUserIds.length}</p>
//               </div>
//               <div className="p-3 rounded-xl bg-[var(--color-primary)]">
//                 <User className="w-6 h-6 text-[var(--color-primary)]" />
//               </div>
//             </div>
//           </div>

//           <div className="relative overflow-hidden rounded-2xl bg-[var(--color-ink)] backdrop-blur-md border border-[var(--color-ink)] p-5 hover:scale-105 transition-all duration-300 group">
//             <div className="absolute inset-0 bg-gradient-to-br from-amber-600 to-amber-500 opacity-0 group-hover:opacity-10 transition-opacity" />
//             <div className="relative flex items-center justify-between">
//               <div>
//                 <p className="text-[var(--color-muted)] text-sm font-medium mb-1">Action Types</p>
//                 <p className="text-2xl font-bold text-[var(--color-warning)]">{uniqueActionTypes.length}</p>
//               </div>
//               <div className="p-3 rounded-xl bg-[var(--color-warning)]">
//                 <Activity className="w-6 h-6 text-[var(--color-warning)]" />
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Activity Table */}
//         <div className="rounded-2xl bg-[var(--color-ink)] backdrop-blur-md border border-[var(--color-ink)] shadow-xl overflow-hidden">
//           <div className="overflow-x-auto">
//             <table className="w-full">
//               <thead className="bg-[var(--color-ink)] border-b border-[var(--color-ink)]">
//                 <tr>
//                   <th className="px-5 py-3 text-left text-xs font-medium text-[var(--color-muted)] uppercase tracking-wider">ID</th>
//                   <th className="px-5 py-3 text-left text-xs font-medium text-[var(--color-muted)] uppercase tracking-wider">User ID</th>
//                   <th className="px-5 py-3 text-left text-xs font-medium text-[var(--color-muted)] uppercase tracking-wider">Action</th>
//                   <th className="px-5 py-3 text-left text-xs font-medium text-[var(--color-muted)] uppercase tracking-wider">Description</th>
//                   <th className="px-5 py-3 text-left text-xs font-medium text-[var(--color-muted)] uppercase tracking-wider">Status</th>
//                   <th className="px-5 py-3 text-left text-xs font-medium text-[var(--color-muted)] uppercase tracking-wider">IP Address</th>
//                   <th className="px-5 py-3 text-left text-xs font-medium text-[var(--color-muted)] uppercase tracking-wider">Timestamp</th>
//                   <th className="px-5 py-3 text-center text-xs font-medium text-[var(--color-muted)] uppercase tracking-wider">Details</th>
//                 </tr>
//               </thead>
//               <tbody className="divide-y divide-[var(--color-ink)]">
//                 {filteredData.length === 0 ? (
//                   <tr>
//                     <td colSpan="8" className="px-5 py-16 text-center">
//                       <div className="flex flex-col items-center gap-2">
//                         <Search className="w-12 h-12 text-[var(--color-muted)]" />
//                         <p className="text-[var(--color-muted)]">No activities found matching your filters</p>
//                       </div>
//                     </td>
//                   </tr>
//                 ) : (
//                   filteredData.map((activity, index) => (
//                     <React.Fragment key={activity.id}>
//                       <tr className={`hover:bg-[var(--color-ink)] transition-all duration-300 ${expandedRow === activity.id ? 'bg-[var(--color-ink)]' : ''}`}>
//                         <td className="px-5 py-3 whitespace-nowrap">
//                           <span className="text-sm font-mono text-[var(--color-primary)]">#{activity.id}</span>
//                         </td>
//                         <td className="px-5 py-3 whitespace-nowrap">
//                           <span className="text-sm font-semibold text-[var(--color-ink)]">{activity.user_id}</span>
//                         </td>
//                         <td className="px-5 py-3 whitespace-nowrap">
//                           <span className={`inline-flex items-center px-2.5 py-1 text-xs font-semibold rounded-full border ${getActionBadgeColor(activity.action_type)}`}>
//                             {activity.action_type}
//                           </span>
//                         </td>
//                         <td className="px-5 py-3">
//                           <span className="text-sm text-[var(--color-ink)] font-mono">{activity.description}</span>
//                         </td>
//                         <td className="px-5 py-3 whitespace-nowrap">
//                           <span className={`inline-flex items-center px-2 py-1 text-xs font-semibold rounded-lg ${
//                             activity.metadata?.statusCode === 200 || activity.metadata?.statusCode === 201
//                               ? 'bg-[var(--color-success)] text-[var(--color-success)]'
//                               : 'bg-[var(--color-error)] text-[var(--color-error)]'
//                           }`}>
//                             {activity.metadata?.statusCode || 'N/A'}
//                           </span>
//                         </td>
//                         <td className="px-5 py-3 whitespace-nowrap">
//                           <span className="text-sm text-[var(--color-muted)] font-mono">{activity.ip_address}</span>
//                         </td>
//                         <td className="px-5 py-3 whitespace-nowrap">
//                           <div className="flex items-center gap-2">
//                             <Clock className="w-3 h-3 text-[var(--color-muted)]" />
//                             <span className="text-sm text-[var(--color-muted)]">{formatDate(activity.created_at)}</span>
//                           </div>
//                         </td>
//                         <td className="px-5 py-3 text-center">
//                           <button
//                             onClick={() => setExpandedRow(expandedRow === activity.id ? null : activity.id)}
//                             className="text-[var(--color-primary)] hover:text-[var(--color-primary-light)] transition-colors flex items-center gap-1 mx-auto"
//                           >
//                             {expandedRow === activity.id ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
//                             <span className="text-xs">{expandedRow === activity.id ? 'Hide' : 'View'}</span>
//                           </button>
//                         </td>
//                       </tr>
                      
//                       {/* Expanded Row Details */}
//                       {expandedRow === activity.id && (
//                         <tr className="bg-[var(--color-ink)]">
//                           <td colSpan="8" className="px-5 py-5">
//                             <div className="space-y-4">
//                               {/* User Agent */}
//                               <div>
//                                 <h4 className="text-sm font-semibold text-[var(--color-ink)] mb-2 flex items-center gap-2">
//                                   <Globe className="w-4 h-4 text-[var(--color-primary)]" />
//                                   User Agent
//                                 </h4>
//                                 <p className="text-sm text-[var(--color-muted)] bg-[var(--color-ink)] p-3 rounded-xl border border-[var(--color-ink)] font-mono text-xs">
//                                   {activity.user_agent}
//                                 </p>
//                               </div>

//                               {/* Request Details */}
//                               {activity.metadata && (
//                                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                                   <div>
//                                     <h4 className="text-sm font-semibold text-[var(--color-ink)] mb-2 flex items-center gap-2">
//                                       <Server className="w-4 h-4 text-[var(--color-primary)]" />
//                                       Request Info
//                                     </h4>
//                                     <div className="bg-[var(--color-ink)] p-3 rounded-xl border border-[var(--color-ink)] space-y-1">
//                                       <p className="text-sm"><span className="font-semibold text-[var(--color-muted)]">Method:</span> <span className="text-[var(--color-primary)]">{activity.metadata.method}</span></p>
//                                       <p className="text-sm"><span className="font-semibold text-[var(--color-muted)]">Path:</span> <span className="text-[var(--color-ink)]">{activity.metadata.path}</span></p>
//                                       <p className="text-sm"><span className="font-semibold text-[var(--color-muted)]">Status:</span> <span className="text-[var(--color-success)]">{activity.metadata.statusCode}</span></p>
//                                     </div>
//                                   </div>

//                                   {/* Changes Made */}
//                                   {activity.metadata.requestBody && (
//                                     <div>
//                                       <h4 className="text-sm font-semibold text-[var(--color-ink)] mb-2">Changes Made</h4>
//                                       <div className="bg-[var(--color-ink)] p-3 rounded-xl border border-[var(--color-ink)]">
//                                         <div className="space-y-2">
//                                           {getChangesFromRequestBody(activity)?.map((change, idx) => (
//                                             <div key={idx} className="flex items-start gap-2 text-sm">
//                                               <span className="font-semibold text-[var(--color-muted)] min-w-24">{change.field}:</span>
//                                               <span className="text-[var(--color-primary)] break-all">{change.value}</span>
//                                             </div>
//                                           ))}
//                                         </div>
//                                       </div>
//                                     </div>
//                                   )}
//                                 </div>
//                               )}

//                               {/* Full Request Body JSON */}
//                               {activity.metadata?.requestBody && (
//                                 <div>
//                                   <h4 className="text-sm font-semibold text-[var(--color-ink)] mb-2">Full Request Body (JSON)</h4>
//                                   <div className="bg-[var(--color-navy)] p-4 rounded-xl border border-[var(--color-navy-light)] overflow-x-auto">
//                                     <pre className="text-xs text-[var(--color-success)] font-mono">
//                                       {JSON.stringify(activity.metadata.requestBody, null, 2)}
//                                     </pre>
//                                   </div>
//                                 </div>
//                               )}
//                             </div>
//                           </td>
//                         </tr>
//                       )}
//                     </React.Fragment>
//                   ))
//                 )}
//               </tbody>
//             </table>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }






















import React, { useState, useEffect } from 'react';
import { AlertCircle, Activity, RefreshCw, Search, Filter, X, Calendar, User, FileText, ChevronDown, ChevronUp, Server, Clock, Globe, Database } from 'lucide-react';
import api from '../../api/axiosInstance';

export default function ActivityLogDashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [userIdFilter, setUserIdFilter] = useState('');
  const [actionTypeFilter, setActionTypeFilter] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [expandedRow, setExpandedRow] = useState(null);
  const [refreshing, setRefreshing] = useState(false);

  const fetchData = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await api.get('/activity');
      setData(response.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleRefresh = async () => {
    setRefreshing(true);
    await fetchData();
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    try {
      const date = new Date(dateString);
      if (isNaN(date.getTime())) return 'N/A';
      return date.toLocaleString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
      });
    } catch {
      return 'N/A';
    }
  };

  const getActionBadgeColor = (action) => {
    switch (action) {
      case 'CREATE':
        return 'bg-[var(--color-success-bg)] text-[var(--color-success-text)] border-[var(--color-success)]/30';
      case 'UPDATE':
        return 'bg-purple-500/15 text-[#00f2fe] border-[var(--color-primary)]/30';
      case 'DELETE':
        return 'bg-[var(--color-error-bg)] text-[var(--color-error-text)] border-[var(--color-error)]/30';
      default:
        return 'bg-[var(--color-navy-light)] text-[var(--color-muted)] border-[var(--color-navy-light)]';
    }
  };

  const clearFilters = () => {
    setSearchTerm('');
    setUserIdFilter('');
    setActionTypeFilter('');
    setStartDate('');
    setEndDate('');
  };

  const filteredData = data?.data?.filter(activity => {
    const searchLower = searchTerm.toLowerCase();
    const matchesSearch = searchTerm === '' || 
      activity.description?.toLowerCase().includes(searchLower) ||
      activity.ip_address?.toLowerCase().includes(searchLower) ||
      JSON.stringify(activity.metadata).toLowerCase().includes(searchLower);

    const matchesUserId = userIdFilter === '' || 
      activity.user_id?.toString() === userIdFilter;

    const matchesActionType = actionTypeFilter === '' || 
      activity.action_type === actionTypeFilter;

    const activityDate = new Date(activity.created_at);
    const matchesStartDate = startDate === '' || 
      activityDate >= new Date(startDate);
    const matchesEndDate = endDate === '' || 
      activityDate <= new Date(endDate + 'T23:59:59');

    return matchesSearch && matchesUserId && matchesActionType && 
           matchesStartDate && matchesEndDate;
  }) || [];

  const uniqueUserIds = [...new Set(data?.data?.map(a => a.user_id) || [])];
  const uniqueActionTypes = [...new Set(data?.data?.map(a => a.action_type) || [])];

  const getChangesFromRequestBody = (activity) => {
    const requestBody = activity.metadata?.requestBody;
    if (!requestBody) return null;

    return Object.entries(requestBody).map(([key, value]) => ({
      field: key,
      value: typeof value === 'object' ? JSON.stringify(value) : value
    }));
  };

  if (loading && !refreshing) {
    return (
      <div className="min-h-screen bg-[#06020e] flex items-center justify-center p-4">
        <div className="flex flex-col items-center gap-4 bg-[#0b041c] px-10 py-8 rounded-2xl border border-purple-500/35 shadow-lg">
          <div className="w-12 h-12 border-2 border-purple-500 border-t-[#00f2fe] rounded-full animate-spin"></div>
          <p className="text-white font-semibold text-sm">Loading activity logs...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-[#06020e] flex items-center justify-center p-4">
        <div className="bg-[#0b041c] rounded-2xl border border-rose-500/35 p-8 max-w-md w-full shadow-lg text-center">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-rose-500/15 border border-rose-500/35 flex items-center justify-center">
            <AlertCircle className="w-8 h-8 text-rose-400" />
          </div>
          <h3 className="text-lg font-bold text-white mb-2">Error Loading Data</h3>
          <p className="text-slate-400 text-sm mb-6">{error}</p>
          <button
            onClick={fetchData}
            className="w-full bg-gradient-to-r from-purple-600 to-[#00f2fe]/80 text-white font-bold py-2.5 px-4 rounded-xl transition-all hover:opacity-90 text-sm cursor-pointer"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  const activeActivity = filteredData.find((a) => a.id === expandedRow) || filteredData[0];

  return (
    <div className="min-h-screen bg-[#06020e] p-4 sm:p-6 lg:p-8 text-white">
      <div className="max-w-7xl mx-auto space-y-5">

        {/* Top Cyber Telemetry Header + Unified Segmented Stats */}
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#130526] via-[#0b041c] to-[#05010d] border border-purple-500/40 p-5 sm:p-6 shadow-lg">
          <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-[#00f2fe] via-purple-500 to-[#eaff00]" />
          <span className="absolute top-2.5 left-2.5 w-3 h-3 border-t-2 border-l-2 border-[#00f2fe]/80 rounded-tl-sm" />
          <span className="absolute bottom-2.5 right-2.5 w-3 h-3 border-b-2 border-r-2 border-[#eaff00]/80 rounded-br-sm" />

          <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-5">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="relative shrink-0">
                  <div className="absolute -inset-1.5 rounded-2xl border border-dashed border-[#00f2fe]/40 animate-[spin_16s_linear_infinite]" />
                  <div className="relative w-12 h-12 rounded-2xl bg-gradient-to-br from-purple-600/30 to-[#00f2fe]/20 border border-purple-500/40 flex items-center justify-center text-[#00f2fe]">
                    <Activity className="w-6 h-6" />
                  </div>
                </div>
                <div>
                  <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight bg-gradient-to-r from-white via-[#00f2fe] to-purple-400 bg-clip-text text-transparent">
                    Activity Log Dashboard
                  </h1>
                  <p className="text-slate-400 text-xs sm:text-sm mt-0.5">Monitor all user activities</p>
                </div>
              </div>

              <button
                onClick={handleRefresh}
                disabled={refreshing}
                className="group flex items-center gap-2 px-4 py-2 bg-[#05010d] hover:bg-purple-500/20 border border-[#00f2fe]/35 rounded-xl text-[#00f2fe] font-semibold transition-all text-xs disabled:opacity-50 cursor-pointer shrink-0"
              >
                <RefreshCw className={`w-3.5 h-3.5 transition-transform duration-500 ${refreshing ? 'animate-spin' : 'group-hover:rotate-180'}`} />
                <span>{refreshing ? 'Refreshing...' : 'Refresh'}</span>
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-purple-500/25 rounded-xl bg-[#05010d]/90 border border-purple-500/30 overflow-hidden shrink-0">
              <div className="px-4 py-2.5">
                <p className="text-[10px] uppercase tracking-wider text-slate-400">Total Activities</p>
                <p className="text-lg font-extrabold text-white">{data?.pagination?.total || 0}</p>
              </div>
              <div className="px-4 py-2.5">
                <p className="text-[10px] uppercase tracking-wider text-slate-400">Filtered Results</p>
                <p className="text-lg font-extrabold text-emerald-400">{filteredData.length}</p>
              </div>
              <div className="px-4 py-2.5">
                <p className="text-[10px] uppercase tracking-wider text-slate-400">Unique Users</p>
                <p className="text-lg font-extrabold text-[#00f2fe]">{uniqueUserIds.length}</p>
              </div>
              <div className="px-4 py-2.5">
                <p className="text-[10px] uppercase tracking-wider text-slate-400">Action Types</p>
                <p className="text-lg font-extrabold text-[#eaff00]">{uniqueActionTypes.length}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Inline Compact Filter Bar */}
        <div className="rounded-2xl bg-[#0b041c] border border-purple-500/35 p-3.5 shadow-lg space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                placeholder="Search..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-9 pr-4 py-2 bg-[#05010d] border border-purple-500/30 rounded-xl text-white text-xs placeholder-slate-500 focus:outline-none focus:border-[#00f2fe]"
              />
            </div>

            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <select
                value={userIdFilter}
                onChange={(e) => setUserIdFilter(e.target.value)}
                className="w-full pl-9 pr-4 py-2 bg-[#05010d] border border-purple-500/30 rounded-xl text-white text-xs focus:outline-none focus:border-[#00f2fe] cursor-pointer"
              >
                <option value="" className="bg-[#0b041c] text-white">All Users</option>
                {uniqueUserIds.map(id => (
                  <option key={id} value={id} className="bg-[#0b041c] text-white">User {id}</option>
                ))}
              </select>
            </div>

            <div className="relative">
              <FileText className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <select
                value={actionTypeFilter}
                onChange={(e) => setActionTypeFilter(e.target.value)}
                className="w-full pl-9 pr-4 py-2 bg-[#05010d] border border-purple-500/30 rounded-xl text-white text-xs focus:outline-none focus:border-[#00f2fe] cursor-pointer"
              >
                <option value="" className="bg-[#0b041c] text-white">All Actions</option>
                {uniqueActionTypes.map(type => (
                  <option key={type} value={type} className="bg-[#0b041c] text-white">{type}</option>
                ))}
              </select>
            </div>

            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="w-full pl-9 pr-3 py-2 bg-[#05010d] border border-purple-500/30 rounded-xl text-white text-xs focus:outline-none focus:border-[#00f2fe]"
              />
            </div>

            <div className="flex items-center gap-2">
              <div className="relative flex-1">
                <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="date"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 bg-[#05010d] border border-purple-500/30 rounded-xl text-white text-xs focus:outline-none focus:border-[#00f2fe]"
                />
              </div>
              {(searchTerm || userIdFilter || actionTypeFilter || startDate || endDate) && (
                <button
                  onClick={clearFilters}
                  className="px-3 py-2 rounded-xl bg-rose-500/15 border border-rose-500/35 text-rose-300 text-xs font-semibold hover:bg-rose-500/25 cursor-pointer shrink-0 flex items-center gap-1"
                >
                  <X className="w-3.5 h-3.5" />
                  Clear All
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Master-Detail Event Stream & Forensic Inspector */}
        {filteredData.length === 0 ? (
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#0e0524] via-[#080316] to-[#05010d] border border-purple-500/35 p-12 flex flex-col items-center justify-center text-center shadow-lg">
            <div className="relative mb-4">
              <div className="w-20 h-20 rounded-full border border-dashed border-[#00f2fe]/40 animate-[spin_14s_linear_infinite]" />
              <div className="absolute inset-2 rounded-full border border-purple-500/40 bg-[#05010d] flex items-center justify-center text-[#00f2fe]">
                <Search className="w-7 h-7" />
              </div>
            </div>
            <p className="text-white text-base font-bold">No activities found matching your filters</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
            {/* Left 6 Cols: Scrollable Event Stream */}
            <div className="lg:col-span-6 lg:h-[430px] flex flex-col overflow-hidden rounded-2xl bg-[#0b041c] border border-purple-500/35 shadow-lg">
              <div className="px-4 py-3 border-b border-purple-500/25 flex items-center justify-between bg-[#0e0524]/80">
                <span className="text-xs font-bold uppercase tracking-wider text-[#00f2fe]">Live Event Stream</span>
                <span className="text-[11px] font-mono text-slate-400">{filteredData.length} events</span>
              </div>

              <div className="flex-1 overflow-y-auto p-3 space-y-2.5 [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-track]:bg-[#05010d] [&::-webkit-scrollbar-thumb]:bg-purple-500/40 [&::-webkit-scrollbar-thumb]:rounded-full">
                {filteredData.map((activity) => {
                  const isSelected = activeActivity?.id === activity.id;
                  return (
                    <button
                      key={activity.id}
                      type="button"
                      onClick={() => setExpandedRow(activity.id)}
                      className={`w-full text-left rounded-xl p-3.5 border transition-all cursor-pointer space-y-2 ${
                        isSelected
                          ? 'bg-gradient-to-r from-purple-600/20 via-[#0e0524] to-[#00f2fe]/15 border-[#00f2fe]/70 shadow-md'
                          : 'bg-[#05010d]/90 border-purple-500/20 hover:border-purple-500/50'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-mono font-bold text-[#00f2fe]">#{activity.id}</span>
                          <span className={`inline-flex items-center px-2 py-0.5 text-[10px] font-bold rounded-full border ${getActionBadgeColor(activity.action_type)}`}>
                            {activity.action_type}
                          </span>
                          <span className="text-[11px] text-slate-400">User #{activity.user_id}</span>
                        </div>
                        <span className={`inline-flex items-center px-2 py-0.5 text-[10px] font-bold rounded-full border ${
                          activity.metadata?.statusCode === 200 || activity.metadata?.statusCode === 201
                            ? 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30'
                            : 'bg-rose-500/15 text-rose-400 border-rose-500/30'
                        }`}>
                          {activity.metadata?.statusCode || 'N/A'}
                        </span>
                      </div>

                      <p className="text-xs text-white font-mono truncate">{activity.description}</p>

                      <div className="flex items-center justify-between text-[11px] text-slate-400">
                        <span className="font-mono">{activity.ip_address}</span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {formatDate(activity.created_at)}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right 6 Cols: Live Forensic Payload Inspector */}
            <div className="lg:col-span-6 lg:h-[430px] relative flex flex-col justify-between overflow-hidden rounded-2xl bg-gradient-to-br from-[#0e0524] via-[#0b041c] to-[#05010d] border border-[#00f2fe]/35 p-5 shadow-lg">
              <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-[#00f2fe] via-purple-500 to-[#eaff00]" />

              {activeActivity && (
                <div className="flex-1 flex flex-col justify-between overflow-y-auto pr-1 space-y-3.5 [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-track]:bg-[#05010d] [&::-webkit-scrollbar-thumb]:bg-purple-500/40 [&::-webkit-scrollbar-thumb]:rounded-full">
                  <div className="space-y-3.5">
                    <div className="flex items-center justify-between gap-2 pb-3 border-b border-purple-500/25">
                      <div>
                        <span className="text-[10px] uppercase tracking-wider text-slate-400 block">Selected Event</span>
                        <h2 className="text-base font-extrabold text-white font-mono">#{activeActivity.id} — {activeActivity.action_type}</h2>
                      </div>
                      <span className="text-xs font-mono text-[#eaff00]">{activeActivity.ip_address}</span>
                    </div>

                    <div className="rounded-xl bg-[#05010d]/90 border border-purple-500/25 p-3 grid grid-cols-2 gap-3 text-xs">
                      <div>
                        <span className="text-[10px] uppercase text-slate-400 block">Description</span>
                        <span className="text-white font-mono break-words">{activeActivity.description}</span>
                      </div>
                      <div className="text-right">
                        <span className="text-[10px] uppercase text-slate-400 block">User & Timestamp</span>
                        <span className="text-[#00f2fe] font-bold block">User #{activeActivity.user_id}</span>
                        <span className="text-slate-400 text-[11px]">{formatDate(activeActivity.created_at)}</span>
                      </div>
                    </div>

                    {/* User Agent */}
                    <div>
                      <h4 className="text-[11px] font-bold text-slate-300 uppercase tracking-wider mb-1.5 flex items-center gap-2">
                        <Globe className="w-3.5 h-3.5 text-[#00f2fe]" />
                        User Agent
                      </h4>
                      <p className="text-xs text-slate-300 bg-[#05010d] p-3 rounded-xl border border-purple-500/25 font-mono break-all">
                        {activeActivity.user_agent}
                      </p>
                    </div>

                    {/* Request Info & Changes */}
                    {activeActivity.metadata && (
                      <div className={`grid grid-cols-1 ${activeActivity.metadata.requestBody ? 'sm:grid-cols-2' : ''} gap-3`}>
                        <div>
                          <h4 className="text-[11px] font-bold text-slate-300 uppercase tracking-wider mb-1.5 flex items-center gap-2">
                            <Server className="w-3.5 h-3.5 text-[#00f2fe]" />
                            Request Info
                          </h4>
                          <div className="bg-[#05010d] p-3 rounded-xl border border-purple-500/25 space-y-1 text-xs">
                            <p><span className="text-slate-400">Method:</span> <span className="text-[#00f2fe] font-bold">{activeActivity.metadata.method || 'N/A'}</span></p>
                            <p className="truncate"><span className="text-slate-400">Path:</span> <span className="text-white font-mono">{activeActivity.metadata.path || 'N/A'}</span></p>
                            <p><span className="text-slate-400">Status:</span> <span className="text-emerald-400 font-bold">{activeActivity.metadata.statusCode || 'N/A'}</span></p>
                          </div>
                        </div>

                        {activeActivity.metadata.requestBody && (
                          <div>
                            <h4 className="text-[11px] font-bold text-slate-300 uppercase tracking-wider mb-1.5">Changes Made</h4>
                            <div className="bg-[#05010d] p-3 rounded-xl border border-purple-500/25 space-y-1 max-h-28 overflow-y-auto">
                              {getChangesFromRequestBody(activeActivity)?.map((change, idx) => (
                                <div key={idx} className="flex items-start gap-2 text-xs">
                                  <span className="font-semibold text-slate-400 shrink-0">{change.field}:</span>
                                  <span className="text-[#00f2fe] font-mono break-all">{change.value}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    )}

                    {/* Full Request Body JSON */}
                    {activeActivity.metadata?.requestBody && (
                      <div>
                        <h4 className="text-[11px] font-bold text-slate-300 uppercase tracking-wider mb-1.5">Full Request Body (JSON)</h4>
                        <div className="bg-[#05010d] p-3.5 rounded-xl border border-purple-500/25 overflow-x-auto">
                          <pre className="text-xs text-[#00f2fe] font-mono">
                            {JSON.stringify(activeActivity.metadata.requestBody, null, 2)}
                          </pre>
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="pt-2.5 border-t border-purple-500/20 flex items-center justify-between text-[11px] text-slate-400">
                    <span>Forensic Telemetry Active</span>
                    <span className="font-mono text-[#00f2fe]">EVENT #{activeActivity.id}</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

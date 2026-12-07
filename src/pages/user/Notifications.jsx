import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { 
  getUserNotifications, 
  markNotificationAsSeen, 
  deleteNotification 
} from '../../redux/notificationSlice';
import { selectUser } from '../../redux/authSlice';
import { 
  X, 
  Bell, 
  BellOff,
  Info, 
  AlertTriangle, 
  AlertCircle,
  CheckCircle,
  Mail,
  Clock,
  Trash2,
  CheckCheck,
  Filter,
  RefreshCw,
  ChevronDown,
  ExternalLink,
  Check,
  Settings,
  Activity,
  Gift,
  Shield,
  CreditCard
} from 'lucide-react';

const Notifications = () => {
  const dispatch = useDispatch();
  const { notifications, loading } = useSelector((state) => state.notifications);
  const auth = useSelector(selectUser);
  
  const [activeFilter, setActiveFilter] = useState('all');
  const [isFilterDropdownOpen, setIsFilterDropdownOpen] = useState(false);
  const [visibleNotifications, setVisibleNotifications] = useState([]);
  const [removingIds, setRemovingIds] = useState([]);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [selectedNotifModal, setSelectedNotifModal] = useState(null);

  const fetchNotifications = () => {
    if (auth?.id) {
      setIsRefreshing(true);
      dispatch(getUserNotifications(auth.id)).finally(() => {
        setTimeout(() => setIsRefreshing(false), 400);
      });
    }
  };

  useEffect(() => {
    fetchNotifications();
  }, [dispatch, auth?.id]);

  useEffect(() => {
    if (notifications) {
      let filtered = notifications.filter(item => item.type === "notification" || !item.type);
      
      if (activeFilter === 'unread') {
        filtered = filtered.filter(item => !item.seen && !item.read);
      } else if (activeFilter === 'system') {
        filtered = filtered.filter(item => (item.category || item.type || '').toLowerCase().includes('system'));
      } else if (activeFilter === 'account') {
        filtered = filtered.filter(item => (item.category || item.type || '').toLowerCase().includes('account'));
      } else if (activeFilter === 'security') {
        filtered = filtered.filter(item => (item.category || item.type || '').toLowerCase().includes('security'));
      }

      setVisibleNotifications(filtered);
    }
  }, [notifications, activeFilter]);

  const getAlertStyle = (type) => {
    switch (type) {
      case 'info':
        return {
          border: 'border-l-4 border-l-[#00f2fe]',
          iconBg: 'bg-cyan-500/15 text-[#00f2fe] border-cyan-400/30',
          icon: <Info className="w-5 h-5 text-[#00f2fe]" />,
        };
      case 'warning':
        return {
          border: 'border-l-4 border-l-amber-400',
          iconBg: 'bg-amber-500/15 text-amber-400 border-amber-500/30',
          icon: <AlertTriangle className="w-5 h-5 text-amber-400" />,
        };
      case 'danger':
      case 'error':
        return {
          border: 'border-l-4 border-l-rose-500',
          iconBg: 'bg-rose-500/15 text-rose-400 border-rose-500/30',
          icon: <AlertCircle className="w-5 h-5 text-rose-400" />,
        };
      case 'success':
        return {
          border: 'border-l-4 border-l-emerald-400',
          iconBg: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
          icon: <CheckCircle className="w-5 h-5 text-emerald-400" />,
        };
      case 'feature':
        return {
          border: 'border-l-4 border-l-indigo-400',
          iconBg: 'bg-indigo-500/15 text-indigo-400 border-indigo-500/30',
          icon: <Gift className="w-5 h-5 text-indigo-400" />,
        };
      case 'security':
        return {
          border: 'border-l-4 border-l-blue-400',
          iconBg: 'bg-blue-500/15 text-blue-400 border-blue-500/30',
          icon: <Shield className="w-5 h-5 text-blue-400" />,
        };
      case 'billing':
        return {
          border: 'border-l-4 border-l-emerald-400',
          iconBg: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
          icon: <CreditCard className="w-5 h-5 text-emerald-400" />,
        };
      default:
        return {
          border: 'border-l-4 border-l-purple-400',
          iconBg: 'bg-purple-500/15 text-purple-300 border-purple-500/30',
          icon: <Mail className="w-5 h-5 text-purple-300" />,
        };
    }
  };

  const handleMarkAsSeen = (id) => {
    if (auth?.id) {
      dispatch(markNotificationAsSeen({ userId: auth.id, notificationId: id }));
    }
  };

  const handleMarkAllAsRead = () => {
    if (!notifications || notifications.length === 0) return;
    notifications.forEach(notif => {
      if (!notif.seen && !notif.read && auth?.id) {
        dispatch(markNotificationAsSeen({ userId: auth.id, notificationId: notif.id }));
      }
    });
  };

  const handleRemoveNotification = (id) => {
    setRemovingIds(prev => [...prev, id]);
    setTimeout(() => {
      dispatch(deleteNotification(id));
      setVisibleNotifications(prev => prev.filter(notif => notif.id !== id));
      setRemovingIds(prev => prev.filter(rid => rid !== id));
    }, 300);
  };

  const getTimeAgo = (dateStr) => {
    if (!dateStr) return '2 hours ago';
    const date = new Date(dateStr);
    if (isNaN(date.getTime())) return '2 hours ago';
    
    const seconds = Math.floor((new Date() - date) / 1000);
    const intervals = {
      year: 31536000,
      month: 2592000,
      week: 604800,
      day: 86400,
      hour: 3600,
      minute: 60,
    };
    
    for (const [unit, secondsInUnit] of Object.entries(intervals)) {
      const interval = Math.floor(seconds / secondsInUnit);
      if (interval >= 1) {
        return `${interval} ${unit}${interval === 1 ? '' : 's'} ago`;
      }
    }
    return 'Just now';
  };

  const unreadCount = notifications?.filter(n => !n.seen && !n.read)?.length || 0;

  return (
    <div className="min-h-screen bg-[#06020e] py-6 sm:py-10 px-3 sm:px-6 lg:px-8 text-zinc-100 font-body relative overflow-x-hidden">
      {/* ── Cyber Matrix Ambient Lighting ── */}
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(#1f0d45_1px,transparent_1px)] [background-size:24px_24px] opacity-30 -z-20" />
      <div className="pointer-events-none fixed -top-40 -left-40 w-96 h-96 sm:w-[600px] sm:h-[600px] rounded-full bg-purple-600/15 blur-[180px] -z-10" />
      <div className="pointer-events-none fixed top-1/2 -right-20 w-80 h-80 sm:w-[500px] sm:h-[500px] rounded-full bg-cyan-500/12 blur-[170px] -z-10" />
      <div className="pointer-events-none fixed bottom-10 left-10 w-80 h-80 sm:w-[500px] sm:h-[500px] rounded-full bg-[#eaff00]/8 blur-[160px] -z-10" />

      <div className="max-w-6xl mx-auto space-y-6 relative z-10">

        {/* ── 1. CENTERED EDITORIAL HEADER & HORIZONTAL COMMAND TOOLBAR ── */}
        <div className="space-y-5 text-center pt-2">
          <div className="inline-flex items-center justify-center gap-3.5">
            <div className="relative w-12 h-12 flex items-center justify-center shrink-0">
              <div className="absolute inset-0 rounded-2xl border border-dashed border-[#00f2fe]/45 animate-[spin_14s_linear_infinite]" />
              <div className="w-10 h-10 rounded-2xl bg-purple-500/20 border border-purple-400/40 text-[#00f2fe] flex items-center justify-center shadow-[0_0_20px_rgba(0,242,254,0.3)]">
                <Bell className="w-5 h-5" />
              </div>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black font-heading tracking-tight bg-gradient-to-r from-white via-[#00f2fe] to-[#eaff00] bg-clip-text text-transparent m-0">
              Notifications
            </h2>
          </div>

          {/* Unified Horizontal Segmented Toolbar (No Left Sidebar!) */}
          <div className="rounded-2xl bg-[#0c041e]/90 border border-purple-500/30 p-2.5 sm:p-3 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-3 shadow-[0_18px_45px_rgba(0,0,0,0.7)]">
            {/* Horizontal Category Pills */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 lg:pb-0 scrollbar-none">
              {[
                { id: 'all', label: 'All', count: notifications?.length || 0 },
                { id: 'unread', label: 'Unread', count: unreadCount },
                { id: 'system', label: 'System', count: 0 },
                { id: 'account', label: 'Account', count: 0 },
              ].map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveFilter(tab.id)}
                  className={`px-4 py-2 rounded-xl text-xs font-mono font-bold whitespace-nowrap transition-all flex items-center gap-2 cursor-pointer ${
                    activeFilter === tab.id
                      ? 'bg-gradient-to-r from-purple-600 via-[#00f2fe] to-[#eaff00] text-slate-950 shadow-[0_0_18px_rgba(0,242,254,0.35)]'
                      : 'text-zinc-400 hover:text-white hover:bg-white/[0.04]'
                  }`}
                >
                  <span className="capitalize">{tab.label}</span>
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-black ${
                    activeFilter === tab.id
                      ? 'bg-slate-950/20 text-slate-950'
                      : 'bg-purple-500/15 text-zinc-300 border border-purple-500/25'
                  }`}>
                    {tab.count}
                  </span>
                </button>
              ))}
            </div>

            {/* Right Actions: Filter Dropdown + Mark all as read */}
            <div className="flex items-center justify-between sm:justify-end gap-2.5 pt-2 lg:pt-0 border-t lg:border-t-0 border-purple-500/20">
              <div className="relative">
                <button
                  onClick={() => setIsFilterDropdownOpen(!isFilterDropdownOpen)}
                  className="px-3.5 py-2 rounded-xl border border-purple-500/35 bg-[#05010d]/90 hover:border-[#00f2fe]/60 text-xs font-mono font-semibold text-white transition-all flex items-center gap-2 cursor-pointer active:scale-95"
                >
                  <Filter className="w-3.5 h-3.5 text-[#00f2fe]" />
                  <span className="capitalize">Filter {activeFilter !== 'all' ? `: ${activeFilter}` : ''}</span>
                  <ChevronDown className={`w-3.5 h-3.5 text-zinc-400 transition-transform duration-200 ${isFilterDropdownOpen ? 'rotate-180' : ''}`} />
                </button>

                {isFilterDropdownOpen && (
                  <>
                    <div
                      className="fixed inset-0 z-20"
                      onClick={() => setIsFilterDropdownOpen(false)}
                    />
                    <div className="absolute right-0 lg:left-0 mt-2 w-48 bg-[#0b041c] border border-purple-500/40 rounded-2xl shadow-[0_20px_45px_rgba(0,0,0,0.9)] z-30 py-1.5 overflow-hidden backdrop-blur-2xl text-left">
                      {[
                        { key: 'all', label: 'All Notifications' },
                        { key: 'unread', label: 'Unread Only' },
                        { key: 'system', label: 'System Alerts' },
                        { key: 'account', label: 'Account Alerts' },
                        { key: 'security', label: 'Security' },
                      ].map((item) => (
                        <button
                          key={item.key}
                          onClick={() => {
                            setActiveFilter(item.key);
                            setIsFilterDropdownOpen(false);
                          }}
                          className={`w-full text-left px-4 py-2.5 text-xs font-mono font-medium transition-colors flex items-center justify-between cursor-pointer ${
                            activeFilter === item.key
                              ? 'bg-purple-500/20 text-[#00f2fe] font-bold'
                              : 'text-zinc-300 hover:bg-white/[0.04] hover:text-white'
                          }`}
                        >
                          {item.label}
                          {activeFilter === item.key && <Check className="w-3.5 h-3.5 text-[#00f2fe]" />}
                        </button>
                      ))}
                    </div>
                  </>
                )}
              </div>

              <button
                onClick={handleMarkAllAsRead}
                className="px-4 py-2 rounded-xl border border-purple-500/35 bg-[#05010d]/90 hover:border-[#eaff00]/60 hover:text-[#eaff00] text-xs font-mono font-semibold text-zinc-200 transition-all flex items-center gap-2 cursor-pointer active:scale-95"
              >
                <CheckCheck className="w-4 h-4 text-[#00f2fe]" />
                <span>Mark all as read</span>
              </button>
            </div>
          </div>
        </div>

        {/* ── 2. FULL-WIDTH ALERT DISPATCH STAGE ── */}
        {loading && !isRefreshing ? (
          <div className="py-16 text-center bg-[#090318]/80 rounded-3xl border border-purple-500/25">
            <RefreshCw className="w-8 h-8 text-[#00f2fe] animate-spin mx-auto mb-3" />
            <p className="text-sm font-mono font-medium text-zinc-400">Loading notifications...</p>
          </div>
        ) : visibleNotifications.length > 0 ? (
          <div className="max-h-[440px] overflow-y-auto pr-1.5 grid grid-cols-1 md:grid-cols-2 gap-4 [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-track]:bg-white/[0.02] [&::-webkit-scrollbar-track]:rounded-full [&::-webkit-scrollbar-thumb]:bg-gradient-to-b [&::-webkit-scrollbar-thumb]:from-[#00f2fe]/60 [&::-webkit-scrollbar-thumb]:to-purple-500/60 [&::-webkit-scrollbar-thumb]:rounded-full hover:[&::-webkit-scrollbar-thumb]:from-[#00f2fe] hover:[&::-webkit-scrollbar-thumb]:to-[#eaff00]">
            {visibleNotifications.map((notif, index) => {
              const { id, title, message, type, createdAt, created_at, seen, read } = notif;
              const style = getAlertStyle(type);
              const isUnread = !seen && !read;
              const isRemoving = removingIds.includes(id);
              const formattedTime = getTimeAgo(createdAt || created_at);

              return (
                <div
                  key={id || index}
                  className={`group relative bg-gradient-to-br from-[#12072c]/90 via-[#0b041c]/90 to-[#06020e]/95 backdrop-blur-xl border border-purple-500/30 rounded-2xl p-4 sm:p-5 transition-all duration-300 hover:border-[#00f2fe]/55 hover:shadow-[0_12px_32px_rgba(0,242,254,0.12)] flex flex-col justify-between ${
                    style.border
                  } ${isRemoving ? 'opacity-0 scale-95 transition-all duration-300' : ''}`}
                >
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border ${style.iconBg}`}>
                        {style.icon}
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <h3 className="font-bold font-heading text-white text-sm sm:text-base tracking-tight truncate m-0">
                            {title || 'System Notification'}
                          </h3>
                          {isUnread && (
                            <span className="w-2 h-2 rounded-full bg-[#00f2fe] animate-pulse shadow-[0_0_8px_rgba(0,242,254,0.8)] shrink-0" />
                          )}
                        </div>
                        <span className="text-[11px] font-mono text-zinc-400 font-medium inline-flex items-center gap-1 mt-0.5">
                          <Clock className="w-3 h-3 text-[#00f2fe]" />
                          {formattedTime}
                        </span>
                      </div>
                    </div>

                    <button
                      onClick={() => handleRemoveNotification(id)}
                      className="text-zinc-500 hover:text-rose-400 transition-colors p-1.5 rounded-xl hover:bg-rose-500/10 opacity-75 group-hover:opacity-100 cursor-pointer shrink-0"
                      title="Delete notification"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed mb-4 break-words">
                    {message}
                  </p>

                  <div className="flex items-center gap-2 pt-3 border-t border-purple-500/15">
                    <button
                      onClick={() => setSelectedNotifModal(notif)}
                      className="px-3.5 py-1.5 rounded-xl bg-cyan-500/15 hover:bg-cyan-500/25 text-[#00f2fe] border border-cyan-400/30 text-xs font-mono font-semibold transition-all flex items-center gap-1.5 cursor-pointer"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      Details
                    </button>
                    {isUnread && (
                      <button
                        onClick={() => handleMarkAsSeen(id)}
                        className="px-3.5 py-1.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] text-zinc-300 hover:text-white text-xs font-mono font-semibold transition-all border border-purple-500/25 flex items-center gap-1.5 cursor-pointer"
                      >
                        <Check className="w-3.5 h-3.5 text-[#eaff00]" />
                        Mark read
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          /* Horizontal Radar Banner Empty State */
          <div className="relative rounded-3xl bg-gradient-to-r from-[#11062b]/95 via-[#090318]/95 to-[#06020e]/95 border border-purple-500/35 p-6 sm:p-10 shadow-[0_24px_60px_rgba(0,0,0,0.85)] overflow-hidden">
            <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-[#00f2fe] to-[#eaff00] opacity-80" />
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="flex flex-col sm:flex-row items-center gap-5 text-center sm:text-left">
                <div className="relative w-20 h-20 flex items-center justify-center shrink-0">
                  <div className="absolute inset-0 rounded-full border border-dashed border-purple-500/40 animate-[spin_16s_linear_infinite]" />
                  <div className="absolute inset-2 rounded-full border border-[#00f2fe]/35 animate-[spin_10s_linear_infinite_reverse]" />
                  <div className="absolute inset-3.5 rounded-full border border-[#eaff00]/25 animate-ping" />
                  <div className="w-11 h-11 rounded-2xl bg-purple-500/20 border border-[#00f2fe]/40 text-[#00f2fe] flex items-center justify-center shadow-[0_0_25px_rgba(0,242,254,0.35)] relative z-10">
                    <BellOff className="w-5 h-5" />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <span className="inline-block px-3.5 py-1 rounded-full bg-purple-500/15 text-[#00f2fe] font-mono font-bold text-sm border border-[#00f2fe]/30">
                    Inbox is empty
                  </span>
                  <p className="text-xs sm:text-sm text-zinc-400 max-w-lg leading-relaxed font-mono m-0">
                    No new notifications to show right now. When you receive alerts about your system or account, they will appear here.
                  </p>
                </div>
              </div>

              <button
                onClick={fetchNotifications}
                disabled={isRefreshing}
                className="px-6 py-3 rounded-2xl bg-gradient-to-r from-purple-600 via-[#00f2fe] to-[#eaff00] text-slate-950 hover:brightness-110 font-mono font-black text-xs uppercase tracking-wider transition-all inline-flex items-center gap-2 active:scale-95 shadow-[0_0_25px_rgba(0,242,254,0.4)] hover:shadow-[0_0_35px_rgba(234,255,0,0.55)] cursor-pointer disabled:opacity-50 shrink-0"
              >
                <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : ''}`} />
                Refresh Dashboard
              </button>
            </div>
          </div>
        )}

        {/* ── 3. BOTTOM DUAL CONTROL MODULES (PREFERENCES + SYSTEM HEALTH) ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Preferences Module */}
          <div className="rounded-2xl bg-[#0b041c]/90 border border-purple-500/30 p-5 flex items-center justify-between gap-4 hover:border-[#00f2fe]/45 transition-colors">
            <div className="flex items-center gap-3.5 min-w-0">
              <div className="w-11 h-11 rounded-xl bg-purple-500/20 border border-purple-400/35 flex items-center justify-center shrink-0 shadow-[0_0_15px_rgba(168,85,247,0.25)]">
                <Settings className="w-5 h-5 text-[#00f2fe]" />
              </div>
              <div className="min-w-0">
                <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-white m-0">
                  Preferences
                </h4>
                <p className="text-xs text-zinc-400 mt-1 truncate m-0">
                  Manage your notification channels
                </p>
              </div>
            </div>
            <button
              onClick={() => alert("Navigate to settings")}
              className="px-4 py-2 rounded-xl bg-purple-500/15 hover:bg-[#00f2fe] text-[#00f2fe] hover:text-slate-950 border border-[#00f2fe]/40 font-mono text-xs font-bold uppercase tracking-wider transition-all shadow-[0_0_15px_rgba(0,242,254,0.15)] cursor-pointer shrink-0"
            >
              Edit Settings
            </button>
          </div>

          {/* System Health Module */}
          <div className="rounded-2xl bg-[#0b041c]/90 border border-emerald-500/30 p-5 flex items-center justify-between gap-4 hover:border-emerald-400/50 transition-colors">
            <div className="flex items-center gap-3.5 min-w-0">
              <div className="w-11 h-11 rounded-xl bg-emerald-500/15 border border-emerald-400/35 flex items-center justify-center shrink-0 shadow-[0_0_15px_rgba(52,211,153,0.25)]">
                <Activity className="w-5 h-5 text-emerald-400" />
              </div>
              <div className="min-w-0">
                <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-white m-0">
                  System Health
                </h4>
                <div className="flex items-center gap-2 mt-1">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping shrink-0" />
                  <p className="text-xs font-mono text-emerald-400 font-semibold truncate m-0">
                    All servers operational
                  </p>
                </div>
              </div>
            </div>
            <button
              onClick={() => alert("View logs")}
              className="px-4 py-2 rounded-xl bg-emerald-500/15 hover:bg-emerald-400 text-emerald-400 hover:text-slate-950 border border-emerald-400/40 font-mono text-xs font-bold uppercase tracking-wider transition-all shadow-[0_0_15px_rgba(52,211,153,0.15)] cursor-pointer shrink-0"
            >
              Logs
            </button>
          </div>
        </div>

      </div>

      {/* Notification Details Modal */}
      {selectedNotifModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md">
          <div 
            className="fixed inset-0" 
            onClick={() => setSelectedNotifModal(null)} 
          />
          <div className="relative bg-gradient-to-b from-[#160838] to-[#070312] border border-purple-500/40 rounded-3xl p-6 max-w-lg w-full shadow-[0_25px_60px_rgba(0,0,0,0.95)] z-10 space-y-4 overflow-hidden">
            <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-[#00f2fe] via-[#eaff00] to-transparent" />
            <div className="flex items-start justify-between gap-4 border-b border-purple-500/20 pb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-purple-500/20 border border-[#00f2fe]/30 flex items-center justify-center text-[#00f2fe]">
                  <Bell className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold font-heading text-white text-base m-0">
                    {selectedNotifModal.title || 'Notification Details'}
                  </h3>
                  <span className="text-xs font-mono text-zinc-400">
                    {getTimeAgo(selectedNotifModal.createdAt || selectedNotifModal.created_at)}
                  </span>
                </div>
              </div>
              <button
                onClick={() => setSelectedNotifModal(null)}
                className="text-zinc-400 hover:text-white p-1.5 rounded-xl hover:bg-white/5 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="py-2 text-sm text-zinc-300 leading-relaxed whitespace-pre-line">
              {selectedNotifModal.message}
            </div>

            <div className="flex justify-end gap-2 pt-3 border-t border-purple-500/20">
              <button
                onClick={() => setSelectedNotifModal(null)}
                className="px-5 py-2 rounded-xl bg-gradient-to-r from-purple-600 via-[#00f2fe] to-[#eaff00] text-slate-950 font-mono font-black text-xs uppercase tracking-wider hover:brightness-110 transition-all cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Notifications;

import React, { useState, useEffect, useMemo, useRef, memo } from "react";
import { useSelector, useDispatch } from "react-redux";
import { getTreeData } from "../../redux/referralSlice";
import TreeLoader from "../../components/common/TreeLoader";
import { RefreshCw, Award, Wallet, Users, Radio, Sparkles } from "lucide-react";

const getNetworkStats = (node) => {
  let biz = 0;
  let team = 0;
  const traverse = (n) => {
    if (!n.referrals) return;
    n.referrals.forEach((ref) => {
      team++;
      biz += Number(ref.active_plan || ref.totalBusiness) || 0;
      traverse(ref);
    });
  };
  traverse(node);
  return { biz, team };
};

const TreeNode = memo(({ user, level = 0, expandedNodes, toggleExpand }) => {
  const [showInfo, setShowInfo] = useState(false);
  const isExpanded = !!expandedNodes[user.id];
  const hasChildren = user.referrals && user.referrals.length > 0;
  const stats = useMemo(() => getNetworkStats(user), [user]);

  const clickTimer = useRef(null);
  const lastClickTime = useRef(0);

  const handleTap = (e) => {
    e.stopPropagation();
    const now = Date.now();
    const DOUBLE_TAP_DELAY = 300;

    if (now - lastClickTime.current < DOUBLE_TAP_DELAY) {
      clearTimeout(clickTimer.current);
      if (hasChildren) toggleExpand(user.id);
      lastClickTime.current = 0;
    } else {
      lastClickTime.current = now;
      clickTimer.current = setTimeout(() => {
        setShowInfo((prev) => !prev);
        lastClickTime.current = 0;
      }, DOUBLE_TAP_DELAY);
    }
  };

  const isActive = user.is_active === "active";
  const rankName = user.current_rank || "Unranked";
  const activePlan = Number(user.active_plan) || 0;
  const biz = stats.biz;

  return (
    <li className="list-none relative pt-[30px] px-[2px] md:px-[5px] flex flex-col items-center before:content-[''] before:absolute before:top-0 before:right-1/2 before:border-t-[2px] before:border-purple-500/30 before:w-1/2 before:h-[30px] after:content-[''] after:absolute after:top-0 after:left-1/2 after:border-l-[2px] after:border-t-[2px] after:border-purple-500/30 after:w-1/2 after:h-[30px] only:pt-0 only:before:hidden only:after:hidden first:before:border-0 last:after:border-0 last:before:border-r-[2px] last:before:rounded-tr-[15px] first:after:rounded-tl-[15px]">
      <div
        onClick={handleTap}
        className={`relative z-20 transition-all duration-300 transform cursor-pointer rounded-2xl p-[1px] mb-2
          ${showInfo ? "w-60 md:w-68" : "w-44 md:w-52"}
          ${
            isActive
              ? "bg-gradient-to-r from-[#00f2fe] via-[#a855f7] to-[#eaff00] shadow-[0_0_15px_rgba(0,242,254,0.3)]"
              : "bg-purple-500/30 hover:border-purple-400"
          }
        `}
      >
        <div className="bg-[#0b051c]/95 hover:bg-[#12082b]/95 active:scale-98 transition-all rounded-[15px] p-3 md:p-4 backdrop-blur-xl border border-purple-500/20">
          <div className="flex items-center gap-3 pointer-events-none">
            <div className="relative">
              <div
                className={`w-10 h-10 md:w-11 md:h-11 rounded-xl border flex items-center justify-center bg-[#070312] transition-colors
                  ${
                    isActive
                      ? "border-[#00f2fe] shadow-[0_0_10px_rgba(0,242,254,0.3)] text-[#00f2fe]"
                      : "border-purple-500/30 text-zinc-400"
                  }
                `}
              >
                <span className="text-[11px] font-heading font-black">
                  {user.username?.substring(0, 2).toUpperCase() || "??"}
                </span>
              </div>
              <div
                className={`absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-[#0b051c] 
                  ${isActive ? "bg-[#eaff00] shadow-[0_0_8px_#eaff00]" : "bg-rose-500"}
                `}
              />
            </div>

            <div className="overflow-hidden flex-1">
              <p className="text-white font-heading font-bold text-xs md:text-sm truncate">
                @{user.username}
              </p>
              <span className="text-[8px] font-mono text-zinc-500 uppercase tracking-widest block">
                {isActive ? "ACTIVE NODE" : "STANDBY"}
              </span>
            </div>
          </div>

          {/* Always-visible: current rank + active plan */}
          <div className="flex items-center gap-1.5 mt-2.5 pointer-events-none">
            <div className="bg-[#06020c]/90 border border-purple-500/25 flex items-center gap-1 px-2 py-1 rounded-lg flex-1 min-w-0">
              <Award size={11} className="shrink-0 text-purple-400" />
              <span className="text-[9px] font-bold text-zinc-200 truncate font-heading">
                {rankName}
              </span>
            </div>

            <div className="bg-[#06020c]/90 border border-purple-500/25 flex flex-col items-center px-2 py-1 rounded-lg shrink-0">
              <span className="text-[7px] text-zinc-400 uppercase font-mono font-bold tracking-widest leading-none mb-0.5">
                TEAM BIZ
              </span>
              <div className="flex items-center gap-1">
                <Wallet size={10} className="shrink-0 text-[#eaff00]" />
                <span className="text-[9px] font-bold text-[#eaff00] font-mono">
                  ${Number(biz || 0).toLocaleString()}
                </span>
              </div>
            </div>
          </div>

          {/* Expandable Details */}
          {showInfo && (
            <div className="mt-3 pt-3 border-t border-purple-500/20 space-y-2">
              <div className="grid grid-cols-2 gap-1.5">
                <div className="bg-[#06020c]/90 border border-purple-500/20 p-2 rounded-lg text-center">
                  <p className="text-[8px] text-zinc-400 uppercase font-mono font-bold tracking-widest">
                    ACTIVE PLAN
                  </p>
                  <p className="text-xs font-mono font-black text-[#00f2fe]">
                    ${activePlan}
                  </p>
                </div>
                <div className="bg-[#06020c]/90 border border-purple-500/20 p-2 rounded-lg text-center">
                  <p className="text-[8px] text-zinc-400 uppercase font-mono font-bold tracking-widest">
                    SATELLITES
                  </p>
                  <p className="text-xs font-mono font-black text-white">
                    {stats.team}
                  </p>
                </div>
              </div>
              {hasChildren && (
                <p className="text-[#eaff00] text-[8px] font-mono font-bold text-center uppercase tracking-widest animate-pulse">
                  {isExpanded ? "Double Tap to Collapse" : "Double Tap to Expand"}
                </p>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Children & Connective Lines */}
      {isExpanded && hasChildren && (
        <ul className="flex justify-center pt-12 relative before:content-[''] before:absolute before:top-0 before:left-1/2 before:-ml-[1px] before:border-l-[2px] before:border-purple-500/30 before:w-0 before:h-[30px]">
          {user.referrals.map((child) => (
            <TreeNode
              key={child.id || child.username || child.fullname}
              user={child}
              level={level + 1}
              expandedNodes={expandedNodes}
              toggleExpand={toggleExpand}
            />
          ))}
        </ul>
      )}
    </li>
  );
});

const ReferralTree = () => {
  const dispatch = useDispatch();
  const { auth } = useSelector((state) => state.auth);
  const { treeData, loading } = useSelector((state) => state.referralTree);
  const [expandedNodes, setExpandedNodes] = useState({});
  const [isRefreshing, setIsRefreshing] = useState(false);

  useEffect(() => {
    if (auth?.refferal_code) dispatch(getTreeData(auth.refferal_code));
  }, [auth?.refferal_code, dispatch]);

  const handleRefresh = () => {
    setIsRefreshing(true);
    if (auth?.refferal_code) {
      dispatch(getTreeData(auth.refferal_code));
    }
    setTimeout(() => setIsRefreshing(false), 700);
  };

  const rootUser = useMemo(
    () => (auth ? { ...auth, referrals: treeData || [] } : null),
    [auth, treeData]
  );

  const teamStats = useMemo(
    () => (rootUser ? getNetworkStats(rootUser) : { biz: 0, team: 0 }),
    [rootUser]
  );

  const toggleExpand = (id) => setExpandedNodes((p) => ({ ...p, [id]: !p[id] }));

  if (loading && !rootUser)
    return (
      <div className="h-screen flex items-center justify-center bg-[#06020e]">
        <TreeLoader isLoading={true} />
      </div>
    );

  return (
    <div className="w-full min-h-screen bg-[#06020e] text-zinc-100 flex flex-col font-body p-4 sm:p-6 md:p-8 space-y-6 relative overflow-hidden">
      {/* Top Ambient Glow Lights */}
      <div className="pointer-events-none absolute top-0 left-1/3 w-[600px] h-[300px] bg-purple-600/10 blur-[130px] rounded-full -z-10" />
      <div className="pointer-events-none absolute top-40 right-10 w-[450px] h-[350px] bg-cyan-500/10 blur-[130px] rounded-full -z-10" />

      {/* ── COMMAND BRIDGE HEADER ── */}
      <div className="relative rounded-3xl bg-gradient-to-r from-[#110729]/95 via-[#0c051e]/95 to-[#07030e]/95 backdrop-blur-3xl border border-purple-500/30 p-5 sm:p-7 shadow-[0_20px_50px_rgba(0,0,0,0.8)] overflow-hidden max-w-screen-2xl mx-auto w-full">
        {/* Top Multi-Spectrum Laser Line */}
        <div className="h-[2.5px] w-full bg-gradient-to-r from-transparent via-[#7e22ce] via-[#00f2fe] via-[#eaff00] to-transparent shadow-[0_0_15px_rgba(0,242,254,0.6)]" />
        <span className="pointer-events-none absolute top-3 left-3 w-2.5 h-2.5 border-t-2 border-l-2 border-[#00f2fe]" />
        <span className="pointer-events-none absolute bottom-3 right-3 w-2.5 h-2.5 border-b-2 border-r-2 border-[#eaff00]" />

        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 mt-2">
          <div>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#00f2fe] shadow-[0_0_8px_#00f2fe] animate-pulse" />
              <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-zinc-400">
                GENEALOGY TELEMETRY // ORBITAL TREE
              </span>
            </div>
            <h1 className="text-xl sm:text-2xl md:text-3xl font-heading font-black tracking-wide text-white uppercase mt-1 leading-none">
              Referral Network <span className="bg-gradient-to-r from-[#00f2fe] via-[#a855f7] to-[#eaff00] bg-clip-text text-transparent">Tree</span>
            </h1>
            <p className="text-[10px] font-mono text-zinc-400 mt-2 tracking-widest uppercase flex flex-wrap items-center gap-2">
              <span>NODE ALPHA: <strong className="text-white">@{auth?.username || "OPERATOR"}</strong></span>
              <span>&bull;</span>
              <span>NAME: <strong className="text-purple-300">{auth?.fullname || "LEADER"}</strong></span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto justify-start lg:justify-end">
            {/* Team Business Pod */}
            <div className="flex items-center gap-3 px-4 py-2.5 rounded-2xl bg-[#06020c]/90 border border-purple-500/35 shadow-inner">
              <div className="w-8 h-8 rounded-xl bg-purple-500/15 border border-purple-500/30 text-[#eaff00] flex items-center justify-center shrink-0">
                <Wallet size={16} />
              </div>
              <div>
                <p className="text-[9px] font-mono font-bold text-zinc-400 uppercase tracking-widest">
                  ALLIANCE VOLUME
                </p>
                <p className="text-xs sm:text-sm font-black font-mono text-[#eaff00]">
                  ${Number(teamStats.biz || 0).toLocaleString()}
                </p>
              </div>
            </div>

            {/* Total Team Pod */}
            <div className="flex items-center gap-3 px-4 py-2.5 rounded-2xl bg-[#06020c]/90 border border-purple-500/35 shadow-inner">
              <div className="w-8 h-8 rounded-xl bg-cyan-500/15 border border-cyan-400/30 text-[#00f2fe] flex items-center justify-center shrink-0">
                <Users size={16} />
              </div>
              <div>
                <p className="text-[9px] font-mono font-bold text-zinc-400 uppercase tracking-widest">
                  TEAM NODES
                </p>
                <p className="text-xs sm:text-sm font-black font-mono text-[#00f2fe]">
                  {teamStats.team}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={handleRefresh}
              disabled={isRefreshing}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-mono font-bold tracking-wider uppercase text-black bg-gradient-to-r from-[#00f2fe] to-[#eaff00] shadow-[0_0_20px_rgba(0,242,254,0.4)] border border-[#eaff00] hover:scale-102 active:scale-95 transition-all cursor-pointer disabled:opacity-50"
            >
              <RefreshCw size={14} className={isRefreshing ? "animate-spin" : ""} />
              <span>{isRefreshing ? "SYNCING..." : "REBOOT"}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Tree Content Canvas */}
      <div className="flex-1 overflow-x-auto cursor-grab active:cursor-grabbing custom-scroll rounded-3xl bg-[#070312]/60 border border-purple-500/20 backdrop-blur-xl p-6 sm:p-10 shadow-inner">
        <div className="inline-block min-w-full">
          <ul className="flex justify-center m-0 p-0">
            {rootUser && (
              <TreeNode
                user={rootUser}
                expandedNodes={expandedNodes}
                toggleExpand={toggleExpand}
              />
            )}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default ReferralTree;

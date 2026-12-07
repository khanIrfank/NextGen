// import React, { useEffect, useState } from 'react';
// import { useDispatch, useSelector } from 'react-redux';
// import { fetchRewards, setSelectedReward } from '../../redux/rewardSlice';
// // import RewardEditModal from './RewardEditModal';

// const RewardsList = () => {
//   const dispatch = useDispatch();
//   const { rewards, loading, error } = useSelector((state) => state.rewards);
//   const [isModalOpen, setIsModalOpen] = useState(false);

//   useEffect(() => {
//     dispatch(fetchRewards());
//   }, [dispatch]);

//   const handleEdit = (reward) => {
//     dispatch(setSelectedReward(reward));
//     setIsModalOpen(true);
//   };

//   const formatCurrency = (value) => {
//     return new Intl.NumberFormat('en-US', {
//       style: 'currency',
//       currency: 'USD',
//       minimumFractionDigits: 2
//     }).format(value);
//   };

//   if (loading) return <div className="text-center p-4">Loading rewards...</div>;
//   if (error) return <div className="text-[var(--color-error)] p-4">Error: {error}</div>;

//   return (
//         <div className="admin-dark p-4">
//       <div className="admin-table-bg rounded-md shadow-sm">
//       <h1 className="text-2xl font-semibold p-4 border-b border-[var(--color-ink)]">Reward Plans</h1>

//       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 p-4">
//         {rewards?.map((reward) => (
//           <div
//             key={reward.id}
//             className={`admin-thead  p-4 shadow-md border-l-4 ${
//               reward.is_active ? 'border-[var(--color-success)]' : 'border-[var(--color-muted)]'
//             }`}
//           >
//             <div className="flex justify-between items-start">
//               <h2 className="text-xl font-semibold ">{reward.title}</h2>
//               <span
//                 className={`px-2 py-1 text-xs rounded-full ${
//                   reward.is_active ? 'card-green text-green-100' : 'bg-[var(--color-ink)] text-[var(--color-muted)]'
//                 }`}
//               >
//                 {reward.is_active ? 'Active' : 'Inactive'}
//               </span>
//             </div>
//             <p className=" mt-2 max-h-60 overflow-y-auto no-scrollbar text-sm text-justify">{reward.description}</p>
//             <div className="mt-4 grid grid-cols-2 gap-2 text-sm">
//               <div className="card-blue p-2 rounded">
//                 <span className=" font-medium">Target:</span>
//                 <p className="">${reward.threshold.toLocaleString()}</p>
//               </div>
//               <div className="card-purple p-2 rounded">
//                 <span className=" font-medium">Reward:</span>
//                 <p className="">{formatCurrency(reward.reward_amount)}</p>
//               </div>
//             </div>

//             <div className="mt-2 grid grid-cols-1 gap-2 text-sm">
//               <div className="card-teal p-2 rounded flex justify-between items-center">
//                 <span className=" font-medium">Time Frame:</span>
//                 <p className="">{reward.duration_days} days</p>
//               </div>
//             </div>

//             {/* <button
//               onClick={() => handleEdit(reward)}
//               className="mt-4 w-full bg-[var(--color-primary-dark)] hover:bg-[var(--color-primary-dark)] text-[var(--color-ink)] py-2 px-4 rounded transition duration-200"
//             >
//               Edit Reward
//             </button> */}
//           </div>
//         ))}
//       </div>
//       </div>

//       {/* {isModalOpen && <RewardEditModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />} */}
//     </div>
//   );
// };

// export default RewardsList;













import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { motion, AnimatePresence } from 'framer-motion'; // Animation library
import { fetchRewards, setSelectedReward } from '../../redux/rewardSlice';
import {
  Trophy, Target, Clock, DollarSign,
  Settings2, ShieldCheck, ShieldAlert,
  Zap, ChevronRight, Sparkles
} from 'lucide-react';

const RewardsList = () => {
  const dispatch = useDispatch();
  const { rewards, loading, error } = useSelector((state) => state.rewards);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeRewardId, setActiveRewardId] = useState(null);

  useEffect(() => {
    dispatch(fetchRewards());
  }, [dispatch]);

  const handleEdit = (reward) => {
    dispatch(setSelectedReward(reward));
    setIsModalOpen(true);
  };

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency', currency: 'USD', minimumFractionDigits: 0
    }).format(value);
  };

  // Animation Variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const cardVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { type: 'spring', stiffness: 100 } }
  };

  if (loading) return (
    <div className="min-h-screen bg-[#06020e] flex flex-col items-center justify-center gap-4">
      <div className="relative w-14 h-14">
        <div className="absolute inset-0 rounded-full border-2 border-dashed border-[#00f2fe]/50 animate-[spin_6s_linear_infinite]" />
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
          className="w-14 h-14 border-4 border-purple-500 border-t-[#00f2fe] rounded-full"
        />
      </div>
      <p className="text-[#00f2fe] font-bold animate-pulse tracking-widest text-xs">LOADING ECOSYSTEM...</p>
    </div>
  );

  const activeReward = rewards?.find((r) => r.id === activeRewardId) || rewards?.[0];

  return (
    <div className="min-h-screen bg-[#06020e] text-white p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto space-y-6">

        {/* Animated Open Split Header */}
        <motion.div
          initial={{ x: -30, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          className="flex flex-col md:flex-row justify-between items-start md:items-center gap-5"
        >
          <div className="flex items-center gap-4">
            <div className="relative shrink-0">
              <div className="absolute -inset-1.5 rounded-2xl border border-dashed border-[#00f2fe]/40 animate-[spin_16s_linear_infinite]" />
              <div className="relative w-12 h-12 rounded-2xl bg-gradient-to-br from-purple-600/30 to-[#00f2fe]/20 border border-purple-500/40 flex items-center justify-center text-[#00f2fe] shadow-[0_0_20px_rgba(0,242,254,0.2)]">
                <Trophy className="w-6 h-6" />
              </div>
              <span className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-[#eaff00] border-2 border-[#06020e] animate-pulse" />
            </div>
            <div className="space-y-0.5">
              <div className="flex items-center gap-2 text-[#00f2fe] font-bold tracking-[0.2em] text-[11px]">
                <Sparkles size={13} /> SYSTEM CONFIGURATION
              </div>
              <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight bg-gradient-to-r from-white via-[#00f2fe] to-purple-400 bg-clip-text text-transparent">
                REWARD <span className="text-[#00f2fe]">ENGINES</span>
              </h1>
            </div>
          </div>

          <div className="relative overflow-hidden flex items-center gap-4 bg-[#0b041c] px-5 py-3 rounded-2xl border border-purple-500/35 shadow-lg">
            <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-[#00f2fe] via-purple-500 to-[#eaff00]" />
            <div>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Active Nodes</p>
              <p className="text-2xl font-extrabold text-[#00f2fe]">{rewards?.length || 0}</p>
            </div>
            <div className="h-8 w-[1px] bg-purple-500/25" />
            <div className="flex items-end gap-1 h-5">
              <span className="w-1 h-2 rounded-full bg-[#00f2fe] animate-pulse" />
              <span className="w-1 h-5 rounded-full bg-purple-400 animate-pulse [animation-delay:150ms]" />
              <span className="w-1 h-3 rounded-full bg-[#eaff00] animate-pulse [animation-delay:300ms]" />
              <span className="w-1 h-4 rounded-full bg-[#00f2fe] animate-pulse [animation-delay:450ms]" />
            </div>
          </div>
        </motion.div>

        {/* Master-Detail Split Cockpit: Milestone Timeline Rail (Left 5) + Live Engine Inspector (Right 7) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Left 5 Cols: Vertical Milestone Timeline Rail */}
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="lg:col-span-5 lg:h-[460px] flex flex-col relative rounded-2xl bg-[#0b041c] border border-purple-500/35 p-4 sm:p-5 shadow-lg overflow-hidden"
            >
              <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-[#00f2fe] via-purple-500 to-transparent" />
                <div className="flex-1 overflow-y-auto pr-1.5 space-y-2.5 [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-track]:bg-[#05010d] [&::-webkit-scrollbar-thumb]:bg-purple-500/40 [&::-webkit-scrollbar-thumb]:rounded-full">
                  {rewards?.map((reward, idx) => {
                    const isSelected = activeReward?.id === reward.id;
                    return (
                      <motion.button
                        key={reward.id}
                        type="button"
                        variants={cardVariants}
                        onClick={() => setActiveRewardId(reward.id)}
                        className={`w-full text-left relative flex items-center gap-3.5 p-3.5 rounded-xl border transition-all duration-200 cursor-pointer ${isSelected
                          ? "bg-gradient-to-r from-purple-600/20 via-[#0e0524] to-[#05010d] border-[#00f2fe]/70 shadow-[0_0_20px_rgba(0,242,254,0.15)]"
                          : "bg-[#05010d]/85 border-purple-500/20 hover:border-purple-500/50"
                          }`}
                      >
                        {/* Timeline Node Badge */}
                        <div className={`w-9 h-9 rounded-xl flex items-center justify-center font-mono text-xs font-extrabold shrink-0 border ${isSelected
                          ? "bg-[#00f2fe]/20 text-[#00f2fe] border-[#00f2fe]/50"
                          : "bg-purple-500/15 text-slate-300 border-purple-500/30"
                          }`}>
                          {String(idx + 1).padStart(2, '0')}
                        </div>

                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between gap-2">
                            <h3 className={`text-sm font-bold truncate ${isSelected ? "text-[#00f2fe]" : "text-white"}`}>
                              {reward.title}
                            </h3>
                            <span className={`w-2 h-2 rounded-full shrink-0 ${reward.is_active ? "bg-emerald-400 animate-pulse" : "bg-slate-500"
                              }`} />
                          </div>
                          <div className="flex items-center justify-between gap-2 mt-1.5 text-xs">
                            <span className="text-slate-400">Goal: <strong className="text-slate-200">${reward.threshold.toLocaleString()}</strong></span>
                            <span className="text-[#eaff00] font-bold">{formatCurrency(reward.reward_amount)}</span>
                          </div>
                        </div>

                        <ChevronRight size={16} className={`shrink-0 transition-transform ${isSelected ? "text-[#00f2fe] translate-x-0.5" : "text-slate-500"}`} />
                      </motion.button>
                    );
                  })}
                </div>
            </motion.div>

            {/* Right 7 Cols: Active Reward Engine Inspector Stage */}
              <div className="lg:col-span-7 lg:h-[460px]">
                {activeReward && (
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeReward.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.2 }}
                      className="relative h-full flex flex-col justify-between overflow-hidden rounded-2xl bg-gradient-to-br from-[#0e0524] via-[#0b041c] to-[#05010d] border border-purple-500/40 p-6 sm:p-7 shadow-[0_0_35px_rgba(168,85,247,0.12)] gap-4"
                    >
                      <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-[#00f2fe] via-purple-500 to-[#eaff00]" />
                      <span className="absolute top-2.5 left-2.5 w-3 h-3 border-t-2 border-l-2 border-[#00f2fe]/80 rounded-tl-sm" />
                      <span className="absolute bottom-2.5 right-2.5 w-3 h-3 border-b-2 border-r-2 border-[#eaff00]/80 rounded-br-sm" />

                      {/* Stage Header */}
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div className="flex items-center gap-4">
                          <div className="relative shrink-0">
                            <div className="absolute -inset-1.5 rounded-2xl border border-dashed border-[#00f2fe]/40 animate-[spin_16s_linear_infinite]" />
                            <div className="relative w-14 h-14 rounded-2xl bg-purple-500/20 border border-[#00f2fe]/35 flex items-center justify-center text-[#00f2fe]">
                              <Zap size={24} />
                            </div>
                          </div>
                          <div>
                            <div className="flex items-center gap-2.5 flex-wrap">
                              <h2 className="text-2xl font-extrabold text-white">{activeReward.title}</h2>
                              {activeReward.is_active ? (
                                <span className="flex items-center gap-1.5 text-[10px] font-bold text-emerald-400 uppercase tracking-wider bg-emerald-500/15 px-2.5 py-0.5 rounded-full border border-emerald-500/35">
                                  <ShieldCheck size={11} /> Online
                                </span>
                              ) : (
                                <span className="flex items-center gap-1.5 text-[10px] font-bold text-slate-400 uppercase tracking-wider bg-slate-500/15 px-2.5 py-0.5 rounded-full border border-slate-500/30">
                                  <ShieldAlert size={11} /> Offline
                                </span>
                              )}
                            </div>
                          </div>
                        </div>

                        <div className="flex items-end gap-1 h-6 self-start sm:self-auto">
                          <span className="w-1.5 h-3 rounded-full bg-[#00f2fe]/80 animate-pulse" />
                          <span className="w-1.5 h-6 rounded-full bg-purple-400/90 animate-pulse [animation-delay:150ms]" />
                          <span className="w-1.5 h-4 rounded-full bg-[#eaff00]/85 animate-pulse [animation-delay:300ms]" />
                          <span className="w-1.5 h-5 rounded-full bg-[#00f2fe]/90 animate-pulse [animation-delay:450ms]" />
                        </div>
                      </div>

                      {/* Description Terminal */}
                      <div className="rounded-xl bg-[#05010d]/90 border border-purple-500/25 border-l-2 border-l-[#00f2fe] p-4">
                        <p className="text-slate-300 text-sm leading-relaxed">
                          {activeReward.description}
                        </p>
                      </div>

                      {/* 2-Column Telemetry Gauges */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="rounded-xl bg-[#05010d]/90 border border-purple-500/25 p-4">
                          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                            <Target size={12} className="text-[#00f2fe]" /> Goal
                          </p>
                          <p className="text-2xl font-extrabold text-[#00f2fe]">${activeReward.threshold.toLocaleString()}</p>
                        </div>
                        <div className="rounded-xl bg-[#05010d]/90 border border-purple-500/25 p-4">
                          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                            <DollarSign size={12} className="text-[#eaff00]" /> Payout
                          </p>
                          <p className="text-2xl font-extrabold text-[#eaff00]">{formatCurrency(activeReward.reward_amount)}</p>
                        </div>
                      </div>

                      {/* Animated Cyber Pulse Strip */}
                      <div className="h-1.5 w-full rounded-full bg-[#05010d] border border-purple-500/20 overflow-hidden">
                        <div className="h-full w-full rounded-full bg-gradient-to-r from-[#00f2fe] via-purple-500 to-[#eaff00] animate-pulse" />
                      </div>

                      {/* Stage Footer Action */}
                      <div className="pt-4 border-t border-purple-500/20 flex items-center justify-between gap-4">
                        <div className="flex items-center gap-2 text-slate-400 text-xs">
                          <Settings2 size={14} className="text-[#00f2fe]" />
                          <span>{activeReward.duration_days} Days Expiry</span>
                        </div>
                        <motion.button
                          onClick={() => handleEdit(activeReward)}
                          whileTap={{ scale: 0.95 }}
                          className="flex items-center gap-2 px-6 py-2.5 bg-gradient-to-r from-purple-600 to-[#00f2fe]/80 hover:from-purple-500 hover:to-[#00f2fe] text-white text-sm font-bold rounded-xl border border-[#00f2fe]/35 shadow-[0_0_20px_rgba(0,242,254,0.25)] transition-all cursor-pointer"
                        >
                          Manage <ChevronRight size={16} />
                        </motion.button>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                )}
              </div>
            </div>
          </div>
        </div>
        );
};

        export default RewardsList;

import React, { useState, useEffect } from 'react';
import { AlertTriangle, TrendingUp, X, Sparkles } from 'lucide-react';

export default function UsageLimitModal({ totalLimit, usedLimit }) {
  const [showModal, setShowModal] = useState(false);

  const usagePercentage = (usedLimit / totalLimit) * 100;
  const shouldShowWarning = usagePercentage >= 90;

  useEffect(() => {
    if (shouldShowWarning) {
      setShowModal(true);
    }
  }, [shouldShowWarning]);

  const handleUpgrade = () => {
    alert('Redirecting to upgrade page...');
  };

  if (!showModal) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-center justify-center p-3 sm:p-4 max-h-screen overflow-hidden animate-in fade-in duration-300">
      <div className="relative bg-gradient-to-b from-[#130630] via-[#0b041c] to-[#06020e] border border-amber-400/40 rounded-3xl shadow-[0_25px_70px_rgba(0,0,0,0.95)] max-w-xs sm:max-w-md w-full max-h-[90vh] overflow-hidden flex flex-col transform transition-all text-white">
        <div className="absolute top-0 inset-x-0 h-[2.5px] bg-gradient-to-r from-transparent via-amber-400 via-[#eaff00] to-transparent" />
        {/* Header */}
        <div className="px-4 sm:px-6 py-4 border-b border-purple-500/20 flex items-center justify-between shrink-0 bg-amber-500/10">
          <div className="flex items-center space-x-2.5">
            <div className="bg-amber-500/20 border border-amber-400/40 rounded-xl p-2 shrink-0">
              <AlertTriangle className="w-5 h-5 text-amber-400" strokeWidth={2.5} />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-black font-heading text-white leading-tight">Limit Warning</h3>
              <p className="text-[11px] font-mono text-amber-300 font-medium">Action Required</p>
            </div>
          </div>
          <button
            onClick={() => setShowModal(false)}
            className="w-8 h-8 rounded-full flex items-center justify-center text-zinc-400 hover:text-white hover:bg-white/10 transition cursor-pointer"
            aria-label="Close"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content */}
        <div className="p-4 sm:p-6 space-y-4 overflow-y-auto flex-1">
          {/* Usage Stats */}
          <div className="bg-[#05010d]/90 border border-purple-500/30 rounded-2xl p-3.5 sm:p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-mono text-zinc-400 font-semibold">Usage Status</span>
              <span className="text-xs sm:text-sm font-mono font-bold text-amber-400">{usagePercentage.toFixed(1)}%</span>
            </div>

            {/* Progress Bar */}
            <div className="relative h-2.5 bg-black/70 border border-purple-500/25 rounded-full overflow-hidden">
              <div
                className="absolute inset-y-0 left-0 bg-gradient-to-r from-amber-400 to-rose-500 transition-all duration-500 rounded-full"
                style={{ width: `${Math.min(usagePercentage, 100)}%` }}
              />
            </div>

            <div className="flex items-center justify-between mt-2 text-[11px] font-mono text-zinc-400 font-medium">
              <span>{usedLimit?.toLocaleString()} used</span>
              <span>{totalLimit?.toLocaleString()} total</span>
            </div>
          </div>

          {/* Warning Message */}
          <div className="flex items-start space-x-2.5">
            <TrendingUp className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />
            <div>
              <h4 className="text-xs sm:text-sm font-bold text-white mb-0.5">
                90% Limit Reached!
              </h4>
              <p className="text-xs text-zinc-300 leading-relaxed">
                You've used {usagePercentage.toFixed(1)}% of your plan limit. Upgrade now to ensure uninterrupted service.
              </p>
            </div>
          </div>

          {/* Benefits List */}
          <div className="bg-purple-500/10 rounded-2xl p-3.5 border border-purple-500/30">
            <p className="text-xs font-mono font-bold text-[#00f2fe] mb-1.5 flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Upgrade Benefits:</span>
            </p>
            <ul className="space-y-1 text-xs text-zinc-300">
              <li className="flex items-center space-x-2">
                <span className="w-1.5 h-1.5 bg-[#00f2fe] rounded-full shrink-0" />
                <span>Higher usage limits</span>
              </li>
              <li className="flex items-center space-x-2">
                <span className="w-1.5 h-1.5 bg-[#eaff00] rounded-full shrink-0" />
                <span>Priority support & unlocked features</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="p-4 border-t border-purple-500/20 flex gap-2.5 shrink-0 bg-[#05010d]/70">
          <button
            onClick={() => setShowModal(false)}
            className="flex-1 bg-white/[0.04] border border-purple-500/30 text-zinc-300 font-mono font-semibold py-2.5 px-3 rounded-xl text-xs sm:text-sm hover:bg-white/[0.08] transition cursor-pointer"
          >
            Maybe Later
          </button>
          <button
            onClick={handleUpgrade}
            className="flex-1 bg-gradient-to-r from-purple-600 via-[#00f2fe] to-[#eaff00] text-slate-950 font-mono font-black py-2.5 px-3 rounded-xl text-xs sm:text-sm shadow-[0_0_20px_rgba(0,242,254,0.35)] hover:brightness-110 active:scale-95 transition cursor-pointer"
          >
            Upgrade Plan
          </button>
        </div>
      </div>
    </div>
  );
}



// import React, { useState, useEffect } from 'react';
// import { AlertTriangle, TrendingUp, X } from 'lucide-react';

// export default function UsageLimitModal({ totalLimit, usedLimit }) {

//   const [showModal, setShowModal] = useState(false);

//   const usagePercentage = (usedLimit / totalLimit) * 100;
//   const shouldShowWarning = usagePercentage >= 90;

//   useEffect(() => {
//     if (shouldShowWarning) {
//       setShowModal(true);
//     }
//   }, [shouldShowWarning]);

//   const handleUpgrade = () => {
//     alert('Redirecting to upgrade page...');
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-user-bg-deep-1 via-user-bg-deep-2 to-user-bg-deep-1 p-8">


//       {/* Warning Modal */}
//       {showModal && (
//         <div className="fixed inset-0 bg-[var(--color-abyss)] backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-in fade-in duration-300">
//           <div className="bg-[var(--color-surface)] border border-[var(--color-primary)]/25 rounded-[2rem] shadow-2xl max-w-md w-full overflow-hidden transform transition-all animate-in zoom-in duration-300 text-[var(--color-ink)]">
//             {/* Header */}
//             <div className="bg-gradient-to-r from-amber-500/20 to-orange-600/20 border-b border-[var(--color-primary)]/15 p-6 relative overflow-hidden">
//               <div className="absolute inset-0 bg-[var(--color-abyss)]"></div>
//               <div className="relative flex items-center justify-between">
//                 <div className="flex items-center space-x-3">
//                   <div className="bg-[var(--color-warning)] border border-[var(--color-warning)] rounded-2xl p-3 animate-pulse">
//                     <AlertTriangle className="w-8 h-8 text-[var(--color-warning)]" strokeWidth={2.5} />
//                   </div>
//                   <div>
//                     <h3 className="text-[var(--color-ink)] text-2xl font-black uppercase tracking-wider font-['Rajdhani',sans-serif]">Limit Warning</h3>
//                     <p className="text-[var(--color-text-secondary)]/90 text-sm font-medium">Action Required</p>
//                   </div>
//                 </div>
//                 <button
//                   onClick={() => setShowModal(false)}
//                   className="rounded-full p-2 text-[var(--color-text-secondary)]/50 hover:bg-[var(--color-ink)] hover:text-[var(--color-ink)] transition"
//                 >
//                   <X className="w-5 h-5" />
//                 </button>
//               </div>
//             </div>

//             {/* Content */}
//             <div className="p-6 space-y-6">
//               {/* Usage Stats */}
//               <div className="bg-[var(--color-bg)]/50 border border-[var(--color-warning)] rounded-2xl p-5">
//                 <div className="flex items-center justify-between mb-3">
//                   <span className="text-[var(--color-text-secondary)] font-semibold text-sm">Usage Status</span>
//                   <span className="text-[var(--color-warning)] font-bold text-lg">{usagePercentage.toFixed(1)}%</span>
//                 </div>

//                 {/* Progress Bar */}
//                 <div className="relative h-4 bg-[var(--color-surface)] border border-[var(--color-primary)]/10 rounded-full overflow-hidden shadow-inner">
//                   <div
//                     className="absolute inset-y-0 left-0 bg-gradient-to-r from-amber-500 to-rose-500 transition-all duration-500 rounded-full"
//                     style={{ width: `${Math.min(usagePercentage, 100)}%` }}
//                   >
//                     <div className="absolute inset-0 bg-[var(--color-ink)] animate-pulse"></div>
//                   </div>
//                 </div>

//                 <div className="flex items-center justify-between mt-3 text-sm">
//                   <span className="text-[var(--color-text-secondary)]/70 font-medium">{usedLimit.toLocaleString()} used</span>
//                   <span className="text-[var(--color-text-secondary)]/70 font-medium">{totalLimit.toLocaleString()} total</span>
//                 </div>
//               </div>

//               {/* Warning Message */}
//               <div className="space-y-3">
//                 <div className="flex items-start space-x-3">
//                   <TrendingUp className="w-5 h-5 text-[var(--color-warning)] mt-1 flex-shrink-0" />
//                   <div>
//                     <h4 className="text-[var(--color-ink)] font-bold text-lg mb-1">
//                       90% Limit Reached!
//                     </h4>
//                     <p className="text-[var(--color-text-secondary)] text-sm leading-relaxed">
//                       You've used {usagePercentage.toFixed(1)}% of your plan limit.
//                       Upgrade now to ensure uninterrupted service and unlock additional features.
//                     </p>
//                   </div>
//                 </div>
//               </div>

//               {/* Benefits List */}
//               <div className="bg-user-cobalt/5 rounded-xl p-4 border border-[var(--color-primary)]/10">
//                 <p className="text-[var(--color-primary)] font-semibold text-sm mb-2">Upgrade Benefits:</p>
//                 <ul className="space-y-2 text-sm text-[var(--color-text-secondary)]">
//                   <li className="flex items-center space-x-2">
//                     <span className="w-1.5 h-1.5 bg-user-champagne-gold rounded-full"></span>
//                     <span>Higher usage limits</span>
//                   </li>
//                   <li className="flex items-center space-x-2">
//                     <span className="w-1.5 h-1.5 bg-user-champagne-gold rounded-full"></span>
//                     <span>Priority support access</span>
//                   </li>
//                   <li className="flex items-center space-x-2">
//                     <span className="w-1.5 h-1.5 bg-user-champagne-gold rounded-full"></span>
//                     <span>Advanced features unlocked</span>
//                   </li>
//                 </ul>
//               </div>

//               {/* Action Buttons */}
//               <div className="flex gap-3 pt-2">
//                 <button
//                   onClick={() => setShowModal(false)}
//                   className="flex-1 bg-[var(--color-bg)] border border-[var(--color-primary)]/15 text-[var(--color-text-secondary)] hover:bg-[var(--color-surface)] font-semibold py-3 px-4 rounded-xl transition-all duration-200"
//                 >
//                   Maybe Later
//                 </button>
//                 <button
//                   onClick={handleUpgrade}
//                   className="flex-1 bg-user-champagne-gold hover:bg-user-champagne-gold/85 text-user-deep-sapphire font-bold py-3 px-4 rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105"
//                 >
//                   Upgrade Plan
//                 </button>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

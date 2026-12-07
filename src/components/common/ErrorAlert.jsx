// // import { useState } from 'react'
// // import { Dialog, DialogBackdrop, DialogPanel, DialogTitle } from '@headlessui/react'
// // import { CircleAlert, X } from 'lucide-react'


// // export default function ErrorAlert({error}) {
// //   const [open, setOpen] = useState(true)

// //   return (
// //     <Dialog open={open} onClose={setOpen} className="relative z-10">
// //       <DialogBackdrop
// //         transition
// //         className="fixed inset-0 bg-[var(--color-abyss)] bg-opacity-75 transition-opacity data-[closed]:opacity-0 data-[enter]:duration-300 data-[leave]:duration-200 data-[enter]:ease-out data-[leave]:ease-in"
// //       />

// //       <div className="fixed inset-0 z-10 w-screen overflow-y-auto">
// //         <div className="flex lg:min-h-full mt-48 lg:mt-0 items-end justify-center p-4 text-center sm:items-center sm:p-0">
// //           <DialogPanel
// //             transition
// //             className="relative transform overflow-hidden rounded-lg bg-[var(--color-navy)] text-[var(--color-ink)] shadow-xl transition-all data-[closed]:translate-y-4 data-[closed]:opacity-0 data-[enter]:duration-300 data-[leave]:duration-200 data-[enter]:ease-out data-[leave]:ease-in sm:my-8 sm:w-full sm:max-w-md data-[closed]:sm:translate-y-0 data-[closed]:sm:scale-95"
// //           >
// //             {/* Header */}
// //             <div className="flex items-center justify-between p-4 border-b border-[var(--color-navy-light)]">
// //               <div className="flex items-center gap-3">
// //                 <CircleAlert className="w-6 h-6 text-[var(--color-warning)]" />
// //                 <DialogTitle as="h3" className="text-lg font-semibold text-[var(--color-ink)]">
// //                   Error
// //                 </DialogTitle>
// //               </div>
// //               <button
// //                 onClick={() => setOpen(false)}
// //                 className="p-1 text-[var(--color-muted)] hover:text-[var(--color-ink)] hover:bg-[var(--color-navy)] rounded-full transition-colors"
// //               >
// //                 <X className="w-5 h-5" />
// //               </button>
// //             </div>

// //             {/* Content */}
// //             <div className="p-6">
// //               <h4 className="text-lg font-medium text-[var(--color-ink)] mb-2">
// //                 Something went Wrong!
// //               </h4>
// //               <p className="text-lg text-[var(--color-muted)]">
// //                 {error}
// //               </p>
// //             </div>
// //             <div className="flex justify-end p-4 border-t border-[var(--color-navy-light)] bg-[var(--color-navy)]">
// //               <button
// //                 type="button"
// //                 onClick={() => setOpen(false)}
// //                 className="px-4 py-2 text-sm font-medium text-[var(--color-muted)] bg-[var(--color-navy-light)] border border-[var(--color-navy-light)] rounded-md hover:bg-[var(--color-navy-light)] hover:text-[var(--color-ink)] focus:outline-none focus:ring-2 focus:ring-[var(--color-muted)] transition-colors"
// //               >
// //                 Close
// //               </button>
// //             </div>
// //           </DialogPanel>
// //         </div>
// //       </div>
// //     </Dialog>
// //   )
// // }

// import { useState, useEffect } from 'react'
// import { AlertTriangle, X, RefreshCw, Zap } from 'lucide-react'

// export default function ErrorAlert({ error }) {
//   const [open, setOpen] = useState(true)
//   const [isAnimating, setIsAnimating] = useState(false)
//   const [pulseKey, setPulseKey] = useState(0)

//   const handleRetry = () => {
//     setIsAnimating(true)
//     setTimeout(() => {
//       setIsAnimating(false)
//       setOpen(false)
//     }, 1500)
//   }

//   useEffect(() => {
//     const interval = setInterval(() => {
//       setPulseKey(prev => prev + 1)
//     }, 2000)

//     return () => clearInterval(interval)
//   }, [])

//   if (!open) return null

//   return (
//     <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
//       {/* Backdrop */}
//       <div className="absolute inset-0 bg-[var(--color-ink)]/60 backdrop-blur-md animate-in fade-in duration-300"></div>

//       {/* Modal */}
//       <div className="relative w-full max-w-lg transform transition-all duration-500 animate-in zoom-in-95 slide-in-from-bottom-4">
//         <div className="relative overflow-hidden rounded-3xl bg-[var(--color-navy)] shadow-2xl border border-[var(--color-error-text)]/30">

//           {/* Header */}
//           <div className="relative px-8 pt-8 pb-6">
//             <div className="flex items-center justify-between">
//               <div className="flex items-center gap-5">
//                 <div className="relative">
//                   <div
//                     key={pulseKey}
//                     className="absolute inset-0 rounded-full border-2 border-[var(--color-error)]/60 animate-ping"
//                   ></div>
//                   <div className="relative bg-[var(--color-error-bg)] p-4 rounded-full shadow-lg border border-[var(--color-error-text)]/20">
//                     <AlertTriangle className="w-7 h-7 text-[var(--color-error-text)]" />
//                   </div>
//                 </div>
//                 <div>
//                   <h3 className="text-2xl font-bold text-[var(--color-ink)]">
//                     System Alert
//                   </h3>
//                   <div className="flex items-center gap-2 mt-1">
//                     <div className="w-2 h-2 bg-[var(--color-error)] rounded-full animate-pulse"></div>
//                     <p className="text-sm text-[var(--color-error-text)] font-semibold tracking-wide">Critical Error Detected</p>
//                   </div>
//                 </div>
//               </div>
//               <button
//                 onClick={() => setOpen(false)}
//                 className="group relative p-3 text-[var(--color-muted)] hover:text-[var(--color-ink)] transition-all duration-300 hover:bg-[var(--color-primary-light)] rounded-full border border-transparent"
//               >
//                 <X className="w-5 h-5 transform group-hover:rotate-90 group-hover:scale-110 transition-transform duration-300" />
//               </button>
//             </div>
//           </div>

//           {/* Content Area */}
//           <div className="relative px-8 pb-6">
//             <div className="relative bg-[var(--color-abyss)] rounded-2xl p-6 border border-[var(--color-navy-light)] shadow-inner">
//               <div className="relative">
//                 <div className="flex items-center gap-3 mb-4">
//                   <Zap className="w-5 h-5 text-[var(--color-warning-text)] animate-pulse" />
//                   <h4 className="text-xl font-bold text-[var(--color-ink)]">
//                     Oops! Something went wrong
//                   </h4>
//                 </div>

//                 <div className="bg-[var(--color-error-bg)] border border-[var(--color-error-text)]/30 rounded-xl p-4">
//                   <div className="flex items-start gap-3">
//                     <div className="w-1 h-full bg-[var(--color-error)] rounded-full mt-1"></div>
//                     <p className="text-[var(--color-error-text)] text-base font-mono leading-relaxed">
//                       {error || "An unexpected error occurred. Our systems are working to resolve this issue. Please try again in a few moments or contact support if the problem persists."}
//                     </p>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* Action Buttons */}
//           <div className="relative px-8 pb-8">
//             <div className="flex gap-4 justify-end">
//               <button
//                 type="button"
//                 onClick={handleRetry}
//                 disabled={isAnimating}
//                 className="group relative flex items-center gap-3 px-6 py-3 text-sm font-bold text-[var(--color-error-text)] bg-[var(--color-error-bg)] border border-[var(--color-error-text)]/30 rounded-xl hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)] transition-all duration-300 shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
//               >
//                 <RefreshCw className={`w-4 h-4 ${isAnimating ? 'animate-spin' : 'group-hover:rotate-180 transition-transform duration-500'}`} />
//                 <span>{isAnimating ? 'Retrying...' : 'Try Again'}</span>
//               </button>

//               <button
//                 type="button"
//                 onClick={() => setOpen(false)}
//                 className="relative px-6 py-3 text-sm font-semibold text-[var(--color-ink)] bg-[var(--color-abyss)] border border-[var(--color-navy-light)] rounded-xl hover:bg-[var(--color-primary-light)] focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)] transition-all duration-300 shadow-sm"
//               >
//                 Dismiss
//               </button>
//             </div>
//           </div>
//           <div className="absolute bottom-0 left-0 right-0 h-px bg-[var(--color-navy-light)]"></div>
//         </div>
//       </div>
//     </div>
//   )
// }  



// import { useState, useEffect } from 'react';
// import { AlertTriangle, X, RefreshCw, Zap } from 'lucide-react';

// export default function ErrorAlert({ error }) {
//   const [open, setOpen] = useState(true);
//   const [isAnimating, setIsAnimating] = useState(false);
//   const [pulseKey, setPulseKey] = useState(0);

//   const handleRetry = () => {
//     setIsAnimating(true);
//     setTimeout(() => {
//       setIsAnimating(false);
//       setOpen(false);
//     }, 1500);
//   };

//   useEffect(() => {
//     const interval = setInterval(() => {
//       setPulseKey(prev => prev + 1);
//     }, 2000);

//     return () => clearInterval(interval);
//   }, []);

//   if (!open) return null;

//   return (
//     <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 max-h-screen overflow-hidden">
//       {/* Backdrop */}
//       <div className="absolute inset-0 bg-black/60 backdrop-blur-md animate-in fade-in duration-300" onClick={() => setOpen(false)} />
      
//       {/* Modal */}
//       <div className="relative w-full max-w-sm sm:max-w-md max-h-[90vh] flex flex-col rounded-2xl sm:rounded-3xl overflow-hidden bg-[var(--color-surface)] shadow-2xl border border-[var(--color-error)]/30 transition-all">
//         {/* Header bar */}
//         <div className="flex items-center justify-between px-4 sm:px-6 pt-4 pb-3 shrink-0 border-b border-[var(--color-border-subtle)]/40">
//           <div className="flex items-center gap-3">
//             <div className="relative shrink-0">
//               <div 
//                 key={pulseKey}
//                 className="absolute inset-0 rounded-full border-2 border-[var(--color-error)]/60 animate-ping"
//               />
//               <div className="relative bg-[var(--color-error-bg)] p-2.5 sm:p-3 rounded-full border border-[var(--color-error-text)]/20">
//                 <AlertTriangle className="w-5 h-5 sm:w-6 sm:h-6 text-[var(--color-error-text)]" />
//               </div>
//             </div>
//             <div>
//               <h3 className="text-base sm:text-lg font-bold text-[var(--color-ink)] leading-tight">
//                 System Alert
//               </h3>
//               <div className="flex items-center gap-1.5 mt-0.5">
//                 <div className="w-1.5 h-1.5 bg-[var(--color-error)] rounded-full animate-pulse" />
//                 <p className="text-[11px] sm:text-xs text-[var(--color-error-text)] font-semibold tracking-wide">Error Detected</p>
//               </div>
//             </div>
//           </div>

//           <button
//             onClick={() => setOpen(false)}
//             className="w-8 h-8 rounded-full flex items-center justify-center text-[var(--color-muted)] hover:text-[var(--color-ink)] hover:bg-[var(--color-border-subtle)]/40 transition-colors cursor-pointer"
//             aria-label="Close"
//           >
//             <X className="w-4 h-4" />
//           </button>
//         </div>

//         {/* Content Area */}
//         <div className="p-4 sm:p-6 overflow-y-auto flex-1 space-y-3">
//           <div className="flex items-center gap-2 text-sm sm:text-base font-bold text-[var(--color-ink)]">
//             <Zap className="w-4 h-4 text-[var(--color-warning)] animate-pulse shrink-0" />
//             <span>Something went wrong</span>
//           </div>

//           <div className="bg-[var(--color-error-bg)]/80 border border-[var(--color-error-text)]/20 rounded-xl p-3.5 sm:p-4">
//             <p className="text-[var(--color-error-text)] text-xs sm:text-sm font-mono leading-relaxed break-words">
//               {error || "An unexpected error occurred. Please try again or contact support if the issue persists."}
//             </p>
//           </div>
//         </div>

//         {/* Action Buttons */}
//         <div className="px-4 sm:px-6 pb-4 pt-2 shrink-0 border-t border-[var(--color-border-subtle)]/30 flex gap-2.5 justify-end">
//           <button
//             type="button"
//             onClick={handleRetry}
//             disabled={isAnimating}
//             className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-bold text-[var(--color-error-text)] bg-[var(--color-error-bg)] border border-[var(--color-error-text)]/30 rounded-xl hover:opacity-90 active:scale-95 transition-all shadow-sm disabled:opacity-50 cursor-pointer"
//           >
//             <RefreshCw className={`w-3.5 h-3.5 ${isAnimating ? 'animate-spin' : ''}`} />
//             <span>{isAnimating ? 'Retrying...' : 'Try Again'}</span>
//           </button>
          
//           <button
//             type="button"
//             onClick={() => setOpen(false)}
//             className="flex-1 sm:flex-initial px-4 py-2.5 text-xs sm:text-sm font-semibold text-[var(--color-ink)] bg-[var(--color-abyss)] border border-[var(--color-border-subtle)] rounded-xl hover:bg-[var(--color-border-subtle)]/40 active:scale-95 transition-all cursor-pointer"
//           >
//             Dismiss
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }



import { useState, useEffect } from 'react';
import { AlertTriangle, X, RefreshCw, Zap } from 'lucide-react';

export default function ErrorAlert({ error }) {
  const [open, setOpen] = useState(true);
  const [isAnimating, setIsAnimating] = useState(false);
  const [pulseKey, setPulseKey] = useState(0);

  const handleRetry = () => {
    setIsAnimating(true);
    setTimeout(() => {
      setIsAnimating(false);
      setOpen(false);
    }, 1500);
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setPulseKey(prev => prev + 1);
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  if (!open) return null;

  // ✅ FIX: Properly extract error message from Error object
  const getErrorMessage = () => {
    if (typeof error === 'string') {
      return error;
    }
    if (error?.message) {
      return error.message;
    }
    return "An unexpected error occurred. Please try again or contact support if the issue persists.";
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 max-h-screen overflow-hidden">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-md animate-in fade-in duration-300" onClick={() => setOpen(false)} />
      
      {/* Modal */}
      <div className="relative w-full max-w-sm sm:max-w-md max-h-[90vh] flex flex-col rounded-2xl sm:rounded-3xl overflow-hidden bg-[var(--color-surface)] shadow-2xl border border-[var(--color-error)]/30 transition-all">
        {/* Header bar */}
        <div className="flex items-center justify-between px-4 sm:px-6 pt-4 pb-3 shrink-0 border-b border-[var(--color-border-subtle)]/40">
          <div className="flex items-center gap-3">
            <div className="relative shrink-0">
              <div 
                key={pulseKey}
                className="absolute inset-0 rounded-full border-2 border-[var(--color-error)]/60 animate-ping"
              />
              <div className="relative bg-[var(--color-error-bg)] p-2.5 sm:p-3 rounded-full border border-[var(--color-error-text)]/20">
                <AlertTriangle className="w-5 h-5 sm:w-6 sm:h-6 text-[var(--color-error-text)]" />
              </div>
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-bold text-[var(--color-ink)] leading-tight">
                System Alert
              </h3>
              <div className="flex items-center gap-1.5 mt-0.5">
                <div className="w-1.5 h-1.5 bg-[var(--color-error)] rounded-full animate-pulse" />
                <p className="text-[11px] sm:text-xs text-[var(--color-error-text)] font-semibold tracking-wide">Error Detected</p>
              </div>
            </div>
          </div>

          <button
            onClick={() => setOpen(false)}
            className="w-8 h-8 rounded-full flex items-center justify-center text-[var(--color-muted)] hover:text-[var(--color-ink)] hover:bg-[var(--color-border-subtle)]/40 transition-colors cursor-pointer"
            aria-label="Close"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content Area */}
        <div className="p-4 sm:p-6 overflow-y-auto flex-1 space-y-3">
          <div className="flex items-center gap-2 text-sm sm:text-base font-bold text-[var(--color-ink)]">
            <Zap className="w-4 h-4 text-[var(--color-warning)] animate-pulse shrink-0" />
            <span>Something went wrong</span>
          </div>

          <div className="bg-[var(--color-error-bg)]/80 border border-[var(--color-error-text)]/20 rounded-xl p-3.5 sm:p-4">
            <p className="text-[var(--color-error-text)] text-xs sm:text-sm font-mono leading-relaxed break-words">
              {getErrorMessage()}
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="px-4 sm:px-6 pb-4 pt-2 shrink-0 border-t border-[var(--color-border-subtle)]/30 flex gap-2.5 justify-end">
          <button
            type="button"
            onClick={handleRetry}
            disabled={isAnimating}
            className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-bold text-[var(--color-error-text)] bg-[var(--color-error-bg)] border border-[var(--color-error-text)]/30 rounded-xl hover:opacity-90 active:scale-95 transition-all shadow-sm disabled:opacity-50 cursor-pointer"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isAnimating ? 'animate-spin' : ''}`} />
            <span>{isAnimating ? 'Retrying...' : 'Try Again'}</span>
          </button>
          
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="flex-1 sm:flex-initial px-4 py-2.5 text-xs sm:text-sm font-semibold text-[var(--color-ink)] bg-[var(--color-abyss)] border border-[var(--color-border-subtle)] rounded-xl hover:bg-[var(--color-border-subtle)]/40 active:scale-95 transition-all cursor-pointer"
          >
            Dismiss
          </button>
        </div>
      </div>
    </div>
  );
}
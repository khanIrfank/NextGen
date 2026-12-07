// // // import { useState } from "react";
// // // import {
// // //   Dialog,
// // //   DialogBackdrop,
// // //   DialogPanel,
// // //   DialogTitle,
// // // } from "@headlessui/react";
// // // import { Check, X } from "lucide-react";

// // // export default function SuccessAlert({ message }) {
// // //   const [open, setOpen] = useState(true);

// // //   // Close & Reload function
// // //   const handleCloseAndReload = () => {
// // //     setOpen(false);
// // //     setTimeout(() => {
// // //       window.location.reload();
// // //     }, 100); 
// // //   };

// // //   return (
// // //     <Dialog
// // //       open={open}
// // //       onClose={() => {}} 
// // //       className="relative z-10"
// // //     >
// // //       <DialogBackdrop
// // //         transition
// // //         className="fixed inset-0 bg-[var(--color-abyss)] bg-opacity-75 transition-opacity data-[closed]:opacity-0 data-[enter]:duration-300 data-[leave]:duration-200 data-[enter]:ease-out data-[leave]:ease-in"
// // //       />

// // //       <div className="fixed inset-0 z-10 w-screen overflow-y-auto">
// // //         <div className="flex lg:min-h-full mt-48 lg:mt-0 items-end justify-center p-4 text-center sm:items-center sm:p-0">
// // //           <DialogPanel
// // //             transition
// // //             className="relative transform overflow-hidden rounded-lg bg-[var(--color-navy)] text-[var(--color-ink)] shadow-xl transition-all data-[closed]:translate-y-4 data-[closed]:opacity-0 data-[enter]:duration-300 data-[leave]:duration-200 data-[enter]:ease-out data-[leave]:ease-in sm:my-8 sm:w-full sm:max-w-md data-[closed]:sm:translate-y-0 data-[closed]:sm:scale-95"
// // //           >
// // //             {/* Header */}
// // //             <div className="flex items-center justify-between p-4 border-b border-[var(--color-navy-light)]">
// // //               <div className="flex items-center gap-3">
// // //                 <Check className="w-6 h-6 text-[var(--color-success)]" />
// // //                 <DialogTitle
// // //                   as="h3"
// // //                   className="text-lg font-semibold text-[var(--color-ink)]"
// // //                 >
// // //                   Successful
// // //                 </DialogTitle>
// // //               </div>
// // //               <button
// // //                 onClick={handleCloseAndReload} // X button se bhi reload
// // //                 className="p-1 text-[var(--color-muted)] hover:text-[var(--color-ink)] hover:bg-[var(--color-navy)] rounded-full transition-colors"
// // //               >
// // //                 <X className="w-5 h-5" />
// // //               </button>
// // //             </div>

// // //             {/* Content */}
// // //             <div className="p-6">
// // //               <p className="text-lg text-[var(--color-muted)]">{message}</p>
// // //             </div>

// // //             {/* Footer */}
// // //             <div className="flex justify-end p-4 border-t border-[var(--color-navy-light)] bg-[var(--color-navy)]">
// // //               <button
// // //                 type="button"
// // //                 onClick={handleCloseAndReload}
// // //                 className="px-4 py-2 text-sm font-medium text-[var(--color-ink)] bg-[var(--color-success-text)] border border-transparent rounded-md hover:bg-[var(--color-success-text)] focus:outline-none focus:ring-2 focus:ring-[var(--color-success)] transition-colors"
// // //               >
// // //                 Go back
// // //               </button>
// // //             </div>
// // //           </DialogPanel>
// // //         </div>
// // //       </div>
// // //     </Dialog>
// // //   );
// // // }


// // // import { useState, useEffect } from "react";
// // // import { Check, X, Sparkles } from "lucide-react";

// // // export default function SuccessAlert({ message }) {
// // //   const [open, setOpen] = useState(true);
// // //   const [isAnimating, setIsAnimating] = useState(false);
// // //   const [timeLeft, setTimeLeft] = useState(5);

// // //   useEffect(() => {
// // //     setTimeout(() => setIsAnimating(true), 100);
// // //   }, []);

// // //   useEffect(() => {
// // //     if (timeLeft > 0) {
// // //       const timer = setTimeout(() => {
// // //         setTimeLeft(timeLeft - 1);
// // //       }, 1000);
// // //       return () => clearTimeout(timer);
// // //     } else {
// // //       handleCloseAndReload();
// // //     }
// // //   }, [timeLeft]);

// // //   const handleCloseAndReload = () => {
// // //     setIsAnimating(false);
// // //     setTimeout(() => {
// // //       setOpen(false);
// // //       setTimeout(() => {
// // //         window.location.reload();
// // //       }, 500); // 0.5 sec wait after close
// // //     }, 300); // animation close delay
// // //   };

// // //   if (!open) return null;

// // //   return (
// // //     <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
// // //       <div
// // //         className={`absolute inset-0 bg-gradient-to-br from-black/60 via-gray-900/40 to-black/60 backdrop-blur-sm transition-all duration-500 ${isAnimating ? 'opacity-100' : 'opacity-0'
// // //           }`}
// // //         onClick={handleCloseAndReload}
// // //       />
// // //       <div
// // //         className={`relative bg-gradient-to-br from-gray-900 to-black shadow-2xl rounded w-full max-w-sm overflow-hidden transform transition-all duration-500 ease-out border border-[var(--color-navy-light)] ${isAnimating ? 'scale-100 opacity-100 translate-y-0' : 'scale-75 opacity-0 translate-y-8'
// // //           }`}
// // //       >
// // //         <div className="absolute inset-0 opacity-5">
// // //           <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-emerald-400 to-cyan-400" />
// // //           <div className="absolute -top-4 -right-4 w-24 h-24 bg-[var(--color-success)] rounded-full blur-3xl animate-pulse" />
// // //           <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-[var(--color-accent)] rounded-full blur-3xl animate-pulse delay-1000" />
// // //         </div>

// // //         <button
// // //           onClick={handleCloseAndReload}
// // //           className="absolute top-4 right-4 p-2 text-[var(--color-muted)] hover:text-[var(--color-ink)] hover:bg-[var(--color-navy)] rounded-full transition-all duration-200 hover:scale-110 z-10"
// // //         >
// // //           <X className="w-5 h-5" />
// // //         </button>

// // //         <div className="absolute top-4 left-4 bg-[var(--color-success)] text-[var(--color-success-bg)] px-3 py-1 rounded-full text-sm font-semibold border border-[var(--color-success)]">
// // //           Auto-close in {timeLeft}s
// // //         </div>

// // //         <div className="flex flex-col items-center pt-16 pb-6">
// // //           <div className="relative">
// // //             <div className="w-24 h-24 bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-full flex items-center justify-center shadow-lg">
// // //               <div className="absolute inset-2 bg-gradient-to-br from-emerald-300 to-emerald-500 rounded-full animate-pulse" />
// // //               <Check className="w-12 h-12 text-[var(--color-ink)] relative z-10 animate-bounce" />
// // //             </div>
// // //             <Sparkles className="absolute -top-2 -right-2 w-6 h-6 text-[var(--color-warning)] animate-spin" />
// // //             <Sparkles className="absolute -bottom-1 -left-2 w-4 h-4 text-[var(--color-success)] animate-pulse delay-500" />
// // //           </div>
// // //           <h2 className="text-2xl font-bold text-[var(--color-ink)] mt-6 mb-2 text-center">
// // //             Success!
// // //           </h2>
// // //           <div className="w-16 h-1 bg-gradient-to-r from-emerald-400 to-cyan-400 rounded-full" />
// // //         </div>
// // //         <div className="px-8 pb-8">
// // //           <p className="text-[var(--color-muted)] text-center leading-relaxed text-lg">
// // //             {message}
// // //           </p>
// // //         </div>
// // //         <div className="px-8 pb-8 relative z-20">
// // //           <button
// // //             onClick={handleCloseAndReload}
// // //             className="w-full py-4 bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-[var(--color-ink)] font-semibold rounded-2xl transition-all duration-300 transform hover:scale-105 hover:shadow-lg active:scale-95 focus:outline-none focus:ring-4 focus:ring-[var(--color-success-bg)]"
// // //           >
// // //             <span className="flex items-center justify-center gap-2">
// // //               Continue
// // //             </span>
// // //           </button>
// // //         </div>
// // //         <div className="h-1 bg-gradient-to-r from-emerald-400 via-cyan-400 to-emerald-400" />
// // //       </div>
// // //     </div>
// // //   );
// // // }


// // import { useState, useEffect } from "react";
// // import { Check, X, Zap } from "lucide-react";

// // export default function SuccessAlert({ message }) {
// //   const [open, setOpen] = useState(true);
// //   const [isAnimating, setIsAnimating] = useState(false);
// //   const [isClosing, setIsClosing] = useState(false);
// //   const [timeLeft, setTimeLeft] = useState(5);

// //   useEffect(() => {
// //     setTimeout(() => setIsAnimating(true), 80);
// //   }, []);

// //   useEffect(() => {
// //     if (timeLeft > 0) {
// //       const t = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
// //       return () => clearTimeout(t);
// //     } else {
// //       handleCloseAndReload();
// //     }
// //   }, [timeLeft]);

// //   const handleCloseAndReload = () => {
// //     setIsClosing(true);
// //     setIsAnimating(false);
// //     setTimeout(() => {
// //       setOpen(false);
// //       setTimeout(() => window.location.reload(), 500);
// //     }, 300);
// //   };

// //   if (!open) return null;

// //   return (
// //     <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
// //       {/* Backdrop */}
// //       <div
// //         className={`absolute inset-0 bg-[var(--color-ink)]/60 backdrop-blur-md transition-opacity duration-300 ${isAnimating ? "opacity-100" : "opacity-0"
// //           }`}
// //         onClick={handleCloseAndReload}
// //       />

// //       {/* Panel */}
// //       <div
// //         className={`relative w-full max-w-sm rounded-3xl overflow-hidden bg-[var(--color-navy)] border border-[var(--color-navy-light)] shadow-2xl transition-all duration-300 ${isClosing ? "scale-95 opacity-0" : "scale-100 opacity-100"
// //           }`}
// //       >
// //         {/* Top bar */}
// //         <div className="h-1 bg-[var(--color-primary)]" />

// //         {/* Timer badge */}
// //         <div className="absolute top-4 left-4 z-10">
// //           <div className="flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest bg-[var(--color-success-bg)] border border-[var(--color-success-text)]/20 text-[var(--color-success-text)]">
// //             <span className="w-1.5 h-1.5 rounded-full inline-block bg-[var(--color-success)] animate-pulse" />
// //             Auto-close {timeLeft}s
// //           </div>
// //         </div>

// //         {/* Close btn */}
// //         <button
// //           onClick={handleCloseAndReload}
// //           className="absolute top-4 right-4 z-10 w-8 h-8 rounded-full flex items-center justify-center text-[var(--color-muted)] hover:text-[var(--color-ink)] hover:bg-[var(--color-primary-light)] transition-colors"
// //         >
// //           <X className="w-4 h-4" />
// //         </button>

// //         {/* Content */}
// //         <div className="flex flex-col items-center pt-16 pb-6 px-6">
// //           {/* Check icon */}
// //           <div className="relative flex items-center justify-center mb-6 w-20 h-20">
// //             <div className="w-full h-full rounded-full flex items-center justify-center bg-[var(--color-success-bg)] border-2 border-[var(--color-success-text)]/30 shadow-lg">
// //               <Check className="w-10 h-10 text-[var(--color-success-text)]" strokeWidth={2.5} />
// //             </div>
// //           </div>

// //           {/* Title */}
// //           <h2 className="text-2xl font-bold mb-2 text-center text-[var(--color-ink)] font-heading">
// //             Operation <span className="text-[var(--color-primary-dark)]">Successful!</span>
// //           </h2>

// //           {/* Divider */}
// //           <div className="w-14 h-0.5 rounded-full mb-4 bg-[var(--color-primary)]" />

// //           {/* Message */}
// //           <p className="text-sm text-center leading-relaxed mb-8 text-[var(--color-muted)]">
// //             {message}
// //           </p>

// //           {/* Continue button */}
// //           <button
// //             onClick={handleCloseAndReload}
// //             className="w-full py-3.5 rounded-xl font-bold flex items-center justify-center gap-2 bg-[var(--color-primary)] text-[var(--color-ink)] hover:bg-[var(--color-primary-dark)] transition-all shadow-md active:scale-95"
// //           >
// //             <Zap className="w-4 h-4" />
// //             Continue
// //           </button>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // }




// import { useState, useEffect } from "react";
// import { Check, X, Zap } from "lucide-react";

// export default function SuccessAlert({ message }) {
//   const [open, setOpen] = useState(true);
//   const [isAnimating, setIsAnimating] = useState(false);
//   const [isClosing, setIsClosing] = useState(false);
//   const [timeLeft, setTimeLeft] = useState(5);

//   useEffect(() => {
//     const t = setTimeout(() => setIsAnimating(true), 80);
//     return () => clearTimeout(t);
//   }, []);

//   useEffect(() => {
//     if (timeLeft > 0) {
//       const t = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
//       return () => clearTimeout(t);
//     } else {
//       handleCloseAndReload();
//     }
//   }, [timeLeft]);

//   const handleCloseAndReload = () => {
//     setIsClosing(true);
//     setIsAnimating(false);
//     setTimeout(() => {
//       setOpen(false);
//       setTimeout(() => window.location.reload(), 300);
//     }, 250);
//   };

//   if (!open) return null;

//   return (
//     <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 max-h-screen overflow-hidden">
//       {/* Backdrop */}
//       <div
//         className={`absolute inset-0 bg-black/60 backdrop-blur-md transition-opacity duration-300 ${
//           isAnimating ? "opacity-100" : "opacity-0"
//         }`}
//         onClick={handleCloseAndReload}
//       />

//       {/* Panel */}
//       <div
//         className={`relative w-full max-w-xs sm:max-w-sm max-h-[90vh] flex flex-col rounded-2xl sm:rounded-3xl overflow-hidden bg-[var(--color-surface)] border border-[var(--color-border-subtle)] shadow-2xl transition-all duration-300 transform ${
//           isClosing
//             ? "scale-95 opacity-0"
//             : isAnimating
//             ? "scale-100 opacity-100 translate-y-0"
//             : "scale-90 opacity-0 translate-y-4"
//         }`}
//       >
//         {/* Top accent bar */}
//         <div className="h-1 bg-gradient-to-r from-[var(--color-success)] via-[var(--color-primary)] to-[var(--color-accent)] shrink-0" />

//         {/* Header bar with timer and close */}
//         <div className="flex items-center justify-between px-4 pt-3.5 pb-2 shrink-0">
//           <div className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[var(--color-success-bg)] border border-[var(--color-success-text)]/20 text-[var(--color-success-text)]">
//             <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-success)] animate-pulse" />
//             Auto-close in {timeLeft}s
//           </div>
//           <button
//             onClick={handleCloseAndReload}
//             className="w-7 h-7 rounded-full flex items-center justify-center text-[var(--color-muted)] hover:text-[var(--color-ink)] hover:bg-[var(--color-border-subtle)]/40 transition-colors cursor-pointer"
//             aria-label="Close"
//           >
//             <X className="w-4 h-4" />
//           </button>
//         </div>

//         {/* Content */}
//         <div className="flex flex-col items-center px-4 sm:px-6 pt-2 pb-4 text-center overflow-y-auto">
//           {/* Check Icon Badge */}
//           <div className="relative flex items-center justify-center mb-3 w-14 h-14 sm:w-16 sm:h-16 shrink-0">
//             <div className="w-full h-full rounded-full flex items-center justify-center bg-[var(--color-success-bg)] border-2 border-[var(--color-success-text)]/30 shadow-md">
//               <Check className="w-7 h-7 sm:w-8 sm:h-8 text-[var(--color-success-text)]" strokeWidth={2.5} />
//             </div>
//           </div>

//           {/* Title */}
//           <h2 className="text-lg sm:text-xl font-bold mb-1 text-[var(--color-ink)] font-heading">
//             Operation <span className="text-[var(--color-primary)]">Successful!</span>
//           </h2>

//           {/* Line separator */}
//           <div className="w-10 h-0.5 rounded-full mb-2 bg-[var(--color-primary)] opacity-75 shrink-0" />

//           {/* Message */}
//           <p className="text-xs sm:text-sm leading-relaxed mb-4 text-[var(--color-muted)] max-w-xs">
//             {message}
//           </p>

//           {/* Button */}
//           <button
//             onClick={handleCloseAndReload}
//             className="w-full py-2.5 sm:py-3 rounded-xl font-bold text-xs sm:text-sm flex items-center justify-center gap-2 bg-[var(--color-primary)] text-[var(--color-ink)] hover:opacity-90 active:scale-95 transition-all shadow-md cursor-pointer"
//           >
//             <Zap className="w-4 h-4" />
//             Continue
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }



import { useState, useEffect } from "react";
import { Check, X, Zap, Folder } from "lucide-react";

export default function SuccessAlert({ message }) {
  const [open, setOpen] = useState(true);
  const [isAnimating, setIsAnimating] = useState(false);
  const [isClosing, setIsClosing] = useState(false);
  const [timeLeft, setTimeLeft] = useState(5);

  useEffect(() => {
    const t = setTimeout(() => setIsAnimating(true), 80);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (timeLeft > 0) {
      const t = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(t);
    } else {
      handleCloseAndReload();
    }
  }, [timeLeft]);

  const handleCloseAndReload = () => {
    setIsClosing(true);
    setIsAnimating(false);
    setTimeout(() => {
      setOpen(false);
      setTimeout(() => window.location.reload(), 300);
    }, 250);
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 max-h-screen overflow-hidden">
      {/* Backdrop */}
      <div
        className={`absolute inset-0 bg-black/60 backdrop-blur-md transition-opacity duration-300 ${
          isAnimating ? "opacity-100" : "opacity-0"
        }`}
        onClick={handleCloseAndReload}
      />

      {/* Panel */}
      <div
        className={`relative w-full max-w-sm sm:max-w-md max-h-[90vh] flex flex-col overflow-visible bg-[var(--color-surface)] border-2 border-[var(--color-primary)]/50 shadow-2xl transition-all duration-300 transform text-[var(--color-ink)] rounded-r-xl rounded-bl-xl ${
          isClosing
            ? "scale-95 opacity-0"
            : isAnimating
            ? "scale-100 opacity-100 translate-y-0"
            : "scale-90 opacity-0 translate-y-4"
        }`}
      >
        {/* Folder Tab Header */}
        <div className="absolute -top-7 left-0 flex items-center">
          <div className="bg-[var(--color-surface)] border-t-2 border-l-2 border-r-2 border-[var(--color-primary)]/50 px-4 py-1.5 rounded-t-lg font-mono text-xs uppercase tracking-wider text-[var(--color-primary)] flex items-center gap-1.5 shadow-sm font-bold">
            <Folder className="w-3.5 h-3.5 text-[var(--color-primary)]" />
            Doc_Success_042.log
          </div>
        </div>

        {/* Top accent bar inside folder */}
        <div className="h-1 bg-gradient-to-r from-[var(--color-success)] via-[var(--color-primary)] to-[var(--color-accent)] shrink-0" />

        {/* Header bar with timer and close */}
        <div className="flex items-center justify-between px-6 pt-3.5 pb-2 shrink-0 bg-[var(--color-surface)]">
          <div className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[var(--color-success-bg)] border border-[var(--color-success-text)]/20 text-[var(--color-success-text)] font-mono">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-success)] animate-pulse" />
            Auto-close in {timeLeft}s
          </div>
          <button
            onClick={handleCloseAndReload}
            className="w-7 h-7 rounded-full flex items-center justify-center text-[var(--color-muted)] hover:text-[var(--color-ink)] hover:bg-[var(--color-border-subtle)]/40 transition-colors cursor-pointer"
            aria-label="Close"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 sm:p-8 text-center overflow-y-auto flex flex-col items-center relative bg-gradient-to-b from-[var(--color-surface)] via-[var(--color-surface)] to-[var(--color-surface-muted)]">
          
          {/* Paper texture lines decoration */}
          <div className="absolute inset-x-6 top-12 bottom-12 pointer-events-none opacity-5 flex flex-col justify-between">
            <div className="border-b border-[var(--color-ink)] w-full" />
            <div className="border-b border-[var(--color-ink)] w-full" />
            <div className="border-b border-[var(--color-ink)] w-full" />
            <div className="border-b border-[var(--color-ink)] w-full" />
          </div>

          {/* Check Icon Badge */}
          <div className="relative flex items-center justify-center mb-4 w-16 h-16 shrink-0 z-10">
            <div className="w-full h-full rounded-lg flex items-center justify-center bg-[var(--color-success-bg)] border-2 border-dashed border-[var(--color-success-text)]/60 shadow-inner rotate-3 transform hover:rotate-0 transition-transform">
              <Check className="w-8 h-8 text-[var(--color-success-text)]" strokeWidth={3} />
            </div>
          </div>

          {/* Title */}
          <h2 className="text-lg sm:text-xl font-black mb-1 tracking-wider text-[var(--color-ink)] uppercase font-mono z-10 font-heading">
            Operation <span className="text-[var(--color-primary)]">Successful!</span>
          </h2>

          {/* Line separator */}
          <div className="w-16 h-0.5 rounded-full mb-3 bg-gradient-to-r from-transparent via-[var(--color-primary)] to-transparent opacity-80 shrink-0 z-10" />

          {/* Message */}
          <p className="text-xs sm:text-sm leading-relaxed mb-6 text-[var(--color-muted)] max-w-xs font-medium z-10">
            {message}
          </p>

          {/* Button */}
          <button
            onClick={handleCloseAndReload}
            className="w-full py-3 sm:py-3.5 rounded-lg font-bold text-xs sm:text-sm flex items-center justify-center gap-2 bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-accent)] text-white hover:opacity-90 active:scale-95 transition-all shadow-lg shadow-[var(--color-primary)]/20 cursor-pointer uppercase tracking-wider z-10 font-mono border border-white/10"
          >
            <Zap className="w-4 h-4" />
            Continue
          </button>
        </div>

        {/* Bottom subtle accent line */}
        <div className="h-1.5 bg-gradient-to-r from-transparent via-[var(--color-primary)]/30 to-transparent shrink-0" />
      </div>
    </div>
  );
}
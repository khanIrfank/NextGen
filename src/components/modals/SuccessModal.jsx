import {
  Dialog,
  DialogBackdrop,
  DialogPanel,
  DialogTitle,
} from "@headlessui/react";
import { useDispatch } from "react-redux";
import { Check, Zap, Folder } from "lucide-react";

export default function SuccessModal({ open, setOpen, message, reset }) {
  const dispatch = useDispatch();

  const handleClose = () => {
    setOpen(false);
    if (reset) dispatch(reset());
    window.location.reload();
  };

  return (
    <Dialog open={open} onClose={setOpen} className="relative z-50">
      {/* Backdrop */}
      <DialogBackdrop
        transition
        className="fixed inset-0 bg-black/75 backdrop-blur-md transition-opacity data-[closed]:opacity-0 data-[enter]:duration-300 data-[leave]:duration-200 data-[enter]:ease-out data-[leave]:ease-in"
      />

      <div className="fixed inset-0 z-10 overflow-hidden flex items-center justify-center p-3 sm:p-4 max-h-screen">
        <DialogPanel
          transition
          className="relative w-full max-w-sm sm:max-w-md max-h-[90vh] flex flex-col overflow-visible bg-gradient-to-b from-[#130630] via-[#0b041c] to-[#06020e] border border-[#00f2fe]/40 shadow-[0_25px_70px_rgba(0,0,0,0.95)] transition-all data-[closed]:scale-95 data-[closed]:opacity-0 text-white rounded-r-2xl rounded-bl-2xl"
        >
          {/* Folder Tab Header */}
          <div className="absolute -top-7 left-0 flex items-center">
            <div className="bg-[#130630] border-t border-l border-r border-[#00f2fe]/40 px-4 py-1.5 rounded-t-xl font-mono text-xs uppercase tracking-wider text-[#00f2fe] flex items-center gap-1.5 shadow-sm font-bold">
              <Folder className="w-3.5 h-3.5 text-[#00f2fe]" />
              Doc_Success_042.log
            </div>
          </div>

          {/* Top accent bar inside folder */}
          <div className="h-[2.5px] bg-gradient-to-r from-emerald-400 via-[#00f2fe] to-[#eaff00] shrink-0" />

          {/* Modal Content */}
          <div className="p-6 sm:p-8 text-center overflow-y-auto flex flex-col items-center relative">
            {/* Check Circle Stamp */}
            <div className="relative flex items-center justify-center mb-4 w-16 h-16 shrink-0 z-10">
              <div className="w-full h-full rounded-2xl flex items-center justify-center bg-emerald-500/15 border border-emerald-400/40 shadow-[0_0_25px_rgba(52,211,153,0.3)]">
                <Check className="w-8 h-8 text-emerald-400" strokeWidth={3} />
              </div>
            </div>

            {/* Title */}
            <DialogTitle
              as="h3"
              className="text-lg sm:text-xl font-black mb-1 tracking-wider text-white uppercase font-mono z-10"
            >
              Archive <span className="text-[#00f2fe]">Verified!</span>
            </DialogTitle>

            {/* Line separator */}
            <div className="w-16 h-0.5 rounded-full mb-3 bg-gradient-to-r from-transparent via-[#00f2fe] to-transparent opacity-80 shrink-0 z-10" />

            {/* Message */}
            <p className="text-xs sm:text-sm leading-relaxed mb-6 text-zinc-300 max-w-xs font-medium z-10">
              {message}
            </p>

            {/* Close button */}
            <button
              type="button"
              onClick={handleClose}
              className="w-full py-3 sm:py-3.5 rounded-2xl font-black text-xs sm:text-sm flex items-center justify-center gap-2 bg-gradient-to-r from-purple-600 via-[#00f2fe] to-[#eaff00] text-slate-950 hover:brightness-110 active:scale-95 transition-all shadow-[0_0_25px_rgba(0,242,254,0.4)] cursor-pointer uppercase tracking-wider z-10 font-mono"
            >
              <Zap className="w-4 h-4" />
              Close & File Away
            </button>
          </div>
        </DialogPanel>
      </div>
    </Dialog>
  );
}


// import {
//   Dialog,
//   DialogBackdrop,
//   DialogPanel,
//   DialogTitle,
// } from "@headlessui/react";
// import { useDispatch } from "react-redux";
// import { Check, Zap } from "lucide-react";

// export default function SuccessModal({ open, setOpen, message, reset }) {
//   const dispatch = useDispatch();

//   const handleClose = () => {
//     setOpen(false);
//     if (reset) dispatch(reset());
//     window.location.reload();
//   };

//   return (
//     <Dialog open={open} onClose={setOpen} className="relative z-50">
//       {/* Backdrop */}
//       <DialogBackdrop
//         transition
//         className="fixed inset-0 bg-black/60 backdrop-blur-md transition-opacity data-[closed]:opacity-0 data-[enter]:duration-300 data-[leave]:duration-200 data-[enter]:ease-out data-[leave]:ease-in"
//       />

//       <div className="fixed inset-0 z-10 overflow-hidden flex items-center justify-center p-3 sm:p-4 max-h-screen">
//         <DialogPanel
//           transition
//           className="relative w-full max-w-xs sm:max-w-sm max-h-[90vh] flex flex-col rounded-2xl sm:rounded-3xl overflow-hidden bg-[var(--color-surface)] border border-[var(--color-border-subtle)] shadow-2xl transition-all data-[closed]:scale-95 data-[closed]:opacity-0 text-[var(--color-ink)]"
//         >
//           {/* Top gradient line */}
//           <div className="h-1 bg-gradient-to-r from-[var(--color-success)] via-[var(--color-primary)] to-[var(--color-accent)] shrink-0" />

//           <div className="p-4 sm:p-6 text-center overflow-y-auto flex flex-col items-center">
//             {/* Check Circle */}
//             <div className="relative flex items-center justify-center mb-3 w-16 h-16 shrink-0">
//               <div className="w-full h-full rounded-full flex items-center justify-center bg-[var(--color-success-bg)] border-2 border-[var(--color-success-text)]/30 shadow-md">
//                 <Check className="w-8 h-8 text-[var(--color-success-text)]" strokeWidth={2.5} />
//               </div>
//             </div>

//             {/* Title */}
//             <DialogTitle
//               as="h3"
//               className="text-lg sm:text-xl font-bold mb-1 text-[var(--color-ink)]"
//             >
//               Operation <span className="text-[var(--color-primary)]">Successful!</span>
//             </DialogTitle>

//             {/* Line separator */}
//             <div className="w-10 h-0.5 rounded-full mb-3 bg-[var(--color-primary)] opacity-75 shrink-0" />

//             {/* Message */}
//             <p className="text-xs sm:text-sm leading-relaxed mb-5 text-[var(--color-muted)] max-w-xs">
//               {message}
//             </p>

//             {/* Close button */}
//             <button
//               type="button"
//               onClick={handleClose}
//               className="w-full py-2.5 sm:py-3 rounded-xl font-bold text-xs sm:text-sm flex items-center justify-center gap-2 bg-[var(--color-primary)] text-[var(--color-ink)] hover:opacity-90 active:scale-95 transition-all shadow-md cursor-pointer"
//             >
//               <Zap className="w-4 h-4" />
//               Close
//             </button>
//           </div>

//           {/* Bottom subtle accent line */}
//           <div className="h-[1px] bg-gradient-to-r from-transparent via-[var(--color-primary)]/20 to-transparent shrink-0" />
//         </DialogPanel>
//       </div>
//     </Dialog>
//   );
// }


// // import {
// //   Dialog,
// //   DialogBackdrop,
// //   DialogPanel,
// //   DialogTitle,
// // } from "@headlessui/react";
// // import { useDispatch } from "react-redux";
// // import { Check, Zap } from "lucide-react";

// // const Z = {
// //   gold: "var(--color-primary)",
// //   goldGlow: "var(--color-primary-light)",
// //   goldBorder: "var(--color-border-subtle)",
// //   navy: "var(--color-bg)",
// //   teal: "var(--color-success)",
// //   tealGlow: "var(--color-success-bg)",
// //   tealBorder: "var(--color-success)",
// //   surface: "var(--color-surface)",
// //   surface2: "var(--color-bg)",
// //   line: "var(--color-border-subtle)",
// //   muted: "var(--color-muted)",
// // };

// // const GlobalStyle = () => (
// //   <style>{`
// //     @import url('https://fonts.googleapis.com/css2?family=Rajdhani:wght@600;700&family=Exo+2:wght@400;500;600&display=swap');
// //     .mw-success * { box-sizing: border-box; font-family: 'Exo 2', sans-serif; }

// //     .mw-success-panel {
// //       animation: successIn 0.3s ease both;
// //     }
// //     @keyframes successIn {
// //       from { opacity: 0; transform: scale(0.93) translateY(12px); }
// //       to   { opacity: 1; transform: scale(1)    translateY(0);    }
// //     }

// //     .mw-check-ring {
// //       animation: ringPop 0.5s cubic-bezier(0.34,1.56,0.64,1) 0.15s both;
// //     }
// //     @keyframes ringPop {
// //       from { transform: scale(0.4); opacity: 0; }
// //       to   { transform: scale(1);   opacity: 1; }
// //     }

// //     .mw-check-icon {
// //       animation: checkDraw 0.35s ease 0.35s both;
// //     }
// //     @keyframes checkDraw {
// //       from { opacity: 0; transform: scale(0.5) rotate(-15deg); }
// //       to   { opacity: 1; transform: scale(1)   rotate(0deg);   }
// //     }

// //     .mw-close-btn {
// //       position: relative; overflow: hidden;
// //       transition: all 0.25s ease;
// //       font-family: 'Rajdhani', sans-serif;
// //       letter-spacing: 0.06em;
// //     }
// //     .mw-close-btn::after {
// //       content: '';
// //       position: absolute; inset: 0;
// //       background: linear-gradient(90deg, transparent, rgba(255,255,255,0.15), transparent);
// //       transform: translateX(-100%);
// //       transition: transform 0.5s ease;
// //     }
// //     .mw-close-btn:hover::after { transform: translateX(100%); }
// //     .mw-close-btn:hover { box-shadow: 0 0 24px ${Z.goldGlow}; }
// //     .mw-close-btn:active { transform: scale(0.97); }

// //     /* Ripple circles behind check */
// //     .mw-ripple {
// //       position: absolute; border-radius: 50%;
// //       animation: ripple 2s ease-out infinite;
// //     }
// //     .mw-ripple:nth-child(2) { animation-delay: 0.6s; }
// //     @keyframes ripple {
// //       0%   { transform: scale(1);   opacity: 0.35; }
// //       100% { transform: scale(2.2); opacity: 0;    }
// //     }
// //   `}</style>
// // );

// // export default function SuccessModal({ open, setOpen, message, reset }) {
// //   const dispatch = useDispatch();

// //   const handleClose = () => {
// //     setOpen(false);
// //     dispatch(reset());
// //     window.location.reload();
// //   };

// //   return (
// //     <Dialog open={open} onClose={setOpen} className="relative z-50">
// //       <GlobalStyle />

// //       {/* Backdrop */}
// //       <DialogBackdrop
// //         transition
// //         className="fixed inset-0 bg-[var(--color-abyss)] backdrop-blur-sm transition-opacity data-[closed]:opacity-0 data-[enter]:duration-300 data-[leave]:duration-200 data-[enter]:ease-out data-[leave]:ease-in"
// //       />

// //       <div className="fixed inset-0 z-10 overflow-y-auto flex items-center justify-center p-4">
// //         <DialogPanel
// //           transition
// //           className="mw-success mw-success-panel w-full max-w-sm rounded-[2rem] border border-[var(--color-primary)]/25 overflow-hidden bg-[var(--color-surface)] shadow-2xl transition-all data-[closed]:translate-y-4 data-[closed]:opacity-0 data-[enter]:duration-300 data-[leave]:duration-200 data-[enter]:ease-out data-[leave]:ease-in data-[closed]:sm:translate-y-0 data-[closed]:sm:scale-95 text-[var(--color-ink)]"
// //           style={{
// //             boxShadow: `0 0 60px ${Z.tealGlow}, 0 30px 60px rgba(0,0,0,0.6)`,
// //           }}
// //         >
// //           {/* Top gradient bar */}
// //           <div className="h-[2px]" style={{ background: `linear-gradient(90deg, ${Z.teal}, ${Z.gold})` }} />

// //           <div className="px-6 pt-8 pb-6 text-center">

// //             {/* Check circle with ripples */}
// //             <div className="relative flex items-center justify-center mx-auto mb-6" style={{ width: 80, height: 80 }}>
// //               {/* Ripple rings */}
// //               <div className="mw-ripple absolute inset-0" style={{ border: `1.5px solid ${Z.teal}` }} />
// //               <div className="mw-ripple absolute inset-0" style={{ border: `1.5px solid ${Z.teal}` }} />

// //               {/* Main circle */}
// //               <div
// //                 className="mw-check-ring relative z-10 w-20 h-20 rounded-full flex items-center justify-center"
// //                 style={{ background: Z.tealGlow, border: `2px solid ${Z.tealBorder}` }}
// //               >
// //                 <Check className="mw-check-icon w-9 h-9" style={{ color: Z.teal }} strokeWidth={2.5} />
// //               </div>
// //             </div>

// //             {/* Title */}
// //             <DialogTitle
// //               as="h3"
// //               className="text-2xl font-black mb-2"
// //               style={{ fontFamily: "'Rajdhani', sans-serif", color: "var(--color-ink)", letterSpacing: "0.03em" }}
// //             >
// //               Operation{" "}
// //               <span style={{ color: Z.gold }}>Successful!</span>
// //             </DialogTitle>

// //             {/* Message */}
// //             <p className="text-sm leading-relaxed mb-8" style={{ color: Z.muted }}>
// //               {message}
// //             </p>

// //             {/* Close button */}
// //             <button
// //               type="button"
// //               onClick={handleClose}
// //               className="mw-close-btn w-full py-3.5 rounded-xl font-bold flex items-center justify-center gap-2 cursor-pointer"
// //               style={{ background: Z.gold, color: Z.navy, fontSize: "14px" }}
// //             >
// //               <Zap className="w-4 h-4" />
// //               Close
// //             </button>
// //           </div>

// //           {/* Bottom teal accent line */}
// //           <div className="h-[1px]" style={{ background: `linear-gradient(90deg, transparent, ${Z.teal}40, transparent)` }} />
// //         </DialogPanel>
// //       </div>
// //     </Dialog>
// //   );
// // }

import { Dialog, DialogBackdrop, DialogPanel, DialogTitle } from '@headlessui/react';
import { useDispatch } from 'react-redux';
import { TriangleAlert, X, ShieldAlert } from 'lucide-react';

export default function ErrorModal({ open, setOpen, error, reset }) {
  const dispatch = useDispatch();
  const handleClose = () => {
    setOpen(false);
    if (reset) dispatch(reset());
  };

  return (
    <Dialog open={open} onClose={handleClose} className="relative z-50">
      <DialogBackdrop
        transition
        className="fixed inset-0 bg-black/75 backdrop-blur-md transition-opacity data-[closed]:opacity-0 data-[enter]:duration-300 data-[leave]:duration-200 data-[enter]:ease-out data-[leave]:ease-in"
      />

      <div className="fixed inset-0 z-10 w-screen max-h-screen overflow-hidden flex items-center justify-center p-3 sm:p-4">
        <DialogPanel
          transition
          className="relative w-full max-w-sm sm:max-w-md max-h-[90vh] flex flex-col transform overflow-hidden rounded-3xl bg-gradient-to-b from-[#1a0624] via-[#0b041c] to-[#05010d] border border-rose-500/45 text-left shadow-[0_0_60px_rgba(244,63,94,0.22),0_25px_70px_rgba(0,0,0,0.95)] transition-all data-[closed]:scale-95 data-[closed]:opacity-0 text-white"
        >
          {/* Top Neon Accent Bar */}
          <div className="pointer-events-none h-[3px] w-full bg-gradient-to-r from-rose-500 via-purple-500 to-[#00f2fe] shrink-0" />

          {/* Corner HUD Brackets */}
          <div className="pointer-events-none absolute top-3 left-3 w-3.5 h-3.5 border-t-2 border-l-2 border-rose-400/75 rounded-tl-md z-20" />
          <div className="pointer-events-none absolute top-3 right-3 w-3.5 h-3.5 border-t-2 border-r-2 border-purple-400/70 rounded-tr-md z-20" />
          <div className="pointer-events-none absolute bottom-3 left-3 w-3.5 h-3.5 border-b-2 border-l-2 border-purple-400/70 rounded-bl-md z-20" />
          <div className="pointer-events-none absolute bottom-3 right-3 w-3.5 h-3.5 border-b-2 border-r-2 border-rose-400/75 rounded-br-md z-20" />

          {/* Ambient Gradient Glows */}
          <div className="pointer-events-none absolute -top-20 -right-20 w-56 h-56 rounded-full bg-gradient-to-br from-rose-500/20 via-purple-600/15 to-transparent blur-3xl z-0" />
          <div className="pointer-events-none absolute -bottom-20 -left-20 w-56 h-56 rounded-full bg-gradient-to-tr from-rose-500/15 via-[#00f2fe]/10 to-transparent blur-3xl z-0" />

          {/* Header */}
          <div className="px-5 sm:px-6 py-4 border-b border-rose-500/20 bg-[#05010d]/60 flex items-center justify-between gap-3 shrink-0 relative z-10">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-rose-500/15 border border-rose-400/40 flex items-center justify-center shadow-[0_0_15px_rgba(244,63,94,0.3)]">
                <ShieldAlert aria-hidden="true" className="h-4.5 w-4.5 text-rose-400" />
              </div>
              <div>
                <span className="block text-[10px] font-mono font-bold uppercase tracking-[2.5px] text-rose-400">
                  SYSTEM_ALERT
                </span>
                <DialogTitle as="h3" className="text-sm sm:text-base font-black uppercase tracking-wider font-heading text-white leading-tight">
                  Operation Failed
                </DialogTitle>
              </div>
            </div>

            <button
              type="button"
              onClick={handleClose}
              className="w-8 h-8 rounded-xl flex items-center justify-center text-zinc-400 hover:text-white hover:bg-white/10 border border-rose-500/20 transition cursor-pointer"
            >
              <span className="sr-only">Close</span>
              <X aria-hidden="true" className="h-4 w-4" />
            </button>
          </div>

          {/* Body */}
          <div className="p-5 sm:p-6 space-y-4 overflow-y-auto max-h-[55vh] relative z-10">
            <div className="flex flex-col items-center text-center gap-3">
              <div className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-rose-500/15 border border-rose-500/40 shadow-[0_0_25px_rgba(244,63,94,0.3)]">
                <TriangleAlert aria-hidden="true" className="h-7 w-7 text-rose-400" />
              </div>

              <div className="w-full bg-[#05010d]/85 border border-rose-500/30 rounded-2xl p-4 text-left space-y-1.5">
                <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-wider text-rose-400/90">
                  <span>Error Diagnostic</span>
                  <span className="px-2 py-0.5 rounded-full bg-rose-500/15 border border-rose-500/30 text-rose-300">
                    STATUS: FAILED
                  </span>
                </div>
                <p className="text-xs sm:text-sm font-medium text-zinc-200 leading-relaxed break-words">
                  {error || "An error occurred during execution."}
                </p>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="px-5 sm:px-6 py-4 border-t border-rose-500/20 bg-[#05010d]/80 flex justify-end shrink-0 relative z-10">
            <button
              type="button"
              onClick={handleClose}
              className="w-full py-2.5 sm:py-3 px-6 rounded-xl bg-gradient-to-r from-rose-500 via-purple-600 to-[#00f2fe] text-white font-mono text-xs sm:text-sm font-black uppercase tracking-[1.5px] shadow-[0_0_20px_rgba(244,63,94,0.35)] hover:brightness-110 active:scale-95 transition cursor-pointer"
            >
              Acknowledge & Close
            </button>
          </div>
        </DialogPanel>
      </div>
    </Dialog>
  );
}



// import { useState } from 'react'
// import { Dialog, DialogBackdrop, DialogPanel, DialogTitle } from '@headlessui/react'
// import { useDispatch } from 'react-redux'
// import { TriangleAlert, X } from 'lucide-react'
// export default function ErrorModal({ open, setOpen, error, reset }) {
//   const dispatch = useDispatch()
//   const handleClose = () => {
//     setOpen(false)
//     dispatch(reset())
//   }
//   return (
//     <Dialog open={open} onClose={setOpen} className="relative z-10">
//       <DialogBackdrop
//         transition
//         className="fixed inset-0 bg-[var(--color-abyss)] backdrop-blur-sm transition-opacity data-[closed]:opacity-0 data-[enter]:duration-300 data-[leave]:duration-200 data-[enter]:ease-out data-[leave]:ease-in"
//       />

//       <div className="fixed inset-0 z-10 w-screen overflow-y-auto">
//         <div className="flex min-h-full items-end justify-center p-4 text-center sm:items-center sm:p-0 mt-48 lg:mt-0">
//           <DialogPanel
//             transition
//             className="relative transform overflow-hidden rounded-[2rem] bg-[var(--color-surface)] border border-[var(--color-primary)]/25 px-6 pb-6 pt-6 text-left shadow-2xl transition-all data-[closed]:translate-y-4 data-[closed]:opacity-0 data-[enter]:duration-300 data-[leave]:duration-200 data-[enter]:ease-out data-[leave]:ease-in sm:my-8 sm:w-full sm:max-w-lg sm:p-6 data-[closed]:sm:translate-y-0 data-[closed]:sm:scale-95 text-[var(--color-ink)]"
//           >
//             <div className="absolute right-0 top-0 hidden pr-4 pt-4 sm:block">
//               <button
//                 type="button"
//                 onClick={handleClose}
//                 className="rounded-full p-2 text-[var(--color-text-secondary)]/50 hover:bg-[var(--color-ink)] hover:text-[var(--color-ink)] transition"
//               >
//                 <span className="sr-only">Close</span>
//                 <X aria-hidden="true" className="h-5 w-5" />
//               </button>
//             </div>
//             <div className="sm:flex sm:items-start">
//               <div className="mx-auto flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-2xl bg-[var(--color-error)] border border-[var(--color-error)] sm:mx-0 sm:h-10 sm:w-10">
//                 <TriangleAlert aria-hidden="true" className="h-5 w-5 text-[var(--color-error)]" />
//               </div>
//               <div className="mt-3 text-center sm:ml-4 sm:mt-0 sm:text-left">
//                 <DialogTitle as="h3" className="text-lg font-black uppercase tracking-wider font-['Rajdhani',sans-serif] text-[var(--color-ink)]">
//                   Operation failed!
//                 </DialogTitle>
//                 <div className="mt-2">
//                   <p className="text-sm font-semibold text-[var(--color-text-secondary)]">
//                     {error}
//                   </p>
//                 </div>
//               </div>
//             </div>
//             {/* <div className="mt-5 sm:mt-4 sm:flex sm:flex-row-reverse">
//               <button
//                 type="button"
//                 onClick={() => setOpen(false)}
//                 className="inline-flex w-full justify-center rounded-md bg-[var(--color-error-text)] px-3 py-2 text-sm font-semibold text-[var(--color-ink)] shadow-sm hover:bg-[var(--color-error)] sm:ml-3 sm:w-auto"
//               >
//                 Deactivate
//               </button>
//               <button
//                 type="button"
//                 onClick={() => setOpen(false)}
//                 className="mt-3 inline-flex w-full justify-center rounded-md bg-[var(--color-ink)] px-3 py-2 text-sm font-semibold text-gray-900 shadow-sm ring-1 ring-inset ring-[var(--color-muted)] hover:bg-gray-50 sm:mt-0 sm:w-auto"
//               >
//                 Cancel
//               </button>
//             </div> */}
//           </DialogPanel>
//         </div>
//       </div>
//     </Dialog>
//   )
// }


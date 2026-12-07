import { useState } from 'react';
import { useDispatch } from "react-redux";
import { Dialog, DialogBackdrop, DialogPanel, DialogTitle } from '@headlessui/react';
import { Trash2, X } from 'lucide-react';

export default function Confirmation({ isClose, deletefunction, id }) {
  const [open, setOpen] = useState(true);
  const dispatch = useDispatch();

  const handleDelete = () => {
    dispatch(deletefunction(id));
    isClose();
  };

  return (
    <Dialog open={open} onClose={isClose} className="relative z-50">
      <DialogBackdrop
        transition
        className="fixed inset-0 bg-black/75 backdrop-blur-md transition-opacity data-[closed]:opacity-0 data-[enter]:duration-300 data-[leave]:duration-200 data-[enter]:ease-out data-[leave]:ease-in"
      />

      <div className="fixed inset-0 z-10 w-screen max-h-screen overflow-hidden flex items-center justify-center p-3 sm:p-4">
        <DialogPanel
          transition
          className="relative w-full max-w-xs sm:max-w-md max-h-[90vh] flex flex-col transform overflow-hidden rounded-3xl bg-gradient-to-b from-[#130630] via-[#0b041c] to-[#06020e] border border-purple-500/40 text-white shadow-[0_25px_70px_rgba(0,0,0,0.95)] transition-all data-[closed]:scale-95 data-[closed]:opacity-0 data-[enter]:duration-300 data-[leave]:duration-200"
        >
          <div className="absolute top-0 inset-x-0 h-[2.5px] bg-gradient-to-r from-transparent via-rose-500 via-purple-500 to-transparent" />
          {/* Header */}
          <div className="flex items-center justify-between px-4 sm:px-6 py-4 border-b border-purple-500/20 shrink-0">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-xl bg-rose-500/15 border border-rose-500/35 text-rose-400">
                <Trash2 className="w-4 h-4" />
              </div>
              <DialogTitle as="h3" className="text-base sm:text-lg font-black font-heading text-white">
                Confirm Delete
              </DialogTitle>
            </div>
            <button
              onClick={isClose}
              className="w-8 h-8 rounded-full flex items-center justify-center text-zinc-400 hover:text-white hover:bg-white/10 transition cursor-pointer"
              aria-label="Close"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Content */}
          <div className="p-4 sm:p-6 overflow-y-auto">
            <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
              Are you sure you want to delete this item? This action cannot be undone.
            </p>
          </div>

          {/* Footer */}
          <div className="flex justify-end gap-2.5 p-4 border-t border-purple-500/20 bg-[#05010d]/70 shrink-0">
            <button
              type="button"
              onClick={isClose}
              className="px-4 py-2 text-xs sm:text-sm font-mono font-semibold text-zinc-300 bg-white/[0.04] border border-purple-500/30 rounded-xl hover:bg-white/[0.08] transition cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleDelete}
              className="px-4 py-2 text-xs sm:text-sm font-mono font-bold text-white bg-rose-600 hover:bg-rose-500 rounded-xl active:scale-95 transition cursor-pointer shadow-[0_0_15px_rgba(244,63,94,0.35)]"
            >
              Delete
            </button>
          </div>
        </DialogPanel>
      </div>
    </Dialog>
  );
}



// import { useState } from 'react'
// import { useSelector, useDispatch } from "react-redux";
// import { Dialog, DialogBackdrop, DialogPanel, DialogTitle } from '@headlessui/react'
// import { Trash, X } from 'lucide-react';


// export default function Confirmation({ isClose, deletefunction, id }) {
//   const [open, setOpen] = useState(true)
//   const dispatch = useDispatch()

//   const handleDelete = () => {
//     dispatch(deletefunction(id))
//     isClose()
//   }

//   return (
//     <Dialog open={open} onClose={isClose} className="relative z-10">
//       <DialogBackdrop
//         transition
//         className="fixed inset-0 bg-[var(--color-abyss)] backdrop-blur-sm transition-opacity data-[closed]:opacity-0 data-[enter]:duration-300 data-[leave]:duration-200 data-[enter]:ease-out data-[leave]:ease-in"
//       />

//       <div className="fixed inset-0 z-10 w-screen overflow-y-auto">
//         <div className="flex items-end justify-center p-4 mt-48 text-center lg:min-h-full lg:mt-0 sm:items-center sm:p-0">
//           <DialogPanel
//             transition
//             className="relative transform overflow-hidden rounded-[2rem] bg-[var(--color-surface)] border border-[var(--color-primary)]/25 text-[var(--color-ink)] shadow-2xl transition-all data-[closed]:translate-y-4 data-[closed]:opacity-0 data-[enter]:duration-300 data-[leave]:duration-200 data-[enter]:ease-out data-[leave]:ease-in sm:my-8 sm:w-full sm:max-w-md data-[closed]:sm:translate-y-0 data-[closed]:sm:scale-95"
//           >
//             {/* Header */}
//             <div className="flex items-center justify-between p-4 border-b border-[var(--color-primary)]/10">
//               <div className="flex items-center gap-3">
//                 <Trash className="w-5 h-5 text-[var(--color-error)]" />
//                 <DialogTitle as="h3" className="text-lg font-black uppercase tracking-wider font-['Rajdhani',sans-serif] text-[var(--color-ink)]">
//                   Confirm Delete
//                 </DialogTitle>
//               </div>
//               <button
//                 onClick={isClose}
//                 className="rounded-full p-2 text-[var(--color-text-secondary)]/50 hover:bg-[var(--color-ink)] hover:text-[var(--color-ink)] transition"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>

//             {/* Content */}
//             <div className="p-6">
//               <p className="text-sm font-semibold text-[var(--color-text-secondary)]">
//                 Are you sure you want to delete this item?
//               </p>
//             </div>

//             {/* Footer */}
//             <div className="flex justify-end gap-3 p-4 border-t border-[var(--color-primary)]/10 bg-[var(--color-bg)]/40">
//               <button
//                 type="button"
//                 onClick={isClose}
//                 className="px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[var(--color-text-secondary)] bg-[var(--color-bg)] border border-[var(--color-primary)]/15 rounded-xl hover:bg-[var(--color-surface)] transition cursor-pointer"
//               >
//                 Go back
//               </button>
//               <button
//                 type="button"
//                 onClick={handleDelete}
//                 className="px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[var(--color-error)] bg-[var(--color-error)] border border-[var(--color-error)] rounded-xl hover:bg-[var(--color-error)] transition cursor-pointer"
//               >
//                 Delete
//               </button>
//             </div>
//           </DialogPanel>
//         </div>
//       </div>
//     </Dialog>
//   )
// }

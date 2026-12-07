// import { useState } from 'react'
// import { Dialog, DialogBackdrop, DialogPanel, DialogTitle } from '@headlessui/react'
// import { TriangleAlert, X } from 'lucide-react'


// export default function BebModal({ handleBebClose }) {
//   const [open, setOpen] = useState(true)

//   return (
//     <Dialog open={open} onClose={handleBebClose} className="relative z-10">
//       <DialogBackdrop
//         transition
//         className="fixed inset-0 bg-[var(--color-abyss)] backdrop-blur-sm transition-opacity data-[closed]:opacity-0 data-[enter]:duration-300 data-[leave]:duration-200 data-[enter]:ease-out data-[leave]:ease-in"
//       />

//       <div className="fixed inset-0 z-10 w-screen overflow-y-auto">
//         <div className="flex lg:min-h-full mt-48 lg:mt-0 items-end justify-center p-4 text-center sm:items-center sm:p-0">
//           <DialogPanel
//             transition
//             className="relative transform overflow-hidden rounded-[2rem] bg-[var(--color-surface)] border border-[var(--color-primary)]/25 px-6 pb-6 pt-6 text-left shadow-2xl transition-all data-[closed]:translate-y-4 data-[closed]:opacity-0 data-[enter]:duration-300 data-[leave]:duration-200 data-[enter]:ease-out data-[leave]:ease-in sm:my-8 sm:w-full sm:max-w-lg sm:p-6 data-[closed]:sm:translate-y-0 data-[closed]:sm:scale-95 text-[var(--color-ink)]"
//           >
//             <div className="absolute right-0 top-0 hidden pr-4 pt-4 sm:block">
//               <button
//                 type="button"
//                 onClick={handleBebClose}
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
//                   Something went Wrong !
//                 </DialogTitle>
//                 <div className="mt-2">
//                   <p className="text-sm font-semibold text-[var(--color-text-secondary)]">
//                     Set BEP20 Address First ! In Your Profile Setting
//                   </p>
//                 </div>
//               </div>
//             </div>
//             <div className="mt-5 sm:mt-4 sm:flex sm:flex-row-reverse">
//               <button
//                 type="button"
//                 onClick={handleBebClose}
//                 className="mt-3 inline-flex w-full justify-center rounded-xl bg-[var(--color-bg)] border border-[var(--color-primary)]/15 px-5 py-2.5 text-sm font-bold uppercase tracking-wider text-[var(--color-ink)] shadow-sm hover:bg-[var(--color-surface)] transition sm:mt-0 sm:w-auto cursor-pointer"
//               >
//                 Cancel
//               </button>
//             </div>
//           </DialogPanel>
//         </div>
//       </div>
//     </Dialog>
//   )
// }




import { useState } from 'react';
import { Dialog, DialogBackdrop, DialogPanel, DialogTitle } from '@headlessui/react';
import { TriangleAlert, X } from 'lucide-react';

export default function BebModal({ handleBebClose }) {
  const [open, setOpen] = useState(true);

  return (
    <Dialog open={open} onClose={handleBebClose} className="relative z-50">
      <DialogBackdrop
        transition
        className="fixed inset-0 bg-black/75 backdrop-blur-md transition-opacity data-[closed]:opacity-0 data-[enter]:duration-300 data-[leave]:duration-200 data-[enter]:ease-out data-[leave]:ease-in"
      />

      <div className="fixed inset-0 z-10 w-screen max-h-screen overflow-hidden flex items-center justify-center p-3 sm:p-4">
        <DialogPanel
          transition
          className="relative w-full max-w-xs sm:max-w-md max-h-[90vh] flex flex-col transform overflow-hidden rounded-3xl bg-gradient-to-b from-[#130630] via-[#0b041c] to-[#06020e] border border-purple-500/40 p-5 sm:p-6 text-left shadow-[0_25px_70px_rgba(0,0,0,0.95)] transition-all data-[closed]:scale-95 data-[closed]:opacity-0 data-[enter]:duration-300 data-[leave]:duration-200 text-white"
        >
          <div className="absolute top-0 inset-x-0 h-[2.5px] bg-gradient-to-r from-transparent via-rose-500 via-amber-400 to-transparent" />
          <div className="absolute right-3 top-3">
            <button
              type="button"
              onClick={handleBebClose}
              className="w-8 h-8 rounded-full flex items-center justify-center text-zinc-400 hover:text-white hover:bg-white/10 transition cursor-pointer"
            >
              <span className="sr-only">Close</span>
              <X aria-hidden="true" className="h-4 w-4" />
            </button>
          </div>

          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 text-center sm:text-left pt-1">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-rose-500/15 border border-rose-500/35 shadow-[0_0_20px_rgba(244,63,94,0.25)]">
              <TriangleAlert aria-hidden="true" className="h-6 w-6 text-rose-400" />
            </div>
            <div className="space-y-1.5 overflow-y-auto max-h-[60vh]">
              <DialogTitle as="h3" className="text-base sm:text-lg font-black font-heading text-white">
                Address Required
              </DialogTitle>
              <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                Please set your BEP20 Address first in your Profile Settings to proceed.
              </p>
            </div>
          </div>

          <div className="mt-5 flex justify-end">
            <button
              type="button"
              onClick={handleBebClose}
              className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 via-[#00f2fe] to-[#eaff00] text-slate-950 font-mono text-xs sm:text-sm font-black uppercase tracking-wider shadow-[0_0_20px_rgba(0,242,254,0.35)] hover:brightness-110 active:scale-95 transition cursor-pointer"
            >
              Understand
            </button>
          </div>
        </DialogPanel>
      </div>
    </Dialog>
  );
}

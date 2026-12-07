import { useState } from "react";
import {
  Dialog,
  DialogBackdrop,
  DialogPanel,
  DialogTitle,
} from "@headlessui/react";
import { useDispatch } from "react-redux";
import { XCircle, X } from "lucide-react";
import toast from "react-hot-toast";
import { claimReject } from "../../redux/withdrawalSlice";

export default function RoiRejectModal({
  open,
  setOpen,
  withdrawsId,
  setWithdrawalId,
  type,
  fetchData,
}) {
  const [rejectReason, setRejectReason] = useState("");
  const dispatch = useDispatch();
  const handleClose = () => {
    setOpen(false);
  };

  const handleReject = async () => {
    try {
      const result = await dispatch(
        claimReject({
          values: {
            type,
            ids: withdrawsId,
            reason: rejectReason,
          },
        }),
      );
      toast.success("Rejected Successfully", { position: "top-center" });
      setWithdrawalId([]);
      setOpen(false);
      fetchData();
    } catch (error) {
      toast.error(error?.error || "Error occurred");
    }
  };

  return (
    <Dialog open={open} onClose={setOpen} className="relative z-50">
      <DialogBackdrop
        transition
        className="fixed inset-0 bg-black/60 backdrop-blur-md transition-opacity data-[closed]:opacity-0 data-[enter]:duration-300 data-[leave]:duration-200 data-[enter]:ease-out data-[leave]:ease-in"
      />

      <div className="fixed inset-0 z-10 w-screen max-h-screen overflow-hidden flex items-center justify-center p-3 sm:p-4">
        <DialogPanel
          transition
          className="relative w-full max-w-sm sm:max-w-md max-h-[90vh] flex flex-col transform overflow-hidden rounded-2xl sm:rounded-3xl bg-[var(--color-surface)] border border-[var(--color-border-subtle)] text-[var(--color-ink)] shadow-2xl transition-all data-[closed]:scale-95 data-[closed]:opacity-0"
        >
          {/* Header */}
          <div className="flex items-center justify-between px-4 sm:px-6 py-3.5 border-b border-[var(--color-border-subtle)]/40 shrink-0">
            <div className="flex items-center gap-2.5">
              <XCircle className="w-5 h-5 text-[var(--color-error)]" />
              <DialogTitle
                as="h3"
                className="text-base sm:text-lg font-bold text-[var(--color-ink)]"
              >
                Confirm Rejection
              </DialogTitle>
            </div>
            <button
              onClick={() => setOpen(false)}
              className="w-8 h-8 rounded-full flex items-center justify-center text-[var(--color-muted)] hover:text-[var(--color-ink)] hover:bg-[var(--color-border-subtle)]/40 transition cursor-pointer"
              aria-label="Close"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Form Content */}
          <div className="p-4 sm:p-6 overflow-y-auto flex-1 space-y-3">
            <label className="block text-xs font-semibold text-[var(--color-muted)] mb-1">
              Reason of Rejection
            </label>
            <input
              value={rejectReason}
              onChange={(e) => setRejectReason(e.target.value)}
              type="text"
              placeholder="Enter reason..."
              className="w-full px-3.5 py-2.5 bg-[var(--color-abyss)] border border-[var(--color-border-subtle)] rounded-xl text-[var(--color-ink)] placeholder:text-[var(--color-muted)]/50 focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] text-xs sm:text-sm transition-all"
            />
          </div>

          {/* Footer */}
          <div className="flex justify-end gap-2.5 p-4 border-t border-[var(--color-border-subtle)]/40 bg-[var(--color-abyss)]/30 shrink-0">
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="px-4 py-2 text-xs sm:text-sm font-semibold text-[var(--color-muted)] bg-[var(--color-surface)] border border-[var(--color-border-subtle)] rounded-xl hover:bg-[var(--color-border-subtle)]/30 transition cursor-pointer"
            >
              Go Back
            </button>
            <button
              type="button"
              onClick={() => {
                if (rejectReason.length === 0)
                  return toast.error("Enter the reason of rejection", {
                    position: "top-center",
                  });
                handleReject();
              }}
              className="px-4 py-2 text-xs sm:text-sm font-bold text-white bg-[var(--color-error)] rounded-xl hover:opacity-90 active:scale-95 transition cursor-pointer shadow-sm"
            >
              Reject
            </button>
          </div>
        </DialogPanel>
      </div>
    </Dialog>
  );
}



// import { useState } from "react";
// import {
//   Dialog,
//   DialogBackdrop,
//   DialogPanel,
//   DialogTitle,
// } from "@headlessui/react";
// import { useDispatch } from "react-redux";
// import { TriangleAlert, X } from "lucide-react";
// import toast from "react-hot-toast";
// import { claimReject } from "../../redux/withdrawalSlice";

// export default function RoiRejectModal({
//   open,
//   setOpen,
//   withdrawsId,
//   setWithdrawalId,
//   type,
//   fetchData
// }) {
//   const [rejectReason, setRejectReason] = useState("");
//   const dispatch = useDispatch();
//   const handleClose = () => {
//     setOpen(false);
//   };

//   const handleReject = async () => {
//     try {
//       const result = await dispatch(
//         claimReject({
//           values: {
//             type,
//             ids: withdrawsId,
//             reason: rejectReason,
//           },
//         }),
//       );
//       toast.success("Rejected Successfully", { position: "top-center" });
//       setWithdrawalId([]);
//       setOpen(false);
//       fetchData()
//     } catch (error) {
//       toast.error(error?.error || "Error occurred");
//     }
//   };

//   return (
//     <Dialog open={open} onClose={setOpen} className="relative z-10">
//       <DialogBackdrop
//         transition
//         className="fixed inset-0  backdrop-blur-sm transition-opacity data-[closed]:opacity-0 data-[enter]:duration-300 data-[leave]:duration-200 data-[enter]:ease-out data-[leave]:ease-in"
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
//                 {/* <Trash className="w-5 h-5 text-[var(--color-error)]" /> */}
//                 <DialogTitle
//                   as="h3"
//                   className="text-lg font-black uppercase tracking-wider font-['Rajdhani',sans-serif] text-[var(--color-ink)]"
//                 >
//                   Confirm Delete
//                 </DialogTitle>
//               </div>
//               <button
//                 onClick={() => setOpen(false)}
//                 className="rounded-full p-2 text-[var(--color-text-secondary)]/50 hover:bg-[var(--color-ink)] hover:text-white transition"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>

//             {/* Content */}
//             {/* <div className="mt-4 mb-4">
//               <p className="text-sm font-semibold text-[var(--color-text-secondary)]">
//                 Are you sure you want to Reject?
//               </p>
//             </div> */}

//             <div className="mt-4 mb-4">
//               <p className="text-sm font-semibold text-[var(--color-text-secondary)] mb-2 ">
//                 Enter the reason of rejection
//               </p>
//               <input
//                 value={rejectReason}
//                 onChange={(e) => setRejectReason(e.target.value)}
//                 type="text"
//                 placeholder="reason.."
//                 className="pl-9 pr-4 py-2 bg-[var(--color-abyss)] border border-[var(--color-navy-light)] rounded-xl text-[var(--color-ink)] placeholder:text-[var(--color-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)] text-sm w-full sm:w-64"
//               />
//             </div>

//             {/* Footer */}
//             <div className="flex justify-end gap-3 p-4 border-t border-[var(--color-primary)]/10 bg-[var(--color-bg)]/40">
//               <button
//                 type="button"
//                 onClick={() => setOpen(false)}
//                 className="px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[var(--color-text-secondary)] bg-[var(--color-bg)] border border-[var(--color-primary)]/15 rounded-xl hover:bg-[var(--color-surface)] transition cursor-pointer"
//               >
//                 Go back
//               </button>
//               <button
//                 type="button"
//                 onClick={() => {
//                   if (rejectReason.length === 0)
//                     return toast.error("Enter the reason of rejection", {
//                       position: "top-center",
//                     });
//                   handleReject();
//                 }}
//                 className="px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white bg-[var(--color-error)] border border-[var(--color-error)] rounded-xl hover:bg-[var(--color-error)] transition cursor-pointer"
//               >
//                 Reject
//               </button>
//             </div>
//           </DialogPanel>
//         </div>
//       </div>
//     </Dialog>
//   );
// }

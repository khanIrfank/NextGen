import { Dialog, DialogBackdrop, DialogPanel } from "@headlessui/react";
import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import Spinner from "../../components/common/Spinner";
import { addQrLink, clearErrors, clearMessage } from "../../redux/qrSlice";


export default function QRModel({ openModel, modelClose }) {
  const dispatch = useDispatch();
  const { loading, error, message } = useSelector((state) => state.qr);
  const [values, setValues] = useState({});

  useEffect(() => {
    if (error) {
      const errorInterval = setInterval(() => {
        dispatch(clearErrors());
      }, 3000);
      return () => clearInterval(errorInterval);
    }
    if (message) {
      const messageInterval = setInterval(() => {
        dispatch(clearMessage());
      }, 3000);
      return () => clearInterval(messageInterval);
    }
  }, [dispatch, error, message]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  const handleSaveChanges = (e) => {
    e.preventDefault();
    const form = e.target.closest("form");
    if (form.checkValidity()) {
      console.log(values)
      dispatch(addQrLink({ values }));
      modelClose();
    } else {
      form.reportValidity();
    }
  };

  return (
    <>

      <Dialog open={openModel} onClose={modelClose} className="relative z-50">
        <DialogBackdrop
          transition
          className="fixed inset-0 bg-[var(--color-abyss)] backdrop-blur-sm transition-opacity data-[closed]:opacity-0 data-[enter]:duration-300 data-[leave]:duration-200 data-[enter]:ease-out data-[leave]:ease-in"
        />

        <div className="fixed inset-0 z-10 w-screen overflow-y-auto">
          <div className="flex items-end justify-center min-h-full p-4 mt-48 lg:mt-0 text-center sm:items-center sm:p-0">
            <DialogPanel
              transition
              className="relative transform overflow-hidden rounded-[2rem] bg-[var(--color-surface)] border border-[var(--color-primary)]/25 px-6 pb-6 pt-6 text-left shadow-2xl transition-all data-[closed]:translate-y-4 data-[closed]:opacity-0 data-[enter]:duration-300 data-[leave]:duration-200 data-[enter]:ease-out data-[leave]:ease-in sm:my-8 sm:w-full sm:max-w-lg sm:p-6 data-[closed]:sm:translate-y-0 data-[closed]:sm:scale-95 text-[var(--color-ink)]"
            >
              <div>
                <div className="p-2">
                  <div className="flex items-center justify-between py-4 border-b border-[var(--color-primary)]/10 mb-6">
                    <h2 className="text-xl font-black uppercase tracking-wider font-['Rajdhani',sans-serif] text-[var(--color-ink)]">
                      Payment Setting Form
                    </h2>
                    <button onClick={modelClose}>
                      <div className="group flex cursor-pointer items-center justify-center mb-2">
                        <div className="space-y-2">
                          <span className="block h-1 w-10 origin-center rounded-full bg-user-brushed-silver transition-transform ease-in-out group-hover:translate-y-1.5 group-hover:rotate-45"></span>
                          <span className="block h-1 w-8 origin-center rounded-full bg-user-champagne-gold transition-transform ease-in-out group-hover:w-10 group-hover:-translate-y-1.5 group-hover:-rotate-45"></span>
                        </div>
                      </div>
                    </button>
                  </div>
                  <form className="text-[var(--color-ink)]" onSubmit={handleSaveChanges}>
                    <div className="space-y-4 mb-6">
                      <h2 className="text-base font-bold text-[var(--color-primary)] uppercase tracking-wider font-['Rajdhani',sans-serif] mb-2">
                        USDT BEP20
                      </h2>
                      <div>
                        <label htmlFor="BEB20" className="block text-sm font-semibold text-[var(--color-text-secondary)] mb-1">
                          BEP20 QR Link
                        </label>
                        <input
                          type="text"
                          id="BEB20"
                          name="BEB20"
                          value={values.BEB20 || ''}
                          onChange={handleChange}
                          className="block w-full px-4 py-3 bg-[var(--color-bg)]/50 border border-[var(--color-primary)]/20 focus:border-user-champagne-gold rounded-xl text-[var(--color-ink)] outline-none transition duration-200 shadow-inner sm:text-sm"
                        />
                      </div>
                    </div>

                    <div className="space-y-4 mb-8">
                      <h2 className="text-base font-bold text-[var(--color-primary)] uppercase tracking-wider font-['Rajdhani',sans-serif] mb-2">
                        USDT TRC20
                      </h2>
                      <div>
                        <label htmlFor="TRC20" className="block text-sm font-semibold text-[var(--color-text-secondary)] mb-1">
                          TRC20 QR Link
                        </label>
                        <input
                          type="text"
                          id="TRC20"
                          name="TRC20"
                          value={values.TRC20 || ''}
                          onChange={handleChange}
                          className="block w-full px-4 py-3 bg-[var(--color-bg)]/50 border border-[var(--color-primary)]/20 focus:border-user-champagne-gold rounded-xl text-[var(--color-ink)] outline-none transition duration-200 shadow-inner sm:text-sm"
                        />
                      </div>
                    </div>

                    <div className="flex justify-end pt-4 border-t border-[var(--color-primary)]/10">
                      <button
                        type="button"
                        onClick={modelClose}
                        className="px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[var(--color-text-secondary)] bg-[var(--color-bg)] border border-[var(--color-primary)]/15 rounded-xl hover:bg-[var(--color-surface)] transition cursor-pointer mr-2"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[var(--color-ink)] bg-user-cobalt hover:bg-user-cobalt/85 rounded-xl shadow-lg shadow-user-cobalt/25 transition cursor-pointer"
                      >
                        {loading ? <Spinner /> : "Save Changes"}
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            </DialogPanel>
          </div>
        </div>
      </Dialog>
    </>
  );
}



// import { Dialog, DialogBackdrop, DialogPanel, DialogTitle } from "@headlessui/react";
// import React, { useState, useEffect } from "react";
// import { useSelector, useDispatch } from "react-redux";
// import { X, QrCode, Save } from "lucide-react";
// import Spinner from "../../components/common/Spinner";
// import { addQrLink, clearErrors, clearMessage } from "../../redux/qrSlice";

// export default function QRModel({ openModel, modelClose }) {
//   const dispatch = useDispatch();
//   const { loading, error, message } = useSelector((state) => state.qr);
//   const [values, setValues] = useState({});

//   useEffect(() => {
//     if (error) {
//       const errorInterval = setInterval(() => {
//         dispatch(clearErrors());
//       }, 3000);
//       return () => clearInterval(errorInterval);
//     }
//     if (message) {
//       const messageInterval = setInterval(() => {
//         dispatch(clearMessage());
//       }, 3000);
//       return () => clearInterval(messageInterval);
//     }
//   }, [dispatch, error, message]);

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setValues((prevState) => ({
//       ...prevState,
//       [name]: value,
//     }));
//   };

//   const handleSaveChanges = (e) => {
//     e.preventDefault();
//     const form = e.target.closest("form");
//     if (form.checkValidity()) {
//       console.log(values);
//       dispatch(addQrLink({ values }));
//       modelClose();
//     } else {
//       form.reportValidity();
//     }
//   };

//   return (
//     <Dialog open={openModel} onClose={modelClose} className="relative z-50">
//       <DialogBackdrop
//         transition
//         className="fixed inset-0 bg-black/60 backdrop-blur-md transition-opacity data-[closed]:opacity-0 data-[enter]:duration-300 data-[leave]:duration-200 data-[enter]:ease-out data-[leave]:ease-in"
//       />

//       <div className="fixed inset-0 z-10 w-screen max-h-screen overflow-hidden flex items-center justify-center p-3 sm:p-4">
//         <DialogPanel
//           transition
//           className="relative w-full max-w-sm sm:max-w-md max-h-[90vh] flex flex-col transform overflow-hidden rounded-2xl sm:rounded-3xl bg-[var(--color-surface)] border border-[var(--color-border-subtle)] text-[var(--color-ink)] shadow-2xl transition-all data-[closed]:scale-95 data-[closed]:opacity-0 text-[var(--color-ink)]"
//         >
//           {/* Header */}
//           <div className="flex items-center justify-between px-4 sm:px-6 py-3.5 border-b border-[var(--color-border-subtle)]/40 shrink-0">
//             <div className="flex items-center gap-2.5">
//               <div className="p-1.5 rounded-lg bg-[var(--color-primary-light)] text-[var(--color-primary)]">
//                 <QrCode className="w-5 h-5" />
//               </div>
//               <DialogTitle as="h3" className="text-base sm:text-lg font-bold text-[var(--color-ink)]">
//                 Payment QR Settings
//               </DialogTitle>
//             </div>
//             <button
//               onClick={modelClose}
//               className="w-8 h-8 rounded-full flex items-center justify-center text-[var(--color-muted)] hover:text-[var(--color-ink)] hover:bg-[var(--color-border-subtle)]/40 transition cursor-pointer"
//               aria-label="Close"
//             >
//               <X className="w-4 h-4" />
//             </button>
//           </div>

//           {/* Form Body */}
//           <form className="flex flex-col flex-1 overflow-hidden" onSubmit={handleSaveChanges}>
//             <div className="p-4 sm:p-6 overflow-y-auto space-y-4 flex-1">
//               <div>
//                 <label htmlFor="BEB20" className="block text-xs font-bold text-[var(--color-primary)] uppercase tracking-wider mb-1.5">
//                   USDT BEP20 QR Link
//                 </label>
//                 <input
//                   type="text"
//                   id="BEB20"
//                   name="BEB20"
//                   value={values.BEB20 || ''}
//                   onChange={handleChange}
//                   placeholder="https://..."
//                   className="w-full px-3.5 py-2.5 bg-[var(--color-abyss)] border border-[var(--color-border-subtle)] rounded-xl text-[var(--color-ink)] placeholder:text-[var(--color-muted)]/50 outline-none focus:ring-2 focus:ring-[var(--color-primary)] text-xs sm:text-sm transition-all"
//                 />
//               </div>

//               <div>
//                 <label htmlFor="TRC20" className="block text-xs font-bold text-[var(--color-primary)] uppercase tracking-wider mb-1.5">
//                   USDT TRC20 QR Link
//                 </label>
//                 <input
//                   type="text"
//                   id="TRC20"
//                   name="TRC20"
//                   value={values.TRC20 || ''}
//                   onChange={handleChange}
//                   placeholder="https://..."
//                   className="w-full px-3.5 py-2.5 bg-[var(--color-abyss)] border border-[var(--color-border-subtle)] rounded-xl text-[var(--color-ink)] placeholder:text-[var(--color-muted)]/50 outline-none focus:ring-2 focus:ring-[var(--color-primary)] text-xs sm:text-sm transition-all"
//                 />
//               </div>
//             </div>

//             {/* Footer */}
//             <div className="flex justify-end gap-2.5 p-4 border-t border-[var(--color-border-subtle)]/40 bg-[var(--color-abyss)]/30 shrink-0">
//               <button
//                 type="button"
//                 onClick={modelClose}
//                 className="px-4 py-2 text-xs sm:text-sm font-semibold text-[var(--color-muted)] bg-[var(--color-surface)] border border-[var(--color-border-subtle)] rounded-xl hover:bg-[var(--color-border-subtle)]/30 transition cursor-pointer"
//               >
//                 Cancel
//               </button>
//               <button
//                 type="submit"
//                 className="px-4 py-2 text-xs sm:text-sm font-bold text-[var(--color-ink)] bg-[var(--color-primary)] rounded-xl hover:opacity-90 active:scale-95 transition cursor-pointer shadow-sm flex items-center gap-1.5"
//               >
//                 {loading ? <Spinner /> : (
//                   <>
//                     <Save className="w-4 h-4" />
//                     <span>Save Changes</span>
//                   </>
//                 )}
//               </button>
//             </div>
//           </form>
//         </DialogPanel>
//       </div>
//     </Dialog>
//   );
// }

import { Dialog, DialogBackdrop, DialogPanel } from "@headlessui/react";
import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import Spinner from "../../components/common/Spinner";
import { getUserbyemail } from "../../redux/userSlice";
import { addTopup, clearErrors, clearMessage } from "../../redux/topupSlice";
import { X, Mail, Layers, DollarSign, ShieldCheck } from "lucide-react";

export default function UserRetopupModel({ openModel, modelClose }) {
  const dispatch = useDispatch();
  const { allplans } = useSelector((state) => state.allplans);
  const { emailuser } = useSelector((state) => state.allusers);
  const { auth } = useSelector((state) => state.auth);
  const { loading, error, message } = useSelector((state) => state.alltopup);
  const [investment_amount, setInvestment_amount] = useState(null);
  const [amount, setAmount] = useState();
  const [plan, setPlan] = useState();
  const [userby, setUserby] = useState();

  useEffect(() => {
    if (userby && userby !== auth?.email) {
      dispatch(getUserbyemail(userby));
    }
  }, [userby]);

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

  const handleSaveChanges = (e) => {
    if (amount < plan?.min || (plan?.max !== null && amount > plan?.max)) {
      alert(
        `Amount must be between ${plan?.min} and ${plan?.max ? plan?.max : "infinity"}.`
      );
      return;
    }
    e.preventDefault();
    const form = e.target.closest("form");
    if (form.checkValidity()) {
      const allValues = {
        userby_id: auth?.id,
        userto_id: emailuser?.id,
        id: plan?.id,
        amount: plan?.id === 4 ? plan?.monthly_price : investment_amount,
      };
      dispatch(addTopup({ values: allValues }));
      modelClose();
    } else {
      form.reportValidity();
    }
  };

  return (
    <Dialog open={openModel} onClose={modelClose} className="relative z-50">
      <DialogBackdrop
        transition
        className="fixed inset-0 bg-black/60 backdrop-blur-md transition-opacity data-[closed]:opacity-0 data-[enter]:duration-300 data-[leave]:duration-200 data-[enter]:ease-out data-[leave]:ease-in"
      />

      <div className="fixed inset-0 z-10 w-screen max-h-screen overflow-hidden flex items-center justify-center p-3 sm:p-4">
        <DialogPanel
          transition
          className="relative w-full max-w-xs sm:max-w-md max-h-[90vh] flex flex-col transform overflow-hidden rounded-2xl sm:rounded-3xl bg-[var(--color-surface)] border border-[var(--color-border-subtle)] text-[var(--color-ink)] shadow-2xl transition-all data-[closed]:scale-95 data-[closed]:opacity-0"
        >
          {/* Header */}
          <div className="flex justify-between items-center px-4 sm:px-6 py-3.5 border-b border-[var(--color-border-subtle)]/40 shrink-0">
            <h2 className="text-base sm:text-lg font-bold text-[var(--color-ink)]">
              Other Top-Up
            </h2>
            <button
              onClick={modelClose}
              className="w-8 h-8 rounded-full flex items-center justify-center text-[var(--color-muted)] hover:text-[var(--color-ink)] hover:bg-[var(--color-border-subtle)]/40 transition cursor-pointer"
              aria-label="Close"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Form content */}
          <form className="flex flex-col flex-1 overflow-hidden">
            <div className="p-4 sm:p-6 overflow-y-auto space-y-3.5 flex-1">
              {/* User email field */}
              <div>
                <label
                  htmlFor="email"
                  className="block text-xs font-semibold text-[var(--color-muted)] mb-1"
                >
                  User Email
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--color-primary)] pointer-events-none" />
                  <input
                    type="text"
                    id="email"
                    name="email"
                    className="w-full pl-9 pr-3.5 py-2.5 bg-[var(--color-abyss)] border border-[var(--color-border-subtle)] rounded-xl text-xs sm:text-sm text-[var(--color-ink)] placeholder:text-[var(--color-muted)]/50 outline-none focus:ring-2 focus:ring-[var(--color-primary)] transition-all"
                    placeholder="Enter user email & username"
                    onChange={(e) => setUserby(e.target.value)}
                  />
                </div>
              </div>

              {/* Plan selection */}
              {emailuser && (
                <div>
                  <label
                    htmlFor="plan"
                    className="block text-xs font-semibold text-[var(--color-muted)] mb-1"
                  >
                    Select Plan
                  </label>
                  <div className="relative">
                    <Layers className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--color-primary)] pointer-events-none" />
                    <select
                      id="plan"
                      name="id"
                      className="w-full pl-9 pr-8 py-2.5 bg-[var(--color-abyss)] border border-[var(--color-border-subtle)] rounded-xl text-xs sm:text-sm text-[var(--color-ink)] outline-none focus:ring-2 focus:ring-[var(--color-primary)] transition-all cursor-pointer appearance-none"
                      onChange={(e) => {
                        const selectedPlanId = e.target.value;
                        const selectedPlan = allplans.find(
                          (plan) => plan.id.toString() === selectedPlanId
                        );
                        setPlan(selectedPlan);
                      }}
                      required
                    >
                      <option className="bg-[var(--color-surface)] text-[var(--color-ink)]" value="">Select a plan</option>
                      {allplans
                        ?.filter((item) => {
                          if (emailuser && emailuser?.entry_fees === 0) {
                            return item.name === "agreement";
                          } else {
                            return item.name !== "agreement";
                          }
                        })
                        .map((plan) => (
                          <option className="bg-[var(--color-surface)] text-[var(--color-ink)]" key={plan.id} value={plan.id}>
                            {plan.name} - ${plan.monthly_price} Plan
                          </option>
                        ))}
                    </select>
                  </div>
                </div>
              )}

              {/* Investment amount */}
              {emailuser && emailuser?.is_active === "active" && (
                <div>
                  <label
                    htmlFor="investment_amount"
                    className="block text-xs font-semibold text-[var(--color-muted)] mb-1"
                  >
                    Investment Amount
                  </label>
                  <div className="relative">
                    <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--color-primary)] pointer-events-none" />
                    <input
                      type="number"
                      id="investment_amount"
                      name="investment_amount"
                      className="w-full pl-9 pr-3.5 py-2.5 bg-[var(--color-abyss)] border border-[var(--color-border-subtle)] rounded-xl text-xs sm:text-sm text-[var(--color-ink)] placeholder:text-[var(--color-muted)]/50 outline-none focus:ring-2 focus:ring-[var(--color-primary)] transition-all"
                      placeholder="Multiple of 100, min 200"
                      onChange={(e) => setInvestment_amount(e.target.value)}
                      required
                    />
                  </div>
                  <p className="text-[10px] text-[var(--color-muted)] mt-1">
                    Must be a multiple of 100, minimum value 200.
                  </p>
                </div>
              )}
            </div>

            {/* Action Button */}
            <div className="p-4 border-t border-[var(--color-border-subtle)]/40 bg-[var(--color-abyss)]/30 shrink-0 space-y-2">
              <button
                type="submit"
                disabled={!emailuser}
                onClick={handleSaveChanges}
                className={`w-full flex items-center justify-center py-2.5 px-4 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                  emailuser
                    ? "bg-[var(--color-primary)] text-[var(--color-ink)] hover:opacity-90 active:scale-95 shadow-md cursor-pointer"
                    : "bg-[var(--color-abyss)] border border-[var(--color-border-subtle)] text-[var(--color-muted)]/40 cursor-not-allowed opacity-50"
                }`}
              >
                {loading ? <Spinner /> : "Complete Top-Up"}
              </button>

              {emailuser && (
                <p className="flex items-center justify-center text-[10px] text-[var(--color-muted)] gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-[var(--color-primary)]" />
                  <span>Secured with end-to-end encryption</span>
                </p>
              )}
            </div>
          </form>
        </DialogPanel>
      </div>
    </Dialog>
  );
}



// import { Dialog, DialogBackdrop, DialogPanel } from "@headlessui/react";
// import React, { useState, useEffect } from "react";
// import { useSelector, useDispatch } from "react-redux";
// import Spinner from "../../components/common/Spinner";
// import { getUserbyemail } from "../../redux/userSlice";
// import { addTopup, clearErrors, clearMessage } from "../../redux/topupSlice";


// export default function UserRetopupModel({ openModel, modelClose }) {
//   const dispatch = useDispatch();
//   const { allplans } = useSelector((state) => state.allplans);
//   const { emailuser, singleuser } = useSelector((state) => state.allusers);
//   const { auth } = useSelector((state) => state.auth);
//   const { loading, error, message } = useSelector((state) => state.alltopup);
//   const [investment_amount, setInvestment_amount] = useState(null);
//   const [amount, setAmount] = useState();
//   const [plan, setPlan] = useState();
//   const [userby, setUserby] = useState();

//   useEffect(() => {
//     if (userby && userby !== auth?.email) {
//       dispatch(getUserbyemail(userby));
//     }
//   }, [userby]);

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

//   useEffect(() => {
//     if (emailuser && emailuser?.entry_fees === 0) {
//     }
//   }, [emailuser]);

//   const handleSaveChanges = (e) => {
//     if (amount < plan?.min || (plan?.max !== null && amount > plan?.max)) {
//       alert(
//         `Amount must be between ${plan?.min} and ${plan?.max ? plan?.max : "infinity"
//         }.`
//       );
//       return;
//     }
//     e.preventDefault();
//     const form = e.target.closest("form");
//     if (form.checkValidity()) {
//       const allValues = {
//         userby_id: auth?.id,
//         userto_id: emailuser?.id,
//         id: plan?.id,
//         amount: plan?.id === 4 ? plan?.monthly_price : investment_amount,
//       };
//       dispatch(addTopup({ values: allValues }));
//       modelClose();
//     } else {
//       form.reportValidity();
//     }
//   };

//   return (
//     <Dialog open={openModel} onClose={modelClose} className="relative z-50">
//       <DialogBackdrop
//         transition
//         className="fixed inset-0 bg-[var(--color-abyss)] backdrop-blur-sm transition-opacity data-[closed]:opacity-0 data-[enter]:duration-300 data-[leave]:duration-200 data-[enter]:ease-out data-[leave]:ease-in"
//       />

//       <div className="fixed inset-0 z-10 w-screen overflow-y-auto">
//         <div className="flex min-h-full items-center justify-center p-4 mt-48 lg:mt-0 text-center">
//           <DialogPanel
//             transition
//             className="relative transform overflow-hidden rounded-[2rem] bg-[var(--color-surface)] border border-[var(--color-primary)]/25 text-left shadow-2xl transition-all data-[closed]:translate-y-4 data-[closed]:opacity-0 data-[enter]:duration-300 data-[leave]:duration-200 data-[enter]:ease-out data-[leave]:ease-in sm:my-8 sm:w-full sm:max-w-md data-[closed]:sm:translate-y-0 data-[closed]:sm:scale-95 text-[var(--color-ink)]"
//           >
//             {/* Header */}
//             <div className="flex justify-between items-center p-5 border-b border-[var(--color-primary)]/10">
//               <h2 className="text-xl font-black uppercase tracking-wider font-['Rajdhani',sans-serif] text-[var(--color-ink)]">
//                 Other Top-Up
//               </h2>
//               <button
//                 onClick={modelClose}
//                 className="rounded-full p-2 text-[var(--color-text-secondary)]/50 hover:bg-[var(--color-ink)] hover:text-[var(--color-ink)] transition"
//               >
//                 ✕
//               </button>
//             </div>

//             {/* Form content */}
//             <div className="p-6">
//               <form>
//                 <div className="space-y-6">
//                   {/* User email field */}
//                   <div className="space-y-2">
//                     <label
//                       htmlFor="email"
//                       className="block text-sm font-semibold text-[var(--color-text-secondary)] mb-1"
//                     >
//                       User Email
//                     </label>
//                     <div className="relative">
//                       <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
//                         <svg
//                           xmlns="http://www.w3.org/2000/svg"
//                           width="18"
//                           height="18"
//                           viewBox="0 0 24 24"
//                           fill="none"
//                           stroke="currentColor"
//                           strokeWidth="2"
//                           strokeLinecap="round"
//                           strokeLinejoin="round"
//                           className="text-[var(--color-primary)]"
//                         >
//                           <path d="M22 17a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9.5C2 7 4 5 6.5 5H18c2.2 0 4 1.8 4 4v8Z"></path>
//                           <polyline points="15,9 18,9 18,11"></polyline>
//                           <path d="M6 8v8"></path>
//                           <path d="M2 11V9a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v2"></path>
//                         </svg>
//                       </div>
//                       <input
//                         type="text"
//                         id="email"
//                         name="email"
//                         className="block w-full pl-10 pr-4 py-3 bg-[var(--color-bg)]/50 border border-[var(--color-primary)]/20 focus:border-user-champagne-gold rounded-xl text-[var(--color-ink)] outline-none transition duration-200 shadow-inner sm:text-sm"
//                         placeholder="Enter user email & username"
//                         onChange={(e) => setUserby(e.target.value)}
//                       />
//                     </div>
//                   </div>

//                   {/* Plan selection */}
//                   {emailuser && (
//                     <div className="space-y-2">
//                       <label
//                         htmlFor="plan"
//                         className="block text-sm font-semibold text-[var(--color-text-secondary)] mb-1"
//                       >
//                         Select Plan
//                       </label>
//                       <div className="relative">
//                         <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
//                           <svg
//                             xmlns="http://www.w3.org/2000/svg"
//                             width="18"
//                             height="18"
//                             viewBox="0 0 24 24"
//                             fill="none"
//                             stroke="currentColor"
//                             strokeWidth="2"
//                             strokeLinecap="round"
//                             strokeLinejoin="round"
//                             className="text-[var(--color-primary)]"
//                           >
//                             <path d="M20.91 8.84 8.56 2.23a1.93 1.93 0 0 0-1.81 0L3.1 4.13a1.94 1.94 0 0 0-.2 3.33l12.35 6.61c.52.28 1.13.25 1.62 0l3.8-1.91c.8-.39 1.21-1.22.99-2.02a1.93 1.93 0 0 0-.75-1.3z"></path>
//                             <path d="M3.09 8.84v12.58c0 .47.28.9.7 1.1l3.78 1.9c.5.23 1.1.23 1.6 0l12.09-6.05c.5-.23.83-.74.83-1.3V4.49"></path>
//                           </svg>
//                         </div>
//                         <select
//                           id="plan"
//                           name="id"
//                           className="block w-full pl-10 pr-10 py-3 bg-[var(--color-bg)]/50 border border-[var(--color-primary)]/20 focus:border-user-champagne-gold rounded-xl text-[var(--color-ink)] outline-none transition duration-200 shadow-inner sm:text-sm cursor-pointer appearance-none"
//                           onChange={(e) => {
//                             const selectedPlanId = e.target.value;
//                             const selectedPlan = allplans.find(
//                               (plan) => plan.id.toString() === selectedPlanId
//                             );
//                             setPlan(selectedPlan);
//                           }}
//                           required
//                         >
//                           <option className="bg-[var(--color-surface)] text-[var(--color-ink)]" value="">Select a plan</option>
//                           {allplans
//                             ?.filter((item) => {
//                               if (emailuser && emailuser?.entry_fees === 0) {
//                                 return item.name === "agreement";
//                               } else {
//                                 return item.name !== "agreement";
//                               }
//                             })
//                             .map((plan) => (
//                               <option className="bg-[var(--color-surface)] text-[var(--color-ink)]" key={plan.id} value={plan.id}>
//                                 {plan.name} - ${plan.monthly_price} Activation
//                                 Plan
//                               </option>
//                             ))}
//                         </select>
//                         <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
//                           <svg
//                             xmlns="http://www.w3.org/2000/svg"
//                             width="18"
//                             height="18"
//                             viewBox="0 0 24 24"
//                             fill="none"
//                             stroke="currentColor"
//                             strokeWidth="2"
//                             strokeLinecap="round"
//                             strokeLinejoin="round"
//                             className="text-[var(--color-text-secondary)]/50"
//                           >
//                             <path d="m6 9 6 6 6-6"></path>
//                           </svg>
//                         </div>
//                       </div>
//                     </div>
//                   )}

//                   {/* Investment amount */}
//                   {emailuser && emailuser?.is_active === "active" && (
//                     <div className="space-y-2">
//                       <label
//                         htmlFor="investment_amount"
//                         className="block text-sm font-semibold text-[var(--color-text-secondary)] mb-1"
//                       >
//                         Investment Amount
//                       </label>
//                       <div className="relative">
//                         <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
//                           <svg
//                             xmlns="http://www.w3.org/2000/svg"
//                             width="18"
//                             height="18"
//                             viewBox="0 0 24 24"
//                             fill="none"
//                             stroke="currentColor"
//                             strokeWidth="2"
//                             strokeLinecap="round"
//                             strokeLinejoin="round"
//                             className="text-[var(--color-primary)]"
//                           >
//                             <path d="M12 2v20"></path>
//                             <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
//                           </svg>
//                         </div>
//                         <input
//                           type="number"
//                           id="investment_amount"
//                           name="investment_amount"
//                           className="block w-full pl-10 pr-4 py-3 bg-[var(--color-bg)]/50 border border-[var(--color-primary)]/20 focus:border-user-champagne-gold rounded-xl text-[var(--color-ink)] outline-none transition duration-200 shadow-inner sm:text-sm"
//                           placeholder="Multiple of 100, minimum 200"
//                           onChange={(e) => setInvestment_amount(e.target.value)}
//                           required
//                         />
//                       </div>
//                       <p className="text-xs text-[var(--color-text-secondary)]/60 mt-1">
//                         Enter an amount that is a multiple of 100, with a
//                         minimum value of 200.
//                       </p>
//                     </div>
//                   )}
//                 </div>
//                 <div className="mt-8">
//                   <button
//                     type="submit"
//                     disabled={!emailuser}
//                     onClick={handleSaveChanges}
//                     className={`w-full flex items-center justify-center px-4 py-3.5 rounded-xl font-bold transition-all duration-200 ${emailuser
//                       ? "bg-user-cobalt hover:bg-user-cobalt/85 text-[var(--color-ink)] shadow-lg shadow-user-cobalt/25 cursor-pointer"
//                       : "bg-[var(--color-bg)] border border-[var(--color-primary)]/15 text-[var(--color-text-secondary)]/40 cursor-not-allowed opacity-50"
//                       }`}
//                   >
//                     {loading ? (
//                       <Spinner />
//                     ) : (
//                       <>
//                         <svg
//                           xmlns="http://www.w3.org/2000/svg"
//                           width="18"
//                           height="18"
//                           viewBox="0 0 24 24"
//                           fill="none"
//                           stroke="currentColor"
//                           strokeWidth="2"
//                           strokeLinecap="round"
//                           strokeLinejoin="round"
//                           className="mr-2"
//                         >
//                           <path d="M12 2v4"></path>
//                           <path d="m4.93 10.93 2.83-2.83"></path>
//                           <path d="M2 18h4"></path>
//                           <path d="M19.07 10.93l-2.83-2.83"></path>
//                           <path d="M22 18h-4"></path>
//                           <path d="M12 22v-4"></path>
//                           <path d="m16 16 2-2"></path>
//                           <path d="m6 16 2-2"></path>
//                           <path d="M12 12a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z"></path>
//                         </svg>
//                         Complete Top-Up
//                       </>
//                     )}
//                   </button>
//                 </div>
//               </form>
//             </div>

//             {/* Footer */}
//             {emailuser && (
//               <div className="bg-[var(--color-bg)]/40 px-6 py-4 border-t border-[var(--color-primary)]/10 text-xs text-[var(--color-text-secondary)]/70 rounded-b-[2rem]">
//                 <p className="flex items-center">
//                   <svg
//                     xmlns="http://www.w3.org/2000/svg"
//                     width="16"
//                     height="16"
//                     viewBox="0 0 24 24"
//                     fill="none"
//                     stroke="currentColor"
//                     strokeWidth="2"
//                     strokeLinecap="round"
//                     strokeLinejoin="round"
//                     className="mr-2 text-[var(--color-primary)]"
//                   >
//                     <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
//                   </svg>
//                   Your transaction is secured with end-to-end encryption
//                 </p>
//               </div>
//             )}
//           </DialogPanel>
//         </div>
//       </div>
//     </Dialog>
//   );
// }


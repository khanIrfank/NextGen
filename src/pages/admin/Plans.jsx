// import { Link } from "react-router-dom";
// import { useState, useEffect } from "react";
// import Loader from "../../components/common/Loader";
// import { usePlans } from "../../hooks/usePlans";

// export default function Plans() {
//   const {
//     plans,
//     loading,
//     error,
//     message,
//     clearErrors,
//     clearMessage,
//     deletePlan,
//   } = usePlans();

//   useEffect(() => {
//     if (error) {
//       const errorInterval = setInterval(() => {
//         clearErrors();
//       }, 3000);
//       return () => clearInterval(errorInterval);
//     }
//     if (message) {
//       const messageInterval = setInterval(() => {
//         clearMessage();
//       }, 3000);
//       return () => clearInterval(messageInterval);
//     }
//   }, [error, message, clearErrors, clearMessage]);

//   const getPlanStyle = (planName) => {
//     if (!planName) {
//       return {
//         bgColor: "bg-blue-900",
//         borderColor: "border-[var(--color-primary)]",
//         badgeColor: "bg-[var(--color-primary-dark)] text-blue-100",
//         buttonColor: "bg-[var(--color-primary-dark)] hover:bg-[var(--color-primary-dark)]",
//         iconColor: "text-[var(--color-primary-light)]",
//       };
//     }

//     switch (planName.toLowerCase()) {
//       case "entry":
//         return {
//           bgColor: "bg-blue-900",
//           borderColor: "border-[var(--color-primary)]",
//           badgeColor: "bg-[var(--color-primary-dark)] text-blue-100",
//           buttonColor: "bg-[var(--color-primary-dark)] hover:bg-[var(--color-primary-dark)]",
//           iconColor: "text-[var(--color-primary-light)]",
//         };
//       case "silver":
//         return {
//           bgColor: "bg-blue-900",
//           borderColor: "border-[var(--color-muted)]",
//           badgeColor: "bg-[var(--color-navy-light)] text-[var(--color-ink)]",
//           buttonColor: "bg-[var(--color-navy-light)] hover:bg-[var(--color-navy-light)]",
//           iconColor: "text-[var(--color-muted)]",
//         };
//       case "golden":
//         return {
//           bgColor: "bg-blue-900",
//           borderColor: "border-[var(--color-warning)]",
//           badgeColor: "bg-[var(--color-warning-text)] text-yellow-100",
//           buttonColor: "bg-[var(--color-warning-text)] hover:bg-[var(--color-warning-text)]",
//           iconColor: "text-[var(--color-warning-bg)]",
//         };
//       case "premium":
//         return {
//           bgColor: "bg-blue-900",
//           borderColor: "border-[var(--color-primary)]",
//           badgeColor: "bg-[var(--color-primary-dark)] text-purple-100",
//           buttonColor: "bg-[var(--color-primary-dark)] hover:bg-[var(--color-primary-dark)]",
//           iconColor: "text-[var(--color-primary-light)]",
//         };
//       default:
//         return {
//           bgColor: "bg-blue-900",
//           borderColor: "border-[var(--color-primary)]",
//           badgeColor: "bg-[var(--color-primary-dark)] text-blue-100",
//           buttonColor: "bg-[var(--color-primary-dark)] hover:bg-[var(--color-primary-dark)]",
//           iconColor: "text-[var(--color-primary-light)]",
//         };
//     }
//   };

//   return (
//     <>
//       {loading ? (
//         <Loader isLoading={loading} />
//       ) : (
//         <div className="min-h-screen bg-blue-950 p-4 md:p-8">
//           <div className="max-w-6xl mx-auto">
//             {/* Header Section - Smaller */}
//             <div className="text-center mb-8">
//               <h1 className="text-3xl md:text-4xl font-bold text-[var(--color-ink)] mb-2">
//                 Investment Plans
//               </h1>
//               <p className="text-md text-[var(--color-primary-light)] max-w-2xl mx-auto">
//                 Select the perfect plan for your investment goals
//               </p>
//             </div>

//             {/* Plans Grid - Black Background with Smaller Boxes */}
//             <div className="bg-blue rounded-2xl p-6">
//               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
//                 {plans?.map((plan) => {
//                   if (!plan) return null;

//                   const style = getPlanStyle(plan.name);
//                   const monthlyPrice = plan.monthly_price || plan.price || plan.amount || 0;

//                   const calculateEarnings = () => {
//                     const roiDay = plan.ROI_day || 0;
//                     const planPeriod = plan.plan_period || 0;
//                     if (roiDay === 0 || monthlyPrice === 0) return 0;
//                     const dailyEarning = (monthlyPrice * roiDay) / 100;
//                     return (dailyEarning * 30 * planPeriod).toFixed(2);
//                   };

//                   return (
//                     <div
//                       key={plan.id || Math.random()}
//                       className={`relative rounded-xl overflow-hidden ${style.bgColor} border ${style.borderColor} shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1`}
//                     >
//                       {/* Popular Badge - Smaller */}
//                       {plan.name && plan.name.toLowerCase() === "golden" && (
//                         <div className="absolute top-0 right-0">
//                           <div className="bg-[var(--color-warning)] text-black text-xs font-bold px-3 py-1 rounded-bl-xl shadow-lg">
//                             POPULAR
//                           </div>
//                         </div>
//                       )}

//                       {/* Plan Header - Compact */}
//                       <div className="pt-5 pb-2 px-4 text-center border-b border-[var(--color-ink)]">
//                         <h3 className="text-xl font-bold capitalize mb-1 text-[var(--color-ink)]">
//                           {plan.name || "Plan"}
//                         </h3>
//                         <div className="flex justify-center items-end mt-1">
//                           <span className="text-3xl font-bold text-[var(--color-ink)]">
//                             ${monthlyPrice}
//                           </span>
//                           <span className="text-[var(--color-primary-light)] ml-1 text-sm mb-0.5">/month</span>
//                         </div>
//                         <p className="text-[var(--color-primary-light)] mt-2 text-xs">
//                           {plan.description || "Start your investment journey"}
//                         </p>
//                       </div>

//                       {/* Features List - Compact */}
//                       <div className="p-4">
//                         <ul className="space-y-2">
//                           <li className="flex items-center text-sm p-1 rounded-lg hover:bg-[var(--color-ink)] transition">
//                             <svg
//                               className={`w-4 h-4 ${style.iconColor} mr-2`}
//                               fill="currentColor"
//                               viewBox="0 0 20 20"
//                             >
//                               <path
//                                 fillRule="evenodd"
//                                 d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
//                                 clipRule="evenodd"
//                               />
//                             </svg>
//                             <div>
//                               <span className="text-[var(--color-primary-light)] text-xs">Daily ROI: </span>
//                               <span className="font-bold text-[var(--color-ink)] text-sm">
//                                 {plan.ROI_day || 0}%
//                               </span>
//                             </div>
//                           </li>

//                           <li className="flex items-center text-sm p-1 rounded-lg hover:bg-[var(--color-ink)] transition">
//                             <svg
//                               className={`w-4 h-4 ${style.iconColor} mr-2`}
//                               fill="currentColor"
//                               viewBox="0 0 20 20"
//                             >
//                               <path
//                                 fillRule="evenodd"
//                                 d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
//                                 clipRule="evenodd"
//                               />
//                             </svg>
//                             <div>
//                               <span className="text-[var(--color-primary-light)] text-xs">Overall ROI: </span>
//                               <span className="font-bold text-[var(--color-ink)] text-sm">
//                                 {plan.ROI_overall || 0}%
//                               </span>
//                             </div>
//                           </li>

//                           <li className="flex items-center text-sm p-1 rounded-lg hover:bg-[var(--color-ink)] transition">
//                             <svg
//                               className={`w-4 h-4 ${style.iconColor} mr-2`}
//                               fill="currentColor"
//                               viewBox="0 0 20 20"
//                             >
//                               <path
//                                 fillRule="evenodd"
//                                 d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
//                                 clipRule="evenodd"
//                               />
//                             </svg>
//                             <div>
//                               <span className="text-[var(--color-primary-light)] text-xs">Sponsor Bonus: </span>
//                               <span className="font-bold text-[var(--color-ink)] text-sm">
//                                 ${plan.Sponser_bonus || 0}
//                               </span>
//                             </div>
//                           </li>

//                           <li className="flex items-center text-sm p-1 rounded-lg hover:bg-[var(--color-ink)] transition">
//                             <svg
//                               className={`w-4 h-4 ${style.iconColor} mr-2`}
//                               fill="currentColor"
//                               viewBox="0 0 20 20"
//                             >
//                               <path
//                                 fillRule="evenodd"
//                                 d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
//                                 clipRule="evenodd"
//                               />
//                             </svg>
//                             <div>
//                               <span className="text-[var(--color-primary-light)] text-xs">Plan Period: </span>
//                               <span className="font-bold text-[var(--color-ink)] text-sm">
//                                 {plan.plan_period || 0} months
//                               </span>
//                             </div>
//                           </li>

//                           {(plan.ROI_day || 0) > 0 && (
//                             <li className="flex items-center text-sm p-1 rounded-lg bg-blue-800/30 border border-[var(--color-primary)]">
//                               <svg
//                                 className="w-4 h-4 text-[var(--color-success)] mr-2"
//                                 fill="currentColor"
//                                 viewBox="0 0 20 20"
//                               >
//                                 <path
//                                   fillRule="evenodd"
//                                   d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
//                                   clipRule="evenodd"
//                                 />
//                               </svg>
//                               <div>
//                                 <span className="text-[var(--color-primary-light)] text-xs">Potential Earnings: </span>
//                                 <span className="font-bold text-[var(--color-success)] text-sm">
//                                   ${calculateEarnings()}
//                                 </span>
//                               </div>
//                             </li>
//                           )}
//                         </ul>
//                       </div>

//                       {/* Button Section - Smaller */}
//                       <div className="px-4 pb-4 pt-0">
//                         <button
//                           className={`w-full py-2 px-3 rounded-lg text-[var(--color-ink)] font-semibold text-sm transition-all duration-300 ${style.buttonColor} shadow-md hover:shadow-lg transform hover:scale-105`}
//                         >
//                           Get Started
//                         </button>
//                       </div>
//                     </div>
//                   );
//                 })}
//               </div>
//             </div>
//           </div>
//         </div>
//       )}
//     </>
//   );
// }


// import { Link } from "react-router-dom";
// import { useState, useEffect } from "react";
// import Loader from "../../components/common/Loader";
// import { usePlans } from "../../hooks/usePlans";

// export default function Plans() {
//   const {
//     plans,
//     loading,
//     error,
//     message,
//     clearErrors,
//     clearMessage,
//     deletePlan,
//     updatePlan,
//   } = usePlans();

//   // ---- Edit modal state ----
//   const [editingPlan, setEditingPlan] = useState(null); // poora plan object jo edit ho raha hai
//   const [formValues, setFormValues] = useState({});
//   const [saving, setSaving] = useState(false);

//   useEffect(() => {
//     if (error) {
//       const errorInterval = setInterval(() => {
//         clearErrors();
//       }, 3000);
//       return () => clearInterval(errorInterval);
//     }
//     if (message) {
//       const messageInterval = setInterval(() => {
//         clearMessage();
//       }, 3000);
//       return () => clearInterval(messageInterval);
//     }
//   }, [error, message, clearErrors, clearMessage]);

//   const getPlanStyle = (planName) => {
//     if (!planName) {
//       return {
//         bgColor: "bg-blue-900",
//         borderColor: "border-[var(--color-primary)]",
//         badgeColor: "bg-[var(--color-primary-dark)] text-blue-100",
//         buttonColor: "bg-[var(--color-primary-dark)] hover:bg-[var(--color-primary-dark)]",
//         iconColor: "text-[var(--color-primary-light)]",
//       };
//     }

//     switch (planName.toLowerCase()) {
//       case "entry":
//         return {
//           bgColor: "bg-blue-900",
//           borderColor: "border-[var(--color-primary)]",
//           badgeColor: "bg-[var(--color-primary-dark)] text-blue-100",
//           buttonColor: "bg-[var(--color-primary-dark)] hover:bg-[var(--color-primary-dark)]",
//           iconColor: "text-[var(--color-primary-light)]",
//         };
//       case "silver":
//         return {
//           bgColor: "bg-blue-900",
//           borderColor: "border-[var(--color-muted)]",
//           badgeColor: "bg-[var(--color-navy-light)] text-[var(--color-ink)]",
//           buttonColor: "bg-[var(--color-navy-light)] hover:bg-[var(--color-navy-light)]",
//           iconColor: "text-[var(--color-muted)]",
//         };
//       case "golden":
//         return {
//           bgColor: "bg-blue-900",
//           borderColor: "border-[var(--color-warning)]",
//           badgeColor: "bg-[var(--color-warning-text)] text-yellow-100",
//           buttonColor: "bg-[var(--color-warning-text)] hover:bg-[var(--color-warning-text)]",
//           iconColor: "text-[var(--color-warning-bg)]",
//         };
//       case "premium":
//         return {
//           bgColor: "bg-blue-900",
//           borderColor: "border-[var(--color-primary)]",
//           badgeColor: "bg-[var(--color-primary-dark)] text-purple-100",
//           buttonColor: "bg-[var(--color-primary-dark)] hover:bg-[var(--color-primary-dark)]",
//           iconColor: "text-[var(--color-primary-light)]",
//         };
//       default:
//         return {
//           bgColor: "bg-blue-900",
//           borderColor: "border-[var(--color-primary)]",
//           badgeColor: "bg-[var(--color-primary-dark)] text-blue-100",
//           buttonColor: "bg-[var(--color-primary-dark)] hover:bg-[var(--color-primary-dark)]",
//           iconColor: "text-[var(--color-primary-light)]",
//         };
//     }
//   };

//   // ---- Edit handlers ----
//   const openEdit = (plan) => {
//     setEditingPlan(plan);
//     setFormValues({
//       name: plan.name || "",
//       description: plan.description || "",
//       monthly_price: plan.monthly_price || "",
//       ROI_day: plan.ROI_day || "",
//       ROI_overall: plan.ROI_overall || "",
//       Sponser_bonus: plan.Sponser_bonus || "",
//       max: plan.max ?? "",
//       min: plan.min ?? "",
//     });
//   };

//   const closeEdit = () => {
//     setEditingPlan(null);
//     setFormValues({});
//   };

//   const handleFieldChange = (e) => {
//     const { name, value } = e.target;
//     setFormValues((prev) => ({ ...prev, [name]: value }));
//   };

//   const handleUpdateSubmit = async (e) => {
//     e.preventDefault();
//     if (!editingPlan) return;
//     setSaving(true);
//     try {
//       await updatePlan(editingPlan.id, formValues);
//       closeEdit();
//     } catch {
//       // error already handled by usePlans/redux state (`error`)
//     } finally {
//       setSaving(false);
//     }
//   };

//   return (
//     <>
//       {loading ? (
//         <Loader isLoading={loading} />
//       ) : (
//         <div className="min-h-screen bg-blue-950 p-4 md:p-8">
//           <div className="max-w-6xl mx-auto">
//             {/* Header Section - Smaller */}
//             <div className="text-center mb-8">
//               <h1 className="text-3xl md:text-4xl font-bold text-[var(--color-ink)] mb-2">
//                 Investment Plans
//               </h1>
//               <p className="text-md text-[var(--color-primary-light)] max-w-2xl mx-auto">
//                 Select the perfect plan for your investment goals
//               </p>
//             </div>

//             {error && (
//               <div className="max-w-6xl mx-auto mb-4 bg-red-900/40 border border-[var(--color-error)] text-[var(--color-error-bg)] text-sm px-4 py-2 rounded-lg">
//                 {error}
//               </div>
//             )}
//             {message && (
//               <div className="max-w-6xl mx-auto mb-4 bg-green-900/40 border border-[var(--color-success)] text-[var(--color-success-bg)] text-sm px-4 py-2 rounded-lg">
//                 {message}
//               </div>
//             )}

//             {/* Plans Grid - Black Background with Smaller Boxes */}
//             <div className="bg-blue rounded-2xl p-6">
//               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
//                 {plans?.map((plan) => {
//                   if (!plan) return null;

//                   const style = getPlanStyle(plan.name);
//                   const monthlyPrice = plan.monthly_price || plan.price || plan.amount || 0;

//                   return (
//                     <div
//                       key={plan.id || Math.random()}
//                       className={`relative rounded-xl overflow-hidden ${style.bgColor} border ${style.borderColor} shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1`}
//                     >
//                       {/* Popular Badge - Smaller */}
//                       {plan.name && plan.name.toLowerCase() === "golden" && (
//                         <div className="absolute top-0 right-0">
//                           <div className="bg-[var(--color-warning)] text-black text-xs font-bold px-3 py-1 rounded-bl-xl shadow-lg">
//                             POPULAR
//                           </div>
//                         </div>
//                       )}

//                       {/* Edit button - top-left */}
//                       <button
//                         onClick={() => openEdit(plan)}
//                         className="absolute top-2 left-2 z-10 bg-[var(--color-ink)] hover:bg-[var(--color-ink)] text-[var(--color-ink)] text-xs font-semibold px-2.5 py-1 rounded-md backdrop-blur-sm transition-colors"
//                       >
//                         Edit
//                       </button>

//                       {/* Plan Header - Compact */}
//                       <div className="pt-9 pb-2 px-4 text-center border-b border-[var(--color-ink)]">
//                         <h3 className="text-xl font-bold capitalize mb-1 text-[var(--color-ink)]">
//                           {plan.name || "Plan"}
//                         </h3>
//                         <div className="flex justify-center items-end mt-1">
//                           <span className="text-3xl font-bold text-[var(--color-ink)]">
//                             ${monthlyPrice}
//                           </span>
//                           <span className="text-[var(--color-primary-light)] ml-1 text-sm mb-0.5">/month</span>
//                         </div>
//                         <p className="text-[var(--color-primary-light)] mt-2 text-xs">
//                           {plan.description || "Start your investment journey"}
//                         </p>
//                       </div>

//                       {/* Features List - Compact */}
//                       <div className="p-4">
//                         <ul className="space-y-2">
//                           <li className="flex items-center text-sm p-1 rounded-lg hover:bg-[var(--color-ink)] transition">
//                             <svg
//                               className={`w-4 h-4 ${style.iconColor} mr-2`}
//                               fill="currentColor"
//                               viewBox="0 0 20 20"
//                             >
//                               <path
//                                 fillRule="evenodd"
//                                 d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
//                                 clipRule="evenodd"
//                               />
//                             </svg>
//                             <div>
//                               <span className="text-[var(--color-primary-light)] text-xs">Daily ROI: </span>
//                               <span className="font-bold text-[var(--color-ink)] text-sm">
//                                 {plan.ROI_day || 0}%
//                               </span>
//                             </div>
//                           </li>

//                           <li className="flex items-center text-sm p-1 rounded-lg hover:bg-[var(--color-ink)] transition">
//                             <svg
//                               className={`w-4 h-4 ${style.iconColor} mr-2`}
//                               fill="currentColor"
//                               viewBox="0 0 20 20"
//                             >
//                               <path
//                                 fillRule="evenodd"
//                                 d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
//                                 clipRule="evenodd"
//                               />
//                             </svg>
//                             <div>
//                               <span className="text-[var(--color-primary-light)] text-xs">Overall ROI: </span>
//                               <span className="font-bold text-[var(--color-ink)] text-sm">
//                                 {plan.ROI_overall || 0}%
//                               </span>
//                             </div>
//                           </li>

//                           <li className="flex items-center text-sm p-1 rounded-lg hover:bg-[var(--color-ink)] transition">
//                             <svg
//                               className={`w-4 h-4 ${style.iconColor} mr-2`}
//                               fill="currentColor"
//                               viewBox="0 0 20 20"
//                             >
//                               <path
//                                 fillRule="evenodd"
//                                 d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
//                                 clipRule="evenodd"
//                               />
//                             </svg>
//                             <div>
//                               <span className="text-[var(--color-primary-light)] text-xs">Sponsor Bonus: </span>
//                               <span className="font-bold text-[var(--color-ink)] text-sm">
//                                 ${plan.Sponser_bonus || 0}
//                               </span>
//                             </div>
//                           </li>

//                           {(plan.min || plan.max) && (
//                             <li className="flex items-center text-sm p-1 rounded-lg hover:bg-[var(--color-ink)] transition">
//                               <svg
//                                 className={`w-4 h-4 ${style.iconColor} mr-2`}
//                                 fill="currentColor"
//                                 viewBox="0 0 20 20"
//                               >
//                                 <path
//                                   fillRule="evenodd"
//                                   d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
//                                   clipRule="evenodd"
//                                 />
//                               </svg>
//                               <div>
//                                 <span className="text-[var(--color-primary-light)] text-xs">Investment Range: </span>
//                                 <span className="font-bold text-[var(--color-ink)] text-sm">
//                                   ${plan.min || 0} - ${plan.max || 0}
//                                 </span>
//                               </div>
//                             </li>
//                           )}
//                         </ul>
//                       </div>

//                       {/* Button Section - Smaller */}
//                       <div className="px-4 pb-4 pt-0 flex gap-2">
//                         <button
//                           className={`flex-1 py-2 px-3 rounded-lg text-[var(--color-ink)] font-semibold text-sm transition-all duration-300 ${style.buttonColor} shadow-md hover:shadow-lg transform hover:scale-105`}
//                         >
//                           Get Started
//                         </button>
//                         <button
//                           onClick={() => deletePlan(plan.id)}
//                           className="py-2 px-3 rounded-lg text-[var(--color-ink)] font-semibold text-sm bg-[var(--color-error-text)] hover:bg-[var(--color-error-text)] shadow-md hover:shadow-lg transition-all duration-300"
//                         >
//                           Delete
//                         </button>
//                       </div>
//                     </div>
//                   );
//                 })}
//               </div>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* ───────────────── Edit Plan Modal ───────────────── */}
//       {editingPlan && (
//         <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
//           <div
//             className="fixed inset-0 bg-[var(--color-abyss)] backdrop-blur-sm"
//             onClick={closeEdit}
//           />

//           <div className="relative w-full max-w-md bg-blue-950 border border-[var(--color-primary)] rounded-2xl shadow-2xl p-6">
//             <div className="flex items-center justify-between mb-4">
//               <h2 className="text-lg font-bold text-[var(--color-ink)]">
//                 Edit Plan — {editingPlan.name || "Plan"}
//               </h2>
//               <button
//                 onClick={closeEdit}
//                 className="text-[var(--color-primary-light)] hover:text-[var(--color-ink)] transition-colors"
//               >
//                 ✕
//               </button>
//             </div>

//             <form onSubmit={handleUpdateSubmit} className="space-y-3">
//               <div>
//                 <label className="block text-xs font-semibold text-[var(--color-primary-light)] mb-1 uppercase tracking-wide">
//                   Name
//                 </label>
//                 <input
//                   type="text"
//                   name="name"
//                   value={formValues.name}
//                   onChange={handleFieldChange}
//                   className="w-full px-3 py-2 rounded-lg bg-blue-900 border border-[var(--color-primary)] text-[var(--color-ink)] text-sm outline-none focus:border-[var(--color-primary)]"
//                 />
//               </div>

//               <div>
//                 <label className="block text-xs font-semibold text-[var(--color-primary-light)] mb-1 uppercase tracking-wide">
//                   Description
//                 </label>
//                 <textarea
//                   name="description"
//                   value={formValues.description}
//                   onChange={handleFieldChange}
//                   rows={2}
//                   className="w-full px-3 py-2 rounded-lg bg-blue-900 border border-[var(--color-primary)] text-[var(--color-ink)] text-sm outline-none focus:border-[var(--color-primary)] resize-none"
//                 />
//               </div>

//               <div className="grid grid-cols-2 gap-3">
//                 <div>
//                   <label className="block text-xs font-semibold text-[var(--color-primary-light)] mb-1 uppercase tracking-wide">
//                     Monthly Price
//                   </label>
//                   <input
//                     type="number"
//                     name="monthly_price"
//                     value={formValues.monthly_price}
//                     onChange={handleFieldChange}
//                     className="w-full px-3 py-2 rounded-lg bg-blue-900 border border-[var(--color-primary)] text-[var(--color-ink)] text-sm outline-none focus:border-[var(--color-primary)]"
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-xs font-semibold text-[var(--color-primary-light)] mb-1 uppercase tracking-wide">
//                     Sponsor Bonus
//                   </label>
//                   <input
//                     type="number"
//                     name="Sponser_bonus"
//                     value={formValues.Sponser_bonus}
//                     onChange={handleFieldChange}
//                     className="w-full px-3 py-2 rounded-lg bg-blue-900 border border-[var(--color-primary)] text-[var(--color-ink)] text-sm outline-none focus:border-[var(--color-primary)]"
//                   />
//                 </div>
//               </div>

//               <div className="grid grid-cols-2 gap-3">
//                 <div>
//                   <label className="block text-xs font-semibold text-[var(--color-primary-light)] mb-1 uppercase tracking-wide">
//                     Daily ROI (%)
//                   </label>
//                   <input
//                     type="number"
//                     step="0.01"
//                     name="ROI_day"
//                     value={formValues.ROI_day}
//                     onChange={handleFieldChange}
//                     className="w-full px-3 py-2 rounded-lg bg-blue-900 border border-[var(--color-primary)] text-[var(--color-ink)] text-sm outline-none focus:border-[var(--color-primary)]"
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-xs font-semibold text-[var(--color-primary-light)] mb-1 uppercase tracking-wide">
//                     Overall ROI (%)
//                   </label>
//                   <input
//                     type="number"
//                     step="0.01"
//                     name="ROI_overall"
//                     value={formValues.ROI_overall}
//                     onChange={handleFieldChange}
//                     className="w-full px-3 py-2 rounded-lg bg-blue-900 border border-[var(--color-primary)] text-[var(--color-ink)] text-sm outline-none focus:border-[var(--color-primary)]"
//                   />
//                 </div>
//               </div>

//               <div className="grid grid-cols-2 gap-3">
//                 <div>
//                   <label className="block text-xs font-semibold text-[var(--color-primary-light)] mb-1 uppercase tracking-wide">
//                     Min Investment
//                   </label>
//                   <input
//                     type="number"
//                     name="min"
//                     value={formValues.min}
//                     onChange={handleFieldChange}
//                     className="w-full px-3 py-2 rounded-lg bg-blue-900 border border-[var(--color-primary)] text-[var(--color-ink)] text-sm outline-none focus:border-[var(--color-primary)]"
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-xs font-semibold text-[var(--color-primary-light)] mb-1 uppercase tracking-wide">
//                     Max Investment
//                   </label>
//                   <input
//                     type="number"
//                     name="max"
//                     value={formValues.max}
//                     onChange={handleFieldChange}
//                     className="w-full px-3 py-2 rounded-lg bg-blue-900 border border-[var(--color-primary)] text-[var(--color-ink)] text-sm outline-none focus:border-[var(--color-primary)]"
//                   />
//                 </div>
//               </div>

//               <div className="flex gap-2 pt-2">
//                 <button
//                   type="submit"
//                   disabled={saving}
//                   className="flex-1 bg-[var(--color-primary-dark)] hover:bg-[var(--color-primary-dark)] disabled:opacity-60 text-[var(--color-ink)] font-semibold py-2.5 rounded-lg text-sm transition-colors"
//                 >
//                   {saving ? "Saving..." : "Save Changes"}
//                 </button>
//                 <button
//                   type="button"
//                   onClick={closeEdit}
//                   className="px-4 bg-blue-900 border border-[var(--color-primary)] text-[var(--color-primary-light)] hover:text-[var(--color-ink)] py-2.5 rounded-lg text-sm transition-colors"
//                 >
//                   Cancel
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </>
//   );
// }


// import { Link } from "react-router-dom";
// import { useState, useEffect } from "react";
// import Loader from "../../components/common/Loader";
// import { usePlans } from "../../hooks/usePlans";

// export default function Plans() {
//   const {
//     plans,
//     loading,
//     error,
//     message,
//     clearErrors,
//     clearMessage,
//     updatePlan,
//   } = usePlans();

//   // ---- Edit modal state ----
//   const [editingPlan, setEditingPlan] = useState(null); // poora plan object jo edit ho raha hai
//   const [formValues, setFormValues] = useState({});
//   const [saving, setSaving] = useState(false);

//   useEffect(() => {
//     if (error) {
//       const errorInterval = setInterval(() => {
//         clearErrors();
//       }, 3000);
//       return () => clearInterval(errorInterval);
//     }
//     if (message) {
//       // Show the success banner, then reload the page after 2s
//       // so the freshly-updated plan data comes straight from the server.
//       const reloadTimer = setTimeout(() => {
//         window.location.reload();
//       }, 2000);
//       return () => clearTimeout(reloadTimer);
//     }
//   }, [error, message, clearErrors, clearMessage]);

//   const getPlanStyle = (planName) => {
//     if (!planName) {
//       return {
//         gradient: "from-sky-500/20 via-blue-900/40 to-blue-950",
//         ring: "ring-sky-500/40",
//         glow: "shadow-sky-500/20",
//         badgeColor: "bg-sky-500/15 text-sky-300 ring-1 ring-sky-500/40",
//         buttonColor: "bg-sky-500 hover:bg-sky-400",
//         iconColor: "text-sky-300",
//         accent: "text-sky-300",
//       };
//     }

//     switch (planName.toLowerCase()) {
//       case "entry":
//         return {
//           gradient: "from-sky-500/20 via-blue-900/40 to-blue-950",
//           ring: "ring-sky-500/40",
//           glow: "shadow-sky-500/20",
//           badgeColor: "bg-sky-500/15 text-sky-300 ring-1 ring-sky-500/40",
//           buttonColor: "bg-sky-500 hover:bg-sky-400",
//           iconColor: "text-sky-300",
//           accent: "text-sky-300",
//         };
//       case "silver":
//         return {
//           gradient: "from-slate-400/20 via-blue-900/40 to-blue-950",
//           ring: "ring-[var(--color-muted)]",
//           glow: "shadow-slate-300/20",
//           badgeColor: "bg-[var(--color-muted)] text-[var(--color-ink)] ring-1 ring-[var(--color-muted)]",
//           buttonColor: "bg-[var(--color-muted)] hover:bg-[var(--color-muted)] text-blue-950",
//           iconColor: "text-[var(--color-ink)]",
//           accent: "text-[var(--color-ink)]",
//         };
//       case "golden":
//         return {
//           gradient: "from-amber-400/25 via-blue-900/40 to-blue-950",
//           ring: "ring-[var(--color-warning)]",
//           glow: "shadow-amber-400/25",
//           badgeColor: "bg-[var(--color-warning)] text-[var(--color-warning-bg)] ring-1 ring-[var(--color-warning)]",
//           buttonColor: "bg-[var(--color-warning)] hover:bg-[var(--color-warning-bg)] text-blue-950",
//           iconColor: "text-[var(--color-warning-bg)]",
//           accent: "text-[var(--color-warning-bg)]",
//         };
//       case "premium":
//         return {
//           gradient: "from-fuchsia-500/20 via-blue-900/40 to-blue-950",
//           ring: "ring-fuchsia-400/40",
//           glow: "shadow-fuchsia-400/25",
//           badgeColor: "bg-fuchsia-500/15 text-fuchsia-300 ring-1 ring-fuchsia-400/40",
//           buttonColor: "bg-fuchsia-500 hover:bg-fuchsia-400",
//           iconColor: "text-fuchsia-300",
//           accent: "text-fuchsia-300",
//         };
//       default:
//         return {
//           gradient: "from-sky-500/20 via-blue-900/40 to-blue-950",
//           ring: "ring-sky-500/40",
//           glow: "shadow-sky-500/20",
//           badgeColor: "bg-sky-500/15 text-sky-300 ring-1 ring-sky-500/40",
//           buttonColor: "bg-sky-500 hover:bg-sky-400",
//           iconColor: "text-sky-300",
//           accent: "text-sky-300",
//         };
//     }
//   };

//   // ---- Edit handlers ----
//   const openEdit = (plan) => {
//     setEditingPlan(plan);
//     setFormValues({
//       name: plan.name || "",
//       description: plan.description || "",
//       monthly_price: plan.monthly_price || "",
//       ROI_day: plan.ROI_day || "",
//       ROI_overall: plan.ROI_overall || "",
//       Sponser_bonus: plan.Sponser_bonus || "",
//       max: plan.max ?? "",
//       min: plan.min ?? "",
//     });
//   };

//   const closeEdit = () => {
//     setEditingPlan(null);
//     setFormValues({});
//   };

//   const handleFieldChange = (e) => {
//     const { name, value } = e.target;
//     setFormValues((prev) => ({ ...prev, [name]: value }));
//   };

//   const handleUpdateSubmit = async (e) => {
//     e.preventDefault();
//     if (!editingPlan) return;
//     setSaving(true);
//     try {
//       await updatePlan(editingPlan.id, formValues);
//       closeEdit();
//     } catch {
//       // error already handled by usePlans/redux state (`error`)
//     } finally {
//       setSaving(false);
//     }
//   };

//   return (
//     <>
//       {loading ? (
//         <Loader isLoading={loading} />
//       ) : (
//         <div className="min-h-screen bg-[radial-gradient(circle_at_top,_#0b1739,_#050b1f_65%)] p-4 md:p-10">
//           <div className="max-w-6xl mx-auto">
//             {/* Header Section */}
//             <div className="text-center mb-10">
//               <span className="inline-block text-[11px] tracking-[0.3em] uppercase text-sky-400/80 font-semibold mb-3">
//                 NextGen Investments
//               </span>
//               <h1 className="text-3xl md:text-5xl font-bold text-[var(--color-ink)] mb-3 tracking-tight">
//                 Investment Plans
//               </h1>
//               <p className="text-sm md:text-base text-[var(--color-primary-light)] max-w-2xl mx-auto">
//                 Select the perfect plan for your investment goals
//               </p>
//               <div className="mt-5 mx-auto h-px w-24 bg-gradient-to-r from-transparent via-sky-500/60 to-transparent" />
//             </div>

//             {error && (
//               <div className="max-w-6xl mx-auto mb-4 bg-red-950/50 border border-[var(--color-error)] text-[var(--color-error-bg)] text-sm px-4 py-3 rounded-xl backdrop-blur-sm flex items-center gap-2">
//                 <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-error)] shrink-0" />
//                 {error}
//               </div>
//             )}
//             {message && (
//               <div className="max-w-6xl mx-auto mb-4 bg-emerald-950/50 border border-[var(--color-success)] text-[var(--color-success-bg)] text-sm px-4 py-3 rounded-xl backdrop-blur-sm flex items-center justify-between gap-2">
//                 <span className="flex items-center gap-2">
//                   <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-success)] shrink-0" />
//                   {message}
//                 </span>
//                 <span className="text-[11px] text-[var(--color-success-bg)] italic">
//                   refreshing…
//                 </span>
//               </div>
//             )}

//             {/* Plans Row - left aligned, wraps horizontally */}
//             <div className="flex flex-wrap justify-start gap-6">
//               {plans?.map((plan) => {
//                 if (!plan) return null;

//                 const style = getPlanStyle(plan.name);
//                 const monthlyPrice =
//                   plan.monthly_price || plan.price || plan.amount || 0;
//                 const isGolden =
//                   plan.name && plan.name.toLowerCase() === "golden";

//                 return (
//                   <div
//                     key={plan.id || Math.random()}
//                     className={`group relative rounded-2xl overflow-hidden bg-gradient-to-b ${style.gradient} ring-1 ${style.ring} shadow-xl ${style.glow} transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl w-full sm:w-[340px] shrink-0`}
//                   >
//                     {/* subtle top glow line */}
//                     <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent" />

//                     {/* Popular Badge */}
//                     {isGolden && (
//                       <div className="absolute top-0 right-0">
//                         <div className="bg-[var(--color-warning)] text-blue-950 text-[10px] font-bold tracking-wide px-3 py-1 rounded-bl-xl shadow-lg">
//                           MOST POPULAR
//                         </div>
//                       </div>
//                     )}

//                     {/* Plan Header */}
//                     <div className="pt-12 pb-4 px-5 text-center border-b border-[var(--color-ink)]">
//                       <span
//                         className={`inline-block text-[10px] font-bold tracking-[0.2em] uppercase px-2.5 py-1 rounded-full mb-3 ${style.badgeColor}`}
//                       >
//                         {plan.name || "Plan"}
//                       </span>
//                       <div className="flex justify-center items-end gap-1">
//                         <span className="text-4xl font-bold text-[var(--color-ink)] tracking-tight">
//                           ${monthlyPrice}
//                         </span>
//                         <span className="text-[var(--color-primary-light)] text-sm mb-1">
//                           /month
//                         </span>
//                       </div>
//                       <p className="text-[var(--color-primary-light)] mt-3 text-xs leading-relaxed px-1">
//                         {plan.description || "Start your investment journey"}
//                       </p>
//                     </div>

//                     {/* Features List */}
//                     <div className="p-5">
//                       <ul className="space-y-1">
//                         <FeatureRow
//                           icon={<IconTrend className={style.iconColor} />}
//                           label="Daily ROI"
//                           value={`${plan.ROI_day || 0}%`}
//                         />
//                         <FeatureRow
//                           icon={<IconChart className={style.iconColor} />}
//                           label="Overall ROI"
//                           value={`${plan.ROI_overall || 0}%`}
//                         />
//                         <FeatureRow
//                           icon={<IconGift className={style.iconColor} />}
//                           label="Sponsor Bonus"
//                           value={`$${plan.Sponser_bonus || 0}`}
//                         />
//                         {(plan.min || plan.max) && (
//                           <FeatureRow
//                             icon={<IconRange className={style.iconColor} />}
//                             label="Investment Range"
//                             value={`$${plan.min || 0} - $${plan.max || 0}`}
//                           />
//                         )}
//                       </ul>
//                     </div>

//                     {/* Button Section */}
//                     <div className="px-5 pb-5 pt-1">
//                       <button
//                         onClick={() => openEdit(plan)}
//                         className={`w-full py-2.5 px-3 rounded-xl text-sm font-semibold transition-all duration-300 ${style.buttonColor} text-[var(--color-ink)] shadow-md hover:shadow-lg flex items-center justify-center gap-1.5`}
//                       >
//                         <svg
//                           className="w-4 h-4"
//                           fill="none"
//                           stroke="currentColor"
//                           viewBox="0 0 24 24"
//                         >
//                           <path
//                             strokeLinecap="round"
//                             strokeLinejoin="round"
//                             strokeWidth={2}
//                             d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
//                           />
//                         </svg>
//                         Edit
//                       </button>
//                     </div>
//                   </div>
//                 );
//               })}

//               {(!plans || plans.length === 0) && (
//                 <div className="w-full text-center py-16 rounded-2xl border border-dashed border-[var(--color-primary)] bg-blue-900/20">
//                   <p className="text-[var(--color-primary-light)] text-sm">
//                     No investment plans yet. Create one to get started.
//                   </p>
//                 </div>
//               )}
//             </div>
//           </div>
//         </div>
//       )}

//       {/* ───────────────── Edit Plan Modal ───────────────── */}
//       {editingPlan && (
//         <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
//           <div
//             className="fixed inset-0 bg-[var(--color-abyss)] backdrop-blur-sm"
//             onClick={closeEdit}
//           />

//           <div className="relative w-full max-w-md bg-[#0b1739] ring-1 ring-sky-500/20 rounded-2xl shadow-2xl p-6">
//             <div className="flex items-center justify-between mb-5">
//               <h2 className="text-lg font-bold text-[var(--color-ink)] flex items-center gap-2">
//                 <span className="w-1.5 h-5 rounded-full bg-sky-500" />
//                 Edit Plan — {editingPlan.name || "Plan"}
//               </h2>
//               <button
//                 onClick={closeEdit}
//                 className="text-[var(--color-primary-light)] hover:text-[var(--color-ink)] transition-colors text-lg leading-none"
//               >
//                 ✕
//               </button>
//             </div>

//             <form onSubmit={handleUpdateSubmit} className="space-y-3">
//               <Field label="Name">
//                 <input
//                   type="text"
//                   name="name"
//                   value={formValues.name}
//                   onChange={handleFieldChange}
//                   className={inputClass}
//                 />
//               </Field>

//               <Field label="Description">
//                 <textarea
//                   name="description"
//                   value={formValues.description}
//                   onChange={handleFieldChange}
//                   rows={2}
//                   className={`${inputClass} resize-none`}
//                 />
//               </Field>

//               <div className="grid grid-cols-2 gap-3">
//                 <Field label="Monthly Price">
//                   <input
//                     type="number"
//                     name="monthly_price"
//                     value={formValues.monthly_price}
//                     onChange={handleFieldChange}
//                     className={inputClass}
//                   />
//                 </Field>
//                 <Field label="Sponsor Bonus">
//                   <input
//                     type="number"
//                     name="Sponser_bonus"
//                     value={formValues.Sponser_bonus}
//                     onChange={handleFieldChange}
//                     className={inputClass}
//                   />
//                 </Field>
//               </div>

//               <div className="grid grid-cols-2 gap-3">
//                 <Field label="Daily ROI (%)">
//                   <input
//                     type="number"
//                     step="0.01"
//                     name="ROI_day"
//                     value={formValues.ROI_day}
//                     onChange={handleFieldChange}
//                     className={inputClass}
//                   />
//                 </Field>
//                 <Field label="Overall ROI (%)">
//                   <input
//                     type="number"
//                     step="0.01"
//                     name="ROI_overall"
//                     value={formValues.ROI_overall}
//                     onChange={handleFieldChange}
//                     className={inputClass}
//                   />
//                 </Field>
//               </div>

//               <div className="grid grid-cols-2 gap-3">
//                 <Field label="Min Investment">
//                   <input
//                     type="number"
//                     name="min"
//                     value={formValues.min}
//                     onChange={handleFieldChange}
//                     className={inputClass}
//                   />
//                 </Field>
//                 <Field label="Max Investment">
//                   <input
//                     type="number"
//                     name="max"
//                     value={formValues.max}
//                     onChange={handleFieldChange}
//                     className={inputClass}
//                   />
//                 </Field>
//               </div>

//               <div className="flex gap-2 pt-3">
//                 <button
//                   type="submit"
//                   disabled={saving}
//                   className="flex-1 bg-sky-500 hover:bg-sky-400 disabled:opacity-60 text-[var(--color-ink)] font-semibold py-2.5 rounded-xl text-sm transition-colors shadow-md shadow-sky-500/20"
//                 >
//                   {saving ? "Saving..." : "Save Changes"}
//                 </button>
//                 <button
//                   type="button"
//                   onClick={closeEdit}
//                   className="px-4 bg-blue-900/60 ring-1 ring-[var(--color-primary)] text-[var(--color-primary-light)] hover:text-[var(--color-ink)] py-2.5 rounded-xl text-sm transition-colors"
//                 >
//                   Cancel
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </>
//   );
// }

// /* ───────────────── Small presentational helpers ───────────────── */

// const inputClass =
//   "w-full px-3 py-2 rounded-lg bg-blue-900/60 ring-1 ring-[var(--color-primary)] text-[var(--color-ink)] text-sm outline-none focus:ring-sky-400/60 transition-shadow";

// function Field({ label, children }) {
//   return (
//     <div>
//       <label className="block text-[11px] font-semibold text-[var(--color-primary-light)] mb-1 uppercase tracking-wide">
//         {label}
//       </label>
//       {children}
//     </div>
//   );
// }

// function FeatureRow({ icon, label, value }) {
//   return (
//     <li className="flex items-center justify-between text-sm py-1.5 px-2 rounded-lg hover:bg-[var(--color-ink)] transition">
//       <span className="flex items-center gap-2 text-[var(--color-primary-light)] text-xs">
//         {icon}
//         {label}
//       </span>
//       <span className="font-bold text-[var(--color-ink)] text-sm">{value}</span>
//     </li>
//   );
// }

// function IconTrend({ className }) {
//   return (
//     <svg className={`w-4 h-4 ${className}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
//       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 17l6-6 4 4 8-8M21 7v6h-6" />
//     </svg>
//   );
// }

// function IconChart({ className }) {
//   return (
//     <svg className={`w-4 h-4 ${className}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
//       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19V6M15 19V10M4 19h16M20 19V13" />
//     </svg>
//   );
// }

// function IconGift({ className }) {
//   return (
//     <svg className={`w-4 h-4 ${className}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
//       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12v9H4v-9M2 7h20v5H2V7zm10 0V4a2 2 0 10-2 2h2zm0 0a2 2 0 112-2v2h-2z" />
//     </svg>
//   );
// }

// function IconRange({ className }) {
//   return (
//     <svg className={`w-4 h-4 ${className}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
//       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12h18M3 12l4-4M3 12l4 4M21 12l-4-4M21 12l-4 4" />
//     </svg>
//   );
// }




import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import Loader from "../../components/common/Loader";
import { usePlans } from "../../hooks/usePlans";

export default function Plans() {
  const {
    plans,
    loading,
    error,
    message,
    clearErrors,
    clearMessage,
    updatePlan,
  } = usePlans();

  // ---- Edit modal state ----
  const [editingPlan, setEditingPlan] = useState(null); // poora plan object jo edit ho raha hai
  const [formValues, setFormValues] = useState({});
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (error) {
      const errorInterval = setInterval(() => {
        clearErrors();
      }, 3000);
      return () => clearInterval(errorInterval);
    }
    if (message) {
      // Show the success banner, then reload the page after 2s
      // so the freshly-updated plan data comes straight from the server.
      const reloadTimer = setTimeout(() => {
        window.location.reload();
      }, 2000);
      return () => clearTimeout(reloadTimer);
    }
  }, [error, message, clearErrors, clearMessage]);

  const getPlanStyle = (planName) => {
    if (!planName) {
      return {
        gradient: "from-sky-500/20 via-blue-900/40 to-blue-950",
        ring: "ring-sky-500/40",
        glow: "shadow-sky-500/20",
        badgeColor: "bg-sky-500/15 text-sky-300 ring-1 ring-sky-500/40",
        buttonColor: "bg-sky-500 hover:bg-sky-400",
        iconColor: "text-sky-300",
        accent: "text-sky-300",
      };
    }

    switch (planName.toLowerCase()) {
      case "entry":
        return {
          gradient: "from-sky-500/20 via-blue-900/40 to-blue-950",
          ring: "ring-sky-500/40",
          glow: "shadow-sky-500/20",
          badgeColor: "bg-sky-500/15 text-sky-300 ring-1 ring-sky-500/40",
          buttonColor: "bg-sky-500 hover:bg-sky-400",
          iconColor: "text-sky-300",
          accent: "text-sky-300",
        };
      case "silver":
        return {
          gradient: "from-slate-400/20 via-blue-900/40 to-blue-950",
          ring: "ring-[var(--color-muted)]",
          glow: "shadow-slate-300/20",
          badgeColor: "bg-[var(--color-muted)] text-[var(--color-ink)] ring-1 ring-[var(--color-muted)]",
          buttonColor: "bg-[var(--color-muted)] hover:bg-[var(--color-muted)] text-blue-950",
          iconColor: "text-[var(--color-ink)]",
          accent: "text-[var(--color-ink)]",
        };
      case "golden":
        return {
          gradient: "from-amber-400/25 via-blue-900/40 to-blue-950",
          ring: "ring-[var(--color-warning)]",
          glow: "shadow-amber-400/25",
          badgeColor: "bg-[var(--color-warning)] text-[var(--color-warning-bg)] ring-1 ring-[var(--color-warning)]",
          buttonColor: "bg-[var(--color-warning)] hover:bg-[var(--color-warning-bg)] text-blue-950",
          iconColor: "text-[var(--color-warning-bg)]",
          accent: "text-[var(--color-warning-bg)]",
        };
      case "premium":
        return {
          gradient: "from-fuchsia-500/20 via-blue-900/40 to-blue-950",
          ring: "ring-fuchsia-400/40",
          glow: "shadow-fuchsia-400/25",
          badgeColor: "bg-fuchsia-500/15 text-fuchsia-300 ring-1 ring-fuchsia-400/40",
          buttonColor: "bg-fuchsia-500 hover:bg-fuchsia-400",
          iconColor: "text-fuchsia-300",
          accent: "text-fuchsia-300",
        };
      default:
        return {
          gradient: "from-sky-500/20 via-blue-900/40 to-blue-950",
          ring: "ring-sky-500/40",
          glow: "shadow-sky-500/20",
          badgeColor: "bg-sky-500/15 text-sky-300 ring-1 ring-sky-500/40",
          buttonColor: "bg-sky-500 hover:bg-sky-400",
          iconColor: "text-sky-300",
          accent: "text-sky-300",
        };
    }
  };

  // ---- Edit handlers ----
  const openEdit = (plan) => {
    setEditingPlan(plan);
    setFormValues({
      name: plan.name || "",
      description: plan.description || "",
      monthly_price: plan.monthly_price || "",
      ROI_day: plan.ROI_day || "",
      ROI_overall: plan.ROI_overall || "",
      Sponser_bonus: plan.Sponser_bonus || "",
      max: plan.max ?? "",
      min: plan.min ?? "",
    });
  };

  const closeEdit = () => {
    setEditingPlan(null);
    setFormValues({});
  };

  const handleFieldChange = (e) => {
    const { name, value } = e.target;
    setFormValues((prev) => ({ ...prev, [name]: value }));
  };

  const handleUpdateSubmit = async (e) => {
    e.preventDefault();
    if (!editingPlan) return;
    setSaving(true);
    try {
      await updatePlan(editingPlan.id, formValues);
      closeEdit();
    } catch {
      // error already handled by usePlans/redux state (`error`)
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      {loading ? (
        <Loader isLoading={loading} />
      ) : (
        <div className="min-h-screen bg-[#06020e] text-white p-4 sm:p-6 lg:p-8">
          <div className="max-w-7xl mx-auto space-y-6">
            {/* Open Asymmetric Editorial Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2">
              <div className="flex items-center gap-4">
                <div className="relative shrink-0">
                  <div className="absolute -inset-1.5 rounded-2xl border border-dashed border-[#00f2fe]/40 animate-[spin_16s_linear_infinite]" />
                  <div className="relative w-12 h-12 rounded-2xl bg-gradient-to-br from-purple-600/30 to-[#00f2fe]/20 border border-purple-500/40 flex items-center justify-center text-[#00f2fe] shadow-[0_0_20px_rgba(0,242,254,0.2)]">
                    <IconTrend className="w-6 h-6" />
                  </div>
                  <span className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-[#eaff00] border-2 border-[#06020e] animate-pulse" />
                </div>
                <div>
                  <span className="inline-block text-[11px] tracking-[0.28em] uppercase text-[#00f2fe] font-semibold">
                    NextGen Investments
                  </span>
                  <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight bg-gradient-to-r from-white via-[#00f2fe] to-purple-400 bg-clip-text text-transparent">
                    Investment Plans
                  </h1>
                  <p className="text-xs md:text-sm text-slate-400 mt-0.5">
                    Select the perfect plan for your investment goals
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 self-start sm:self-auto px-4 py-2.5 rounded-xl bg-[#0b041c] border border-purple-500/35">
                <div className="flex items-end gap-1 h-4">
                  <span className="w-1 h-2 rounded-full bg-[#00f2fe] animate-pulse" />
                  <span className="w-1 h-4 rounded-full bg-purple-400 animate-pulse [animation-delay:150ms]" />
                  <span className="w-1 h-2.5 rounded-full bg-[#eaff00] animate-pulse [animation-delay:300ms]" />
                  <span className="w-1 h-3.5 rounded-full bg-[#00f2fe] animate-pulse [animation-delay:450ms]" />
                </div>
                <span className="text-sm font-bold text-[#00f2fe]">{plans?.length || 0}</span>
              </div>
            </div>

            {error && (
              <div className="bg-rose-500/15 border border-rose-500/40 text-rose-300 text-sm px-4 py-3 rounded-xl flex items-center gap-2 shadow-[0_0_20px_rgba(244,63,94,0.1)]">
                <span className="w-2 h-2 rounded-full bg-rose-400 shrink-0 animate-pulse" />
                {error}
              </div>
            )}
            {message && (
              <div className="bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 text-sm px-4 py-3 rounded-xl flex items-center justify-between gap-2 shadow-[0_0_20px_rgba(16,185,129,0.1)]">
                <span className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 shrink-0 animate-pulse" />
                  {message}
                </span>
                <span className="text-[11px] text-emerald-300/80 italic">
                  refreshing…
                </span>
              </div>
            )}

            {/* 3-Zone Horizontal Cyber Tier Modules */}
            <div className="space-y-5">
              {plans?.map((plan) => {
                if (!plan) return null;

                const monthlyPrice =
                  plan.monthly_price || plan.price || plan.amount || 0;
                const isGolden =
                  plan.name && plan.name.toLowerCase() === "golden";

                return (
                  <div
                    key={plan.id || Math.random()}
                    className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#0e0524] via-[#0b041c] to-[#05010d] border border-purple-500/35 hover:border-[#00f2fe]/60 p-5 sm:p-6 shadow-lg transition-all duration-300"
                  >
                    <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-[#00f2fe] via-purple-500 to-[#eaff00]/80 opacity-75 group-hover:opacity-100 transition-opacity" />
                    <span className="absolute top-2.5 left-2.5 w-3 h-3 border-t-2 border-l-2 border-[#00f2fe]/70 rounded-tl-sm" />
                    <span className="absolute bottom-2.5 right-2.5 w-3 h-3 border-b-2 border-r-2 border-[#eaff00]/70 rounded-br-sm" />

                    <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-6">
                      {/* Zone 1: Tier Identity & Price Vault */}
                      <div className="lg:col-span-4 space-y-3">
                        <div className="flex items-center gap-2.5 flex-wrap">
                          <span className="inline-block text-[11px] font-bold tracking-[0.2em] uppercase px-3 py-1 rounded-full bg-purple-500/15 text-[#00f2fe] border border-[#00f2fe]/30">
                            {plan.name || "Plan"}
                          </span>
                          {isGolden && (
                            <span className="bg-amber-500/20 text-[#eaff00] border border-[#eaff00]/40 text-[10px] font-bold tracking-wide px-2.5 py-1 rounded-full">
                              MOST POPULAR
                            </span>
                          )}
                        </div>
                        <div className="flex items-baseline gap-1.5">
                          <span className="text-4xl font-extrabold text-white tracking-tight">
                            ${monthlyPrice}
                          </span>
                          <span className="text-slate-400 text-sm">
                            /month
                          </span>
                        </div>
                        <p className="text-slate-400 text-xs leading-relaxed">
                          {plan.description || "Start your investment journey"}
                        </p>
                      </div>

                      {/* Zone 2: 2x2 Metric Matrix */}
                      <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <FeatureRow
                          icon={<IconTrend className="text-[#00f2fe]" />}
                          label="Daily ROI"
                          value={`${plan.ROI_day || 0}%`}
                        />
                        <FeatureRow
                          icon={<IconChart className="text-[#eaff00]" />}
                          label="Overall ROI"
                          value={`${plan.ROI_overall || 0}%`}
                        />
                        <FeatureRow
                          icon={<IconGift className="text-emerald-400" />}
                          label="Sponsor Bonus"
                          value={`$${plan.Sponser_bonus || 0}`}
                        />
                        {(plan.min || plan.max) && (
                          <FeatureRow
                            icon={<IconRange className="text-purple-400" />}
                            label="Investment Range"
                            value={`$${plan.min || 0} - $${plan.max || 0}`}
                          />
                        )}
                      </div>

                      {/* Zone 3: Action Dock */}
                      <div className="lg:col-span-2 flex flex-col justify-between items-stretch gap-3">
                        <div className="hidden lg:flex items-center justify-end gap-1 h-4">
                          <span className="w-1 h-2 rounded-full bg-[#00f2fe]/70 animate-pulse" />
                          <span className="w-1 h-4 rounded-full bg-purple-400/80 animate-pulse [animation-delay:150ms]" />
                          <span className="w-1 h-2.5 rounded-full bg-[#eaff00]/80 animate-pulse [animation-delay:300ms]" />
                          <span className="w-1 h-3.5 rounded-full bg-[#00f2fe]/80 animate-pulse [animation-delay:450ms]" />
                        </div>
                        <button
                          onClick={() => openEdit(plan)}
                          className="w-full py-2.5 px-4 rounded-xl text-sm font-semibold transition-all duration-300 bg-gradient-to-r from-purple-600 to-[#00f2fe]/80 hover:from-purple-500 hover:to-[#00f2fe] text-white border border-[#00f2fe]/35 shadow-[0_0_18px_rgba(0,242,254,0.2)] flex items-center justify-center gap-2 cursor-pointer"
                        >
                          <svg
                            className="w-4 h-4"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                            />
                          </svg>
                          Edit
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}

              {(!plans || plans.length === 0) && (
                <div className="w-full text-center py-16 rounded-2xl border border-dashed border-purple-500/30 bg-[#0b041c]">
                  <p className="text-slate-400 text-sm">
                    No investment plans yet. Create one to get started.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ───────────────── Edit Plan Modal ───────────────── */}
      {editingPlan && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-[#05010d]/85 backdrop-blur-md"
            onClick={closeEdit}
          />

          <div className="relative overflow-hidden w-full max-w-md bg-[#0b041c] border border-purple-500/40 rounded-2xl shadow-[0_0_50px_rgba(168,85,247,0.2)] p-6">
            <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-[#00f2fe] via-purple-500 to-[#eaff00]" />
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-lg font-bold text-white flex items-center gap-2.5">
                <span className="w-1.5 h-5 rounded-full bg-[#00f2fe]" />
                Edit Plan — {editingPlan.name || "Plan"}
              </h2>
              <button
                onClick={closeEdit}
                className="p-1.5 rounded-lg bg-[#05010d] border border-purple-500/25 text-slate-400 hover:text-white hover:border-[#00f2fe]/40 transition-colors text-sm leading-none cursor-pointer"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleUpdateSubmit} className="space-y-3">
              <Field label="Name">
                <input
                  type="text"
                  name="name"
                  value={formValues.name}
                  onChange={handleFieldChange}
                  disabled
                  className={disabledInputClass}
                />
              </Field>

              <Field label="Description">
                <textarea
                  name="description"
                  value={formValues.description}
                  onChange={handleFieldChange}
                  rows={2}
                  disabled
                  className={`${disabledInputClass} resize-none`}
                />
              </Field>

              <div className="grid grid-cols-2 gap-3">
                <Field label="Monthly Price">
                  <input
                    type="number"
                    name="monthly_price"
                    value={formValues.monthly_price}
                    onChange={handleFieldChange}
                    disabled
                    className={disabledInputClass}
                  />
                </Field>
                <Field label="Sponsor Bonus">
                  <input
                    type="number"
                    name="Sponser_bonus"
                    value={formValues.Sponser_bonus}
                    onChange={handleFieldChange}
                    disabled
                    className={disabledInputClass}
                  />
                </Field>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <Field label="Daily ROI (%)">
                  <input
                    type="number"
                    step="0.01"
                    name="ROI_day"
                    value={formValues.ROI_day}
                    onChange={handleFieldChange}
                    className={inputClass}
                  />
                </Field>
                <Field label="Overall ROI (%)">
                  <input
                    type="number"
                    step="0.01"
                    name="ROI_overall"
                    value={formValues.ROI_overall}
                    onChange={handleFieldChange}
                    disabled
                    className={disabledInputClass}
                  />
                </Field>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <Field label="Min Investment">
                  <input
                    type="number"
                    name="min"
                    value={formValues.min}
                    onChange={handleFieldChange}
                    disabled
                    className={disabledInputClass}
                  />
                </Field>
                <Field label="Max Investment">
                  <input
                    type="number"
                    name="max"
                    value={formValues.max}
                    onChange={handleFieldChange}
                    disabled
                    className={disabledInputClass}
                  />
                </Field>
              </div>

              <div className="flex gap-2.5 pt-3">
                <button
                  type="submit"
                  disabled={saving}
                  className="flex-1 bg-gradient-to-r from-purple-600 to-[#00f2fe]/80 hover:from-purple-500 hover:to-[#00f2fe] disabled:opacity-60 text-white font-semibold py-2.5 rounded-xl text-sm transition-all shadow-[0_0_18px_rgba(0,242,254,0.2)] cursor-pointer"
                >
                  {saving ? "Saving..." : "Save Changes"}
                </button>
                <button
                  type="button"
                  onClick={closeEdit}
                  className="px-4 bg-[#05010d] border border-purple-500/30 text-slate-300 hover:bg-purple-500/15 py-2.5 rounded-xl text-sm transition-colors cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}

/* ───────────────── Small presentational helpers ───────────────── */

const inputClass =
  "w-full px-3.5 py-2 rounded-xl bg-[#05010d] border border-purple-500/30 text-white text-sm outline-none focus:border-[#00f2fe] transition-all";

const disabledInputClass =
  "w-full px-3.5 py-2 rounded-xl bg-[#05010d]/60 border border-purple-500/15 text-slate-400 text-sm outline-none cursor-not-allowed";

function Field({ label, children }) {
  return (
    <div>
      <label className="block text-[11px] font-semibold text-slate-400 mb-1 uppercase tracking-wide">
        {label}
      </label>
      {children}
    </div>
  );
}

function FeatureRow({ icon, label, value }) {
  return (
    <div className="flex items-center justify-between text-sm py-2.5 px-3 rounded-xl bg-[#05010d]/90 border border-purple-500/20 hover:border-[#00f2fe]/40 transition">
      <span className="flex items-center gap-2 text-slate-400 text-xs">
        {icon}
        {label}
      </span>
      <span className="font-bold text-white text-sm">{value}</span>
    </div>
  );
}

function IconTrend({ className }) {
  return (
    <svg className={`w-4 h-4 ${className}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 17l6-6 4 4 8-8M21 7v6h-6" />
    </svg>
  );
}

function IconChart({ className }) {
  return (
    <svg className={`w-4 h-4 ${className}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19V6M15 19V10M4 19h16M20 19V13" />
    </svg>
  );
}

function IconGift({ className }) {
  return (
    <svg className={`w-4 h-4 ${className}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12v9H4v-9M2 7h20v5H2V7zm10 0V4a2 2 0 10-2 2h2zm0 0a2 2 0 112-2v2h-2z" />
    </svg>
  );
}

function IconRange({ className }) {
  return (
    <svg className={`w-4 h-4 ${className}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12h18M3 12l4-4M3 12l4 4M21 12l-4-4M21 12l-4 4" />
    </svg>
  );
}

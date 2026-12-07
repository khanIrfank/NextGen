// import React, { useState, useEffect } from "react";
// import { useSelector, useDispatch } from "react-redux";

// import SuccessAlert from "../../components/common/SuccessAlert";
// import ErrorAlert from "../../components/common/ErrorAlert";
// import {
//   addQrLink,
//   getQrLink,
//   deleteQrLink,
//   clearErrors,
//   clearMessage,
// } from "../../redux/qrSlice";

// import Loader from "../../components/common/Loader";
// import  Confirmation  from "../../components/modals/Confirmation";
// import QRModel from "../../components/modals/QRModel";
// import { TrashIcon } from "lucide-react";
// const Web3Address = () => {
//   const dispatch = useDispatch();
//   const { qr, loading, message, error } = useSelector((state) => state.qr);
//   const [deleteID, setDeleteID] = useState();
//   const [modalOpen, setModalOpen] = useState(false);
//   const [openModel, setOpenModel] = useState(null);

//   useEffect(() => {
//     dispatch(getQrLink());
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

//   const handleDelete = (id) => {
//     setDeleteID(id);
//     setModalOpen(true);
//   };
//   const isClose = () => {
//     setModalOpen(false);
//   };
//   function modelClose() {
//     setOpenModel(false);
//   }
//   return (
//     <>
//       {message && <SuccessAlert message={message} />}
//       {error && <ErrorAlert error={error} />}
//           <div className="admin-dark p-4">
//       <div className="admin-table-bg rounded-md shadow-sm  ">
//         <div className="flex items-center justify-between w-full border-b p-4 border-[var(--color-ink)]">
//           <div>
//             <h3 className="text-lg font-semibold ">Pyemnt Settings Detail</h3>
//             <p className="text-lg ">Overview of the Deposite History.</p>
//           </div>
//           <div className="ml-3 ">
//             <div className="relative flex items-center w-full max-w-3xl gap-4">
//               <div className="relative">
//                 <input
//                   className="block w-full px-2 py-2 pr-10  border border-[var(--color-ink)] admin-primary-bg  rounded-md shadow-sm   placeholder:text-[var(--color-muted)] sm:text-base sm:leading-6"
//                   placeholder="Search for invoice..."
//                 />
//                 <button
//                   className="absolute flex items-center bg-[var(--color-navy)] w-8 h-8 px-2 my-auto rounded right-1 top-1"
//                   type="button"
//                 >
//                   <svg
//                     xmlns="http://www.w3.org/2000/svg"
//                     fill="none"
//                     viewBox="0 0 24 24"
//                     strokeWidth="3"
//                     stroke="currentColor"
//                     className="w-8 h-8 text-[var(--color-ink)]"
//                   >
//                     <path
//                       strokeLinecap="round"
//                       strokeLinejoin="round"
//                       d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"
//                     />
//                   </svg>
//                 </button>
//               </div>
//               <button
//                 type="button"
//                 onClick={() => setOpenModel(true)}
//                 className="block rounded-md text-[var(--color-ink)] bg-[#6f42f4e7] px-3 py-3 text-center text-sm font-semibold  shadow-sm hover:duration-500 hover:ease-in-out hover:bg-[#6549bab3] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
//               >
//                 Payment settings
//               </button>
//             </div>
//           </div>
//         </div>

//         <div className={`${loading ? "h-[260px] items-center" : "h-full"}`}>
//           {loading ? (
//             <Loader />
//           ) : (
//             <div className="p-4 ">
//               <div className="flow-root ">
//                 <div className="overflow-x-auto custom-scroll ">
//                   <div className="inline-block min-w-full  align-middle ">
//                     <h1 className="text-lg font-semibold mb-2">QR Link History</h1>
//                     <table className="z-10 w-full  text-left whitespace-nowrap">
//                        <thead className="text-base">
//                      <tr className="admin-thead border-b border-[var(--color-ink)]">
//                           <th
//                             scope="col"
//                             className="hidden p-2 font-semibold sm:table-cell"
//                           >
//                             ID
//                           </th>
//                           <th
//                             scope="col"
//                             className="hidden p-2 font-semibold sm:table-cell"
//                           >
//                             USDT BEP20
//                           </th>
//                           <th
//                             scope="col"
//                             className="hidden p-2 font-semibold sm:table-cell"
//                           >
//                             USDT TRC20
//                           </th>
//                           <th
//                             scope="col"
//                             className="py-2 pl-0 pr-4 font-semibold text-right  sm:text-left lg:pr-20"
//                           >
//                             Set at
//                           </th>
//                           <th
//                             scope="col"
//                             className="hidden py-2 pl-0 pr-4 font-semibold sm:table-cell sm:pr-3 "
//                           >
//                             Action
//                           </th>
//                         </tr>
//                       </thead>
//                       <tbody className="divide-y bg-[var(--color-ink)] text-gray-800 divide-[var(--color-ink)]">
//                         <tr className="border-b admin-primary-bg border-[var(--color-ink)]  hover:admin-sub-bg">
//                           <td className="hidden p-2 sm:table-cell ">
//                             <div className="">
//                               <div className="font-mono text-lg leading-6 ">
//                                 {qr?.id}
//                               </div>
//                             </div>
//                           </td>
//                           <td className="hidden p-2 sm:table-cell ">
//                             <div className="">
//                               <div className="font-mono text-lg leading-6 ">
//                                 {qr?.BEB20}
//                               </div>
//                             </div>
//                           </td>{" "}
//                           <td className="hidden p-2 sm:table-cell ">
//                             <div className="">
//                               <div className="font-mono text-lg leading-6 ">
//                                 {qr?.TRC20}
//                               </div>
//                             </div>
//                           </td>
//                           <td className="hidden p-2 sm:table-cell">
//                             <div className="">
//                               <div className="px-2 py-1 text-xs font-medium rounded-md bg-[var(--color-navy-light)] ring-1 ring-inset ring-[var(--color-ink)]">
//                                 {qr?.createdAT}
//                               </div>
//                             </div>
//                           </td>
//                           <td className="p-2 text-lg leading-6 text-right sm:table-cell sm:pr-3">
//                             <div className="z-0 flex space-x-4">
//                               <>
//                                 <TrashIcon
//                                   className="w-4 h-4 text-[var(--color-error)] cursor-pointer"
//                                   onClick={() => handleDelete(qr?.id)}
//                                   title="Delete"
//                                 />
//                               </>
//                             </div>
//                           </td>
//                         </tr>
//                       </tbody>
//                     </table>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           )}
//         </div>
//         {modalOpen && (
//           <Confirmation
//             isClose={isClose}
//             deletefunction={deleteQrLink}
//             id={deleteID}
//           />
//         )}
//         {openModel && (
//           <QRModel openModel={openModel} modelClose={modelClose} />
//         )}
//       </div>
//       </div>
//     </>
//   );
// };

// export default Web3Address;
import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";

import SuccessAlert from "../../components/common/SuccessAlert";
import ErrorAlert from "../../components/common/ErrorAlert";
import {
  getQrLink,
  clearErrors,
  clearMessage,
} from "../../redux/qrSlice";

import Loader from "../../components/common/Loader";

const Web3Address = () => {
  const dispatch = useDispatch();
  const { qr, loading, message, error } = useSelector((state) => state.qr);

  useEffect(() => {
    dispatch(getQrLink());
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

  return (
    <>
      {message && <SuccessAlert message={message} />}
      {error && <ErrorAlert error={error} />}
      <div className="min-h-screen bg-[var(--color-abyss)] p-4 sm:p-6 lg:p-8 space-y-6 text-[var(--color-ink)]">
        <div className="rounded-2xl bg-[var(--color-navy)] border border-[var(--color-navy-light)] shadow-sm overflow-hidden p-5 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-[var(--color-navy-light)] pb-4">
            <div>
              <h3 className="text-xl font-bold text-[var(--color-ink)]">Payment Settings Detail</h3>
              <p className="text-xs text-[var(--color-muted)] mt-0.5">Overview of Deposit History & Address Info.</p>
            </div>
            <div>
              <div className="relative flex items-center w-full max-w-xs">
                <input
                  className="w-full px-3 py-2 border border-[var(--color-navy-light)] bg-[var(--color-abyss)] rounded-xl text-sm text-[var(--color-ink)] placeholder-[var(--color-muted)] focus:outline-none focus:border-[var(--color-primary)]"
                  placeholder="Search..."
                />
              </div>
            </div>
          </div>

          <div className={`${loading ? "h-[260px] flex items-center justify-center" : "h-full"}`}>
            {loading ? (
              <Loader />
            ) : (
              <div className="flow-root">
                <div className="overflow-x-auto">
                  <div className="inline-block min-w-full align-middle">
                    <h1 className="text-base font-bold text-[var(--color-ink)] mb-3">QR Link History</h1>
                    <table className="w-full text-left whitespace-nowrap">
                      <thead className="bg-[var(--color-navy-light)]/40 border-b border-[var(--color-navy-light)] text-xs font-semibold text-[var(--color-muted)] uppercase tracking-wider">
                        <tr>
                          <th scope="col" className="hidden p-3 font-semibold sm:table-cell">ID</th>
                          <th scope="col" className="hidden p-3 font-semibold sm:table-cell">USDT BEP20</th>
                          <th scope="col" className="hidden p-3 font-semibold sm:table-cell">USDT TRC20</th>
                          <th scope="col" className="py-3 pl-3 pr-4 font-semibold text-right sm:text-left lg:pr-20">Set at</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[var(--color-navy-light)] text-[var(--color-ink)]">
                        <tr className="border-b border-[var(--color-navy-light)] hover:bg-purple-500/15/30 transition-colors">
                          <td className="hidden p-3 sm:table-cell">
                            <div className="font-mono text-sm font-bold text-[#00f2fe]">
                              #{qr?.id || 'N/A'}
                            </div>
                          </td>
                          <td className="hidden p-3 sm:table-cell">
                            <div className="font-mono text-xs text-[var(--color-ink)]">
                              {qr?.BEB20 || 'N/A'}
                            </div>
                          </td>
                          <td className="hidden p-3 sm:table-cell">
                            <div className="font-mono text-xs text-[var(--color-ink)]">
                              {qr?.TRC20 || 'N/A'}
                            </div>
                          </td>
                          <td className="p-3 text-xs text-[var(--color-muted)]">
                            <span className="px-2.5 py-1 text-xs font-semibold rounded-md bg-[var(--color-abyss)] border border-[var(--color-navy-light)]">
                              {qr?.createdAT || 'N/A'}
                            </span>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default Web3Address;


// import React, { useState, useEffect } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import {
//   getAllNotifications,
//   deleteNotification,
// } from "../../redux/notificationSlice"; // Redux actions for notifications
// import SuccessAlert from "../../components/common/SuccessAlert";
// import ErrorAlert from "../../components/common/ErrorAlert";
// import * as Yup from "yup";
// import Confirmation from "../../components/modals/Confirmation";
// const NotificationsTable = () => {
//   const dispatch = useDispatch();
//   const { notifications, loading, error, message } = useSelector(
//     (state) => state.notifications
//   );
//   const [open, setOpen] = useState(false);
//   const [deleteID, setDeleteID] = useState(null);

//   useEffect(() => {
//     dispatch(getAllNotifications()); // Fetch notifications on component load
//   }, [dispatch]);

//   const handleDelete = (id) => {
//     setDeleteID(id);
//     setOpen(true);
//   };

//   function isClose() {
//     setOpen(false);
//     setDeleteID(null);
//   }

//   return (
//     <div className="admin-dark p-4">
//       <div className="admin-table-bg rounded-md shadow-sm  p-4">
//         {message && <SuccessAlert message={message} />}
//         {error && <ErrorAlert error={error} />}
//         <table className="min-w-full text-sm ">
//           <thead className="text-sm">
//             <tr className="admin-thead border-b  border-[var(--color-ink)]">
//               <th className="px-4 py-2 text-center border border-[var(--color-ink)] font-medium">
//                 #
//               </th>
//               <th className="px-4 py-2 text-left border border-[var(--color-ink)] font-medium">
//                 Title
//               </th>
//               <th className="px-4 py-2 text-left border border-[var(--color-ink)] font-medium">
//                 Message
//               </th>
//               <th className="px-4 py-2 text-left border border-[var(--color-ink)] font-medium">
//                 All User
//               </th>
//               <th className="px-4 py-2 text-left border border-[var(--color-ink)] font-medium">
//                 Type
//               </th>
//               <th className="px-4 py-2 text-center border border-[var(--color-ink)] font-medium">
//                 Actions
//               </th>
//             </tr>
//           </thead>
//           <tbody className="bg-[var(--color-ink)]">
//             {notifications?.map((notification, index) => (
//               <tr
//                 key={notification?.notification_id}
//                 className="border-b admin-primary-bg border-[var(--color-ink)] hover:admin-sub-bg"
//               >
//                 <td className="px-4 py-2 text-center border border-[var(--color-ink)] font-medium text-sm">
//                   {index + 1}
//                 </td>
//                 <td className="px-4 py-2 text-justify border border-[var(--color-ink)] font-medium text-sm">
//                   {notification?.title}
//                 </td>
//                 <td className="px-4 py-2 text-justify border border-[var(--color-ink)] font-medium text-sm">
//                   {notification?.message}
//                 </td>
//                 <td className="px-4 py-2 border border-[var(--color-ink)] font-medium text-sm">
//                   {notification?.users ? "True" : "False"}
//                 </td>
//                 <td className="px-4 py-2 border border-[var(--color-ink)] font-medium text-sm">
//                   {notification?.type}
//                 </td>
//                 <td className="px-4 py-2 text-center border border-[var(--color-ink)] font-medium text-sm">
//                   {/* <button
//                   onClick={() => handleEdit(notification)}
//                   className="px-3 py-1 text-[var(--color-ink)] bg-[var(--color-warning)] rounded hover:bg-[var(--color-warning-text)]"
//                 >
//                   Edit
//                 </button> */}
//                   <button
//                     onClick={() => handleDelete(notification?.id)}
//                     className="py-1 ml-2 text-[var(--color-error)] rounded hover:text-[var(--color-error-text)]"
//                   >
//                     <svg
//                       xmlns="http://www.w3.org/2000/svg"
//                       fill="none"
//                       viewBox="0 0 24 24"
//                       stroke-width="1.5"
//                       stroke="currentColor"
//                       class="w-5 h-5"
//                     >
//                       <path
//                         stroke-linecap="round"
//                         stroke-linejoin="round"
//                         d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0"
//                       />
//                     </svg>
//                   </button>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//         {open && (
//           <Confirmation
//             isClose={isClose}
//             deletefunction={deleteNotification}
//             id={deleteID}
//           />
//         )}
//       </div>
//     </div>
//   );
// };

// export default NotificationsTable;




















import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  getAllNotifications,
  deleteNotification,
} from "../../redux/notificationSlice";
import SuccessAlert from "../../components/common/SuccessAlert";
import ErrorAlert from "../../components/common/ErrorAlert";
import Confirmation from "../../components/modals/Confirmation";

const NotificationsTable = () => {
  const dispatch = useDispatch();
  const { notifications, loading, error, message } = useSelector(
    (state) => state.notifications
  );
  const [open, setOpen] = useState(false);
  const [deleteID, setDeleteID] = useState(null);
  const [typeFilter, setTypeFilter] = useState("all");

  useEffect(() => {
    dispatch(getAllNotifications());
  }, [dispatch]);

  const handleDelete = (id) => {
    setDeleteID(id);
    setOpen(true);
  };

  function isClose() {
    setOpen(false);
    setDeleteID(null);
  }

  const totalCount = notifications?.length || 0;
  const allUsersCount = notifications?.filter((n) => n?.users)?.length || 0;
  const targetedCount = totalCount - allUsersCount;
  const popupCount = notifications?.filter((n) => n?.type !== "notification")?.length || 0;

  const filteredNotifications = (notifications || []).filter((n) => {
    if (typeFilter === "all") return true;
    if (typeFilter === "notification") return n?.type === "notification";
    return n?.type !== "notification";
  });

  return (
    <div className="min-h-screen bg-[#06020e] p-4 sm:p-6 lg:p-8 text-white">
      <div className="max-w-7xl mx-auto space-y-5">

        {/* Top Cyber Broadcast Log Header + Unified Segmented Stats */}
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#130526] via-[#0b041c] to-[#05010d] border border-purple-500/40 p-5 sm:p-6 shadow-lg">
          <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-[#00f2fe] via-purple-500 to-[#eaff00]" />
          <span className="absolute top-2.5 left-2.5 w-3 h-3 border-t-2 border-l-2 border-[#00f2fe]/80 rounded-tl-sm" />
          <span className="absolute bottom-2.5 right-2.5 w-3 h-3 border-b-2 border-r-2 border-[#eaff00]/80 rounded-br-sm" />

          <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-5">
            <div className="flex items-center gap-4">
              <div className="relative shrink-0">
                <div className="absolute -inset-1.5 rounded-2xl border border-dashed border-[#00f2fe]/40 animate-[spin_16s_linear_infinite]" />
                <div className="relative w-12 h-12 rounded-2xl bg-gradient-to-br from-purple-600/30 to-[#00f2fe]/20 border border-purple-500/40 flex items-center justify-center text-[#00f2fe]">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                  </svg>
                </div>
              </div>
              <div>
                <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight bg-gradient-to-r from-white via-[#00f2fe] to-purple-400 bg-clip-text text-transparent">
                  Notifications
                </h2>
                <p className="text-slate-400 text-xs sm:text-sm mt-0.5">Manage all system notifications</p>
              </div>
            </div>

            {/* Unified Segmented Telemetry Bar */}
            <div className="grid grid-cols-2 sm:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-purple-500/25 rounded-xl bg-[#05010d]/90 border border-purple-500/30 overflow-hidden shrink-0">
              <div className="px-4 py-2.5">
                <p className="text-[10px] uppercase tracking-wider text-slate-400">Total</p>
                <p className="text-lg font-extrabold text-[#00f2fe]">{totalCount}</p>
              </div>
              <div className="px-4 py-2.5">
                <p className="text-[10px] uppercase tracking-wider text-slate-400">All Users</p>
                <p className="text-lg font-extrabold text-emerald-400">{allUsersCount}</p>
              </div>
              <div className="px-4 py-2.5">
                <p className="text-[10px] uppercase tracking-wider text-slate-400">Targeted</p>
                <p className="text-lg font-extrabold text-purple-300">{targetedCount}</p>
              </div>
              <div className="px-4 py-2.5">
                <p className="text-[10px] uppercase tracking-wider text-slate-400">Site Popups</p>
                <p className="text-lg font-extrabold text-[#eaff00]">{popupCount}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Type Filter Pill Bar */}
        <div className="rounded-2xl bg-[#0b041c] border border-purple-500/35 p-3.5 flex flex-wrap items-center justify-between gap-3 shadow-lg">
          <div className="flex flex-wrap items-center gap-2">
            {[
              { val: "all", label: `All (${totalCount})` },
              { val: "notification", label: "Notification" },
              { val: "site_popup", label: "Site Popup" },
            ].map((tab) => (
              <button
                key={tab.val}
                type="button"
                onClick={() => setTypeFilter(tab.val)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                  typeFilter === tab.val
                    ? "bg-gradient-to-r from-purple-600/30 to-[#00f2fe]/20 border-[#00f2fe]/70 text-[#00f2fe]"
                    : "bg-[#05010d] border-purple-500/20 text-slate-400 hover:text-white"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
          <span className="text-xs text-slate-400 px-1">
            Showing <span className="text-white font-bold">{filteredNotifications.length}</span> records
          </span>
        </div>

        {message && <SuccessAlert message={message} />}
        {error && <ErrorAlert error={error} />}

        {/* Cyber Dispatch Cards Feed */}
        {loading ? (
          <div className="flex justify-center items-center py-16 rounded-2xl bg-[#0b041c] border border-purple-500/30">
            <div className="w-10 h-10 border-2 border-purple-500 border-t-[#00f2fe] rounded-full animate-spin"></div>
            <span className="ml-3 text-slate-400 text-sm">Loading...</span>
          </div>
        ) : filteredNotifications.length === 0 ? (
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#0e0524] via-[#080316] to-[#05010d] border border-purple-500/35 p-12 flex flex-col items-center justify-center text-center shadow-lg">
            <div className="relative mb-4">
              <div className="w-20 h-20 rounded-full border border-dashed border-[#00f2fe]/40 animate-[spin_14s_linear_infinite]" />
              <div className="absolute inset-2 rounded-full border border-purple-500/40 bg-[#05010d] flex items-center justify-center text-[#00f2fe]">
                <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                </svg>
              </div>
            </div>
            <p className="text-white font-bold text-base">No notifications found</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 items-stretch">
            {filteredNotifications.map((notification, index) => (
              <div
                key={notification?.notification_id || notification?.id || index}
                className="group relative flex flex-col justify-between gap-3.5 overflow-hidden rounded-2xl bg-gradient-to-br from-[#0e0524] via-[#070212] to-[#05010d] border border-purple-500/35 hover:border-[#00f2fe]/60 p-4 sm:p-5 transition-all duration-300 shadow-lg"
              >
                <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-[#00f2fe]/80 via-purple-500/80 to-[#eaff00]/60 opacity-75 group-hover:opacity-100" />

                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono font-bold text-[#00f2fe] bg-purple-500/15 border border-[#00f2fe]/30 px-2.5 py-0.5 rounded-full">
                      #{index + 1}
                    </span>
                    <span className={`inline-flex px-2.5 py-0.5 text-[11px] font-bold rounded-full border ${
                      notification?.type === 'notification'
                        ? 'bg-purple-500/15 text-[#00f2fe] border-[#00f2fe]/30'
                        : 'bg-amber-500/15 text-[#eaff00] border-amber-500/30'
                    }`}>
                      {notification?.type}
                    </span>
                  </div>

                  <button
                    onClick={() => handleDelete(notification?.id)}
                    className="p-1.5 rounded-lg bg-rose-500/10 text-rose-400 border border-rose-500/30 hover:bg-rose-500/20 transition-all cursor-pointer"
                    title="Delete"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </div>

                <div className="rounded-xl bg-[#05010d]/90 border border-purple-500/25 p-3.5 space-y-1.5 flex-1">
                  <h3 className="text-sm font-extrabold text-white break-words">{notification?.title}</h3>
                  <p className="text-xs text-slate-300 leading-relaxed line-clamp-3">{notification?.message}</p>
                </div>

                <div className="pt-2 border-t border-purple-500/20 flex items-center justify-between text-xs">
                  <span className="text-slate-400">
                    All User:{" "}
                    {notification?.users ? (
                      <span className="inline-flex px-2 py-0.5 text-[11px] font-bold rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 ml-1">
                        Yes
                      </span>
                    ) : (
                      <span className="inline-flex px-2 py-0.5 text-[11px] font-bold rounded-full bg-slate-800 text-slate-300 border border-slate-700 ml-1">
                        No
                      </span>
                    )}
                  </span>
                  <span className="w-1.5 h-1.5 rounded-full bg-[#00f2fe] animate-pulse" />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Delete Confirmation Modal */}
        {open && (
          <Confirmation
            isClose={isClose}
            deletefunction={deleteNotification}
            id={deleteID}
          />
        )}
      </div>
    </div>
  );
};

export default NotificationsTable;

















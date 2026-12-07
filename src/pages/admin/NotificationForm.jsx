// import React, { useEffect, useState } from "react";
// import { Formik, Form, Field, ErrorMessage } from "formik";
// import * as Yup from "yup";
// import { useDispatch, useSelector } from "react-redux";
// import {
//   createNotification,
//   resetState,
//   addBanner,
// } from "../../redux/notificationSlice";
// import Spinner from "../../components/common/Spinner";
// import { getAllUsers } from "../../redux/userSlice";
// import SuccessAlert from "../../components/common/SuccessAlert";
// import ErrorAlert from "../../components/common/ErrorAlert";
// // Validation schema
// const validationSchema = Yup.object().shape({
//   title: Yup.string().required("Title is required"),
//   message: Yup.string().required("Message is required"),
//   users: Yup.boolean(),
//   type: Yup.string()
//     .oneOf(["notification", "site_popup"], "Invalid type")
//     .required("Type is required"),
// });

// const NotificationForm = () => {
//   const dispatch = useDispatch();
//   const { users } = useSelector((state) => state.users);
//   const [searchResults, setSearchResults] = useState([]);
//   const [selectedUsers, setSelectedUsers] = useState([]); // Track selected users
//   const [open, setOpen] = useState(false);
//   const [openError, setOpenError] = useState(false);
//   const [file, setFile] = useState(null);

//   const { loading, error, message } = useSelector(
//     (state) => state.notifications
//   );

//   useEffect(() => {
//     if (message) {
//       setOpen(true);
//     }
//     if (error) {
//       setOpenError(true);
//     }
//   }, [message, error]);

//   useEffect(() => {
//     dispatch(getAllUsers());
//   }, [dispatch]);

//   const handleUserSearch = (searchTerm) => {
//     if (searchTerm) {
//       const filteredUsers = users?.filter((user) =>
//         user.email.toLowerCase().includes(searchTerm.toLowerCase())
//       );
//       setSearchResults(filteredUsers);
//     } else {
//       setSearchResults([]);
//     }
//   };

//   const handleUserSelect = (user) => {
//     if (selectedUsers.includes(user.id)) {
//       setSelectedUsers(selectedUsers.filter((id) => id !== user.id)); // Remove user if already selected
//     } else {
//       setSelectedUsers([...selectedUsers, user.id]); // Add user to selection
//     }
//   };

//   const handleFileChange = (event) => {
//     const selectedFile = event.target.files[0];
//     if (!selectedFile) {
//       console.log("Select a file");
//       return;
//     }
//     setFile(selectedFile);
//     const formData = new FormData();
//     formData.append("image", selectedFile);

//     dispatch(addBanner(formData))
//       .then((response) => {
//         console.log("Banner added successfully", response);
//       })
//       .catch((error) => {
//         console.error("Error adding banner:", error);
//       });
//   };
//   return (
//     <>
//       {message && <SuccessAlert message={message} />}
//      {error && <ErrorAlert error={error?.message} />}  // ✅
//       <div className="admin-dark p-4">
//         <div className="grid grid-cols-1 admin-table-bg rounded-md shadow-sm   ">
//           <h1 className=" text-2xl font-medium p-4 border-b border-[var(--color-ink)]">
//             Create Notification
//           </h1>
//           <div className="p-4">
//             <Formik
//               initialValues={{
//                 title: "",
//                 message: "",
//                 users: true,
//                 type: "notification",
//               }}
//               validationSchema={validationSchema}
//               onSubmit={(values, { resetForm }) => {
//                 // Prepare values including selected user IDs
//                 const notificationData = {
//                   ...values,
//                   recipients: selectedUsers,
//                 };
//                 // console.log(notificationData);
//                 dispatch(createNotification(notificationData));
//                 resetForm();
//               }}
//             >
//               {({ errors, touched, setFieldValue, values }) => (
//                 <Form className="">
//                   <div className="grid grid-cols-2 gap-4">
//                     <div className="">
//                       <label className="block mb-1 text-base  font-semibold ">
//                         Title
//                       </label>
//                       <Field
//                         name="title"
//                         as="input"
//                         placeholder="Enter Title"
//                         className="block w-full placeholder:text-[var(--color-muted)] p-2 text-base  admin-primary-bg border border-[var(--color-ink)] rounded-md focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]"
//                       />
//                       <ErrorMessage
//                         name="title"
//                         component="div"
//                         className="mt-1 text-base text-[var(--color-error-text)]"
//                       />
//                     </div>
//                     <div className="mb-4">
//                       <label className="block mb-1 text-base  font-semibold ">
//                         Upload Banner
//                       </label>
//                       <div className="">
//                         <input
//                           id="file"
//                           type="file"
//                           name="image"
//                           onChange={handleFileChange}
//                           className="  cursor-pointer w-full py-[8px] border px-3 border-[var(--color-ink)] placeholder:text-[var(--color-muted)]    rounded-md text-base admin-primary-bg"
//                         />
//                       </div>
//                     </div>
//                   </div>

//                   <div className="mb-4">
//                     <label className="block mb-1 text-base   font-semibold ">
//                       Message
//                     </label>
//                     <Field
//                       name="message"
//                       as="textarea"
//                       className="block w-full placeholder:text-[var(--color-muted)]  p-3 admin-primary-bg  border border-[var(--color-ink)] rounded-md focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]"
//                       rows="4"
//                     />
//                     <ErrorMessage
//                       name="message"
//                       component="div"
//                       className="mt-1 text-base text-[var(--color-error-text)]"
//                     />
//                   </div>

//                   <div className="flex items-center mb-4">
//                     <Field
//                       type="checkbox"
//                       name="users"
//                       checked={values.users}
//                       className="mr-2"
//                       onChange={(e) => {
//                         const isChecked = e.target.checked;
//                         setFieldValue("users", isChecked);
//                         if (isChecked) {
//                           setSelectedUsers([]); // Clear selected users when checked
//                         }
//                       }}
//                     />
//                     <label className="text-base  font-medium   ">
//                       All Users
//                     </label>
//                   </div>

//                   {!errors.users && !values.users && (
//                     <div className="mb-4">
//                       <label className="block mb-1 text-base font-semibold text-[var(--color-muted)]">
//                         Search User
//                       </label>
//                       <input
//                         type="text"
//                         placeholder="Search user"
//                         onChange={(e) => handleUserSearch(e.target.value)}
//                         className="block w-full p-3 border border-[var(--color-ink)] rounded-md focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]"
//                       />
//                       {searchResults.length > 0 && (
//                         <div className="p-2 mt-2 bg-[var(--color-ink)] border border-[var(--color-ink)] rounded-md">
//                           {searchResults.map((user) => (
//                             <div
//                               key={user.id}
//                               className="flex items-center mb-2"
//                             >
//                               <Field
//                                 type="checkbox"
//                                 name="userId"
//                                 checked={selectedUsers.includes(user.id)}
//                                 onChange={() => handleUserSelect(user)}
//                                 className="w-4 h-4 mr-2 text-[#00f2fe] border-[var(--color-ink)] rounded focus:ring-[var(--color-primary)]"
//                               />
//                               <label className="text-[var(--color-muted)]">
//                                 {user.username}{" "}
//                               </label>
//                             </div>
//                           ))}
//                         </div>
//                       )}
//                     </div>
//                   )}

//                   {/* Show selected users */}
//                   {selectedUsers.length > 0 && (
//                     <div className="mb-4">
//                       <label className="block mb-1 text-base font-semibold text-gray-700">
//                         Selected Users:
//                       </label>
//                       <div className="p-2 border border-[var(--color-ink)] rounded-md bg-gray-50">
//                         {selectedUsers.map((userId) => {
//                           // const user = allusers.find((u) => u.id === userId);
//                           const user = users.find((u) => u.id === userId);  // ✅
//                           return user ? (
//                             <span
//                               key={userId}
//                               className="px-2 py-1 mr-2 text-blue-800 bg-blue-100 rounded"
//                             >
//                               {user.username}
//                             </span>
//                           ) : null;
//                         })}
//                       </div>
//                     </div>
//                   )}
//                   <div className="flex justify-end">
//                     <button
//                       type="submit"
//                       disabled={loading}
//                       className={` py-2 px-6 rounded-md text-[var(--color-ink)] font-medium ${
//                         loading
//                           ? "bg-purple-500/15 opacity-70 cursor-not-allowed"
//                           : "bg-[var(--color-primary)] hover:bg-[var(--color-primary-dark)] transition duration-200"
//                       }`}
//                     >
//                       {loading ? <Spinner /> : "Create"}
//                     </button>
//                   </div>
//                 </Form>
//               )}
//             </Formik>
//           </div>
//         </div>
//       </div>
//     </>
//   );
// };

// export default NotificationForm;



























import React, { useEffect, useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { useDispatch, useSelector } from "react-redux";
import {
  createNotification,
  resetState,
  addBanner,
} from "../../redux/notificationSlice";
import Spinner from "../../components/common/Spinner";
import { getAllUsers } from "../../redux/userSlice";
import SuccessAlert from "../../components/common/SuccessAlert";
import ErrorAlert from "../../components/common/ErrorAlert";
import {
  Bell,
  Upload,
  Users as UsersIcon,
  Search,
  X,
  CheckCircle,
  AlertCircle,
  Send,
  Image
} from "lucide-react";

// Validation schema
const validationSchema = Yup.object().shape({
  title: Yup.string().required("Title is required"),
  message: Yup.string().required("Message is required"),
  users: Yup.boolean(),
  type: Yup.string()
    .oneOf(["notification", "site_popup"], "Invalid type")
    .required("Type is required"),
});

const NotificationForm = () => {
  const dispatch = useDispatch();
  const { users } = useSelector((state) => state.users);
  const [searchResults, setSearchResults] = useState([]);
  const [selectedUsers, setSelectedUsers] = useState([]);
  const [open, setOpen] = useState(false);
  const [openError, setOpenError] = useState(false);
  const [file, setFile] = useState(null);
  const [fileName, setFileName] = useState("");

  const { loading, error, message } = useSelector(
    (state) => state.notifications
  );

  useEffect(() => {
    if (message) {
      setOpen(true);
      const timer = setTimeout(() => setOpen(false), 3000);
      return () => clearTimeout(timer);
    }
    if (error) {
      setOpenError(true);
      const timer = setTimeout(() => setOpenError(false), 3000);
      return () => clearTimeout(timer);
    }
  }, [message, error]);

  useEffect(() => {
    dispatch(getAllUsers());
  }, [dispatch]);

  const handleUserSearch = (searchTerm) => {
    if (searchTerm) {
      const filteredUsers = users?.filter((user) =>
        user.email.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setSearchResults(filteredUsers);
    } else {
      setSearchResults([]);
    }
  };

  const handleUserSelect = (user) => {
    if (selectedUsers.includes(user.id)) {
      setSelectedUsers(selectedUsers.filter((id) => id !== user.id));
    } else {
      setSelectedUsers([...selectedUsers, user.id]);
    }
  };

  const handleFileChange = (event) => {
    const selectedFile = event.target.files[0];
    if (!selectedFile) {
      console.log("Select a file");
      return;
    }
    setFile(selectedFile);
    setFileName(selectedFile.name);
    const formData = new FormData();
    formData.append("image", selectedFile);

    dispatch(addBanner(formData))
      .then((response) => {
        console.log("Banner added successfully", response);
      })
      .catch((error) => {
        console.error("Error adding banner:", error);
      });
  };

  const clearSelectedUsers = () => {
    setSelectedUsers([]);
    setSearchResults([]);
  };

  return (
    <div className="min-h-screen bg-[#06020e] p-4 sm:p-6 lg:p-8 text-white">
      <div className="max-w-7xl mx-auto space-y-5">

        {/* Top Cyber Broadcast Header */}
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#130526] via-[#0b041c] to-[#05010d] border border-purple-500/40 p-5 sm:p-6 shadow-lg">
          <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-[#00f2fe] via-purple-500 to-[#eaff00]" />
          <span className="absolute top-2.5 left-2.5 w-3 h-3 border-t-2 border-l-2 border-[#00f2fe]/80 rounded-tl-sm" />
          <span className="absolute bottom-2.5 right-2.5 w-3 h-3 border-b-2 border-r-2 border-[#eaff00]/80 rounded-br-sm" />

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="relative shrink-0">
                <div className="absolute -inset-1.5 rounded-2xl border border-dashed border-[#00f2fe]/40 animate-[spin_16s_linear_infinite]" />
                <div className="relative w-12 h-12 rounded-2xl bg-gradient-to-br from-purple-600/30 to-[#00f2fe]/20 border border-purple-500/40 flex items-center justify-center text-[#00f2fe]">
                  <Bell className="w-6 h-6" />
                </div>
              </div>
              <div>
                <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight bg-gradient-to-r from-white via-[#00f2fe] to-purple-400 bg-clip-text text-transparent">
                  Create Notification
                </h1>
                <p className="text-slate-400 text-xs sm:text-sm mt-0.5">
                  Send notifications to users
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-xl bg-[#05010d]/90 border border-emerald-500/30 px-4 py-2.5">
              <div className="w-8 h-8 rounded-lg bg-emerald-500/15 border border-emerald-500/35 flex items-center justify-center text-emerald-400 shrink-0">
                <CheckCircle className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs font-bold text-white">Notification Info</p>
                <p className="text-[11px] text-slate-400">
                  Notifications will be sent instantly to selected users
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Alerts */}
        {message && <SuccessAlert message={message} />}
        {error && <ErrorAlert error={error?.message || error} />}

        {/* 2-Column Broadcast Composer + Live Preview Studio */}
        <Formik
          initialValues={{
            title: "",
            message: "",
            users: true,
            type: "notification",
          }}
          validationSchema={validationSchema}
          onSubmit={(values, { resetForm }) => {
            const notificationData = {
              ...values,
              recipients: selectedUsers,
            };
            dispatch(createNotification(notificationData));
            resetForm();
            clearSelectedUsers();
          }}
        >
          {({ errors, touched, setFieldValue, values }) => (
            <Form className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
              {/* Left 7 Cols: Broadcast Composer */}
              <div className="lg:col-span-7 relative overflow-hidden rounded-2xl bg-[#0b041c] border border-purple-500/35 p-5 sm:p-6 flex flex-col justify-between gap-5 shadow-lg">
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2">
                        Title <span className="text-rose-400">*</span>
                      </label>
                      <Field
                        name="title"
                        as="input"
                        placeholder="Enter notification title"
                        className="w-full px-4 py-2.5 bg-[#05010d] border border-purple-500/30 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-[#00f2fe] transition-all text-sm"
                      />
                      <ErrorMessage
                        name="title"
                        component="div"
                        className="mt-1 text-xs text-rose-400 font-semibold"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2">
                        Upload Banner
                      </label>
                      <input
                        id="file"
                        type="file"
                        name="image"
                        onChange={handleFileChange}
                        className="hidden"
                        accept="image/*"
                      />
                      <label
                        htmlFor="file"
                        className="flex items-center gap-2.5 w-full px-4 py-2.5 bg-[#05010d] border border-dashed border-[#00f2fe]/40 hover:border-[#00f2fe] rounded-xl text-slate-300 cursor-pointer transition-all text-sm truncate"
                      >
                        <Image className="w-4 h-4 text-[#00f2fe] shrink-0" />
                        <span className="truncate">{fileName || "Choose banner image"}</span>
                      </label>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2">
                      Message <span className="text-rose-400">*</span>
                    </label>
                    <Field
                      name="message"
                      as="textarea"
                      placeholder="Enter notification message..."
                      rows="5"
                      className="w-full px-4 py-3 bg-[#05010d] border border-purple-500/30 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-[#00f2fe] transition-all resize-none text-sm"
                    />
                    <ErrorMessage
                      name="message"
                      component="div"
                      className="mt-1 text-xs text-rose-400 font-semibold"
                    />
                  </div>

                  {/* Audience Toggle */}
                  <div className="flex items-center justify-between gap-3 p-3.5 rounded-xl bg-[#05010d]/90 border border-purple-500/25">
                    <label className="text-sm font-semibold text-white flex items-center gap-2.5 cursor-pointer">
                      <Field
                        type="checkbox"
                        name="users"
                        checked={values.users}
                        onChange={(e) => {
                          const isChecked = e.target.checked;
                          setFieldValue("users", isChecked);
                          if (isChecked) {
                            setSelectedUsers([]);
                            setSearchResults([]);
                          }
                        }}
                        className="w-4 h-4 accent-[#00f2fe] cursor-pointer"
                      />
                      <UsersIcon className="w-4 h-4 text-[#00f2fe]" />
                      Send to All Users
                    </label>
                    <span className="text-[11px] font-mono text-[#eaff00] bg-amber-500/10 border border-amber-500/30 px-2.5 py-0.5 rounded-full">
                      {values.users ? "ALL USERS" : `${selectedUsers.length} SELECTED`}
                    </span>
                  </div>

                  {!values.users && (
                    <div className="space-y-3">
                      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300">
                        Search Users
                      </label>
                      <div className="relative">
                        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                        <input
                          type="text"
                          placeholder="Search by email..."
                          onChange={(e) => handleUserSearch(e.target.value)}
                          className="w-full pl-10 pr-4 py-2.5 bg-[#05010d] border border-purple-500/30 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-[#00f2fe] text-sm"
                        />
                      </div>

                      {searchResults.length > 0 && (
                        <div className="max-h-44 overflow-y-auto rounded-xl bg-[#05010d] border border-purple-500/25 p-2 space-y-1 [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-track]:bg-[#05010d] [&::-webkit-scrollbar-thumb]:bg-purple-500/40 [&::-webkit-scrollbar-thumb]:rounded-full">
                          {searchResults.map((user) => (
                            <label
                              key={user.id}
                              className="flex items-center gap-3 p-2 rounded-lg hover:bg-purple-500/15 cursor-pointer transition-all"
                            >
                              <Field
                                type="checkbox"
                                name="userId"
                                checked={selectedUsers.includes(user.id)}
                                onChange={() => handleUserSelect(user)}
                                className="w-4 h-4 accent-[#00f2fe]"
                              />
                              <div className="flex-1 min-w-0">
                                <div className="text-sm font-medium text-white truncate">{user.username}</div>
                                <div className="text-xs text-slate-400 truncate">{user.email}</div>
                              </div>
                            </label>
                          ))}
                        </div>
                      )}

                      {selectedUsers.length > 0 && (
                        <div>
                          <label className="block text-xs font-semibold text-slate-300 mb-2">
                            Selected Users ({selectedUsers.length})
                          </label>
                          <div className="flex flex-wrap gap-2 p-3 rounded-xl bg-[#05010d] border border-purple-500/25">
                            {selectedUsers.map((userId) => {
                              const user = users?.find((u) => u.id === userId);
                              return user ? (
                                <span
                                  key={userId}
                                  className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-bold rounded-full bg-purple-500/15 text-[#00f2fe] border border-[#00f2fe]/30"
                                >
                                  {user.username}
                                  <button
                                    type="button"
                                    onClick={() => handleUserSelect(user)}
                                    className="hover:text-rose-400 transition-colors cursor-pointer"
                                  >
                                    <X className="w-3 h-3" />
                                  </button>
                                </span>
                              ) : null;
                            })}
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>

                <div className="flex justify-end pt-4 border-t border-purple-500/25">
                  <button
                    type="submit"
                    disabled={loading}
                    className="group flex items-center gap-2 px-6 py-2.5 bg-gradient-to-r from-purple-600 to-[#00f2fe]/80 text-white font-bold rounded-xl transition-all duration-200 hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed text-sm cursor-pointer"
                  >
                    {loading ? (
                      <Spinner />
                    ) : (
                      <>
                        <Send className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                        Send Notification
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Right 5 Cols: Live Broadcast Preview Studio */}
              <div className="lg:col-span-5 relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#0e0524] via-[#0b041c] to-[#05010d] border border-[#00f2fe]/35 p-5 sm:p-6 flex flex-col justify-between gap-4 shadow-lg">
                <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-[#00f2fe] via-purple-500 to-[#eaff00]" />

                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#00f2fe]">Live Broadcast Preview</span>
                  <span className="flex items-center gap-1.5 text-[11px] font-mono text-emerald-400">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" /> READY
                  </span>
                </div>

                <div className="rounded-2xl bg-[#05010d]/95 border border-purple-500/30 p-5 space-y-4 my-auto">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <div className="w-9 h-9 rounded-xl bg-purple-500/20 border border-[#00f2fe]/40 flex items-center justify-center text-[#00f2fe]">
                        <Bell className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="text-sm font-extrabold text-white break-words">
                          {values.title || "Notification Title"}
                        </p>
                        <p className="text-[11px] text-slate-400">
                          {values.users ? "Target: All Users" : `Target: ${selectedUsers.length} Selected Users`}
                        </p>
                      </div>
                    </div>
                  </div>

                  {fileName && (
                    <div className="rounded-xl bg-purple-500/10 border border-[#00f2fe]/30 px-3 py-2 flex items-center gap-2 text-xs text-[#00f2fe]">
                      <Image className="w-4 h-4 shrink-0" />
                      <span className="truncate">{fileName}</span>
                    </div>
                  )}

                  <div className="rounded-xl bg-[#0b041c] border border-purple-500/20 p-3.5 text-xs text-slate-300 leading-relaxed min-h-[110px] whitespace-pre-wrap break-words">
                    {values.message || "Your notification message preview will appear here as you type..."}
                  </div>
                </div>

                <div className="pt-3 border-t border-purple-500/20 flex items-center justify-between text-xs text-slate-400">
                  <span>Channel: System Broadcast</span>
                  <span className="font-mono text-[#eaff00]">INSTANT DISPATCH</span>
                </div>
              </div>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
};

export default NotificationForm;

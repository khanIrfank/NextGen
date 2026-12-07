// // useAuth.js
// import { useDispatch, useSelector } from "react-redux";
// import {
//   loginUser,
//   loginAdmin,
//   signupUser,
//   signoutuser,
//   signoutadmin,
//   clearErrors,
//   clearMessage,
// } from "../redux/authSlice";

// export const useAuth = () => {
//   const dispatch = useDispatch();
//   const { auth, admin, loading, error, message, expireAt, adminExpireAt } =
//     useSelector((state) => state.auth);

//   // actions
//   const userLogin = (values) => dispatch(loginUser(values));
//   const adminLogin = (values) => dispatch(loginAdmin(values));
//   const userSignup = (values) => dispatch(signupUser(values));
//   const userSignout = () => dispatch(signoutuser());
//   const adminSignout = () => dispatch(signoutadmin());

//   const resetError = () => dispatch(clearErrors());
//   const resetMessage = () => dispatch(clearMessage());

//   return {
//     // state
//     auth,
//     admin,
//     loading,
//     error,
//     message,
//     expireAt,
//     adminExpireAt,
//     // actions
//     userLogin,
//     adminLogin,
//     userSignup,
//     userSignout,
//     adminSignout,
//     resetError,
//     resetMessage,
//   };
// };

import { useDispatch, useSelector } from "react-redux";
import {
  loginUser,
  loginAdmin,
  signupUser,
  signoutuser,
  signoutadmin,
  clearErrors,
  clearMessage,
  loginUserUsingWallet,
  loginAdminUsingWallet,
} from "../redux/authSlice";

export const useAuth = () => {
  const dispatch = useDispatch();
  const { auth, admin, loading, error, message, expireAt, adminExpireAt } =
    useSelector((state) => state.auth);

  // ✅ .unwrap() lagane se dispatch ka promise properly resolve/reject karega
  // - Success par: sirf payload return karega (poora action object nahi)
  // - Failure par: actual reject karega, taaki try/catch sahi kaam kare
  const userLogin = (values) => dispatch(loginUser(values)).unwrap();
  const userWalletLogin = (values) => dispatch(loginUserUsingWallet(values));
  const adminLogin = (values) => dispatch(loginAdmin(values)).unwrap();
  const adminLoginUsingWallet = (values) =>
    dispatch(loginAdminUsingWallet(values)).unwrap();
  const userSignup = (values) => dispatch(signupUser(values)).unwrap();
  const userSignout = () => dispatch(signoutuser()).unwrap();
  const adminSignout = () => dispatch(signoutadmin()).unwrap();

  const resetError = () => dispatch(clearErrors());
  const resetMessage = () => dispatch(clearMessage());

  return {
    // state
    auth,
    admin,
    loading,
    error,
    message,
    expireAt,
    adminExpireAt,
    // actions
    userLogin,
    userWalletLogin,
    adminLogin,
    adminLoginUsingWallet,
    userSignup,
    userSignout,
    adminSignout,
    resetError,
    resetMessage,
  };
};

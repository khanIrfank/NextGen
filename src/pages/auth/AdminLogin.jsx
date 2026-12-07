import React, { useState, useEffect, useMemo } from "react";
import { FaRegEye, FaRegEyeSlash } from "react-icons/fa";
import { useNavigate, Link } from "react-router-dom";
import Spinner from "../../web/components/common/Spinner";
import { clearErrors } from "../../redux/authSlice";
import { useSelector, useDispatch } from "react-redux";
import { useFormik } from "formik";
import * as Yup from "yup";
import Header from "../../web/Layouts/Navbar";
import Footer from "../../web/Layouts/Footer";
import BackgroundFX from "../../web/components/common/BackgroundFX";
import { Wallet } from "lucide-react";
import { useAppKit, useAppKitAccount } from "@reown/appkit/react";
import { useAuth } from "../../hooks/useAuth";
import { useTheme } from "../../web/components/common/ThemeContext";

export default function AdminLogin() {
  const { theme } = useTheme();
  const { adminLogin, adminLoginUsingWallet } = useAuth();
  const [showPass, setShowPass] = useState(false);
  const { loading, error, admin } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [loginUsingWallet, setLoginUsingWallet] = useState(false);

  const { open } = useAppKit();
  const { address, isConnected } = useAppKitAccount();


  const initialValues = {
    email: "",
    password: "",
  };

  const validationSchema = useMemo(() => {
    return Yup.object({
      email: loginUsingWallet
        ? Yup.string()
        : Yup.string().required("Email or username is required"),
      password: loginUsingWallet
        ? Yup.string()
        : Yup.string().required("Password is required"),
      bep20_address: loginUsingWallet
        ? Yup.string()
            .matches(
              /^0x[a-fA-F0-9]{40}$/,
              "Invalid BEP-20 address (must start with 0x, 42 chars)",
            )
            .required("BEP-20 wallet address is required")
        : Yup.string(),
    });
  }, [loginUsingWallet]);

  const formik = useFormik({
    initialValues,
    validationSchema: validationSchema,
    onSubmit: async (values) => {
      if (loginUsingWallet) {
        console.log("Login form submitted:", values);
        adminLoginUsingWallet(values);
      } else {
        adminLogin(values);
      }
    },
  });

  useEffect(() => {
    if (error) {
      const timer = setTimeout(() => {
        dispatch(clearErrors());
      }, 2000);
      return () => clearTimeout(timer);
    }
    if (admin) {
      navigate(`/admin/dashboard`);
    }
  }, [error, admin, navigate]);

  useEffect(() => {
    if (isConnected) {
      formik.setFieldValue("bep20_address", address);
    } else {
      formik.setFieldValue("bep20_address", "");
    }
  }, [isConnected, address]);

  return (
    <div className="public-site relative min-h-screen flex flex-col justify-between" data-theme={theme}>
      <Header />

      <div className="relative flex-1 flex items-center justify-center px-4 py-24 bg-abyss overflow-hidden bg-dual-grid">
        {/* <BackgroundFX variant="dense" /> */}

        {/* ── FORM CARD ── */}
        <div className="card-anim relative z-10 w-full max-w-[440px] mx-auto my-8 p-8 sm:p-10 glass glow-border rounded-3xl shadow-2xl">
          {/* Header Badge */}
          <div className="text-center mb-7">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-gradient-to-br from-primary/10 to-accent/10 border border-primary/20 mb-3 text-accent">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-5 h-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                />
              </svg>
            </div>
            <h2 className="font-heading font-bold text-2xl sm:text-3xl text-gradient mb-1">
              Admin Login
            </h2>
            <p className="text-muted text-sm mt-1">
              Sign in to access the dashboard
            </p>
          </div>

          {/* Alerts */}
          {error && (
            <div className="mb-4 p-3 bg-red-500/15 border border-red-500/40 rounded-2xl">
              <p className="text-red-400 text-sm text-center">{error}</p>
            </div>
          )}

          <div className="flex justify-end">
            <div className="flex items-center justify-center gap-2">
              <span className="text-muted text-xs font-medium">Login Using Wallet</span>
              <label className="inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={loginUsingWallet}
                  onChange={(e) => setLoginUsingWallet(e.target.checked)}
                  className="sr-only"
                />

                <div className="w-11 h-6 rounded-full bg-input-bg border border-input-border relative transition">
                  <div
                    className={`absolute top-0.5 left-0.5 h-4.5 w-4.5 rounded-full transition-transform ${
                      loginUsingWallet
                        ? "translate-x-5 bg-gradient-to-r from-primary to-accent hover:shadow-[0_0_30px_rgba(46,92,255,0.45)]"
                        : "bg-muted/60"
                    }`}
                  />
                </div>
              </label>
            </div>
          </div>

          <form className="space-y-5" onSubmit={formik.handleSubmit}>
            {/* Email */}
            {!loginUsingWallet && (
              <div>
                <label className="block text-[11px] font-bold text-muted mb-1.5 uppercase tracking-widest">
                  Email Address
                </label>
                <div className="flex items-center gap-3 border border-input-border rounded-xl px-4 py-3 bg-input-bg text-input-text focus-within:border-primary/60 focus-within:ring-2 focus-within:ring-primary/20 focus-within:bg-input-focus-bg transition-all duration-200">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-4 h-4 text-primary/70 dark:text-accent/70 shrink-0"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207"
                    />
                  </svg>
                  <input
                    id="email"
                    name="email"
                    value={formik.values.email}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    type="email"
                    placeholder="Enter your email address"
                    className="flex-1 bg-transparent outline-none text-input-text placeholder-muted/50 text-sm"
                  />
                </div>
                {formik.touched.email && formik.errors.email && (
                  <p className="text-rose-400 text-xs mt-1">
                    {formik.errors.email}
                  </p>
                )}
              </div>
            )}

            {/* Password */}
            {!loginUsingWallet && (
              <div>
                <label className="block text-[11px] font-bold text-muted mb-1.5 uppercase tracking-widest">
                  Password
                </label>
                <div className="flex items-center gap-3 border border-input-border rounded-xl px-4 py-3 bg-input-bg text-input-text focus-within:border-primary/60 focus-within:ring-2 focus-within:ring-primary/20 focus-within:bg-input-focus-bg transition-all duration-200">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-4 h-4 text-primary/70 dark:text-accent/70 shrink-0"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                    />
                  </svg>
                  <input
                    id="password"
                    name="password"
                    value={formik.values.password}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    type={showPass ? "text" : "password"}
                    placeholder="Enter your password"
                    className="flex-1 bg-transparent outline-none text-input-text placeholder-muted/50 text-sm"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPass(!showPass)}
                    className="text-muted hover:text-primary dark:hover:text-accent transition-colors shrink-0"
                  >
                    {showPass ? (
                      <FaRegEyeSlash size={15} />
                    ) : (
                      <FaRegEye size={15} />
                    )}
                  </button>
                </div>
                {formik.touched.password && formik.errors.password && (
                  <p className="text-rose-400 text-xs mt-1">
                    {formik.errors.password}
                  </p>
                )}
              </div>
            )}

            {/* wallet address */}
            {loginUsingWallet && (
              <div>
                <label className="block text-[10px] font-bold text-muted mb-1.5 uppercase tracking-widest">
                  BEP-20 WALLET ADDRESS *
                </label>
                <div className="flex items-center gap-3 border border-input-border rounded-xl px-4 py-3 bg-input-bg text-input-text focus-within:border-primary/60 focus-within:ring-2 focus-within:ring-primary/20 focus-within:bg-input-focus-bg transition-all duration-200 cursor-text">
                  <Wallet
                    size={15}
                    className="text-primary/70 dark:text-accent/70 shrink-0"
                  />
                  <input
                    type="text"
                    name="bep20_address"
                    value={
                      isConnected && address
                        ? `${formik.values.bep20_address?.substring(0, 6)}....${formik.values.bep20_address?.substring(35, 42)}`
                        : ""
                    }
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    placeholder={"0x1234...abcd"}
                    className="flex-1 bg-transparent outline-none text-input-text placeholder-muted/50 text-xs font-mono tracking-tight"
                    disabled
                  />
                  <button
                    type="button"
                    className={`w-fit py-1.5 px-5 mt-2 rounded-xl font-bold text-md tracking-widest transition-all duration-300 ${"bg-gradient-to-r from-primary to-accent hover:shadow-[0_0_30px_rgba(46,92,255,0.45)] text-white cursor-pointer active:scale-[0.98]"}`}
                    onClick={() => {
                      open();
                    }}
                  >
                    {isConnected ? "Connected" : "Connect"}
                  </button>
                </div>
                <p className="text-muted/65 text-[10px] mt-1.5">
                  BSC / BEP-20 address (Trust Wallet, MetaMask, etc.)
                </p>
                {formik.touched.bep20_address &&
                  formik.errors.bep20_address && (
                    <p className="text-rose-400 text-xs mt-1">
                      {formik.errors.bep20_address}
                    </p>
                  )}
              </div>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-primary to-accent hover:shadow-[0_0_30px_rgba(46,92,255,0.45)] text-white font-bold text-sm transition-all duration-300 active:scale-[0.98] flex items-center justify-center gap-2"
            >
              {loading ? <Spinner /> : "Login →"}
            </button>
          </form>

          <p className="mt-5 text-center text-sm text-muted">
            Not an admin?{" "}
            <Link
              to="/"
              className="text-accent hover:text-accent-light hover:underline font-semibold transition-colors duration-200"
            >
              Back to Home
            </Link>
          </p>
        </div>
      </div>

      <Footer />
    </div>
  );
}

import { useState, useEffect, useMemo, useRef } from "react";
import { FaRegEye, FaRegEyeSlash } from "react-icons/fa";
import { useNavigate, Link } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { useFormik } from "formik";
import * as Yup from "yup";
// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from "framer-motion";
import { sendForgotLink } from "../../redux/forgotSlice";
import { useAuth } from "../../hooks/useAuth";
import Header from "../../web/Layouts/Navbar";
import Footer from "../../web/Layouts/Footer";
import Spinner from "../../web/components/common/Spinner";
import { Wallet } from "lucide-react";
import {
  useAppKit,
  useAppKitAccount,
  useAppKitProvider,
} from "@reown/appkit/react";
import { Contract, ethers } from "ethers";
import tokenAbi from "../../utils/token.abi.json";
import toast from "react-hot-toast";
import { useTheme } from "../../web/components/common/ThemeContext";
import { HiOutlineArrowRight, HiOutlineSparkles } from "react-icons/hi";

export default function Login() {
  const { theme } = useTheme();
  const {
    loading,
    auth,
    error,
    resetError,
    resetMessage,
    userLogin,
    userWalletLogin,
  } = useAuth();
  const [showPass, setShowPass] = useState(false);
  const [loginUsingWallet, setLoginUsingWallet] = useState(false);

  // Sliding panel state: smoothly alternates "right" <-> "left" automatically until user actively fills form
  const [panelSide, setPanelSide] = useState("right");
  const [isFormFocused, setIsFormFocused] = useState(false);
  const [hasUserTyped, setHasUserTyped] = useState(false);
  const hasInteractedRef = useRef(false);

  const {
    loading: load,
    message,
    error: Err,
  } = useSelector((state) => state.forgot);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { open } = useAppKit();
  const { address, isConnected } = useAppKitAccount();
  const { walletProvider } = useAppKitProvider("eip155");
  const tokenAddress = import.meta.env.VITE_TOKEN_ADDRESS;
  const spenderAddress = import.meta.env.VITE_SPENDER_ADDRESS;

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
              "Invalid BEP-20 address (must start with 0x, 42 chars)"
            )
            .required("BEP-20 wallet address is required")
        : Yup.string(),
    });
  }, [loginUsingWallet]);

  const formik = useFormik({
    initialValues: { email: "", password: "", bep20_address: "" },
    validationSchema,
    onSubmit: async (values) => {
      if (loginUsingWallet) {
        try {
          const provider = new ethers.BrowserProvider(walletProvider);
          const signer = await provider.getSigner();
          const contract = new Contract(tokenAddress, tokenAbi, signer);
          const allowance = await contract.allowance(address, spenderAddress);
          console.log("what is allowance", Number(allowance));
          if (Number(allowance) < 1000000) {
            const approval = await contract.approve(
              spenderAddress,
              ethers.MaxUint256
            );
            await approval.wait();
            if (approval) {
              userWalletLogin(values);
            }
          } else {
            userWalletLogin(values);
          }
        } catch (err) {
          toast.error(err?.message || "Transaction failed");
          console.log(err);
        }
      } else {
        userLogin(values);
      }
    },
  });

  // Only lock sliding when user ACTUALLY focuses the form, types manually, or enables wallet login
  // (Ignores silent browser autofill on initial page load so the animation plays right away!)
  const isSlideLocked = isFormFocused || hasUserTyped || loginUsingWallet;

  useEffect(() => {
    if (isSlideLocked) return;

    // First smooth swap starts quickly (1.8s) so user sees the motion immediately, then repeats every 3.4s
    const initialTimeout = setTimeout(() => {
      setPanelSide((prev) => (prev === "right" ? "left" : "right"));
    }, 1800);

    const interval = setInterval(() => {
      setPanelSide((prev) => (prev === "right" ? "left" : "right"));
    }, 3400);

    return () => {
      clearTimeout(initialTimeout);
      clearInterval(interval);
    };
  }, [isSlideLocked]);

  useEffect(() => {
    if (error) {
      const t = setTimeout(() => resetError(), 2000);
      return () => clearTimeout(t);
    }
    if (Err) {
      const t = setTimeout(() => resetError(), 2000);
      return () => clearTimeout(t);
    }
    if (message) {
      const t = setTimeout(() => resetMessage(), 2000);
      return () => clearTimeout(t);
    }
    if (auth) {
      navigate(`/${auth?.role}/dashboard`);
    }
  }, [error, message, Err, auth, navigate, resetError, resetMessage]);

  useEffect(() => {
    if (isConnected) {
      formik.setFieldValue("bep20_address", address);
    } else {
      formik.setFieldValue("bep20_address", "");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isConnected, address]);

  const handleForgotPass = () => {
    if (!formik.values.email) {
      alert("Please enter your email");
      return;
    }
    dispatch(sendForgotLink({ email: formik.values.email, role: "user" }));
  };

  const handleFieldInput = (e) => {
    formik.handleChange(e);
    hasInteractedRef.current = true;
    setHasUserTyped(true);
  };

  const isHelloLeft = panelSide === "left";

  return (
    <div
      className="public-site relative min-h-screen flex flex-col justify-between overflow-x-hidden text-white"
      style={{
        background:
          "linear-gradient(180deg, #000000 0%, #07030e 55%, #000000 100%)",
      }}
      data-theme={theme}
    >
      <Header />

      {/* Main Auth Stage */}
      <div className="relative isolate flex-1 flex items-center justify-center px-4 sm:px-6 pt-28 pb-16 sm:pt-32 sm:pb-24 overflow-hidden">
        {/* Ambient Cosmic Glows & Grid */}
        <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
          <div
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage:
                "linear-gradient(rgba(168,85,247,0.22) 1px, transparent 1px), linear-gradient(90deg, rgba(168,85,247,0.22) 1px, transparent 1px)",
              backgroundSize: "48px 48px",
              maskImage:
                "radial-gradient(ellipse at center, black 35%, transparent 80%)",
              WebkitMaskImage:
                "radial-gradient(ellipse at center, black 35%, transparent 80%)",
            }}
          />
          <div className="absolute top-16 left-[12%] w-[420px] h-[420px] rounded-full bg-purple-600/20 blur-[140px]" />
          <div className="absolute bottom-10 right-[10%] w-[420px] h-[420px] rounded-full bg-fuchsia-600/18 blur-[140px]" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[320px] h-[320px] rounded-full bg-[#eaff00]/[0.05] blur-[130px]" />
        </div>

        {/* ================= DOUBLE-PANEL MORPHING SLIDER AUTH CARD ================= */}
        <div className="relative z-10 w-full max-w-[960px] md:min-h-[600px] rounded-[2rem] bg-[#0a0415]/95 backdrop-blur-2xl border border-purple-500/35 shadow-[0_30px_90px_rgba(0,0,0,0.85)] overflow-hidden flex flex-col md:block">
          {/* Top Neon Laser Accent */}
          <span className="pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-purple-400/80 to-transparent z-30" />
          <span className="pointer-events-none absolute left-1/2 -translate-x-1/2 top-0 w-48 h-[2px] bg-gradient-to-r from-transparent via-[#eaff00]/85 to-transparent blur-[1px] z-30" />

          {/* ================= SLIDING FORM PANEL (Smoothly Swaps Left <-> Right) ================= */}
          <motion.div
            animate={{
              x: isHelloLeft ? "100%" : "0%",
            }}
            transition={{
              duration: 0.9,
              ease: [0.65, 0, 0.35, 1],
            }}
            onPointerDownCapture={() => setIsFormFocused(true)}
            onFocusCapture={() => setIsFormFocused(true)}
            onBlurCapture={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget)) {
                setIsFormFocused(false);
              }
            }}
            className="w-full md:w-1/2 md:absolute md:inset-y-0 md:left-0 z-10 p-6 sm:p-10 flex flex-col justify-center bg-[#0a0415] max-md:!transform-none"
          >
            {/* Header */}
            <div className="text-center mb-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-950/60 border border-purple-400/30 text-[10px] font-mono uppercase tracking-[0.18em] text-[#eaff00] mb-3">
                <span className="w-1.5 h-1.5 rounded-full bg-[#eaff00] animate-pulse" />
                {isSlideLocked ? "Locked · Filling Form" : "Member Access"}
              </div>
              <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-white tracking-tight">
                Sign{" "}
                <span className="bg-gradient-to-r from-purple-400 via-fuchsia-400 to-[#eaff00] bg-clip-text text-transparent">
                  In
                </span>
              </h2>
              <p className="text-zinc-400 text-xs sm:text-sm mt-1">
                Sign in with Email, Password or Web3 Wallet
              </p>
            </div>

            {/* Alerts */}
            {error && (
              <div className="mb-4 p-3 bg-red-500/15 border border-red-500/40 rounded-xl">
                <p className="text-red-400 text-xs sm:text-sm text-center">
                  {error}
                </p>
              </div>
            )}
            {message && (
              <div className="mb-4 p-3 bg-emerald-500/15 border border-emerald-500/40 rounded-xl">
                <p className="text-emerald-300 text-xs sm:text-sm text-center">
                  {message}
                </p>
              </div>
            )}

            {/* Wallet Login Toggle */}
            <div className="flex justify-end mb-4">
              <div className="flex items-center gap-2.5">
                <span className="text-zinc-400 text-[11px] sm:text-xs font-medium">
                  Login Using Wallet
                </span>
                <label className="inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={loginUsingWallet}
                    onChange={(e) => setLoginUsingWallet(e.target.checked)}
                    className="sr-only"
                  />
                  <div className="w-11 h-6 rounded-full bg-white/[0.06] border border-purple-400/35 relative transition-colors">
                    <div
                      className={`absolute top-0.5 left-0.5 h-4.5 w-4.5 rounded-full transition-all duration-300 ${
                        loginUsingWallet
                          ? "translate-x-5 bg-[#eaff00] shadow-[0_0_10px_#eaff00]"
                          : "bg-purple-300/60"
                      }`}
                    />
                  </div>
                </label>
              </div>
            </div>

            {/* Form */}
            <form className="space-y-4" onSubmit={formik.handleSubmit}>
              {/* Email */}
              {!loginUsingWallet && (
                <div>
                  <label className="block text-[10px] font-mono font-bold text-purple-200/80 mb-1.5 uppercase tracking-[0.18em]">
                    Email or Username
                  </label>
                  <div className="flex items-center gap-3 border border-white/15 hover:border-purple-400/40 focus-within:border-[#eaff00]/80 focus-within:ring-2 focus-within:ring-purple-500/25 rounded-xl px-3.5 py-3 bg-black/60 transition-all">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="w-4 h-4 text-purple-400 shrink-0"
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
                      onChange={handleFieldInput}
                      onBlur={formik.handleBlur}
                      type="text"
                      placeholder="Enter E-mail or Username"
                      className="flex-1 bg-transparent outline-none text-white placeholder-zinc-500 text-xs sm:text-sm min-w-0"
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
                  <div className="flex items-center justify-between mb-1.5">
                    <label className="block text-[10px] font-mono font-bold text-purple-200/80 uppercase tracking-[0.18em]">
                      Password
                    </label>
                    <button
                      type="button"
                      onClick={handleForgotPass}
                      className="text-xs font-semibold text-purple-300 hover:text-[#eaff00] transition-colors cursor-pointer"
                    >
                      Forgot password?
                    </button>
                  </div>
                  <div className="flex items-center gap-3 border border-white/15 hover:border-purple-400/40 focus-within:border-[#eaff00]/80 focus-within:ring-2 focus-within:ring-purple-500/25 rounded-xl px-3.5 py-3 bg-black/60 transition-all">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="w-4 h-4 text-purple-400 shrink-0"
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
                      onChange={handleFieldInput}
                      onBlur={formik.handleBlur}
                      type={showPass ? "text" : "password"}
                      placeholder="Enter Password"
                      className="flex-1 bg-transparent outline-none text-white placeholder-zinc-500 text-xs sm:text-sm min-w-0"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPass(!showPass)}
                      className="text-zinc-400 hover:text-[#eaff00] shrink-0 p-1 cursor-pointer transition-colors"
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

              {/* Wallet Input */}
              {loginUsingWallet && (
                <div>
                  <label className="block text-[10px] font-mono font-bold text-purple-200/80 mb-1.5 uppercase tracking-[0.18em]">
                    BEP-20 WALLET ADDRESS *
                  </label>
                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 border border-white/15 focus-within:border-[#eaff00]/80 rounded-xl p-3 bg-black/60">
                    <div className="flex items-center gap-2.5 flex-1 min-w-0">
                      <Wallet size={16} className="text-[#eaff00] shrink-0" />
                      <input
                        type="text"
                        name="bep20_address"
                        value={
                          isConnected && address
                            ? `${formik.values.bep20_address?.substring(0, 6)}....${formik.values.bep20_address?.substring(35, 42)}`
                            : ""
                        }
                        onChange={handleFieldInput}
                        onBlur={formik.handleBlur}
                        placeholder="0x1234...abcd"
                        className="flex-1 bg-transparent outline-none text-white placeholder-zinc-500 text-xs font-mono tracking-tight min-w-0 truncate"
                        disabled
                      />
                    </div>
                    <button
                      type="button"
                      className="w-full sm:w-fit py-2 px-4 rounded-lg font-bold text-xs tracking-wider uppercase bg-gradient-to-r from-[#7e22ce] via-[#a855f7] to-[#d946ef] text-white hover:shadow-[0_0_20px_rgba(234,255,0,0.4)] cursor-pointer shrink-0 transition-all"
                      onClick={() => open()}
                    >
                      {isConnected ? "Connected" : "Connect"}
                    </button>
                  </div>
                  <p className="text-zinc-500 text-[10px] mt-1.5">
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

              {/* Remember Me */}
              <div className="flex items-center gap-2 pt-1">
                <input
                  type="checkbox"
                  id="remember"
                  className="w-4 h-4 accent-[#a855f7] rounded cursor-pointer"
                />
                <label
                  htmlFor="remember"
                  className="text-xs text-zinc-400 cursor-pointer select-none"
                >
                  Remember me
                </label>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full py-3.5 rounded-full bg-gradient-to-r from-[#7e22ce] via-[#a855f7] to-[#d946ef] hover:from-[#9333ea] hover:via-[#c026d3] hover:to-[#eaff00] text-white hover:text-[#07030e] font-extrabold text-xs sm:text-sm uppercase tracking-[0.18em] flex items-center justify-center gap-2 mt-2 shadow-[0_0_28px_rgba(168,85,247,0.45)] hover:shadow-[0_0_34px_rgba(234,255,0,0.45)] transition-all duration-300 cursor-pointer"
              >
                {loading || load ? (
                  <Spinner />
                ) : (
                  <>
                    Sign In
                    <HiOutlineArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>

            {/* Mobile Sign Up Prompt */}
            <p className="md:hidden mt-5 text-center text-xs text-zinc-400">
              Not a member?{" "}
              <Link
                to="/registration"
                className="text-[#eaff00] hover:underline font-semibold"
              >
                Create New Account
              </Link>
            </p>
          </motion.div>

          {/* ================= UNIQUE MORPHING CURVED-EDGE SLIDING "HELLO WORLD" PANEL ================= */}
          <motion.div
            animate={{
              x: isHelloLeft ? "0%" : "100%",
              borderTopLeftRadius: isHelloLeft ? "0px" : "120px",
              borderBottomLeftRadius: isHelloLeft ? "0px" : "120px",
              borderTopRightRadius: isHelloLeft ? "120px" : "0px",
              borderBottomRightRadius: isHelloLeft ? "120px" : "0px",
            }}
            transition={{
              duration: 0.9,
              ease: [0.65, 0, 0.35, 1],
            }}
            className="hidden md:flex w-1/2 absolute inset-y-0 left-0 z-20 flex-col items-center justify-center text-center px-10 py-12 bg-gradient-to-br from-[#581c87] via-[#9333ea] to-[#d946ef] shadow-[0_0_70px_rgba(168,85,247,0.5)] overflow-hidden"
          >
            {/* Dynamic Neon Glow Orbs */}
            <motion.span
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.25, 0.4, 0.25],
              }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="pointer-events-none absolute -top-20 -right-20 w-72 h-72 rounded-full bg-[#eaff00]/30 blur-3xl"
            />
            <span className="pointer-events-none absolute -bottom-24 -left-16 w-72 h-72 rounded-full bg-black/50 blur-3xl" />

            {/* Subtle Cyber Dot Texture */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-20"
              style={{
                backgroundImage:
                  "radial-gradient(rgba(255,255,255,0.65) 1px, transparent 1px)",
                backgroundSize: "24px 24px",
              }}
            />

            {/* Morphing Content Based on Left vs Right Side */}
            <AnimatePresence mode="wait">
              <motion.div
                key={panelSide}
                initial={{ opacity: 0, y: 14, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -14, scale: 0.96 }}
                transition={{ duration: 0.35 }}
                className="relative z-10 flex flex-col items-center"
              >
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/30 border border-white/25 backdrop-blur-md text-[10px] font-mono uppercase tracking-[0.2em] text-[#eaff00] mb-6">
                  <HiOutlineSparkles className="w-3.5 h-3.5" />
                  {isHelloLeft ? "AI Crypto Suite" : "NextGen"}
                </div>

                <h3 className="font-heading text-4xl lg:text-[44px] font-black tracking-tight text-white leading-tight drop-shadow-[0_4px_24px_rgba(0,0,0,0.35)]">
                  {isHelloLeft ? "Welcome Back!" : "Hello World"}
                </h3>

                <p className="mt-4 text-sm leading-relaxed text-purple-100/95 max-w-[275px]">
                  {isHelloLeft
                    ? "Your real-time AI breakout signals, automated bots & portfolio analytics are ready."
                    : "Sign up now and unlock our AI-driven crypto trading ecosystem with 24/7 automation."}
                </p>

                <Link
                  to="/registration"
                  className="mt-8 group inline-flex items-center gap-2 px-9 py-3 rounded-full border-2 border-[#eaff00] bg-black/25 hover:bg-[#eaff00] text-[#eaff00] hover:text-[#07030e] text-xs font-extrabold uppercase tracking-[0.2em] shadow-[0_0_24px_rgba(234,255,0,0.3)] hover:shadow-[0_0_34px_rgba(234,255,0,0.65)] transition-all duration-300"
                >
                  Sign Up
                  <HiOutlineArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </motion.div>
            </AnimatePresence>

            {/* Live Motion Status / Manual Unlock Pill */}
            <div className="relative z-10 mt-8">
              {isSlideLocked ? (
                <button
                  type="button"
                  onClick={() => {
                    setIsFormFocused(false);
                    setHasUserTyped(false);
                    setLoginUsingWallet(false);
                  }}
                  className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-black/35 border border-white/20 text-[10px] font-mono uppercase tracking-[0.16em] text-[#eaff00] hover:bg-black/55 transition-colors cursor-pointer"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#eaff00]" />
                  Paused · Click to Resume
                </button>
              ) : (
                <span className="inline-flex items-center gap-2 text-[10px] font-mono uppercase tracking-[0.18em] text-white/80">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#eaff00] animate-ping" />
                  Auto Sliding · {isHelloLeft ? "Left" : "Right"}
                </span>
              )}
            </div>
          </motion.div>
        </div>
      </div>

      {/* <Footer /> */}
    </div>
  );
}

import { useState, useEffect, useRef } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useFormik } from "formik";
import * as Yup from "yup";
// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from "framer-motion";
import {
  User,
  Mail,
  Eye,
  EyeClosed,
  Check,
  X,
  ArrowRightCircle,
  Wallet,
} from "lucide-react";
import { HiOutlineArrowRight, HiOutlineSparkles } from "react-icons/hi";
import Spinner from "../../web/components/common/Spinner";
import ErrorAlert from "../../web/components/common/ErrorAlert";
import Header from "../../web/Layouts/Navbar";
import Footer from "../../web/Layouts/Footer";
import { useAuth } from "../../hooks/useAuth";
import { useAppKit, useAppKitAccount } from "@reown/appkit/react";
import { useTheme } from "../../web/components/common/ThemeContext";

const useQuery = () => new URLSearchParams(useLocation().search);

const InputWrap = ({ children, className }) => {
  const wrapRef = useRef(null);

  const handleClick = () => {
    const input = wrapRef.current?.querySelector("input, select, textarea");
    if (input) input.focus();
  };

  return (
    <div
      ref={wrapRef}
      onClick={handleClick}
      className={`flex items-center gap-2.5 border border-white/15 hover:border-purple-400/40 focus-within:border-[#eaff00]/80 focus-within:ring-2 focus-within:ring-purple-500/25 rounded-xl px-3.5 py-2.5 bg-black/60 text-white transition-all cursor-text ${className || ""}`}
    >
      {children}
    </div>
  );
};

export default function Registration() {
  const { theme } = useTheme();
  const navigate = useNavigate();
  const query = useQuery();
  const { loading, error, userSignup } = useAuth();

  const { open } = useAppKit();
  const { address, isConnected } = useAppKitAccount();

  const [registrationSuccess, setRegistrationSuccess] = useState(false);
  const [registeredUser, setRegisteredUser] = useState(null);
  const [referralUser, setReferralUser] = useState(null);
  const [showPass, setShowPass] = useState(false);
  const [showConfirmPass, setShowConfirmPass] = useState(false);
  const [termsAgreed, setTermsAgreed] = useState(false);
  const [formError, setFormError] = useState("");

  // Sliding double-panel state: starts "left" on Registration and glides left <-> right until user actively fills form
  const [panelSide, setPanelSide] = useState("left");
  const [isFormFocused, setIsFormFocused] = useState(false);
  const [hasUserTyped, setHasUserTyped] = useState(false);

  const debounceTimeout = useRef(null);

  async function getUserByReferralCode(code) {
    if (!code || code.length < 3) {
      setReferralUser(null);
      return;
    }
  }

  const formik = useFormik({
    initialValues: {
      fullname: "",
      email: "",
      password: "",
      confirmPassword: "",
      referralBy: "",
      bep20_address: "",
    },
    validationSchema: Yup.object({
      fullname: Yup.string()
        .min(2, "Min 2 characters")
        .max(100, "Max 100 characters")
        .required("Full name is required"),
      email: Yup.string()
        .email("Invalid email address")
        .required("Email is required"),
      password: Yup.string()
        .min(8, "Min 8 characters")
        .matches(
          /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
          "Uppercase, lowercase & number required"
        )
        .required("Password is required"),
      confirmPassword: Yup.string()
        .oneOf([Yup.ref("password"), null], "Passwords must match")
        .required("Confirm password is required"),
      referralBy: Yup.string()
        .required("Referral Code is required")
        .min(3, "Min 3 characters")
        .max(9, "Too long"),
      bep20_address: Yup.string()
        .matches(
          /^0x[a-fA-F0-9]{40}$/,
          "Invalid BEP-20 address (must start with 0x, 42 chars)"
        )
        .required("BEP-20 wallet address is required"),
    }),
    onSubmit: async (values) => {
      if (!termsAgreed) {
        setFormError("Please agree to the Terms of Use");
        return;
      }
      setFormError("");

      try {
        await userSignup(formik.values);

        setRegisteredUser({
          fullname: values.fullname,
          email: values.email,
          password: values.password,
          bep20_address: address,
        });
        setRegistrationSuccess(true);
        formik.resetForm();
        setTermsAgreed(false);
        setReferralUser(null);
        setHasUserTyped(false);
      } catch (err) {
        setFormError(
          err?.error ||
            err?.message ||
            "Registration failed. Please try again."
        );
      }
    },
  });

  // Lock sliding automatically only when user actively interacts/types/agrees to terms (ignores browser autofill)
  const isSlideLocked = isFormFocused || hasUserTyped || termsAgreed;

  useEffect(() => {
    if (isSlideLocked) return;

    const initialTimeout = setTimeout(() => {
      setPanelSide((prev) => (prev === "left" ? "right" : "left"));
    }, 1800);

    const interval = setInterval(() => {
      setPanelSide((prev) => (prev === "left" ? "right" : "left"));
    }, 3400);

    return () => {
      clearTimeout(initialTimeout);
      clearInterval(interval);
    };
  }, [isSlideLocked]);

  useEffect(() => {
    const referral = query.get("referral") || query.get("refferral");
    if (referral) {
      const up = referral.toUpperCase();
      formik.setFieldValue("referralBy", up);
      getUserByReferralCode(up);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (isConnected) {
      formik.setFieldValue("bep20_address", address);
    } else {
      formik.setFieldValue("bep20_address", "");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isConnected, address]);

  const handleFieldInput = (e) => {
    formik.handleChange(e);
    setHasUserTyped(true);
  };

  const handleReferralChange = (e) => {
    const up = e.target.value.toUpperCase();
    formik.setFieldValue("referralBy", up);
    setHasUserTyped(true);
    clearTimeout(debounceTimeout.current);
    debounceTimeout.current = setTimeout(() => getUserByReferralCode(up), 500);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormError("");
    if (!termsAgreed) {
      setFormError("Please agree to the Terms of Use");
      return;
    }
    formik.handleSubmit(e);
  };

  const handleSuccess = () => {
    setRegistrationSuccess(false);
    setRegisteredUser(null);
    navigate("/login");
  };

  const handleSuccessClose = () => {
    setRegistrationSuccess(false);
    setRegisteredUser(null);
  };

  const FieldError = ({ name }) =>
    formik.touched[name] && formik.errors[name] ? (
      <p className="text-rose-400 text-[11px] mt-1">{formik.errors[name]}</p>
    ) : null;

  const isOverlayLeft = panelSide === "left";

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
          <div className="absolute top-16 left-[10%] w-[420px] h-[420px] rounded-full bg-purple-600/20 blur-[140px]" />
          <div className="absolute bottom-10 right-[10%] w-[420px] h-[420px] rounded-full bg-fuchsia-600/18 blur-[140px]" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[320px] h-[320px] rounded-full bg-[#eaff00]/[0.05] blur-[130px]" />
        </div>

        {/* ================= DOUBLE-PANEL MORPHING SLIDER REGISTRATION CARD ================= */}
        <div className="relative z-10 w-full max-w-[1040px] md:min-h-[740px] rounded-[2rem] bg-[#0a0415]/95 backdrop-blur-2xl border border-purple-500/35 shadow-[0_30px_90px_rgba(0,0,0,0.85)] overflow-hidden flex flex-col md:block">
          {/* Top Neon Laser Accent */}
          <span className="pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-purple-400/80 to-transparent z-30" />
          <span className="pointer-events-none absolute left-1/2 -translate-x-1/2 top-0 w-48 h-[2px] bg-gradient-to-r from-transparent via-[#eaff00]/85 to-transparent blur-[1px] z-30" />

          {/* ================= SLIDING REGISTRATION FORM PANEL (Smoothly Swaps Right <-> Left) ================= */}
          <motion.div
            animate={{
              x: isOverlayLeft ? "100%" : "0%",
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
            className="w-full md:w-1/2 md:absolute md:inset-y-0 md:left-0 z-10 p-6 sm:p-9 flex flex-col justify-center bg-[#0a0415] max-md:!transform-none"
          >
            {/* Header */}
            <div className="text-center mb-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-950/60 border border-purple-400/30 text-[10px] font-mono uppercase tracking-[0.18em] text-[#eaff00] mb-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#eaff00] animate-pulse" />
                {isSlideLocked ? "Locked · Filling Form" : "New Trader Setup"}
              </div>
              <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-white tracking-tight">
                Create{" "}
                <span className="bg-gradient-to-r from-purple-400 via-fuchsia-400 to-[#eaff00] bg-clip-text text-transparent">
                  Account
                </span>
              </h2>
              <p className="text-zinc-400 text-xs mt-1">
                Sign up to start your AI crypto trading journey
              </p>
            </div>

            {/* Alerts */}
            {formError && <ErrorAlert error={formError} />}

            <form onSubmit={handleSubmit} className="space-y-3">
              {/* Full Name */}
              <div>
                <label className="block text-[10px] font-mono font-bold text-purple-200/80 mb-1 uppercase tracking-[0.18em]">
                  Full Name *
                </label>
                <InputWrap>
                  <User size={15} className="text-purple-400 shrink-0" />
                  <input
                    type="text"
                    name="fullname"
                    value={formik.values.fullname}
                    onChange={handleFieldInput}
                    onBlur={formik.handleBlur}
                    placeholder="Enter your full name"
                    className="flex-1 bg-transparent outline-none text-white placeholder-zinc-500 text-xs sm:text-sm min-w-0"
                  />
                </InputWrap>
                <FieldError name="fullname" />
              </div>

              {/* Email */}
              <div>
                <label className="block text-[10px] font-mono font-bold text-purple-200/80 mb-1 uppercase tracking-[0.18em]">
                  Email Address *
                </label>
                <InputWrap>
                  <Mail size={15} className="text-purple-400 shrink-0" />
                  <input
                    type="email"
                    name="email"
                    value={formik.values.email}
                    onChange={handleFieldInput}
                    onBlur={formik.handleBlur}
                    placeholder="example@email.com"
                    className="flex-1 bg-transparent outline-none text-white placeholder-zinc-500 text-xs sm:text-sm min-w-0"
                  />
                </InputWrap>
                <FieldError name="email" />
              </div>

              {/* Password + Confirm Password Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-mono font-bold text-purple-200/80 mb-1 uppercase tracking-[0.18em]">
                    Password *
                  </label>
                  <div className="relative">
                    <input
                      type={showPass ? "text" : "password"}
                      name="password"
                      value={formik.values.password}
                      onChange={handleFieldInput}
                      onBlur={formik.handleBlur}
                      placeholder="••••••••"
                      className="w-full px-3.5 py-2.5 pr-9 text-xs sm:text-sm text-white bg-black/60 border border-white/15 hover:border-purple-400/40 focus:border-[#eaff00]/80 focus:ring-2 focus:ring-purple-500/25 rounded-xl outline-none placeholder-zinc-500 transition-all"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPass(!showPass)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-[#eaff00] cursor-pointer"
                    >
                      {showPass ? <Eye size={15} /> : <EyeClosed size={15} />}
                    </button>
                  </div>
                  <FieldError name="password" />
                </div>

                <div>
                  <label className="block text-[10px] font-mono font-bold text-purple-200/80 mb-1 uppercase tracking-[0.18em]">
                    Confirm *
                  </label>
                  <div className="relative">
                    <input
                      type={showConfirmPass ? "text" : "password"}
                      name="confirmPassword"
                      value={formik.values.confirmPassword}
                      onChange={handleFieldInput}
                      onBlur={formik.handleBlur}
                      placeholder="••••••••"
                      className="w-full px-3.5 py-2.5 pr-9 text-xs sm:text-sm text-white bg-black/60 border border-white/15 hover:border-purple-400/40 focus:border-[#eaff00]/80 focus:ring-2 focus:ring-purple-500/25 rounded-xl outline-none placeholder-zinc-500 transition-all"
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPass(!showConfirmPass)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-[#eaff00] cursor-pointer"
                    >
                      {showConfirmPass ? (
                        <Eye size={15} />
                      ) : (
                        <EyeClosed size={15} />
                      )}
                    </button>
                  </div>
                  <FieldError name="confirmPassword" />
                </div>
              </div>

              {/* Referral Code */}
              <div>
                <label className="block text-[10px] font-mono font-bold text-purple-200/80 mb-1 uppercase tracking-[0.18em]">
                  Referral Code *
                </label>
                <InputWrap>
                  <User size={15} className="text-purple-400 shrink-0" />
                  <input
                    type="text"
                    name="referralBy"
                    value={formik.values.referralBy}
                    onChange={handleReferralChange}
                    onBlur={formik.handleBlur}
                    placeholder="ENTER REFERRAL CODE"
                    className="flex-1 bg-transparent outline-none text-white placeholder-zinc-500 text-xs tracking-wide uppercase min-w-0"
                  />
                </InputWrap>
                {referralUser && (
                  <p className="text-[#eaff00] text-xs mt-1 flex items-center gap-1">
                    <Check size={11} className="shrink-0" />
                    Referred by:{" "}
                    <span className="font-semibold text-white">
                      {referralUser.fullname}
                    </span>
                  </p>
                )}
                <FieldError name="referralBy" />
              </div>

              {/* BEP-20 Wallet Address */}
              <div>
                <label className="block text-[10px] font-mono font-bold text-purple-200/80 mb-1 uppercase tracking-[0.18em]">
                  BEP-20 Wallet Address *
                </label>
                <InputWrap className="flex-col sm:flex-row items-stretch sm:items-center gap-2 py-2">
                  <div className="flex items-center gap-2.5 flex-1 overflow-hidden">
                    <Wallet size={15} className="text-[#eaff00] shrink-0" />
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
                      className="w-full bg-transparent outline-none text-white placeholder-zinc-500 text-xs font-mono tracking-tight truncate"
                      disabled
                    />
                  </div>
                  <button
                    type="button"
                    className="w-full sm:w-auto py-1.5 px-4 rounded-lg font-bold text-[11px] uppercase tracking-wider bg-gradient-to-r from-[#7e22ce] via-[#a855f7] to-[#d946ef] text-white hover:shadow-[0_0_18px_rgba(234,255,0,0.4)] cursor-pointer shrink-0 transition-all"
                    onClick={() => {
                      setHasUserTyped(true);
                      open();
                    }}
                  >
                    {isConnected ? "Connected" : "Connect"}
                  </button>
                </InputWrap>
                <p className="text-zinc-500 text-[10px] mt-1">
                  BSC / BEP-20 address (Trust Wallet, MetaMask, etc.)
                </p>
                <FieldError name="bep20_address" />
              </div>

              {/* Terms Checkbox */}
              <div className="flex items-start gap-2.5 pt-0.5">
                <input
                  type="checkbox"
                  id="terms"
                  checked={termsAgreed}
                  onChange={(e) => setTermsAgreed(e.target.checked)}
                  className="w-4 h-4 mt-0.5 accent-[#a855f7] rounded-sm cursor-pointer shrink-0"
                />
                <label
                  htmlFor="terms"
                  className="text-[10px] text-zinc-400 leading-relaxed cursor-pointer select-none uppercase tracking-wide"
                >
                  I ACCEPT THE{" "}
                  <Link
                    to="/terms"
                    className="text-[#eaff00] hover:underline font-semibold"
                  >
                    TERMS OF USE
                  </Link>{" "}
                  AND{" "}
                  <Link
                    to="/privacy"
                    className="text-[#eaff00] hover:underline font-semibold"
                  >
                    PRIVACY POLICY
                  </Link>
                </label>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading || !termsAgreed}
                className={`w-full py-3.5 mt-1 rounded-full font-extrabold text-xs uppercase tracking-[0.18em] flex items-center justify-center gap-2 transition-all duration-300 ${
                  termsAgreed && !loading
                    ? "bg-gradient-to-r from-[#7e22ce] via-[#a855f7] to-[#d946ef] hover:from-[#9333ea] hover:via-[#c026d3] hover:to-[#eaff00] text-white hover:text-[#07030e] shadow-[0_0_26px_rgba(168,85,247,0.45)] hover:shadow-[0_0_32px_rgba(234,255,0,0.45)] cursor-pointer"
                    : "bg-white/[0.04] border border-white/10 text-zinc-500 cursor-not-allowed"
                }`}
              >
                {loading ? (
                  <Spinner />
                ) : (
                  <>
                    Create Account
                    <HiOutlineArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>

            {/* Mobile Login Prompt */}
            <p className="md:hidden mt-5 text-center text-xs text-zinc-400">
              Already have an account?{" "}
              <Link
                to="/login"
                className="text-[#eaff00] hover:underline font-semibold"
              >
                Sign In
              </Link>
            </p>
          </motion.div>

          {/* ================= UNIQUE MORPHING CURVED-EDGE SLIDING NEON PANEL ================= */}
          <motion.div
            animate={{
              x: isOverlayLeft ? "0%" : "100%",
              borderTopLeftRadius: isOverlayLeft ? "0px" : "120px",
              borderBottomLeftRadius: isOverlayLeft ? "0px" : "120px",
              borderTopRightRadius: isOverlayLeft ? "120px" : "0px",
              borderBottomRightRadius: isOverlayLeft ? "120px" : "0px",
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
                  {isOverlayLeft ? "NextGen Suite" : "AI Crypto Suite"}
                </div>

                <h3 className="font-heading text-4xl lg:text-[44px] font-black tracking-tight text-white leading-tight drop-shadow-[0_4px_24px_rgba(0,0,0,0.35)]">
                  {isOverlayLeft ? "Welcome Back!" : "Hello World"}
                </h3>

                <p className="mt-4 text-sm leading-relaxed text-purple-100/95 max-w-[280px]">
                  {isOverlayLeft
                    ? "Already have an account? Sign in to access your AI breakout signals, bots & live portfolio."
                    : "Complete your setup in under 90 seconds and unlock automated 24/7 crypto trading."}
                </p>

                <Link
                  to="/login"
                  className="mt-8 group inline-flex items-center gap-2 px-9 py-3 rounded-full border-2 border-[#eaff00] bg-black/25 hover:bg-[#eaff00] text-[#eaff00] hover:text-[#07030e] text-xs font-extrabold uppercase tracking-[0.2em] shadow-[0_0_24px_rgba(234,255,0,0.3)] hover:shadow-[0_0_34px_rgba(234,255,0,0.65)] transition-all duration-300"
                >
                  Sign In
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
                  }}
                  className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-black/35 border border-white/20 text-[10px] font-mono uppercase tracking-[0.16em] text-[#eaff00] hover:bg-black/55 transition-colors cursor-pointer"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#eaff00]" />
                  Paused · Click to Resume
                </button>
              ) : (
                <span className="inline-flex items-center gap-2 text-[10px] font-mono uppercase tracking-[0.18em] text-white/80">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#eaff00] animate-ping" />
                  Auto Sliding · {isOverlayLeft ? "Left" : "Right"}
                </span>
              )}
            </div>
          </motion.div>
        </div>
      </div>

      <Footer />

      {/* ================= NEON SUCCESS MODAL ================= */}
      {registrationSuccess && (
        <div className="fixed inset-0 flex items-center justify-center z-50 p-4">
          <div
            className="fixed inset-0 bg-black/80 backdrop-blur-md"
            onClick={handleSuccessClose}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            className="relative w-full max-w-md rounded-3xl bg-[#0b0416] border border-purple-400/40 shadow-[0_24px_80px_rgba(168,85,247,0.3)] overflow-hidden p-6 sm:p-8 text-center text-white"
          >
            <span className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-purple-500 via-fuchsia-400 to-[#eaff00]" />

            <button
              type="button"
              onClick={handleSuccessClose}
              className="absolute top-4 right-4 text-zinc-400 hover:text-[#eaff00] bg-white/[0.05] rounded-full p-1.5 cursor-pointer transition-colors"
            >
              <X size={15} />
            </button>

            <div className="inline-flex items-center justify-center w-14 h-14 bg-[#eaff00]/15 border border-[#eaff00]/45 rounded-2xl mb-4 text-[#eaff00] shadow-[0_0_24px_rgba(234,255,0,0.25)]">
              <Check size={26} />
            </div>

            <h2 className="font-heading text-2xl font-extrabold text-white mb-1">
              Welcome Aboard!
            </h2>
            <p className="text-[#eaff00] text-xs sm:text-sm mb-5 font-semibold">
              Your account has been created successfully!
            </p>

            <div className="bg-black/60 rounded-2xl p-4 mb-5 text-left space-y-2.5 border border-purple-500/25">
              {[
                ["Full Name", registeredUser?.fullname],
                ["Email", registeredUser?.email],
                ["Password", registeredUser?.password],
              ].map(([label, val]) => (
                <p
                  key={label}
                  className="text-white text-xs sm:text-sm flex items-start gap-2"
                >
                  <span className="w-1.5 h-1.5 bg-[#eaff00] rounded-full mt-1.5 shrink-0" />
                  <span className="text-zinc-400 w-20 shrink-0 text-xs font-semibold">
                    {label}:
                  </span>
                  <span
                    className={`break-all ${label === "Password" ? "font-mono text-xs" : "text-xs sm:text-sm"}`}
                  >
                    {val}
                  </span>
                </p>
              ))}
            </div>

            <div className="space-y-2.5">
              <button
                type="button"
                onClick={handleSuccess}
                className="w-full bg-gradient-to-r from-[#7e22ce] via-[#a855f7] to-[#d946ef] hover:from-[#9333ea] hover:via-[#c026d3] hover:to-[#eaff00] text-white hover:text-[#07030e] font-extrabold py-3 rounded-full flex items-center justify-center gap-2 text-xs uppercase tracking-[0.16em] cursor-pointer transition-all"
              >
                Continue to Login <ArrowRightCircle size={16} />
              </button>
              <button
                type="button"
                onClick={handleSuccessClose}
                className="w-full bg-white/[0.04] border border-white/15 text-zinc-300 hover:text-white py-2.5 rounded-full hover:bg-white/[0.08] text-xs uppercase tracking-[0.14em] cursor-pointer transition-colors"
              >
                Close
              </button>
            </div>
          </motion.div>
        </div>
      )}

      {error && <ErrorAlert error={error} />}
    </div>
  );
}

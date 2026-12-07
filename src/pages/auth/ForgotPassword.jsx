import React, { useState, useEffect } from 'react';
// import { useDispatch, useSelector } from 'react-redux';
// import { resetPassword, clearErrors, clearMessage } from '../redux/forgotSlice';
import { useParams, Link } from 'react-router-dom';
import { FaRegEye, FaRegEyeSlash } from "react-icons/fa";
import Spinner from "../../web/components/common/Spinner";
import Header from "../../web/Layouts/Navbar";
import Footer from "../../web/Layouts/Footer";
import BackgroundFX from "../../web/components/common/BackgroundFX";
import { useTheme } from "../../web/components/common/ThemeContext";

export default function ForgotPassword() {
  const { theme } = useTheme();
  const { token } = useParams();
  const dispatch = useDispatch();
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const { message, error, loading } = useSelector((state) => state.forgot);

  // Local stubs to run without Redux:
  // const message = null;
  // const error = null;
  // const loading = false;

  const handlePasswordReset = (e) => {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      alert('Passwords do not match!');
      return;
    }
    console.log("Password reset requested with token:", token);
    dispatch(resetPassword({ newPassword, token }));
  };

  useEffect(() => {
    if (error) {
      const timer = setTimeout(() => dispatch(clearErrors()), 4000);
      return () => clearTimeout(timer);
    }
    if (message) {
      const timer = setTimeout(() => dispatch(clearMessage()), 4000);
      return () => clearTimeout(timer);
    }
  }, [error, message]);

  return (
    <div className="public-site relative min-h-screen flex flex-col justify-between" data-theme={theme}>
      <Header />

      <div className="relative flex-1 flex items-center justify-center px-4 py-24 bg-abyss overflow-hidden bg-dual-grid">
        <BackgroundFX variant="dense" />

        {/* ── FORM CARD ── */}
        <div className="card-anim relative z-10 w-full max-w-[440px] mx-auto my-8 p-8 sm:p-10 glass glow-border rounded-3xl shadow-2xl">
          {/* Header Badge */}
          <div className="text-center mb-7">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-gradient-to-br from-primary/10 to-accent/10 border border-primary/20 mb-3 text-accent">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
            </div>
            <h2 className="font-heading font-bold text-2xl sm:text-3xl text-gradient mb-1">
              Reset Password
            </h2>
            <p className="text-muted text-sm mt-1">Secure your account with a new password</p>
          </div>

          {/* Alerts */}
          {error && (
            <div className="mb-4 p-3 bg-red-500/15 border border-red-500/40 rounded-2xl">
              <p className="text-red-400 text-sm text-center">{error}</p>
            </div>
          )}
          {message && (
            <div className="mb-4 p-3 bg-green-500/15 border border-green-500/40 rounded-2xl">
              <p className="text-green-400 text-sm text-center">{message}</p>
            </div>
          )}

          <form className="space-y-5" onSubmit={handlePasswordReset}>

            {/* New Password */}
            <div>
              <label className="block text-[11px] font-bold text-muted mb-1.5 uppercase tracking-widest">
                New Password
              </label>
              <div className="flex items-center gap-3 border border-input-border rounded-xl px-4 py-3 bg-input-bg text-input-text focus-within:border-primary/60 focus-within:ring-2 focus-within:ring-primary/20 focus-within:bg-input-focus-bg transition-all duration-200">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-primary/70 dark:text-accent/70 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
                <input
                  id="newPassword" name="newPassword"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  type={showNewPassword ? "text" : "password"}
                  placeholder="Create strong password"
                  className="flex-1 bg-transparent outline-none text-input-text placeholder-muted/50 text-sm"
                  required
                />
                <button type="button" onClick={() => setShowNewPassword(!showNewPassword)}
                  className="text-muted hover:text-primary dark:hover:text-accent transition-colors shrink-0">
                  {showNewPassword ? <FaRegEyeSlash size={15} /> : <FaRegEye size={15} />}
                </button>
              </div>
            </div>

            {/* Confirm Password */}
            <div>
              <label className="block text-[11px] font-bold text-muted mb-1.5 uppercase tracking-widest">
                Confirm Password
              </label>
              <div className="flex items-center gap-3 border border-input-border rounded-xl px-4 py-3 bg-input-bg text-input-text focus-within:border-primary/60 focus-within:ring-2 focus-within:ring-primary/20 focus-within:bg-input-focus-bg transition-all duration-200">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-primary/70 dark:text-accent/70 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
                <input
                  id="confirmPassword" name="confirmPassword"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder="Confirm your password"
                  className="flex-1 bg-transparent outline-none text-input-text placeholder-muted/50 text-sm"
                  required
                />
                <button type="button" onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="text-muted hover:text-primary dark:hover:text-accent transition-colors shrink-0">
                  {showConfirmPassword ? <FaRegEyeSlash size={15} /> : <FaRegEye size={15} />}
                </button>
              </div>
            </div>

            {/* Submit */}
            <button type="submit" disabled={loading}
              className="w-full py-3.5 mt-4 rounded-xl bg-gradient-to-r from-primary to-accent hover:shadow-[0_0_30px_rgba(46,92,255,0.45)] text-white font-bold text-sm transition-all duration-300 active:scale-[0.98] flex items-center justify-center gap-2">
              {loading ? <Spinner /> : "Reset Password →"}
            </button>
          </form>

          <p className="mt-5 text-center text-sm text-muted">
            Remember your password?{" "}
            <Link to="/login" className="text-accent hover:text-accent-light hover:underline font-semibold transition-colors duration-200">
              Sign In
            </Link>
          </p>
        </div>
      </div>

      <Footer />
    </div>
  );
}
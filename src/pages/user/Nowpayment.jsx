import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion"; 
import {
  createPayment,
  getCurrencies,
  getMinAmount,
  getPaymentStatus,
} from "../../services/api";
import { useSelector, useDispatch } from "react-redux";
import PaymentQRCode from "./GateWayQr";

// --- ANIMATION VARIANTS: Element level interactivity ---
const fader = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } 
  }
};

const inputFocus = {
  scale: 1.01,
  transition: { type: "spring", stiffness: 300 }
};

const Nowpayments = () => {
  const { auth } = useSelector((state) => state.auth);
  const id = auth?.id;

  // --- BACKEND LOGIC (STRICTLY UNTOUCHED) ---
  const [formData, setFormData] = useState({
    price_amount: "",
    price_currency: "usd",
    pay_currency: "",
    id,
  });
  const [currencies, setCurrencies] = useState([]);
  const [paymentResult, setPaymentResult] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchCurrencies = async () => {
      try {
        const data = await getCurrencies();
        setCurrencies(data.currencies);
      } catch (err) { console.error(err); }
    };
    fetchCurrencies();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");
    if (!formData.id) return alert("User Null");
    try {
      const result = await createPayment({
        ...formData,
        price_amount: parseFloat(formData.price_amount),
      });
      setPaymentResult(result);
    } catch (err) {
      setError(err.response?.data?.error || "Failed to create payment");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen bg-abyss text-ink p-4 m-4 overflow-hidden flex items-center justify-center font-sans">
      
      {/* 1. BACKGROUND ANIMATION: Moving Fluid Blobs */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <motion.div 
          animate={{ x: [-30, 30, -30], y: [0, 60, 0], scale: [1, 1.1, 1] }}
          transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
          className="absolute top-[-15%] right-[-10%] w-[500px] h-[500px] bg-primary/10 blur-[130px] rounded-full"
        />
        <motion.div 
          animate={{ x: [30, -30, 30], y: [0, -40, 0], scale: [1.1, 1, 1.1] }}
          transition={{ duration: 14, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-[-10%] left-[-5%] w-[400px] h-[400px] bg-primary/5 blur-[100px] rounded-full"
        />
      </div>

      <motion.div 
        initial="hidden" animate="visible" variants={fader}
        className="relative z-10 max-w-xl w-full bg-navy/80 backdrop-blur-3xl border border-[var(--color-border)] rounded-[2.5rem] overflow-hidden shadow-[0_25px_50px_rgba(0,0,0,0.5)]"
      >
        {/* Header: Theme consistent Blue-Cyan Gradient */}
        <div className="bg-abyss/60 p-8 border-b border-[var(--color-border)]">
          <motion.h2 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="font-['Orbitron',sans-serif] text-3xl font-black text-ink uppercase tracking-wider"
          >
            CRYPTO <span className="text-primary">DEPOSIT</span>
          </motion.h2>
          <p className="text-[var(--color-text-secondary)] text-[10px] font-black uppercase tracking-[0.3em] mt-2">Secure Institutional Gateway</p>
        </div>

        <div className="p-8 lg:p-10">
          <AnimatePresence mode="wait">
            {!paymentResult ? (
              <motion.form 
                key="form"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                onSubmit={handleSubmit} 
                className="space-y-8"
              >
                <div className="space-y-6">
                  {/* Amount and Asset Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <motion.div variants={fader} className="space-y-2">
                      <label className="text-[10px] font-black text-[var(--color-text-secondary)] uppercase tracking-widest ml-1">Deposit Amount (USD)</label>
                      <motion.input
                        whileFocus={inputFocus}
                        type="number" name="price_amount" value={formData.price_amount} onChange={handleChange}
                        className="w-full bg-abyss border border-[var(--color-border)] rounded-2xl py-4.5 px-6 focus:border-primary focus:ring-1 focus:ring-[var(--color-primary)]/20 outline-none transition-all placeholder-slate-700 font-bold"
                        placeholder="0.00" required
                      />
                    </motion.div>
                    <motion.div variants={fader} className="space-y-2">
                      <label className="text-[10px] font-black text-[var(--color-text-secondary)] uppercase tracking-widest ml-1">Asset Class</label>
                      <div className="w-full bg-abyss/40 border border-[var(--color-border)] rounded-2xl py-4.5 px-6 text-primary font-black uppercase">
                        USDT
                      </div>
                    </motion.div>
                  </div>

                  {/* Network Selection */}
                  <motion.div variants={fader} className="space-y-2">
                    <label className="text-[10px] font-black text-[var(--color-text-secondary)] uppercase tracking-widest ml-1">Settlement Network</label>
                    <div className="relative">
                      <motion.select 
                        whileFocus={inputFocus}
                        name="pay_currency" value={formData.pay_currency} onChange={handleChange} required 
                        className="w-full bg-abyss border border-[var(--color-border)] rounded-2xl py-4.5 px-6 focus:border-primary focus:ring-1 focus:ring-[var(--color-primary)]/20 outline-none cursor-pointer appearance-none text-sm font-bold text-[var(--color-text-secondary)]"
                      >
                        <option value="">Select Network...</option>
                        {currencies.filter(c => c.toLowerCase() === "usdtbsc").map(c => (
                          <option key={c} value={c}>BEP-20 (Binance Smart Chain)</option>
                        ))}
                      </motion.select>
                      <div className="absolute right-6 top-1/2 -translate-y-1/2 pointer-events-none text-[var(--color-text-secondary)]">▼</div>
                    </div>
                  </motion.div>
                </div>

                {/* Submit Action */}
                <motion.button 
                  whileTap={{ scale: 0.98 }}
                  disabled={isLoading}
                  className="w-full bg-primary hover:bg-primary-light text-[var(--color-text-primary)] py-5 rounded-2xl font-bold text-[11px] uppercase tracking-[0.2em] transition-all shadow-lg shadow-primary/20 hover:scale-[1.01] active:scale-[0.98] flex items-center justify-center gap-3 cursor-pointer"
                >
                  {isLoading ? (
                    <div className="w-5 h-5 border-2 border-[var(--color-border)] border-t-white rounded-full animate-spin"></div>
                  ) : "Initialize Secure Transaction"}
                </motion.button>
              </motion.form>
            ) : (
              <motion.div 
                key="result" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
                className="space-y-8"
              >
                <div className="grid md:grid-cols-2 gap-8 items-center">
                  <div className="bg-abyss/60 p-8 rounded-3xl border border-[var(--color-border)] space-y-6">
                    <div>
                      <p className="text-[10px] text-[var(--color-text-secondary)] uppercase font-black tracking-widest">Network Status</p>
                      <p className="text-primary text-sm font-black flex items-center gap-3 mt-1">
                        <span className="w-2.5 h-2.5 bg-primary rounded-full animate-pulse shadow-[0_0_10px_rgba(42,109,217,0.8)]"></span>
                        AWAITING FUNDING
                      </p>
                    </div>
                    <div>
                      <p className="text-[10px] text-[var(--color-text-secondary)] uppercase font-black tracking-widest">Reference ID</p>
                      <p className="text-[10px] font-mono text-[var(--color-text-secondary)] break-all bg-black/30 p-3 rounded-lg mt-1">{paymentResult.payment_id}</p>
                    </div>
                    <button 
                      onClick={() => setPaymentResult(null)} 
                      className="text-[10px] font-black text-[var(--color-text-secondary)] hover:text-ink uppercase tracking-widest transition-colors cursor-pointer"
                    >
                      ← Abort Transaction
                    </button>
                  </div>
                  
                  {/* QR Animation */}
                  <motion.div 
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="bg-white p-6 rounded-[2.5rem] flex justify-center shadow-[0_0_60px_rgba(42,109,217,0.25)]"
                  >
                    <PaymentQRCode paymentData={paymentResult} />
                  </motion.div>
                </div>
                
                <PaymentStatusTracker paymentId={paymentResult.payment_id} />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
};

// --- LOGIC SUB-COMPONENTS (STRICTLY PRESERVED) ---

const PaymentStatusTracker = ({ paymentId }) => {
  const [status, setStatus] = useState(null);
  const [showSuccess, setShowSuccess] = useState(false);
  const [showFailed, setShowFailed] = useState(false);

  useEffect(() => {
    const fetchStatus = async () => {
      try {
        const s = await getPaymentStatus(paymentId);
        setStatus(s);
        if (s.payment_status === "finished") setShowSuccess(true);
        if (["failed", "expired"].includes(s.payment_status)) setShowFailed(true);
      } catch (err) { console.error(err); }
    };
    
    fetchStatus();
    const interval = setInterval(fetchStatus, 10000); // Polling remains same
    return () => clearInterval(interval);
  }, [paymentId]);

  if (showSuccess) return <PaymentSuccess />;
  if (showFailed) return <div className="text-rose-500 text-center p-6 bg-rose-100 rounded-2xl border border-rose-200 text-[10px] font-black uppercase tracking-widest">Session Expired / Failed</div>;

  return (
    <div className="bg-abyss/60 p-5 rounded-2xl border border-[var(--color-border)] text-center">
      <span className="text-[11px] text-primary font-black uppercase tracking-[0.4em]">
        {status ? status.payment_status : "SYNCHRONIZING..."}
      </span>
    </div>
  );
};

const PaymentSuccess = () => {
  useEffect(() => {
    setTimeout(() => { window.location.reload(); }, 3000);
  }, []);

  return (
    <motion.div 
      initial={{ y: 20, opacity: 0 }} 
      animate={{ y: 0, opacity: 1 }}
      className="bg-emerald-100 border border-emerald-500/30 p-10 rounded-[2.5rem] text-center"
    >
      <div className="w-16 h-16 bg-emerald-500 rounded-full flex items-center justify-center mx-auto mb-4 shadow-[0_0_30px_rgba(16,185,129,0.4)]">
        <svg className="w-8 h-8 text-ink" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="4" d="M5 13l4 4L19 7" /></svg>
      </div>
      <h3 className="text-2xl font-black text-emerald-600 italic">SUCCESS</h3>
      <p className="text-[var(--color-text-secondary)] text-[10px] font-bold uppercase tracking-widest mt-2 italic">Syncing balance with blockchain...</p>
    </motion.div>
  );
};

export default Nowpayments;

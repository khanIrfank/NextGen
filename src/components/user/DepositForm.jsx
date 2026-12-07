import { useState } from "react";
import BEP20QR from "./BEP20QR";
import { Upload, CheckCircle, AlertCircle, Clock, ArrowRight, Wallet, CreditCard, Shield } from "lucide-react";

export default function DepositForm({ transactions, user }) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [previewImage, setPreviewImage] = useState(null);
  const [fileName, setFileName] = useState("");
  const [formValues, setFormValues] = useState({
    amount: "",
    currency: "USDT",
    hash: "",
  });
  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const currencies = [
    { value: "USDT", label: "USDT (BEP-20)", icon: "₿" },
  ];

  const validateForm = () => {
    const newErrors = {};

    if (!formValues.amount) {
      newErrors.amount = "Amount is required";
    } else if (parseFloat(formValues.amount) <= 0) {
      newErrors.amount = "Amount must be positive";
    } else if (parseFloat(formValues.amount) < 10) {
      newErrors.amount = "Minimum deposit amount is 10 USDT";
    }

    if (!formValues.currency) {
      newErrors.currency = "Currency is required";
    }

    if (!fileName) {
      newErrors.image = "Proof of payment is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormValues({
      ...formValues,
      [name]: value,
    });
    if (errors[name]) {
      setErrors({ ...errors, [name]: null });
    }
  };

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (!file) return;

    setFileName(file.name);

    if (file.size > 5 * 1024 * 1024) {
      setErrors({
        ...errors,
        image: "File size exceeds 5MB limit",
      });
      return;
    }

    if (file.type.startsWith("image/")) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewImage(reader.result);
      };
      reader.readAsDataURL(file);
    } else {
      setPreviewImage(null);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      const formData = new FormData();
      formData.append("amount", formValues.amount);
      formData.append("currency", formValues.currency);
      formData.append("user_id", user?.id);
      if (formValues.hash) formData.append("hash", formValues.hash);
      if (document.getElementById("image").files[0]) {
        formData.append("image", document.getElementById("image").files[0]);
      }

      const response = await fetch("https://api.growzy.tech/api/v1/deposite/manual", {
        method: "POST",
        body: formData,
      });

      if (response.ok) {
        setIsSubmitted(true);
        setFormValues({ amount: "", currency: "USDT", hash: "" });
        setFileName("");
        setPreviewImage(null);
      } else {
        const data = await response.json();
        setErrors({ submit: data.message || "Failed to submit deposit" });
      }
    } catch (error) {
      setErrors({ submit: "An error occurred while processing your request" });
    } finally {
      setIsSubmitting(false);
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case "complete":
        return { color: "bg-green-500/10 text-green-400 border-green-500/30", icon: <CheckCircle className="w-3 h-3" /> };
      case "pending":
        return { color: "bg-yellow-500/10 text-yellow-400 border-yellow-500/30", icon: <Clock className="w-3 h-3" /> };
      case "rejected":
        return { color: "bg-red-500/10 text-red-400 border-red-500/30", icon: <AlertCircle className="w-3 h-3" /> };
      default:
        return { color: "bg-gray-500/10 text-gray-400 border-gray-500/30", icon: null };
    }
  };

  return (
    <div className="w-full max-w-6xl mx-auto px-4 py-6">
      <div className="rounded-2xl bg-navy border border-border-subtle shadow-2xl overflow-hidden backdrop-blur-xl">
        {isSubmitted ? (
          <div className="p-12 text-center">
            <div className="mx-auto flex items-center justify-center h-20 w-20 rounded-full bg-primary/10 border border-primary/30 mb-6">
              <CheckCircle className="h-10 w-10 text-primary animate-pulse" />
            </div>
            <h2 className="text-2xl font-bold text-ink mb-2">Deposit Request Submitted!</h2>
            <p className="text-muted mb-6 max-w-md mx-auto">
              Your deposit request has been successfully submitted and is pending approval.
            </p>
            <button
              onClick={() => setIsSubmitted(false)}
              className="px-6 py-2.5 bg-primary hover:bg-primary-light text-white font-semibold rounded-xl transition-all duration-300 shadow-lg shadow-primary/25"
            >
              Submit Another Deposit
            </button>
          </div>
        ) : (
          <div className="flex flex-col lg:flex-row">
            {/* Left Side - Form */}
            <div className="w-full lg:w-3/5 p-6 border-b lg:border-b-0 lg:border-r border-border-subtle">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2.5 bg-primary/10 rounded-xl border border-primary/20">
                  <Wallet className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-ink">Deposit Funds</h2>
                  <p className="text-xs text-muted font-medium">Add funds securely to your account</p>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Amount Field */}
                <div>
                  <label className="block text-sm font-semibold text-ink mb-2">
                    Amount <span className="text-accent">*</span>
                  </label>
                  <div className="relative">
                    <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted font-mono">$</span>
                    <input
                      type="number"
                      name="amount"
                      value={formValues.amount}
                      onChange={handleChange}
                      className={`w-full pl-9 pr-4 py-2.5 bg-[var(--color-input-bg)] border ${
                        errors.amount ? "border-rose-500" : "border-[var(--color-input-border)]"
                      } rounded-xl text-ink placeholder:text-muted/50 focus:outline-none focus:border-primary focus:bg-[var(--color-input-focus-bg)] transition-colors font-mono text-sm`}
                      placeholder="Enter deposit amount"
                    />
                  </div>
                  {errors.amount && <p className="text-rose-400 text-xs mt-1 font-medium">{errors.amount}</p>}
                </div>

                {/* Currency Field */}
                <div>
                  <label className="block text-sm font-semibold text-ink mb-2">
                    Currency <span className="text-accent">*</span>
                  </label>
                  <select
                    name="currency"
                    value={formValues.currency}
                    onChange={handleChange}
                    className={`w-full px-4 py-2.5 bg-[var(--color-input-bg)] border ${
                      errors.currency ? "border-rose-500" : "border-[var(--color-input-border)]"
                    } rounded-xl text-ink focus:outline-none focus:border-primary focus:bg-[var(--color-input-focus-bg)] transition-colors text-sm`}
                  >
                    {currencies.map((currency) => (
                      <option key={currency.value} value={currency.value} className="bg-navy text-ink">
                        {currency.label}
                      </option>
                    ))}
                  </select>
                  {errors.currency && <p className="text-rose-400 text-xs mt-1 font-medium">{errors.currency}</p>}
                </div>

                {/* Hash Field */}
                <div>
                  <label className="block text-sm font-semibold text-ink mb-2">
                    Transaction Hash <span className="text-muted text-xs font-normal">(Optional)</span>
                  </label>
                  <input
                    type="text"
                    name="hash"
                    value={formValues.hash}
                    onChange={handleChange}
                    className="w-full px-4 py-2.5 bg-[var(--color-input-bg)] border border-[var(--color-input-border)] rounded-xl text-ink placeholder:text-muted/50 focus:outline-none focus:border-primary focus:bg-[var(--color-input-focus-bg)] transition-colors font-mono text-sm"
                    placeholder="Enter transaction hash"
                  />
                  <p className="text-xs text-muted mt-1">For cryptocurrency deposits, please provide the transaction hash</p>
                </div>

                {/* File Upload */}
                <div>
                  <label className="block text-sm font-semibold text-ink mb-2">
                    Proof of Payment <span className="text-accent">*</span>
                  </label>
                  <div className="flex items-center gap-3">
                    <label className="px-4 py-2 bg-abyss border border-border-subtle rounded-xl text-sm font-medium text-ink hover:border-primary transition-all duration-300 cursor-pointer shadow-sm">
                      Choose File
                      <input
                        type="file"
                        id="image"
                        name="image"
                        onChange={handleFileChange}
                        className="hidden"
                        accept="image/jpeg,image/png,image/jpg,application/pdf"
                      />
                    </label>
                    <span className="text-xs text-muted truncate max-w-xs">{fileName || "No file chosen"}</span>
                  </div>
                  {errors.image && <p className="text-rose-400 text-xs mt-1 font-medium">{errors.image}</p>}
                  <p className="text-xs text-muted mt-1">Accepted formats: JPEG, PNG, PDF. Max size: 5MB</p>
                </div>

                {/* Preview */}
                {previewImage && (
                  <div className="mt-3">
                    <img src={previewImage} alt="Preview" className="max-h-32 rounded-xl border border-border-subtle shadow-md" />
                  </div>
                )}

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3 bg-primary hover:bg-primary-light text-white font-bold rounded-xl shadow-lg shadow-primary/20 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed uppercase tracking-wider text-xs"
                >
                  {isSubmitting ? (
                    <span className="flex items-center justify-center gap-2">
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Processing...
                    </span>
                  ) : (
                    <span className="flex items-center justify-center gap-2">
                      Submit Deposit <ArrowRight className="w-4 h-4" />
                    </span>
                  )}
                </button>
              </form>
            </div>

            {/* Right Side - Info */}
            <div className="w-full lg:w-2/5 p-6 bg-abyss/40">
              <div className="space-y-6">
                {/* Deposit Information */}
                <div>
                  <h3 className="text-sm font-semibold text-ink mb-3 flex items-center gap-2">
                    <Shield className="w-4 h-4 text-accent" />
                    Deposit Information
                  </h3>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3 p-3 rounded-xl bg-abyss border border-border-subtle">
                      <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center border border-primary/20">
                        <span className="text-primary text-sm font-bold">$</span>
                      </div>
                      <div>
                        <p className="text-xs text-muted">Minimum Deposit</p>
                        <p className="text-sm font-semibold text-ink font-mono">10 USDT</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 p-3 rounded-xl bg-abyss border border-border-subtle">
                      <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center border border-primary/20">
                        <Clock className="w-4 h-4 text-primary" />
                      </div>
                      <div>
                        <p className="text-xs text-muted">Processing Time</p>
                        <p className="text-sm font-semibold text-ink">1-2 Business Days</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 p-3 rounded-xl bg-abyss border border-border-subtle">
                      <div className="w-8 h-8 rounded-lg bg-accent/10 flex items-center justify-center border border-accent/20">
                        <CreditCard className="w-4 h-4 text-accent" />
                      </div>
                      <div>
                        <p className="text-xs text-muted">Proof Required</p>
                        <p className="text-sm font-semibold text-ink">Payment Screenshot</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* BEP20 QR */}
                <BEP20QR />

                {/* Recent Deposits */}
                <div>
                  <h3 className="text-sm font-semibold text-ink mb-3">Recent Deposits</h3>
                  <div className="space-y-2 max-h-64 overflow-y-auto">
                    {transactions && transactions.length > 0 ? (
                      transactions.slice(-5).reverse().map((transaction) => {
                        const status = getStatusBadge(transaction.status);
                        return (
                          <div key={transaction.id} className="p-3 rounded-xl bg-abyss border border-border-subtle">
                            <div className="flex items-center justify-between mb-1">
                              <span className="text-sm font-semibold text-ink font-mono">
                                ${transaction.amount} {transaction.currency}
                              </span>
                              <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${status.color}`}>
                                {status.icon}
                                {transaction.status.charAt(0).toUpperCase() + transaction.status.slice(1)}
                              </span>
                            </div>
                            <p className="text-xs text-muted">
                              {new Date(transaction.createdAT).toLocaleDateString()}
                            </p>
                          </div>
                        );
                      })
                    ) : (
                      <div className="text-center py-4 text-muted text-xs">No transactions found</div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
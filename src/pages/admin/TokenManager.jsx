import React, { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2, TrendingUp, DollarSign, Activity, X, Check, AlertCircle } from 'lucide-react';
import axiosInstance from '../../api/axiosInstance';

const TokenManager = () => {
  const [tokens, setTokens] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [modalMode, setModalMode] = useState('create');
  const [selectedToken, setSelectedToken] = useState(null);
  const [formData, setFormData] = useState({
    token_name: '',
    contract_address: '',
    initial_price: '',
    current_price: '',
    symbol: '',
    is_active: true
  });
  const [formErrors, setFormErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const API_BASE = `/tokens`;

  useEffect(() => {
    fetchTokens();
  }, []);

  useEffect(() => {
    if (error || success) {
      const timer = setTimeout(() => {
        setError('');
        setSuccess('');
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [error, success]);

  const fetchTokens = async () => {
    setLoading(true);
    try {
      const { data } = await axiosInstance.get(API_BASE);
      if (data.success) {
        setTokens(data.data);
      } else {
        setError(data.message || 'Failed to fetch tokens');
      }
    } catch {
      setError('Network error. Please check your connection.');
    }
    setLoading(false);
  };

  const validateForm = () => {
    const errors = {};
    if (!formData.token_name.trim()) errors.token_name = 'Token name is required';
    if (modalMode === 'create' && !formData.contract_address.trim()) {
      errors.contract_address = 'Contract address is required';
    }
    if (modalMode === 'create' && !formData.initial_price) {
      errors.initial_price = 'Initial price is required';
    }
    if (modalMode === 'update' && !formData.current_price) {
      errors.current_price = 'Current price is required';
    }
    if (!formData.symbol.trim()) errors.symbol = 'Symbol is required';

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
    if (formErrors[name]) {
      setFormErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const openCreateModal = () => {
    setModalMode('create');
    setFormData({ token_name: '', contract_address: '', initial_price: '', current_price: '', symbol: '', is_active: true });
    setFormErrors({});
    setShowModal(true);
  };

  const openEditModal = (token) => {
    setModalMode('update');
    setSelectedToken(token);
    setFormData({
      token_name: token.token_name,
      contract_address: token.contract_address,
      initial_price: token.initial_price,
      current_price: token.current_price,
      symbol: token.symbol,
      is_active: token.is_active
    });
    setFormErrors({});
    setShowModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;
    setSubmitting(true);

    try {
      const url = modalMode === 'create'
        ? API_BASE
        : `${API_BASE}/${selectedToken.id}`;

      const body = modalMode === 'create'
        ? {
          token_name: formData.token_name,
          contract_address: formData.contract_address,
          initial_price: parseFloat(formData.initial_price),
          symbol: formData.symbol
        }
        : {
          token_name: formData.token_name,
          current_price: parseFloat(formData.current_price),
          symbol: formData.symbol,
          is_active: formData.is_active ? 1 : 0
        };

      // ✅ axiosInstance use ho raha hai — adminToken automatically lagega
      const { data } = modalMode === 'create'
        ? await axiosInstance.post(url, body)
        : await axiosInstance.put(url, body);

      if (data.success) {
        setSuccess(modalMode === 'create' ? 'Token Created!' : 'Token Updated!');
        setShowModal(false);
        fetchTokens();
      } else {
        setError(data.message || 'Operation failed');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Network error. Please try again.');
    }
    setSubmitting(false);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this token?')) return;
    try {
      const { data } = await axiosInstance.delete(`${API_BASE}/${id}`);
      if (data.success) {
        setSuccess('Deleted Successfully!');
        fetchTokens();
      } else {
        setError(data.message || 'Failed to delete');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Network error. Please try again.');
    }
  };

  const activeTokens = tokens.filter((t) => t.is_active).length;
  const inactiveTokens = tokens.length - activeTokens;

  return (
    <div className="min-h-screen bg-[#06020e] p-4 sm:p-6 lg:p-8 text-white">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Top Split Command Dock */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          <div className="lg:col-span-8 relative flex flex-col sm:flex-row justify-between gap-4 items-start sm:items-center overflow-hidden rounded-2xl bg-gradient-to-br from-[#0e0524] via-[#0b041c] to-[#05010d] border border-purple-500/40 p-6 shadow-lg">
            <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-[#00f2fe] via-purple-500 to-[#eaff00]" />
            <span className="absolute top-2.5 left-2.5 w-3 h-3 border-t-2 border-l-2 border-[#00f2fe]/80 rounded-tl-sm" />
            <span className="absolute bottom-2.5 right-2.5 w-3 h-3 border-b-2 border-r-2 border-[#eaff00]/80 rounded-br-sm" />

            <div className="flex items-center gap-4">
              <div className="relative shrink-0">
                <div className="absolute -inset-1.5 rounded-2xl border border-dashed border-[#00f2fe]/40 animate-[spin_16s_linear_infinite]" />
                <div className="relative w-12 h-12 rounded-2xl bg-gradient-to-br from-purple-600/30 to-[#00f2fe]/20 border border-purple-500/40 flex items-center justify-center text-[#00f2fe] shadow-[0_0_20px_rgba(0,242,254,0.2)]">
                  <Activity className="w-6 h-6" />
                </div>
                <span className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-[#eaff00] border-2 border-[#06020e] animate-pulse" />
              </div>
              <div>
                <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight bg-gradient-to-r from-white via-[#00f2fe] to-purple-400 bg-clip-text text-transparent">
                  Token Management
                </h1>
                <p className="text-slate-400 text-sm mt-0.5">Create, update, and manage your tokens</p>
              </div>
            </div>

            <button
              onClick={openCreateModal}
              className="bg-gradient-to-r from-purple-600 to-[#00f2fe]/80 hover:from-purple-500 hover:to-[#00f2fe] text-white font-semibold px-5 py-2.5 rounded-xl flex items-center gap-2 transition-all shadow-[0_0_20px_rgba(168,85,247,0.3)] hover:shadow-[0_0_28px_rgba(0,242,254,0.4)] border border-[#00f2fe]/30 cursor-pointer shrink-0"
            >
              <Plus className="w-5 h-5" /> Create New Token
            </button>
          </div>

          {/* Right 4-Col Telemetry Strip */}
          <div className="lg:col-span-4 relative flex flex-col justify-between overflow-hidden rounded-2xl bg-[#0b041c] border border-purple-500/35 p-5 shadow-lg">
            <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-[#eaff00]/70 via-[#00f2fe] to-purple-500" />
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-end gap-1 h-4">
                <span className="w-1 h-2 rounded-full bg-[#00f2fe] animate-pulse" />
                <span className="w-1 h-4 rounded-full bg-purple-400 animate-pulse [animation-delay:150ms]" />
                <span className="w-1 h-2.5 rounded-full bg-[#eaff00] animate-pulse [animation-delay:300ms]" />
                <span className="w-1 h-4 rounded-full bg-[#00f2fe] animate-pulse [animation-delay:450ms]" />
              </div>
              <span className="text-2xl font-extrabold text-[#00f2fe]">{tokens.length}</span>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-xl bg-[#05010d] border border-emerald-500/30 px-3.5 py-2.5 flex items-center justify-between">
                <span className="text-xs font-semibold text-emerald-400">Active</span>
                <span className="text-base font-bold text-white">{activeTokens}</span>
              </div>
              <div className="rounded-xl bg-[#05010d] border border-rose-500/30 px-3.5 py-2.5 flex items-center justify-between">
                <span className="text-xs font-semibold text-rose-400">Inactive</span>
                <span className="text-base font-bold text-white">{inactiveTokens}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Alerts */}
        {error && (
          <div className="bg-rose-500/15 border border-rose-500/40 text-rose-300 px-4 py-3 rounded-xl flex items-center gap-3 shadow-[0_0_20px_rgba(244,63,94,0.1)]">
            <AlertCircle className="w-5 h-5 text-rose-400 shrink-0" /> {error}
          </div>
        )}
        {success && (
          <div className="bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 px-4 py-3 rounded-xl flex items-center gap-3 shadow-[0_0_20px_rgba(16,185,129,0.1)]">
            <Check className="w-5 h-5 text-emerald-400 shrink-0" /> {success}
          </div>
        )}

        {/* Token Horizontal Cyber Modules */}
        {loading ? (
          <div className="flex flex-col items-center justify-center py-24 rounded-2xl bg-[#0b041c] border border-purple-500/30 space-y-4">
            <div className="relative w-12 h-12">
              <div className="absolute inset-0 rounded-full border-2 border-dashed border-[#00f2fe]/50 animate-[spin_6s_linear_infinite]" />
              <div className="w-12 h-12 border-4 border-purple-500 border-t-[#00f2fe] rounded-full animate-spin" />
            </div>
            <p className="text-slate-300 font-medium">Loading...</p>
          </div>
        ) : tokens.length === 0 ? (
          <div className="text-center py-24 bg-[#0b041c] border border-purple-500/30 rounded-2xl">
            <div className="relative w-16 h-16 mx-auto mb-4 flex items-center justify-center rounded-2xl bg-purple-500/10 border border-purple-500/30">
              <Activity className="w-8 h-8 text-[#00f2fe]" />
            </div>
            <p className="text-slate-300 font-medium">No Tokens Yet</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-stretch">
            {tokens.map((token) => (
              <div
                key={token.id}
                className="group relative flex flex-col sm:flex-row items-stretch justify-between gap-4 overflow-hidden bg-gradient-to-br from-[#0b041c] to-[#06020e] border border-purple-500/35 rounded-2xl p-5 hover:border-[#00f2fe]/60 transition-all duration-300 hover:-translate-y-0.5 shadow-lg"
              >
                <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-[#00f2fe] via-purple-500 to-[#eaff00]/70 opacity-75 group-hover:opacity-100 transition-opacity" />

                {/* Left Identity & Contract Section */}
                <div className="flex-1 flex flex-col justify-between gap-4 min-w-0">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3.5 min-w-0">
                      <div className="relative shrink-0">
                        <div className="absolute -inset-1 rounded-xl border border-dashed border-[#00f2fe]/35 animate-[spin_16s_linear_infinite]" />
                        <div className="relative w-12 h-12 rounded-xl bg-purple-500/15 border border-purple-500/30 flex items-center justify-center text-[#00f2fe] font-bold text-sm uppercase">
                          {token.symbol?.slice(0, 3) || 'TK'}
                        </div>
                      </div>
                      <div className="min-w-0">
                        <h3 className="font-bold text-xl text-white truncate">{token.token_name}</h3>
                        <p className="text-[#00f2fe] font-semibold text-xs tracking-wider uppercase">{token.symbol}</p>
                      </div>
                    </div>
                    <span
                      className={`px-2.5 py-1 rounded-full flex items-center gap-1.5 text-xs font-bold shrink-0 ${
                        token.is_active
                          ? "bg-emerald-500/15 text-emerald-400 border border-emerald-500/35"
                          : "bg-rose-500/15 text-rose-400 border border-rose-500/35"
                      }`}
                    >
                      <span className={`w-1.5 h-1.5 rounded-full ${token.is_active ? "bg-emerald-400 animate-pulse" : "bg-rose-400"}`} />
                      {token.is_active ? "Active" : "Inactive"}
                    </span>
                  </div>

                  <div className="text-slate-300 px-3 py-2.5 rounded-xl bg-[#05010d] border border-purple-500/25 text-xs font-mono truncate">
                    {token.contract_address}
                  </div>
                </div>

                {/* Right Price Telemetry & Actions Section */}
                <div className="sm:w-56 shrink-0 flex flex-col justify-between gap-3 rounded-xl bg-[#05010d]/90 border border-purple-500/25 p-3.5">
                  <div className="space-y-2">
                    <div className="flex justify-between items-center text-sm">
                      <span className="flex items-center gap-1.5 text-slate-400">
                        <DollarSign className="w-4 h-4 text-[#00f2fe]" /> Current:
                      </span>
                      <span className="font-bold text-[#00f2fe]">${parseFloat(token.current_price).toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between items-center text-sm">
                      <span className="flex items-center gap-1.5 text-slate-400">
                        <TrendingUp className="w-4 h-4 text-[#eaff00]" /> Initial:
                      </span>
                      <span className="font-bold text-[#eaff00]">${parseFloat(token.initial_price).toLocaleString()}</span>
                    </div>
                    <div className="pt-1.5 border-t border-purple-500/15 flex items-center justify-between">
                      <div className="flex items-end gap-1 h-2.5">
                        <span className="w-1 h-1.5 rounded-full bg-[#00f2fe]/70 animate-pulse" />
                        <span className="w-1 h-2.5 rounded-full bg-purple-400/80 animate-pulse [animation-delay:150ms]" />
                        <span className="w-1 h-2 rounded-full bg-[#eaff00]/75 animate-pulse [animation-delay:300ms]" />
                        <span className="w-1 h-2.5 rounded-full bg-[#00f2fe]/80 animate-pulse [animation-delay:450ms]" />
                      </div>
                      <span className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-ping opacity-75" />
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <button
                      onClick={() => openEditModal(token)}
                      className="flex-1 bg-purple-600/25 hover:bg-purple-600/40 text-[#00f2fe] border border-[#00f2fe]/35 font-semibold px-2.5 py-2 rounded-xl transition-all flex items-center justify-center gap-1.5 text-xs cursor-pointer"
                    >
                      <Edit2 className="w-3.5 h-3.5" /> Edit
                    </button>
                    <button
                      onClick={() => handleDelete(token.id)}
                      className="flex-1 bg-rose-500/15 hover:bg-rose-500/25 text-rose-400 font-semibold border border-rose-500/35 px-2.5 py-2 rounded-xl transition-all flex items-center justify-center gap-1.5 text-xs cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" /> Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Modal */}
        {showModal && (
          <div className="fixed inset-0 bg-[#05010d]/85 backdrop-blur-md flex items-center justify-center p-4 z-50">
            <div className="relative overflow-hidden bg-[#0b041c] border border-purple-500/40 rounded-2xl p-6 max-w-md w-full shadow-[0_0_50px_rgba(168,85,247,0.2)]">
              <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-[#00f2fe] via-purple-500 to-[#eaff00]" />
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-purple-500/15 border border-purple-500/35 flex items-center justify-center text-[#00f2fe]">
                    <Activity className="w-5 h-5" />
                  </div>
                  <h2 className="text-xl font-bold text-white">{modalMode === 'create' ? "Create Token" : "Update Token"}</h2>
                </div>
                <button
                  onClick={() => setShowModal(false)}
                  className="p-1.5 rounded-lg bg-[#05010d] border border-purple-500/25 text-slate-400 hover:text-white hover:border-[#00f2fe]/40 transition-all cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <input
                  name="token_name"
                  value={formData.token_name}
                  onChange={handleInputChange}
                  placeholder="Token Name"
                  className={`w-full bg-[#05010d] border ${formErrors.token_name ? 'border-rose-500' : 'border-purple-500/30 focus:border-[#00f2fe]'} rounded-xl px-3.5 py-2.5 text-white placeholder-slate-500 outline-none transition-colors`}
                />

                <input
                  name="symbol"
                  value={formData.symbol}
                  onChange={handleInputChange}
                  placeholder="Symbol"
                  className={`w-full bg-[#05010d] border ${formErrors.symbol ? 'border-rose-500' : 'border-purple-500/30 focus:border-[#00f2fe]'} rounded-xl px-3.5 py-2.5 text-white placeholder-slate-500 outline-none transition-colors`}
                />

                {modalMode === 'create' && (
                  <>
                    <input
                      name="contract_address"
                      value={formData.contract_address}
                      onChange={handleInputChange}
                      placeholder="Contract Address"
                      className="w-full bg-[#05010d] border border-purple-500/30 focus:border-[#00f2fe] rounded-xl px-3.5 py-2.5 text-white placeholder-slate-500 font-mono text-sm outline-none transition-colors"
                    />
                    <input
                      type="number"
                      step="0.00001"
                      name="initial_price"
                      value={formData.initial_price}
                      onChange={handleInputChange}
                      placeholder="Initial Price"
                      className="w-full bg-[#05010d] border border-purple-500/30 focus:border-[#00f2fe] rounded-xl px-3.5 py-2.5 text-white placeholder-slate-500 outline-none transition-colors"
                    />
                  </>
                )}

                {modalMode === 'update' && (
                  <>
                    <input
                      type="number"
                      step="0.00001"
                      name="current_price"
                      value={formData.current_price}
                      onChange={handleInputChange}
                      placeholder="Current Price"
                      className="w-full bg-[#05010d] border border-purple-500/30 focus:border-[#00f2fe] rounded-xl px-3.5 py-2.5 text-white placeholder-slate-500 outline-none transition-colors"
                    />
                    <label className="flex items-center gap-2.5 text-sm text-slate-300 bg-[#05010d] border border-purple-500/25 rounded-xl px-3.5 py-2.5 cursor-pointer">
                      <input
                        type="checkbox"
                        name="is_active"
                        checked={formData.is_active}
                        onChange={handleInputChange}
                        className="w-4 h-4 accent-[#00f2fe]"
                      />
                      Active
                    </label>
                  </>
                )}

                <div className="flex gap-3 pt-4">
                  <button
                    type="button"
                    onClick={() => setShowModal(false)}
                    className="flex-1 bg-[#05010d] hover:bg-purple-500/15 border border-purple-500/30 text-slate-300 font-medium rounded-xl py-2.5 transition-all cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    disabled={submitting}
                    type="submit"
                    className="flex-1 bg-gradient-to-r from-purple-600 to-[#00f2fe]/80 hover:from-purple-500 hover:to-[#00f2fe] text-white font-semibold rounded-xl py-2.5 transition-all shadow-[0_0_18px_rgba(0,242,254,0.25)] disabled:opacity-50 cursor-pointer"
                  >
                    {submitting ? "Please Wait..." : modalMode === 'create' ? "Create" : "Update"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default TokenManager;
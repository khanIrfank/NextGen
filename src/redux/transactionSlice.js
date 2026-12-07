// import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
// import api from "../api/axiosInstance";

// // ================================
// // Helpers
// // ================================
// const getErrorMessage = (error, fallback = "Request failed") => {
//   const data = error?.response?.data;

//   if (typeof data === "string") return data;
//   if (data?.message) return data.message;
//   if (data?.error) return data.error;

//   return error?.message || fallback;
// };

// // helper to build query string from a params object (skips undefined/null/empty)
// const buildQuery = (params = {}) => {
//   const qp = new URLSearchParams();
//   Object.entries(params).forEach(([key, value]) => {
//     if (value !== undefined && value !== null && value !== "") {
//       qp.append(key, value);
//     }
//   });
//   return qp.toString();
// };

// // ========================================
// // ASYNC THUNKS (using api axiosInstance)
// // ========================================

// export const getTransaction = createAsyncThunk(
//   "transaction/getTransaction",
//   async ({ table_name }, thunkAPI) => {
//     try {
//       const res = await api.post("/tr/list", table_name);
//       return res.data;
//     } catch (error) {
//       return thunkAPI.rejectWithValue({
//         error: getErrorMessage(error, "Failed to fetch transactions"),
//       });
//     }
//   }
// );

// export const getTransactionById = createAsyncThunk(
//   "staff/getTransactionById",
//   async ({ table_name, user_id }, thunkAPI) => {
//     try {
//       const res = await api.post(`/tr/tr/${user_id}`, { table_name });
//       return res.data;
//     } catch (error) {
//       return thunkAPI.rejectWithValue({
//         error: getErrorMessage(error, "Failed to fetch transaction by id"),
//       });
//     }
//   }
// );

// export const fetchTransactionSummary = createAsyncThunk(
//   "transactionSummary/fetch",
//   async (month = null, thunkAPI) => {
//     try {
//       const url = month
//         ? `/tr/matrix?month=${month}`
//         : "/tr/matrix";

//       const res = await api.get(url);
//       return res.data;
//     } catch (error) {
//       return thunkAPI.rejectWithValue(
//         getErrorMessage(error, "Failed to fetch transaction summary")
//       );
//     }
//   }
// );

// export const createTransaction = createAsyncThunk(
//   "transactions/createTransaction",
//   async (transactionData, thunkAPI) => {
//     try {
//       const res = await api.post("/tr/create", transactionData);
//       return res.data;
//     } catch (error) {
//       return thunkAPI.rejectWithValue(
//         error?.response?.data || { message: getErrorMessage(error, "Failed to create transaction") }
//       );
//     }
//   }
// );

// export const getTransactions = createAsyncThunk(
//   "transactions/getTransactions",
//   async (params, thunkAPI) => {
//     const {
//       page = 1,
//       limit = 10,
//       transaction_type,
//       source,
//       status,
//       search,
//     } = params || {};

//     try {
//       const queryParams = new URLSearchParams();
//       if (page) queryParams.append("page", page);
//       if (limit) queryParams.append("limit", limit);
//       if (transaction_type)
//         queryParams.append("transaction_type", transaction_type);
//       if (source) queryParams.append("source", source);
//       if (status) queryParams.append("status", status);
//       if (search) queryParams.append("search", search);

//       const res = await api.get(`/tr/all?${queryParams.toString()}`);
//       return res.data;
//     } catch (error) {
//       return thunkAPI.rejectWithValue(
//         error?.response?.data || { message: getErrorMessage(error, "Failed to fetch transactions") }
//       );
//     }
//   }
// );

// export const getUserTransactions = createAsyncThunk(
//   "transactions/getUserTransactions",
//   async (params, thunkAPI) => {
//     const {
//       user_id,
//       page = 1,
//       limit = 10,
//       transaction_type,
//       source,
//       status,
//       search,
//     } = params || {};

//     try {
//       const queryParams = new URLSearchParams();
//       if (page) queryParams.append("page", page);
//       if (limit) queryParams.append("limit", limit);
//       if (transaction_type)
//         queryParams.append("transaction_type", transaction_type);
//       if (source) queryParams.append("source", source);
//       if (status) queryParams.append("status", status);
//       if (search) queryParams.append("search", search);

//       const res = await api.get(
//         `/tr/user/${user_id}?${queryParams.toString()}`
//       );

//       return res.data;
//     } catch (error) {
//       return thunkAPI.rejectWithValue(
//         error?.response?.data || { message: getErrorMessage(error, "Failed to fetch user transactions") }
//       );
//     }
//   }
// );

// export const getUserDetailsWithTransactions = createAsyncThunk(
//   "transactions/getUserDetailsWithTransactions",
//   async (user_id, thunkAPI) => {
//     try {
//       const res = await api.get(`/tr/user/${user_id}/details`);
//       return res.data;
//     } catch (error) {
//       return thunkAPI.rejectWithValue(
//         error?.response?.data || { message: getErrorMessage(error, "Failed to fetch user details") }
//       );
//     }
//   }
// );

// export const updateTransactionStatus = createAsyncThunk(
//   "transactions/updateTransactionStatus",
//   async ({ transaction_id, status }, thunkAPI) => {
//     try {
//       const res = await api.put(`/tr/update/${transaction_id}`, {
//         status,
//       });
//       return { transaction_id, status, message: res.data?.message };
//     } catch (error) {
//       return thunkAPI.rejectWithValue(
//         error?.response?.data || { message: getErrorMessage(error, "Failed to update transaction status") }
//       );
//     }
//   }
// );

// // ── 5 admin-only listing thunks (bonus/overriding/gto/turnover/achiever) ──
// // Backend routes: GET /tr/bonus, /tr/overriding, /tr/gto, /tr/turnover, /tr/achiever
// // Sab same shape return karte hain: { transactions, pagination }

// export const getBonusTransactions = createAsyncThunk(
//   "transactions/getBonusTransactions",
//   async (params, thunkAPI) => {
//     try {
//       const qs = buildQuery({ page: 1, limit: 10, ...params });
//       const res = await api.get(`/tr/bonus?${qs}`);
//       return res.data;
//     } catch (error) {
//       return thunkAPI.rejectWithValue(
//         error?.response?.data || { message: getErrorMessage(error, "Failed to fetch bonus transactions") }
//       );
//     }
//   }
// );

// export const getOverridingTransactions = createAsyncThunk(
//   "transactions/getOverridingTransactions",
//   async (params, thunkAPI) => {
//     try {
//       const qs = buildQuery({ page: 1, limit: 10, ...params });
//       const res = await api.get(`/tr/overriding?${qs}`);
//       return res.data;
//     } catch (error) {
//       return thunkAPI.rejectWithValue(
//         error?.response?.data || { message: getErrorMessage(error, "Failed to fetch overriding transactions") }
//       );
//     }
//   }
// );

// export const getGtoTransactions = createAsyncThunk(
//   "transactions/getGtoTransactions",
//   async (params, thunkAPI) => {
//     try {
//       const qs = buildQuery({ page: 1, limit: 10, ...params });
//       const res = await api.get(`/tr/gto?${qs}`);
//       return res.data;
//     } catch (error) {
//       return thunkAPI.rejectWithValue(
//         error?.response?.data || { message: getErrorMessage(error, "Failed to fetch GTO transactions") }
//       );
//     }
//   }
// );

// export const getSelfTeamTurnoverTransactions = createAsyncThunk(
//   "transactions/getSelfTeamTurnoverTransactions",
//   async (params, thunkAPI) => {
//     try {
//       const qs = buildQuery({ page: 1, limit: 10, ...params });
//       const res = await api.get(`/tr/turnover?${qs}`);
//       return res.data;
//     } catch (error) {
//       return thunkAPI.rejectWithValue(
//         error?.response?.data || { message: getErrorMessage(error, "Failed to fetch self team turnover transactions") }
//       );
//     }
//   }
// );

// export const getAchieverTransactions = createAsyncThunk(
//   "transactions/getAchieverTransactions",
//   async (params, thunkAPI) => {
//     try {
//       const qs = buildQuery({ page: 1, limit: 10, ...params });
//       const res = await api.get(`/tr/achiever?${qs}`);
//       return res.data;
//     } catch (error) {
//       return thunkAPI.rejectWithValue(
//         error?.response?.data || { message: getErrorMessage(error, "Failed to fetch achiever transactions") }
//       );
//     }
//   }
// );

// // ── per-user (byId) thunks (bonus/overriding/gto/turnover/achiever) ──
// // Backend routes: GET /tr/bonus/my/:user_id?, /tr/overriding/my/:user_id?,
// //                 /tr/gto/my/:user_id?, /tr/turnover/my/:user_id?, /tr/achiever/my/:user_id?
// // Normal user apna khud ka data dekhta hai (user_id na do).
// // Admin kisi specific user ka dekhna chahe to user_id pass kare.
// // Sab same shape return karte hain: { transactions, pagination }

// export const getBonusTransactionsByUserId = createAsyncThunk(
//   "transactions/getBonusTransactionsByUserId",
//   async (params, thunkAPI) => {
//     const { user_id, ...rest } = params || {};
//     try {
//       const qs = buildQuery({ page: 1, limit: 10, ...rest });
//       const url = user_id ? `/tr/bonus/my/${user_id}?${qs}` : `/tr/bonus/my?${qs}`;
//       const res = await api.get(url);
//       return res.data;
//     } catch (error) {
//       return thunkAPI.rejectWithValue(
//         error?.response?.data || { message: getErrorMessage(error, "Failed to fetch bonus transactions") }
//       );
//     }
//   }
// );

// export const getOverridingTransactionsByUserId = createAsyncThunk(
//   "transactions/getOverridingTransactionsByUserId",
//   async (params, thunkAPI) => {
//     const { user_id, ...rest } = params || {};
//     try {
//       const qs = buildQuery({ page: 1, limit: 10, ...rest });
//       const url = user_id ? `/tr/overriding/my/${user_id}?${qs}` : `/tr/overriding/my?${qs}`;
//       const res = await api.get(url);
//       return res.data;
//     } catch (error) {
//       return thunkAPI.rejectWithValue(
//         error?.response?.data || { message: getErrorMessage(error, "Failed to fetch overriding transactions") }
//       );
//     }
//   }
// );

// export const getGtoTransactionsByUserId = createAsyncThunk(
//   "transactions/getGtoTransactionsByUserId",
//   async (params, thunkAPI) => {
//     const { user_id, ...rest } = params || {};
//     try {
//       const qs = buildQuery({ page: 1, limit: 10, ...rest });
//       const url = user_id ? `/tr/gto/my/${user_id}?${qs}` : `/tr/gto/my?${qs}`;
//       const res = await api.get(url);
//       return res.data;
//     } catch (error) {
//       return thunkAPI.rejectWithValue(
//         error?.response?.data || { message: getErrorMessage(error, "Failed to fetch GTO transactions") }
//       );
//     }
//   }
// );

// export const getSelfTeamTurnoverTransactionsByUserId = createAsyncThunk(
//   "transactions/getSelfTeamTurnoverTransactionsByUserId",
//   async (params, thunkAPI) => {
//     const { user_id, ...rest } = params || {};
//     try {
//       const qs = buildQuery({ page: 1, limit: 10, ...rest });
//       const url = user_id ? `/tr/turnover/my/${user_id}?${qs}` : `/tr/turnover/my?${qs}`;
//       const res = await api.get(url);
//       return res.data;
//     } catch (error) {
//       return thunkAPI.rejectWithValue(
//         error?.response?.data || { message: getErrorMessage(error, "Failed to fetch self team turnover transactions") }
//       );
//     }
//   }
// );

// export const getAchieverTransactionsByUserId = createAsyncThunk(
//   "transactions/getAchieverTransactionsByUserId",
//   async (params, thunkAPI) => {
//     const { user_id, ...rest } = params || {};
//     try {
//       const qs = buildQuery({ page: 1, limit: 10, ...rest });
//       const url = user_id ? `/tr/achiever/my/${user_id}?${qs}` : `/tr/achiever/my?${qs}`;
//       const res = await api.get(url);
//       return res.data;
//     } catch (error) {
//       return thunkAPI.rejectWithValue(
//         error?.response?.data || { message: getErrorMessage(error, "Failed to fetch achiever transactions") }
//       );
//     }
//   }
// );

// // ========================================
// // INITIAL STATE
// // ========================================

// const initialState = {
//   transaction: null,
//   alltransaction: null,
//   transactions: [],
//   userTransactions: [],
//   summary: [],
//   userDetails: null,
//   totalPages: 0,
//   currentPage: 1,
//   loading: false,
//   error: null,
//   success: false,
//   message: null,

//   // ── 5 admin-listing states, har ek apni khud ki pagination ke saath ──
//   bonusTransactions: [],
//   bonusPagination: null,
//   overridingTransactions: [],
//   overridingPagination: null,
//   gtoTransactions: [],
//   gtoPagination: null,
//   turnoverTransactions: [],
//   turnoverPagination: null,
//   achieverTransactions: [],
//   achieverPagination: null,

//   // ── per-user (byId) states, alag naming se admin states se clash na ho ──
//   myBonusTransactions: [],
//   myBonusPagination: null,
//   myOverridingTransactions: [],
//   myOverridingPagination: null,
//   myGtoTransactions: [],
//   myGtoPagination: null,
//   myTurnoverTransactions: [],
//   myTurnoverPagination: null,
//   myAchieverTransactions: [],
//   myAchieverPagination: null,
// };

// // ========================================
// // SLICE
// // ========================================

// const transactionSlice = createSlice({
//   name: "transactionSlice",
//   initialState,
//   reducers: {
//     clearErrors: (state) => {
//       state.error = null;
//     },
//     clearMessage: (state) => {
//       state.message = null;
//     },
//     resetTransactionState: (state) => {
//       state.success = false;
//       state.error = null;
//       state.message = "";
//     },
//     clearTransactions: (state) => {
//       state.transactions = [];
//       state.userTransactions = [];
//       state.totalPages = 0;
//       state.currentPage = 1;
//     },
//   },
//   extraReducers: (builder) => {
//     builder
//       // GET TRANSACTION BY ID
//       .addCase(getTransactionById.pending, (state) => {
//         state.loading = true;
//         state.error = null;
//       })
//       .addCase(getTransactionById.fulfilled, (state, action) => {
//         state.loading = false;
//         state.error = null;
//         state.transaction = action.payload.transaction;
//       })
//       .addCase(getTransactionById.rejected, (state, action) => {
//         state.loading = false;
//         state.error = action.payload?.error;
//       })

//       // GET TRANSACTION LIST
//       .addCase(getTransaction.pending, (state) => {
//         state.loading = true;
//         state.error = null;
//       })
//       .addCase(getTransaction.fulfilled, (state, action) => {
//         state.loading = false;
//         state.error = null;
//         state.alltransaction = action.payload.alltransaction;
//       })
//       .addCase(getTransaction.rejected, (state, action) => {
//         state.loading = false;
//         state.error = action.payload?.error;
//       })

//       // CREATE TRANSACTION
//       .addCase(createTransaction.pending, (state) => {
//         state.loading = true;
//         state.error = null;
//       })
//       .addCase(createTransaction.fulfilled, (state, action) => {
//         state.loading = false;
//         state.success = true;
//         state.message = action.payload.message;
//       })
//       .addCase(createTransaction.rejected, (state, action) => {
//         state.loading = false;
//         state.error = action.payload?.message || "Failed to create transaction";
//       })

//       // GET ALL TRANSACTIONS
//       .addCase(getTransactions.pending, (state) => {
//         state.loading = true;
//         state.error = null;
//       })
//       .addCase(getTransactions.fulfilled, (state, action) => {
//         state.loading = false;
//         state.transactions = action.payload.transactions;
//         state.totalPages = action.payload.totalPages;
//         state.currentPage = action.payload.currentPage;
//       })
//       .addCase(getTransactions.rejected, (state, action) => {
//         state.loading = false;
//         state.error = action.payload?.message || "Failed to fetch transactions";
//       })

//       // GET USER TRANSACTIONS
//       .addCase(getUserTransactions.pending, (state) => {
//         state.loading = true;
//         state.error = null;
//       })
//       .addCase(getUserTransactions.fulfilled, (state, action) => {
//         state.loading = false;
//         state.userTransactions = action.payload.transactions;
//         state.totalPages = action.payload.totalPages;
//         state.currentPage = action.payload.currentPage;
//       })
//       .addCase(getUserTransactions.rejected, (state, action) => {
//         state.loading = false;
//         state.error =
//           action.payload?.message || "Failed to fetch user transactions";
//       })

//       // GET USER DETAILS WITH TRANSACTIONS
//       .addCase(getUserDetailsWithTransactions.pending, (state) => {
//         state.loading = true;
//         state.error = null;
//       })
//       .addCase(getUserDetailsWithTransactions.fulfilled, (state, action) => {
//         state.loading = false;
//         state.userDetails = action.payload.user;
//         state.userTransactions = action.payload.transactions;
//       })
//       .addCase(getUserDetailsWithTransactions.rejected, (state, action) => {
//         state.loading = false;
//         state.error = action.payload?.message || "Failed to fetch user details";
//       })

//       // UPDATE TRANSACTION STATUS
//       .addCase(updateTransactionStatus.pending, (state) => {
//         state.loading = true;
//         state.error = null;
//       })
//       .addCase(updateTransactionStatus.fulfilled, (state, action) => {
//         state.loading = false;
//         state.success = true;
//         state.message = action.payload.message;

//         const { transaction_id, status } = action.payload;

//         if (state.transactions.length > 0) {
//           const idx = state.transactions.findIndex(
//             (t) => t.transaction_id === transaction_id
//           );
//           if (idx !== -1) state.transactions[idx].status = status;
//         }

//         if (state.userTransactions.length > 0) {
//           const idx = state.userTransactions.findIndex(
//             (t) => t.transaction_id === transaction_id
//           );
//           if (idx !== -1) state.userTransactions[idx].status = status;
//         }
//       })
//       .addCase(updateTransactionStatus.rejected, (state, action) => {
//         state.loading = false;
//         state.error =
//           action.payload?.message || "Failed to update transaction status";
//       })

//       // TRANSACTION SUMMARY
//       .addCase(fetchTransactionSummary.pending, (state) => {
//         state.loading = true;
//         state.error = null;
//       })
//       .addCase(fetchTransactionSummary.fulfilled, (state, action) => {
//         state.loading = false;
//         state.summary = action.payload.data;
//       })
//       .addCase(fetchTransactionSummary.rejected, (state, action) => {
//         state.loading = false;
//         state.error = action.payload || "Failed to fetch transaction summary";
//       })

//       // GET BONUS TRANSACTIONS (admin)
//       .addCase(getBonusTransactions.pending, (state) => {
//         state.loading = true;
//         state.error = null;
//       })
//       .addCase(getBonusTransactions.fulfilled, (state, action) => {
//         state.loading = false;
//         state.bonusTransactions = action.payload.transactions;
//         state.bonusPagination = action.payload.pagination;
//       })
//       .addCase(getBonusTransactions.rejected, (state, action) => {
//         state.loading = false;
//         state.error = action.payload?.message || "Failed to fetch bonus transactions";
//       })

//       // GET OVERRIDING TRANSACTIONS (admin)
//       .addCase(getOverridingTransactions.pending, (state) => {
//         state.loading = true;
//         state.error = null;
//       })
//       .addCase(getOverridingTransactions.fulfilled, (state, action) => {
//         state.loading = false;
//         state.overridingTransactions = action.payload.transactions;
//         state.overridingPagination = action.payload.pagination;
//       })
//       .addCase(getOverridingTransactions.rejected, (state, action) => {
//         state.loading = false;
//         state.error = action.payload?.message || "Failed to fetch overriding transactions";
//       })

//       // GET GTO TRANSACTIONS (admin)
//       .addCase(getGtoTransactions.pending, (state) => {
//         state.loading = true;
//         state.error = null;
//       })
//       .addCase(getGtoTransactions.fulfilled, (state, action) => {
//         state.loading = false;
//         state.gtoTransactions = action.payload.transactions;
//         state.gtoPagination = action.payload.pagination;
//       })
//       .addCase(getGtoTransactions.rejected, (state, action) => {
//         state.loading = false;
//         state.error = action.payload?.message || "Failed to fetch GTO transactions";
//       })

//       // GET SELF TEAM TURNOVER TRANSACTIONS (admin)
//       .addCase(getSelfTeamTurnoverTransactions.pending, (state) => {
//         state.loading = true;
//         state.error = null;
//       })
//       .addCase(getSelfTeamTurnoverTransactions.fulfilled, (state, action) => {
//         state.loading = false;
//         state.turnoverTransactions = action.payload.transactions;
//         state.turnoverPagination = action.payload.pagination;
//       })
//       .addCase(getSelfTeamTurnoverTransactions.rejected, (state, action) => {
//         state.loading = false;
//         state.error = action.payload?.message || "Failed to fetch self team turnover transactions";
//       })

//       // GET ACHIEVER TRANSACTIONS (admin)
//       .addCase(getAchieverTransactions.pending, (state) => {
//         state.loading = true;
//         state.error = null;
//       })
//       .addCase(getAchieverTransactions.fulfilled, (state, action) => {
//         state.loading = false;
//         state.achieverTransactions = action.payload.transactions;
//         state.achieverPagination = action.payload.pagination;
//       })
//       .addCase(getAchieverTransactions.rejected, (state, action) => {
//         state.loading = false;
//         state.error = action.payload?.message || "Failed to fetch achiever transactions";
//       })

//       // GET BONUS TRANSACTIONS BY USER ID (per-user)
//       .addCase(getBonusTransactionsByUserId.pending, (state) => {
//         state.loading = true;
//         state.error = null;
//       })
//       .addCase(getBonusTransactionsByUserId.fulfilled, (state, action) => {
//         state.loading = false;
//         state.myBonusTransactions = action.payload.transactions;
//         state.myBonusPagination = action.payload.pagination;
//       })
//       .addCase(getBonusTransactionsByUserId.rejected, (state, action) => {
//         state.loading = false;
//         state.error = action.payload?.message || "Failed to fetch bonus transactions";
//       })

//       // GET OVERRIDING TRANSACTIONS BY USER ID (per-user)
//       .addCase(getOverridingTransactionsByUserId.pending, (state) => {
//         state.loading = true;
//         state.error = null;
//       })
//       .addCase(getOverridingTransactionsByUserId.fulfilled, (state, action) => {
//         state.loading = false;
//         state.myOverridingTransactions = action.payload.transactions;
//         state.myOverridingPagination = action.payload.pagination;
//       })
//       .addCase(getOverridingTransactionsByUserId.rejected, (state, action) => {
//         state.loading = false;
//         state.error = action.payload?.message || "Failed to fetch overriding transactions";
//       })

//       // GET GTO TRANSACTIONS BY USER ID (per-user)
//       .addCase(getGtoTransactionsByUserId.pending, (state) => {
//         state.loading = true;
//         state.error = null;
//       })
//       .addCase(getGtoTransactionsByUserId.fulfilled, (state, action) => {
//         state.loading = false;
//         state.myGtoTransactions = action.payload.transactions;
//         state.myGtoPagination = action.payload.pagination;
//       })
//       .addCase(getGtoTransactionsByUserId.rejected, (state, action) => {
//         state.loading = false;
//         state.error = action.payload?.message || "Failed to fetch GTO transactions";
//       })

//       // GET SELF TEAM TURNOVER TRANSACTIONS BY USER ID (per-user)
//       .addCase(getSelfTeamTurnoverTransactionsByUserId.pending, (state) => {
//         state.loading = true;
//         state.error = null;
//       })
//       .addCase(getSelfTeamTurnoverTransactionsByUserId.fulfilled, (state, action) => {
//         state.loading = false;
//         state.myTurnoverTransactions = action.payload.transactions;
//         state.myTurnoverPagination = action.payload.pagination;
//       })
//       .addCase(getSelfTeamTurnoverTransactionsByUserId.rejected, (state, action) => {
//         state.loading = false;
//         state.error = action.payload?.message || "Failed to fetch self team turnover transactions";
//       })

//       // GET ACHIEVER TRANSACTIONS BY USER ID (per-user)
//       .addCase(getAchieverTransactionsByUserId.pending, (state) => {
//         state.loading = true;
//         state.error = null;
//       })
//       .addCase(getAchieverTransactionsByUserId.fulfilled, (state, action) => {
//         state.loading = false;
//         state.myAchieverTransactions = action.payload.transactions;
//         state.myAchieverPagination = action.payload.pagination;
//       })
//       .addCase(getAchieverTransactionsByUserId.rejected, (state, action) => {
//         state.loading = false;
//         state.error = action.payload?.message || "Failed to fetch achiever transactions";
//       });
//   },
// });

// export const {
//   clearErrors,
//   clearMessage,
//   resetTransactionState,
//   clearTransactions,
// } = transactionSlice.actions;

// export default transactionSlice.reducer;



import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../api/axiosInstance";

// ================================
// Helpers
// ================================
const getErrorMessage = (error, fallback = "Request failed") => {
  const data = error?.response?.data;

  if (typeof data === "string") return data;
  if (data?.message) return data.message;
  if (data?.error) return data.error;

  return error?.message || fallback;
};

// helper to build query string from a params object (skips undefined/null/empty)
const buildQuery = (params = {}) => {
  const qp = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") {
      qp.append(key, value);
    }
  });
  return qp.toString();
};

// ========================================
// ASYNC THUNKS (using api axiosInstance)
// ========================================

export const getTransaction = createAsyncThunk(
  "transaction/getTransaction",
  async ({ table_name }, thunkAPI) => {
    try {
      const res = await api.post("/tr/list", table_name);
      return res.data;
    } catch (error) {
      return thunkAPI.rejectWithValue({
        error: getErrorMessage(error, "Failed to fetch transactions"),
      });
    }
  }
);

export const getTransactionById = createAsyncThunk(
  "staff/getTransactionById",
  async ({ table_name, user_id }, thunkAPI) => {
    try {
      const res = await api.post(`/tr/tr/${user_id}`, { table_name });
      return res.data;
    } catch (error) {
      return thunkAPI.rejectWithValue({
        error: getErrorMessage(error, "Failed to fetch transaction by id"),
      });
    }
  }
);

export const fetchTransactionSummary = createAsyncThunk(
  "transactionSummary/fetch",
  async (month = null, thunkAPI) => {
    try {
      const url = month
        ? `/tr/matrix?month=${month}`
        : "/tr/matrix";

      const res = await api.get(url);
      return res.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        getErrorMessage(error, "Failed to fetch transaction summary")
      );
    }
  }
);

export const createTransaction = createAsyncThunk(
  "transactions/createTransaction",
  async (transactionData, thunkAPI) => {
    try {
      const res = await api.post("/tr/create", transactionData);
      return res.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error?.response?.data || { message: getErrorMessage(error, "Failed to create transaction") }
      );
    }
  }
);

export const getTransactions = createAsyncThunk(
  "transactions/getTransactions",
  async (params, thunkAPI) => {
    const {
      page = 1,
      limit = 10,
      transaction_type,
      source,
      status,
      search,
    } = params || {};

    try {
      const queryParams = new URLSearchParams();
      if (page) queryParams.append("page", page);
      if (limit) queryParams.append("limit", limit);
      if (transaction_type)
        queryParams.append("transaction_type", transaction_type);
      if (source) queryParams.append("source", source);
      if (status) queryParams.append("status", status);
      if (search) queryParams.append("search", search);

      const res = await api.get(`/tr/all?${queryParams.toString()}`);
      return res.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error?.response?.data || { message: getErrorMessage(error, "Failed to fetch transactions") }
      );
    }
  }
);

export const getUserTransactions = createAsyncThunk(
  "transactions/getUserTransactions",
  async (params, thunkAPI) => {
    const {
      user_id,
      page = 1,
      limit = 10,
      transaction_type,
      source,
      status,
      search,
    } = params || {};

    try {
      const queryParams = new URLSearchParams();
      if (page) queryParams.append("page", page);
      if (limit) queryParams.append("limit", limit);
      if (transaction_type)
        queryParams.append("transaction_type", transaction_type);
      if (source) queryParams.append("source", source);
      if (status) queryParams.append("status", status);
      if (search) queryParams.append("search", search);

      const res = await api.get(
        `/tr/user/${user_id}?${queryParams.toString()}`
      );

      return res.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error?.response?.data || { message: getErrorMessage(error, "Failed to fetch user transactions") }
      );
    }
  }
);

export const getUserDetailsWithTransactions = createAsyncThunk(
  "transactions/getUserDetailsWithTransactions",
  async (user_id, thunkAPI) => {
    try {
      const res = await api.get(`/tr/user/${user_id}/details`);
      return res.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error?.response?.data || { message: getErrorMessage(error, "Failed to fetch user details") }
      );
    }
  }
);

export const updateTransactionStatus = createAsyncThunk(
  "transactions/updateTransactionStatus",
  async ({ transaction_id, status }, thunkAPI) => {
    try {
      const res = await api.put(`/tr/update/${transaction_id}`, {
        status,
      });
      return { transaction_id, status, message: res.data?.message };
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error?.response?.data || { message: getErrorMessage(error, "Failed to update transaction status") }
      );
    }
  }
);

// ── 6 admin-only listing thunks (reward/bonus/overriding/gto/turnover/achiever) ──
// Backend routes: GET /tr/rewards, /tr/bonus, /tr/overriding, /tr/gto, /tr/turnover, /tr/achiever
// Sab same shape return karte hain: { transactions, pagination }

export const getRewardTransactions = createAsyncThunk(
  "transactions/getRewardTransactions",
  async (params, thunkAPI) => {
    try {
      const qs = buildQuery({ page: 1, limit: 10, ...params });
      const res = await api.get(`/tr/rewards?${qs}`);
      return res.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error?.response?.data || { message: getErrorMessage(error, "Failed to fetch reward transactions") }
      );
    }
  }
);

export const getBonusTransactions = createAsyncThunk(
  "transactions/getBonusTransactions",
  async (params, thunkAPI) => {
    try {
      const qs = buildQuery({ page: 1, limit: 10, ...params });
      const res = await api.get(`/tr/bonus?${qs}`);
      return res.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error?.response?.data || { message: getErrorMessage(error, "Failed to fetch bonus transactions") }
      );
    }
  }
);

export const getOverridingTransactions = createAsyncThunk(
  "transactions/getOverridingTransactions",
  async (params, thunkAPI) => {
    try {
      const qs = buildQuery({ page: 1, limit: 10, ...params });
      const res = await api.get(`/tr/overriding?${qs}`);
      return res.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error?.response?.data || { message: getErrorMessage(error, "Failed to fetch overriding transactions") }
      );
    }
  }
);

export const getGtoTransactions = createAsyncThunk(
  "transactions/getGtoTransactions",
  async (params, thunkAPI) => {
    try {
      const qs = buildQuery({ page: 1, limit: 10, ...params });
      const res = await api.get(`/tr/gto?${qs}`);
      return res.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error?.response?.data || { message: getErrorMessage(error, "Failed to fetch GTO transactions") }
      );
    }
  }
);

export const getSelfTeamTurnoverTransactions = createAsyncThunk(
  "transactions/getSelfTeamTurnoverTransactions",
  async (params, thunkAPI) => {
    try {
      const qs = buildQuery({ page: 1, limit: 10, ...params });
      const res = await api.get(`/tr/turnover?${qs}`);
      return res.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error?.response?.data || { message: getErrorMessage(error, "Failed to fetch self team turnover transactions") }
      );
    }
  }
);

export const getAchieverTransactions = createAsyncThunk(
  "transactions/getAchieverTransactions",
  async (params, thunkAPI) => {
    try {
      const qs = buildQuery({ page: 1, limit: 10, ...params });
      const res = await api.get(`/tr/achiever?${qs}`);
      return res.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error?.response?.data || { message: getErrorMessage(error, "Failed to fetch achiever transactions") }
      );
    }
  }
);

// ── per-user (byId) thunks (reward/bonus/overriding/gto/turnover/achiever) ──
// Backend routes: GET /tr/rewards/my/:user_id?, /tr/bonus/my/:user_id?, /tr/overriding/my/:user_id?,
//                 /tr/gto/my/:user_id?, /tr/turnover/my/:user_id?, /tr/achiever/my/:user_id?
// Normal user apna khud ka data dekhta hai (user_id na do).
// Admin kisi specific user ka dekhna chahe to user_id pass kare.
// Sab same shape return karte hain: { transactions, pagination }

export const getRewardTransactionsByUserId = createAsyncThunk(
  "transactions/getRewardTransactionsByUserId",
  async (params, thunkAPI) => {
    const { user_id, ...rest } = params || {};
    try {
      const qs = buildQuery({ page: 1, limit: 10, ...rest });
      const url = user_id ? `/tr/rewards/my/${user_id}?${qs}` : `/tr/rewards/my?${qs}`;
      const res = await api.get(url);
      return res.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error?.response?.data || { message: getErrorMessage(error, "Failed to fetch reward transactions") }
      );
    }
  }
);

export const getBonusTransactionsByUserId = createAsyncThunk(
  "transactions/getBonusTransactionsByUserId",
  async (params, thunkAPI) => {
    const { user_id, ...rest } = params || {};
    try {
      const qs = buildQuery({ page: 1, limit: 10, ...rest });
      const url = user_id ? `/tr/bonus/my/${user_id}?${qs}` : `/tr/bonus/my?${qs}`;
      const res = await api.get(url);
      return res.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error?.response?.data || { message: getErrorMessage(error, "Failed to fetch bonus transactions") }
      );
    }
  }
);

export const getOverridingTransactionsByUserId = createAsyncThunk(
  "transactions/getOverridingTransactionsByUserId",
  async (params, thunkAPI) => {
    const { user_id, ...rest } = params || {};
    try {
      const qs = buildQuery({ page: 1, limit: 10, ...rest });
      const url = user_id ? `/tr/overriding/my/${user_id}?${qs}` : `/tr/overriding/my?${qs}`;
      const res = await api.get(url);
      return res.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error?.response?.data || { message: getErrorMessage(error, "Failed to fetch overriding transactions") }
      );
    }
  }
);

export const getGtoTransactionsByUserId = createAsyncThunk(
  "transactions/getGtoTransactionsByUserId",
  async (params, thunkAPI) => {
    const { user_id, ...rest } = params || {};
    try {
      const qs = buildQuery({ page: 1, limit: 10, ...rest });
      const url = user_id ? `/tr/gto/my/${user_id}?${qs}` : `/tr/gto/my?${qs}`;
      const res = await api.get(url);
      return res.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error?.response?.data || { message: getErrorMessage(error, "Failed to fetch GTO transactions") }
      );
    }
  }
);

export const getSelfTeamTurnoverTransactionsByUserId = createAsyncThunk(
  "transactions/getSelfTeamTurnoverTransactionsByUserId",
  async (params, thunkAPI) => {
    const { user_id, ...rest } = params || {};
    try {
      const qs = buildQuery({ page: 1, limit: 10, ...rest });
      const url = user_id ? `/tr/turnover/my/${user_id}?${qs}` : `/tr/turnover/my?${qs}`;
      const res = await api.get(url);
      return res.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error?.response?.data || { message: getErrorMessage(error, "Failed to fetch self team turnover transactions") }
      );
    }
  }
);

export const getAchieverTransactionsByUserId = createAsyncThunk(
  "transactions/getAchieverTransactionsByUserId",
  async (params, thunkAPI) => {
    const { user_id, ...rest } = params || {};
    try {
      const qs = buildQuery({ page: 1, limit: 10, ...rest });
      const url = user_id ? `/tr/achiever/my/${user_id}?${qs}` : `/tr/achiever/my?${qs}`;
      const res = await api.get(url);
      return res.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error?.response?.data || { message: getErrorMessage(error, "Failed to fetch achiever transactions") }
      );
    }
  }
);

// ========================================
// INITIAL STATE
// ========================================

const initialState = {
  transaction: null,
  alltransaction: null,
  transactions: [],
  userTransactions: [],
  summary: [],
  userDetails: null,
  totalPages: 0,
  currentPage: 1,
  loading: false,
  error: null,
  success: false,
  message: null,

  // ── 6 admin-listing states, har ek apni khud ki pagination ke saath ──
  rewardTransactions: [],
  rewardPagination: null,
  bonusTransactions: [],
  bonusPagination: null,
  overridingTransactions: [],
  overridingPagination: null,
  gtoTransactions: [],
  gtoPagination: null,
  turnoverTransactions: [],
  turnoverPagination: null,
  achieverTransactions: [],
  achieverPagination: null,

  // ── per-user (byId) states, alag naming se admin states se clash na ho ──
  myRewardTransactions: [],
  myRewardPagination: null,
  myBonusTransactions: [],
  myBonusPagination: null,
  myOverridingTransactions: [],
  myOverridingPagination: null,
  myGtoTransactions: [],
  myGtoPagination: null,
  myTurnoverTransactions: [],
  myTurnoverPagination: null,
  myAchieverTransactions: [],
  myAchieverPagination: null,
};

// ========================================
// SLICE
// ========================================

const transactionSlice = createSlice({
  name: "transactionSlice",
  initialState,
  reducers: {
    clearErrors: (state) => {
      state.error = null;
    },
    clearMessage: (state) => {
      state.message = null;
    },
    resetTransactionState: (state) => {
      state.success = false;
      state.error = null;
      state.message = "";
    },
    clearTransactions: (state) => {
      state.transactions = [];
      state.userTransactions = [];
      state.totalPages = 0;
      state.currentPage = 1;
    },
  },
  extraReducers: (builder) => {
    builder
      // GET TRANSACTION BY ID
      .addCase(getTransactionById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getTransactionById.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
        state.transaction = action.payload.transaction;
      })
      .addCase(getTransactionById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.error;
      })

      // GET TRANSACTION LIST
      .addCase(getTransaction.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getTransaction.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
        state.alltransaction = action.payload.alltransaction;
      })
      .addCase(getTransaction.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.error;
      })

      // CREATE TRANSACTION
      .addCase(createTransaction.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createTransaction.fulfilled, (state, action) => {
        state.loading = false;
        state.success = true;
        state.message = action.payload.message;
      })
      .addCase(createTransaction.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message || "Failed to create transaction";
      })

      // GET ALL TRANSACTIONS
      .addCase(getTransactions.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getTransactions.fulfilled, (state, action) => {
        state.loading = false;
        state.transactions = action.payload.transactions;
        state.totalPages = action.payload.totalPages;
        state.currentPage = action.payload.currentPage;
      })
      .addCase(getTransactions.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message || "Failed to fetch transactions";
      })

      // GET USER TRANSACTIONS
      .addCase(getUserTransactions.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getUserTransactions.fulfilled, (state, action) => {
        state.loading = false;
        state.userTransactions = action.payload.transactions;
        state.totalPages = action.payload.totalPages;
        state.currentPage = action.payload.currentPage;
      })
      .addCase(getUserTransactions.rejected, (state, action) => {
        state.loading = false;
        state.error =
          action.payload?.message || "Failed to fetch user transactions";
      })

      // GET USER DETAILS WITH TRANSACTIONS
      .addCase(getUserDetailsWithTransactions.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getUserDetailsWithTransactions.fulfilled, (state, action) => {
        state.loading = false;
        state.userDetails = action.payload.user;
        state.userTransactions = action.payload.transactions;
      })
      .addCase(getUserDetailsWithTransactions.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message || "Failed to fetch user details";
      })

      // UPDATE TRANSACTION STATUS
      .addCase(updateTransactionStatus.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateTransactionStatus.fulfilled, (state, action) => {
        state.loading = false;
        state.success = true;
        state.message = action.payload.message;

        const { transaction_id, status } = action.payload;

        if (state.transactions.length > 0) {
          const idx = state.transactions.findIndex(
            (t) => t.transaction_id === transaction_id
          );
          if (idx !== -1) state.transactions[idx].status = status;
        }

        if (state.userTransactions.length > 0) {
          const idx = state.userTransactions.findIndex(
            (t) => t.transaction_id === transaction_id
          );
          if (idx !== -1) state.userTransactions[idx].status = status;
        }
      })
      .addCase(updateTransactionStatus.rejected, (state, action) => {
        state.loading = false;
        state.error =
          action.payload?.message || "Failed to update transaction status";
      })

      // TRANSACTION SUMMARY
      .addCase(fetchTransactionSummary.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchTransactionSummary.fulfilled, (state, action) => {
        state.loading = false;
        state.summary = action.payload.data;
      })
      .addCase(fetchTransactionSummary.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Failed to fetch transaction summary";
      })

      // GET REWARD TRANSACTIONS (admin)
      .addCase(getRewardTransactions.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getRewardTransactions.fulfilled, (state, action) => {
        state.loading = false;
        state.rewardTransactions = action.payload.transactions;
        state.rewardPagination = action.payload.pagination;
      })
      .addCase(getRewardTransactions.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message || "Failed to fetch reward transactions";
      })

      // GET BONUS TRANSACTIONS (admin)
      .addCase(getBonusTransactions.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getBonusTransactions.fulfilled, (state, action) => {
        state.loading = false;
        state.bonusTransactions = action.payload.transactions;
        state.bonusPagination = action.payload.pagination;
      })
      .addCase(getBonusTransactions.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message || "Failed to fetch bonus transactions";
      })

      // GET OVERRIDING TRANSACTIONS (admin)
      .addCase(getOverridingTransactions.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getOverridingTransactions.fulfilled, (state, action) => {
        state.loading = false;
        state.overridingTransactions = action.payload.transactions;
        state.overridingPagination = action.payload.pagination;
      })
      .addCase(getOverridingTransactions.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message || "Failed to fetch overriding transactions";
      })

      // GET GTO TRANSACTIONS (admin)
      .addCase(getGtoTransactions.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getGtoTransactions.fulfilled, (state, action) => {
        state.loading = false;
        state.gtoTransactions = action.payload.transactions;
        state.gtoPagination = action.payload.pagination;
      })
      .addCase(getGtoTransactions.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message || "Failed to fetch GTO transactions";
      })

      // GET SELF TEAM TURNOVER TRANSACTIONS (admin)
      .addCase(getSelfTeamTurnoverTransactions.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getSelfTeamTurnoverTransactions.fulfilled, (state, action) => {
        state.loading = false;
        state.turnoverTransactions = action.payload.transactions;
        state.turnoverPagination = action.payload.pagination;
      })
      .addCase(getSelfTeamTurnoverTransactions.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message || "Failed to fetch self team turnover transactions";
      })

      // GET ACHIEVER TRANSACTIONS (admin)
      .addCase(getAchieverTransactions.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getAchieverTransactions.fulfilled, (state, action) => {
        state.loading = false;
        state.achieverTransactions = action.payload.transactions;
        state.achieverPagination = action.payload.pagination;
      })
      .addCase(getAchieverTransactions.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message || "Failed to fetch achiever transactions";
      })

      // GET REWARD TRANSACTIONS BY USER ID (per-user)
      .addCase(getRewardTransactionsByUserId.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getRewardTransactionsByUserId.fulfilled, (state, action) => {
        state.loading = false;
        state.myRewardTransactions = action.payload.transactions;
        state.myRewardPagination = action.payload.pagination;
      })
      .addCase(getRewardTransactionsByUserId.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message || "Failed to fetch reward transactions";
      })

      // GET BONUS TRANSACTIONS BY USER ID (per-user)
      .addCase(getBonusTransactionsByUserId.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getBonusTransactionsByUserId.fulfilled, (state, action) => {
        state.loading = false;
        state.myBonusTransactions = action.payload.transactions;
        state.myBonusPagination = action.payload.pagination;
      })
      .addCase(getBonusTransactionsByUserId.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message || "Failed to fetch bonus transactions";
      })

      // GET OVERRIDING TRANSACTIONS BY USER ID (per-user)
      .addCase(getOverridingTransactionsByUserId.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getOverridingTransactionsByUserId.fulfilled, (state, action) => {
        state.loading = false;
        state.myOverridingTransactions = action.payload.transactions;
        state.myOverridingPagination = action.payload.pagination;
      })
      .addCase(getOverridingTransactionsByUserId.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message || "Failed to fetch overriding transactions";
      })

      // GET GTO TRANSACTIONS BY USER ID (per-user)
      .addCase(getGtoTransactionsByUserId.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getGtoTransactionsByUserId.fulfilled, (state, action) => {
        state.loading = false;
        state.myGtoTransactions = action.payload.transactions;
        state.myGtoPagination = action.payload.pagination;
      })
      .addCase(getGtoTransactionsByUserId.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message || "Failed to fetch GTO transactions";
      })

      // GET SELF TEAM TURNOVER TRANSACTIONS BY USER ID (per-user)
      .addCase(getSelfTeamTurnoverTransactionsByUserId.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getSelfTeamTurnoverTransactionsByUserId.fulfilled, (state, action) => {
        state.loading = false;
        state.myTurnoverTransactions = action.payload.transactions;
        state.myTurnoverPagination = action.payload.pagination;
      })
      .addCase(getSelfTeamTurnoverTransactionsByUserId.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message || "Failed to fetch self team turnover transactions";
      })

      // GET ACHIEVER TRANSACTIONS BY USER ID (per-user)
      .addCase(getAchieverTransactionsByUserId.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getAchieverTransactionsByUserId.fulfilled, (state, action) => {
        state.loading = false;
        state.myAchieverTransactions = action.payload.transactions;
        state.myAchieverPagination = action.payload.pagination;
      })
      .addCase(getAchieverTransactionsByUserId.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message || "Failed to fetch achiever transactions";
      });
  },
});

export const {
  clearErrors,
  clearMessage,
  resetTransactionState,
  clearTransactions,
} = transactionSlice.actions;

export default transactionSlice.reducer;
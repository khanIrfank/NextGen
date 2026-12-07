
// import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
// import api from "../api/axiosInstance";

// const getErrorMessage = (error, fallback = "Request failed") => {
//   const data = error?.response?.data;
//   if (typeof data === "string") return data;
//   if (data?.message) return data.message;
//   if (data?.error) return data.error;
//   return error?.message || fallback;
// };

// // ══════════════════════════════════════════════════════════════
// // getUserRank — apna khud ka rank (token se user_id nikalta hai backend)
// // ══════════════════════════════════════════════════════════════
// export const getUserRank = createAsyncThunk(
//   "rank/getUserRank",
//   async (_, thunkAPI) => {
//     try {
//       const res = await api.get(`/rank`);
//       return res.data;
//     } catch (error) {
//       return thunkAPI.rejectWithValue({
//         error: getErrorMessage(error, "Failed to fetch rank data"),
//       });
//     }
//   }
// );

// // ══════════════════════════════════════════════════════════════
// // getUserRankById — ADMIN: kisi specific user_id ka rank
// // ══════════════════════════════════════════════════════════════
// export const getUserRankById = createAsyncThunk(
//   "rank/getUserRankById",
//   async (user_id, thunkAPI) => {
//     try {
//       const res = await api.get(`/rank/${user_id}`);
//       return res.data;
//     } catch (error) {
//       return thunkAPI.rejectWithValue({
//         error: getErrorMessage(error, "Failed to fetch rank data"),
//       });
//     }
//   }
// );

// // ══════════════════════════════════════════════════════════════
// // getReadyAchieverBatches — ADMIN: saare 'ready' state ke batches
// // ══════════════════════════════════════════════════════════════
// export const getReadyAchieverBatches = createAsyncThunk(
//   "rank/getReadyAchieverBatches",
//   async (_, thunkAPI) => {
//     try {
//       const res = await api.get(`/rank/achiever-batches/ready`);
//       return res.data;
//     } catch (error) {
//       return thunkAPI.rejectWithValue({
//         error: getErrorMessage(error, "Failed to fetch ready achiever batches"),
//       });
//     }
//   }
// );

// // ══════════════════════════════════════════════════════════════
// // approveAchieverBatch — ADMIN: ek batch approve/release karo
// // ══════════════════════════════════════════════════════════════
// export const approveAchieverBatch = createAsyncThunk(
//   "rank/approveAchieverBatch",
//   async (rankId, thunkAPI) => {
//     try {
//       const res = await api.post(`/rank/achiever-batches/${rankId}/approve`);
//       return { ...res.data, rankId };
//     } catch (error) {
//       return thunkAPI.rejectWithValue({
//         error: getErrorMessage(error, "Failed to approve achiever batch"),
//       });
//     }
//   }
// );

// // ══════════════════════════════════════════════════════════════
// // ✅ NAYA — Monthly Bonus (Self Team Turnover + GTO) — ADMIN ONLY
// // Pattern: generate → getBatchWithDetails → selectBonusUsers →
// //          approve (self-team-turnover / gto) → deleteBonusDetail
// // ══════════════════════════════════════════════════════════════

// // ── generateSelfTeamTurnoverBatch ──
// export const generateSelfTeamTurnoverBatch = createAsyncThunk(
//   "rank/generateSelfTeamTurnoverBatch",
//   async (_, thunkAPI) => {
//     try {
//       const res = await api.post(`/rank/self-team-turnover/generate`);
//       return res.data;
//     } catch (error) {
//       return thunkAPI.rejectWithValue({
//         error: getErrorMessage(error, "Failed to generate Self Team Turnover batch"),
//       });
//     }
//   }
// );

// // ── generateGtoBatch ──
// export const generateGtoBatch = createAsyncThunk(
//   "rank/generateGtoBatch",
//   async (_, thunkAPI) => {
//     try {
//       const res = await api.post(`/rank/gto/generate`);
//       return res.data;
//     } catch (error) {
//       return thunkAPI.rejectWithValue({
//         error: getErrorMessage(error, "Failed to generate GTO batch"),
//       });
//     }
//   }
// );

// // ── getBatchWithDetails — dono bonus types ke liye common ──
// export const getBatchWithDetails = createAsyncThunk(
//   "rank/getBatchWithDetails",
//   async (batchId, thunkAPI) => {
//     try {
//       const res = await api.get(`/rank/monthly-bonus/${batchId}`);
//       return res.data;
//     } catch (error) {
//       return thunkAPI.rejectWithValue({
//         error: getErrorMessage(error, "Failed to fetch batch details"),
//       });
//     }
//   }
// );

// // ── selectBonusUsers ── payload: { batchId, userIds }
// export const selectBonusUsers = createAsyncThunk(
//   "rank/selectBonusUsers",
//   async ({ batchId, userIds }, thunkAPI) => {
//     try {
//       const res = await api.put(`/rank/monthly-bonus/${batchId}/select`, { userIds });
//       return { ...res.data, batchId, userIds };
//     } catch (error) {
//       return thunkAPI.rejectWithValue({
//         error: getErrorMessage(error, "Failed to select bonus users"),
//       });
//     }
//   }
// );

// // ── approveSelfTeamTurnoverBatch ──
// export const approveSelfTeamTurnoverBatch = createAsyncThunk(
//   "rank/approveSelfTeamTurnoverBatch",
//   async (batchId, thunkAPI) => {
//     try {
//       const res = await api.post(`/rank/self-team-turnover/${batchId}/approve`);
//       return { ...res.data, batchId };
//     } catch (error) {
//       return thunkAPI.rejectWithValue({
//         error: getErrorMessage(error, "Failed to approve Self Team Turnover batch"),
//       });
//     }
//   }
// );

// // ── approveGtoBatch ──
// export const approveGtoBatch = createAsyncThunk(
//   "rank/approveGtoBatch",
//   async (batchId, thunkAPI) => {
//     try {
//       const res = await api.post(`/rank/gto/${batchId}/approve`);
//       return { ...res.data, batchId };
//     } catch (error) {
//       return thunkAPI.rejectWithValue({
//         error: getErrorMessage(error, "Failed to approve GTO batch"),
//       });
//     }
//   }
// );

// // ── deleteBonusDetail ──
// export const deleteBonusDetail = createAsyncThunk(
//   "rank/deleteBonusDetail",
//   async (detailId, thunkAPI) => {
//     try {
//       const res = await api.delete(`/rank/monthly-bonus/detail/${detailId}`);
//       return { ...res.data, detailId };
//     } catch (error) {
//       return thunkAPI.rejectWithValue({
//         error: getErrorMessage(error, "Failed to delete bonus detail"),
//       });
//     }
//   }
// );

// // ── ✅ getAllBatches — month-wise list (dono bonus types) ──
// export const getAllBatches = createAsyncThunk(
//   "rank/getAllBatches",
//   async (_, thunkAPI) => {
//     try {
//       const res = await api.get(`/rank/monthly-bonus`);
//       return res.data;
//     } catch (error) {
//       return thunkAPI.rejectWithValue({
//         error: getErrorMessage(error, "Failed to fetch batches"),
//       });
//     }
//   }
// );

// // ══════════════════════════════════════════════════════════════
// // ✅ NAYA — Difference Referral Transactions
// // (level > 1 wale upline members ka referral bonus data)
// // ══════════════════════════════════════════════════════════════

// // ── getAllDifferenceReferralTransactions ──
// // Admin: sabki list ya ?user_id= se filter | User: sirf apni
// export const getAllDifferenceReferralTransactions = createAsyncThunk(
//   "rank/getAllDifferenceReferralTransactions",
//   async (user_id, thunkAPI) => {
//     try {
//       const url = user_id
//         ? `/rank/difference-referral-transactions?user_id=${user_id}`
//         : `/rank/difference-referral-transactions`;
//       const res = await api.get(url);
//       return res.data;
//     } catch (error) {
//       return thunkAPI.rejectWithValue({
//         error: getErrorMessage(error, "Failed to fetch difference referral transactions"),
//       });
//     }
//   }
// );

// // ── getDifferenceReferralTransactionById ──
// export const getDifferenceReferralTransactionById = createAsyncThunk(
//   "rank/getDifferenceReferralTransactionById",
//   async (id, thunkAPI) => {
//     try {
//       const res = await api.get(`/rank/difference-referral-transactions/${id}`);
//       return res.data;
//     } catch (error) {
//       return thunkAPI.rejectWithValue({
//         error: getErrorMessage(error, "Failed to fetch difference referral transaction"),
//       });
//     }
//   }
// );

// // ══════════════════════════════════════════════════════════════
// // ✅ NAYA — Difference Overriding Transactions
// // (level > 1 wale upline members ka overriding bonus data)
// // ══════════════════════════════════════════════════════════════

// // ── getAllDifferenceOverridingTransactions ──
// // Admin: sabki list ya ?user_id= se filter | User: sirf apni
// export const getAllDifferenceOverridingTransactions = createAsyncThunk(
//   "rank/getAllDifferenceOverridingTransactions",
//   async (user_id, thunkAPI) => {
//     try {
//       const url = user_id
//         ? `/rank/difference-overriding-transactions?user_id=${user_id}`
//         : `/rank/difference-overriding-transactions`;
//       const res = await api.get(url);
//       return res.data;
//     } catch (error) {
//       return thunkAPI.rejectWithValue({
//         error: getErrorMessage(error, "Failed to fetch difference overriding transactions"),
//       });
//     }
//   }
// );

// // ── getDifferenceOverridingTransactionById ──
// export const getDifferenceOverridingTransactionById = createAsyncThunk(
//   "rank/getDifferenceOverridingTransactionById",
//   async (id, thunkAPI) => {
//     try {
//       const res = await api.get(`/rank/difference-overriding-transactions/${id}`);
//       return res.data;
//     } catch (error) {
//       return thunkAPI.rejectWithValue({
//         error: getErrorMessage(error, "Failed to fetch difference overriding transaction"),
//       });
//     }
//   }
// );

// const initialState = {
//   rankData: null,
//   loading: false,
//   error: null,
//   message: null,

//   // ── Achiever batch state ──
//   achieverBatches: [],
//   achieverBatchesLoading: false,
//   achieverBatchesError: null,
//   approveLoading: false,
//   approveError: null,

//   // ── ✅ Monthly Bonus (Self Team Turnover + GTO) state ──
//   monthlyBonusGenerateLoading: false,
//   monthlyBonusGenerateError: null,

//   monthlyBonusBatch: null,        // current batch meta (bonus_type se pata chalta hai kis type ka hai)
//   monthlyBonusDetails: [],        // current batch ke detail rows
//   monthlyBonusDetailsLoading: false,
//   monthlyBonusDetailsError: null,

//   selectBonusUsersLoading: false,
//   selectBonusUsersError: null,

//   monthlyBonusApproveLoading: false,
//   monthlyBonusApproveError: null,

//   deleteBonusDetailLoading: false,
//   deleteBonusDetailError: null,

//   // ── ✅ Month-wise batch list state ──
//   allBatches: [],
//   allBatchesLoading: false,
//   allBatchesError: null,

//   // ── ✅ NAYA — Difference Referral Transactions state ──
//   differenceReferralTransactions: [],
//   differenceReferralTransactionsLoading: false,
//   differenceReferralTransactionsError: null,

//   differenceReferralTransaction: null,          // single record (by id)
//   differenceReferralTransactionLoading: false,
//   differenceReferralTransactionError: null,

//   // ── ✅ NAYA — Difference Overriding Transactions state ──
//   differenceOverridingTransactions: [],
//   differenceOverridingTransactionsLoading: false,
//   differenceOverridingTransactionsError: null,

//   differenceOverridingTransaction: null,        // single record (by id)
//   differenceOverridingTransactionLoading: false,
//   differenceOverridingTransactionError: null,
// };

// const rankSlice = createSlice({
//   name: "rank",
//   initialState,
//   reducers: {
//     clearErrors: (state) => {
//       state.error = null;
//     },
//     clearMessage: (state) => {
//       state.message = null;
//     },
//     clearRankData: (state) => {
//       state.rankData = null;
//     },
//     clearAchieverBatchErrors: (state) => {
//       state.achieverBatchesError = null;
//       state.approveError = null;
//     },
//     // ✅ NAYA
//     clearMonthlyBonusErrors: (state) => {
//       state.monthlyBonusGenerateError = null;
//       state.monthlyBonusDetailsError = null;
//       state.selectBonusUsersError = null;
//       state.monthlyBonusApproveError = null;
//       state.deleteBonusDetailError = null;
//     },
//     clearMonthlyBonusBatch: (state) => {
//       state.monthlyBonusBatch = null;
//       state.monthlyBonusDetails = [];
//     },
//     // ✅ NAYA — Difference Referral/Overriding error + record clearers
//     clearDifferenceReferralErrors: (state) => {
//       state.differenceReferralTransactionsError = null;
//       state.differenceReferralTransactionError = null;
//     },
//     clearDifferenceReferralTransaction: (state) => {
//       state.differenceReferralTransaction = null;
//     },
//     clearDifferenceOverridingErrors: (state) => {
//       state.differenceOverridingTransactionsError = null;
//       state.differenceOverridingTransactionError = null;
//     },
//     clearDifferenceOverridingTransaction: (state) => {
//       state.differenceOverridingTransaction = null;
//     },
//   },
//   extraReducers: (builder) => {
//     builder
//       // ── getUserRank ──
//       .addCase(getUserRank.pending, (state) => {
//         state.loading = true;
//         state.error = null;
//       })
//       .addCase(getUserRank.fulfilled, (state, action) => {
//         state.loading = false;
//         state.error = null;
//         state.rankData = action.payload.data;
//       })
//       .addCase(getUserRank.rejected, (state, action) => {
//         state.loading = false;
//         state.error = action.payload?.error;
//       })

//       // ── getUserRankById ──
//       .addCase(getUserRankById.pending, (state) => {
//         state.loading = true;
//         state.error = null;
//       })
//       .addCase(getUserRankById.fulfilled, (state, action) => {
//         state.loading = false;
//         state.error = null;
//         state.rankData = action.payload.data;
//       })
//       .addCase(getUserRankById.rejected, (state, action) => {
//         state.loading = false;
//         state.error = action.payload?.error;
//       })

//       // ── getReadyAchieverBatches ──
//       .addCase(getReadyAchieverBatches.pending, (state) => {
//         state.achieverBatchesLoading = true;
//         state.achieverBatchesError = null;
//       })
//       .addCase(getReadyAchieverBatches.fulfilled, (state, action) => {
//         state.achieverBatchesLoading = false;
//         state.achieverBatches = action.payload.batches || [];
//       })
//       .addCase(getReadyAchieverBatches.rejected, (state, action) => {
//         state.achieverBatchesLoading = false;
//         state.achieverBatchesError = action.payload?.error;
//       })

//       // ── approveAchieverBatch ──
//       .addCase(approveAchieverBatch.pending, (state) => {
//         state.approveLoading = true;
//         state.approveError = null;
//       })
//       .addCase(approveAchieverBatch.fulfilled, (state, action) => {
//         state.approveLoading = false;
//         state.message = action.payload.message;
//         // approved batch ko list se hata do
//         state.achieverBatches = state.achieverBatches.filter(
//           (b) => b.rankId !== action.payload.rankId
//         );
//       })
//       .addCase(approveAchieverBatch.rejected, (state, action) => {
//         state.approveLoading = false;
//         state.approveError = action.payload?.error;
//       })

//       // ── ✅ generateSelfTeamTurnoverBatch ──
//       .addCase(generateSelfTeamTurnoverBatch.pending, (state) => {
//         state.monthlyBonusGenerateLoading = true;
//         state.monthlyBonusGenerateError = null;
//       })
//       .addCase(generateSelfTeamTurnoverBatch.fulfilled, (state, action) => {
//         state.monthlyBonusGenerateLoading = false;
//         state.message = action.payload.message;
//       })
//       .addCase(generateSelfTeamTurnoverBatch.rejected, (state, action) => {
//         state.monthlyBonusGenerateLoading = false;
//         state.monthlyBonusGenerateError = action.payload?.error;
//       })

//       // ── ✅ generateGtoBatch ──
//       .addCase(generateGtoBatch.pending, (state) => {
//         state.monthlyBonusGenerateLoading = true;
//         state.monthlyBonusGenerateError = null;
//       })
//       .addCase(generateGtoBatch.fulfilled, (state, action) => {
//         state.monthlyBonusGenerateLoading = false;
//         state.message = action.payload.message;
//       })
//       .addCase(generateGtoBatch.rejected, (state, action) => {
//         state.monthlyBonusGenerateLoading = false;
//         state.monthlyBonusGenerateError = action.payload?.error;
//       })

//       // ── ✅ getBatchWithDetails ──
//       .addCase(getBatchWithDetails.pending, (state) => {
//         state.monthlyBonusDetailsLoading = true;
//         state.monthlyBonusDetailsError = null;
//       })
//       .addCase(getBatchWithDetails.fulfilled, (state, action) => {
//         state.monthlyBonusDetailsLoading = false;
//         state.monthlyBonusBatch = action.payload.batch;
//         state.monthlyBonusDetails = action.payload.details || [];
//       })
//       .addCase(getBatchWithDetails.rejected, (state, action) => {
//         state.monthlyBonusDetailsLoading = false;
//         state.monthlyBonusDetailsError = action.payload?.error;
//       })

//       // ── ✅ selectBonusUsers ──
//       .addCase(selectBonusUsers.pending, (state) => {
//         state.selectBonusUsersLoading = true;
//         state.selectBonusUsersError = null;
//       })
//       .addCase(selectBonusUsers.fulfilled, (state, action) => {
//         state.selectBonusUsersLoading = false;
//         state.message = action.payload.message;
//         // local details me selected flag update kar do (agar row me user_id hai)
//         const { userIds } = action.payload;
//         state.monthlyBonusDetails = state.monthlyBonusDetails.map((d) => ({
//           ...d,
//           selected: userIds.includes(d.user_id),
//         }));
//       })
//       .addCase(selectBonusUsers.rejected, (state, action) => {
//         state.selectBonusUsersLoading = false;
//         state.selectBonusUsersError = action.payload?.error;
//       })

//       // ── ✅ approveSelfTeamTurnoverBatch ──
//       .addCase(approveSelfTeamTurnoverBatch.pending, (state) => {
//         state.monthlyBonusApproveLoading = true;
//         state.monthlyBonusApproveError = null;
//       })
//       .addCase(approveSelfTeamTurnoverBatch.fulfilled, (state, action) => {
//         state.monthlyBonusApproveLoading = false;
//         state.message = action.payload.message;
//         if (state.monthlyBonusBatch?.id === action.payload.batchId) {
//           state.monthlyBonusBatch = null;
//           state.monthlyBonusDetails = [];
//         }
//       })
//       .addCase(approveSelfTeamTurnoverBatch.rejected, (state, action) => {
//         state.monthlyBonusApproveLoading = false;
//         state.monthlyBonusApproveError = action.payload?.error;
//       })

//       // ── ✅ approveGtoBatch ──
//       .addCase(approveGtoBatch.pending, (state) => {
//         state.monthlyBonusApproveLoading = true;
//         state.monthlyBonusApproveError = null;
//       })
//       .addCase(approveGtoBatch.fulfilled, (state, action) => {
//         state.monthlyBonusApproveLoading = false;
//         state.message = action.payload.message;
//         if (state.monthlyBonusBatch?.id === action.payload.batchId) {
//           state.monthlyBonusBatch = null;
//           state.monthlyBonusDetails = [];
//         }
//       })
//       .addCase(approveGtoBatch.rejected, (state, action) => {
//         state.monthlyBonusApproveLoading = false;
//         state.monthlyBonusApproveError = action.payload?.error;
//       })

//       // ── ✅ deleteBonusDetail ──
//       .addCase(deleteBonusDetail.pending, (state) => {
//         state.deleteBonusDetailLoading = true;
//         state.deleteBonusDetailError = null;
//       })
//       .addCase(deleteBonusDetail.fulfilled, (state, action) => {
//         state.deleteBonusDetailLoading = false;
//         state.message = action.payload.message;
//         // deleted row ko local details se hata do
//         state.monthlyBonusDetails = state.monthlyBonusDetails.filter(
//           (d) => d.id !== action.payload.detailId
//         );
//       })
//       .addCase(deleteBonusDetail.rejected, (state, action) => {
//         state.deleteBonusDetailLoading = false;
//         state.deleteBonusDetailError = action.payload?.error;
//       })

//       // ── ✅ getAllBatches (month-wise list) ──
//       .addCase(getAllBatches.pending, (state) => {
//         state.allBatchesLoading = true;
//         state.allBatchesError = null;
//       })
//       .addCase(getAllBatches.fulfilled, (state, action) => {
//         state.allBatchesLoading = false;
//         state.allBatches = action.payload.batches || [];
//       })
//       .addCase(getAllBatches.rejected, (state, action) => {
//         state.allBatchesLoading = false;
//         state.allBatchesError = action.payload?.error;
//       })

//       // ── ✅ NAYA — getAllDifferenceReferralTransactions ──
//       .addCase(getAllDifferenceReferralTransactions.pending, (state) => {
//         state.differenceReferralTransactionsLoading = true;
//         state.differenceReferralTransactionsError = null;
//       })
//       .addCase(getAllDifferenceReferralTransactions.fulfilled, (state, action) => {
//         state.differenceReferralTransactionsLoading = false;
//         state.differenceReferralTransactions = action.payload.data || [];
//       })
//       .addCase(getAllDifferenceReferralTransactions.rejected, (state, action) => {
//         state.differenceReferralTransactionsLoading = false;
//         state.differenceReferralTransactionsError = action.payload?.error;
//       })

//       // ── ✅ NAYA — getDifferenceReferralTransactionById ──
//       .addCase(getDifferenceReferralTransactionById.pending, (state) => {
//         state.differenceReferralTransactionLoading = true;
//         state.differenceReferralTransactionError = null;
//       })
//       .addCase(getDifferenceReferralTransactionById.fulfilled, (state, action) => {
//         state.differenceReferralTransactionLoading = false;
//         state.differenceReferralTransaction = action.payload.data || null;
//       })
//       .addCase(getDifferenceReferralTransactionById.rejected, (state, action) => {
//         state.differenceReferralTransactionLoading = false;
//         state.differenceReferralTransactionError = action.payload?.error;
//       })

//       // ── ✅ NAYA — getAllDifferenceOverridingTransactions ──
//       .addCase(getAllDifferenceOverridingTransactions.pending, (state) => {
//         state.differenceOverridingTransactionsLoading = true;
//         state.differenceOverridingTransactionsError = null;
//       })
//       .addCase(getAllDifferenceOverridingTransactions.fulfilled, (state, action) => {
//         state.differenceOverridingTransactionsLoading = false;
//         state.differenceOverridingTransactions = action.payload.data || [];
//       })
//       .addCase(getAllDifferenceOverridingTransactions.rejected, (state, action) => {
//         state.differenceOverridingTransactionsLoading = false;
//         state.differenceOverridingTransactionsError = action.payload?.error;
//       })

//       // ── ✅ NAYA — getDifferenceOverridingTransactionById ──
//       .addCase(getDifferenceOverridingTransactionById.pending, (state) => {
//         state.differenceOverridingTransactionLoading = true;
//         state.differenceOverridingTransactionError = null;
//       })
//       .addCase(getDifferenceOverridingTransactionById.fulfilled, (state, action) => {
//         state.differenceOverridingTransactionLoading = false;
//         state.differenceOverridingTransaction = action.payload.data || null;
//       })
//       .addCase(getDifferenceOverridingTransactionById.rejected, (state, action) => {
//         state.differenceOverridingTransactionLoading = false;
//         state.differenceOverridingTransactionError = action.payload?.error;
//       });
//   },
// });

// export const {
//   clearErrors,
//   clearMessage,
//   clearRankData,
//   clearAchieverBatchErrors,
//   clearMonthlyBonusErrors,
//   clearMonthlyBonusBatch,
//   clearDifferenceReferralErrors,
//   clearDifferenceReferralTransaction,
//   clearDifferenceOverridingErrors,
//   clearDifferenceOverridingTransaction,
// } = rankSlice.actions;
// export default rankSlice.reducer;





import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../api/axiosInstance";

const getErrorMessage = (error, fallback = "Request failed") => {
  const data = error?.response?.data;
  if (typeof data === "string") return data;
  if (data?.message) return data.message;
  if (data?.error) return data.error;
  return error?.message || fallback;
};

// ══════════════════════════════════════════════════════════════
// getUserRank — apna khud ka rank (token se user_id nikalta hai backend)
// ══════════════════════════════════════════════════════════════
export const getUserRank = createAsyncThunk(
  "rank/getUserRank",
  async (_, thunkAPI) => {
    try {
      const res = await api.get(`/rank`);
      return res.data;
    } catch (error) {
      return thunkAPI.rejectWithValue({
        error: getErrorMessage(error, "Failed to fetch rank data"),
      });
    }
  }
);

// ══════════════════════════════════════════════════════════════
// getUserRankById — ADMIN: kisi specific user_id ka rank
// ══════════════════════════════════════════════════════════════
export const getUserRankById = createAsyncThunk(
  "rank/getUserRankById",
  async (user_id, thunkAPI) => {
    try {
      const res = await api.get(`/rank/${user_id}`);
      return res.data;
    } catch (error) {
      return thunkAPI.rejectWithValue({
        error: getErrorMessage(error, "Failed to fetch rank data"),
      });
    }
  }
);

// ══════════════════════════════════════════════════════════════
// ✅ NAYA — getAllRanks — saari ranks ki simple list (dropdown ke liye) — ADMIN ONLY
// GET /rank/all
// ══════════════════════════════════════════════════════════════
export const getAllRanks = createAsyncThunk(
  "rank/getAllRanks",
  async (_, thunkAPI) => {
    try {
      const res = await api.get(`/rank/all`);
      return res.data;
    } catch (error) {
      return thunkAPI.rejectWithValue({
        error: getErrorMessage(error, "Failed to fetch ranks list"),
      });
    }
  }
);

// ══════════════════════════════════════════════════════════════
// getReadyAchieverBatches — ADMIN: saare 'ready' state ke batches
// ══════════════════════════════════════════════════════════════
export const getReadyAchieverBatches = createAsyncThunk(
  "rank/getReadyAchieverBatches",
  async (_, thunkAPI) => {
    try {
      const res = await api.get(`/rank/achiever-batches/ready`);
      return res.data;
    } catch (error) {
      return thunkAPI.rejectWithValue({
        error: getErrorMessage(error, "Failed to fetch ready achiever batches"),
      });
    }
  }
);

// ══════════════════════════════════════════════════════════════
// approveAchieverBatch — ADMIN: ek batch approve/release karo
// ══════════════════════════════════════════════════════════════
export const approveAchieverBatch = createAsyncThunk(
  "rank/approveAchieverBatch",
  async (rankId, thunkAPI) => {
    try {
      const res = await api.post(`/rank/achiever-batches/${rankId}/approve`);
      return { ...res.data, rankId };
    } catch (error) {
      return thunkAPI.rejectWithValue({
        error: getErrorMessage(error, "Failed to approve achiever batch"),
      });
    }
  }
);

// ═════════════════════════════════════════════════════════════
// ✅ NAYA — Monthly Bonus (Self Team Turnover + GTO) — ADMIN ONLY
// Pattern: generate → getBatchWithDetails → selectBonusUsers →
//          approve (self-team-turnover / gto) → deleteBonusDetail
// ═════════════════════════════════════════════════════════════

// ── generateSelfTeamTurnoverBatch ──
export const generateSelfTeamTurnoverBatch = createAsyncThunk(
  "rank/generateSelfTeamTurnoverBatch",
  async (_, thunkAPI) => {
    try {
      const res = await api.post(`/rank/self-team-turnover/generate`);
      return res.data;
    } catch (error) {
      return thunkAPI.rejectWithValue({
        error: getErrorMessage(error, "Failed to generate Self Team Turnover batch"),
      });
    }
  }
);

// ── generateGtoBatch ──
export const generateGtoBatch = createAsyncThunk(
  "rank/generateGtoBatch",
  async (_, thunkAPI) => {
    try {
      const res = await api.post(`/rank/gto/generate`);
      return res.data;
    } catch (error) {
      return thunkAPI.rejectWithValue({
        error: getErrorMessage(error, "Failed to generate GTO batch"),
      });
    }
  }
);

// ── getBatchWithDetails — dono bonus types ke liye common ──
export const getBatchWithDetails = createAsyncThunk(
  "rank/getBatchWithDetails",
  async (batchId, thunkAPI) => {
    try {
      const res = await api.get(`/rank/monthly-bonus/${batchId}`);
      return res.data;
    } catch (error) {
      return thunkAPI.rejectWithValue({
        error: getErrorMessage(error, "Failed to fetch batch details"),
      });
    }
  }
);

// ── selectBonusUsers ── payload: { batchId, userIds }
export const selectBonusUsers = createAsyncThunk(
  "rank/selectBonusUsers",
  async ({ batchId, userIds }, thunkAPI) => {
    try {
      const res = await api.put(`/rank/monthly-bonus/${batchId}/select`, { userIds });
      return { ...res.data, batchId, userIds };
    } catch (error) {
      return thunkAPI.rejectWithValue({
        error: getErrorMessage(error, "Failed to select bonus users"),
      });
    }
  }
);

// ── approveSelfTeamTurnoverBatch ──
export const approveSelfTeamTurnoverBatch = createAsyncThunk(
  "rank/approveSelfTeamTurnoverBatch",
  async (batchId, thunkAPI) => {
    try {
      const res = await api.post(`/rank/self-team-turnover/${batchId}/approve`);
      return { ...res.data, batchId };
    } catch (error) {
      return thunkAPI.rejectWithValue({
        error: getErrorMessage(error, "Failed to approve Self Team Turnover batch"),
      });
    }
  }
);

// ── approveGtoBatch ──
export const approveGtoBatch = createAsyncThunk(
  "rank/approveGtoBatch",
  async (batchId, thunkAPI) => {
    try {
      const res = await api.post(`/rank/gto/${batchId}/approve`);
      return { ...res.data, batchId };
    } catch (error) {
      return thunkAPI.rejectWithValue({
        error: getErrorMessage(error, "Failed to approve GTO batch"),
      });
    }
  }
);

// ── deleteBonusDetail ──
export const deleteBonusDetail = createAsyncThunk(
  "rank/deleteBonusDetail",
  async (detailId, thunkAPI) => {
    try {
      const res = await api.delete(`/rank/monthly-bonus/detail/${detailId}`);
      return { ...res.data, detailId };
    } catch (error) {
      return thunkAPI.rejectWithValue({
        error: getErrorMessage(error, "Failed to delete bonus detail"),
      });
    }
  }
);

// ── ✅ getAllBatches — month-wise list (dono bonus types) ──
export const getAllBatches = createAsyncThunk(
  "rank/getAllBatches",
  async (_, thunkAPI) => {
    try {
      const res = await api.get(`/rank/monthly-bonus`);
      return res.data;
    } catch (error) {
      return thunkAPI.rejectWithValue({
        error: getErrorMessage(error, "Failed to fetch batches"),
      });
    }
  }
);

// ══════════════════════════════════════════════════════════════
// ✅ NAYA — Difference Referral Transactions
// (level > 1 wale upline members ka referral bonus data)
// ══════════════════════════════════════════════════════════════

// ── getAllDifferenceReferralTransactions ──
// Admin: sabki list ya ?user_id= se filter | User: sirf apni
export const getAllDifferenceReferralTransactions = createAsyncThunk(
  "rank/getAllDifferenceReferralTransactions",
  async (user_id, thunkAPI) => {
    try {
      const url = user_id
        ? `/rank/difference-referral-transactions?user_id=${user_id}`
        : `/rank/difference-referral-transactions`;
      const res = await api.get(url);
      return res.data;
    } catch (error) {
      return thunkAPI.rejectWithValue({
        error: getErrorMessage(error, "Failed to fetch difference referral transactions"),
      });
    }
  }
);

// ── getDifferenceReferralTransactionById ──
export const getDifferenceReferralTransactionById = createAsyncThunk(
  "rank/getDifferenceReferralTransactionById",
  async (id, thunkAPI) => {
    try {
      const res = await api.get(`/rank/difference-referral-transactions/${id}`);
      return res.data;
    } catch (error) {
      return thunkAPI.rejectWithValue({
        error: getErrorMessage(error, "Failed to fetch difference referral transaction"),
      });
    }
  }
);

// ══════════════════════════════════════════════════════════════
// ✅ NAYA — Difference Overriding Transactions
// (level > 1 wale upline members ka overriding bonus data)
// ══════════════════════════════════════════════════════════════

// ── getAllDifferenceOverridingTransactions ──
// Admin: sabki list ya ?user_id= se filter | User: sirf apni
export const getAllDifferenceOverridingTransactions = createAsyncThunk(
  "rank/getAllDifferenceOverridingTransactions",
  async (user_id, thunkAPI) => {
    try {
      const url = user_id
        ? `/rank/difference-overriding-transactions?user_id=${user_id}`
        : `/rank/difference-overriding-transactions`;
      const res = await api.get(url);
      return res.data;
    } catch (error) {
      return thunkAPI.rejectWithValue({
        error: getErrorMessage(error, "Failed to fetch difference overriding transactions"),
      });
    }
  }
);

// ── getDifferenceOverridingTransactionById ──
export const getDifferenceOverridingTransactionById = createAsyncThunk(
  "rank/getDifferenceOverridingTransactionById",
  async (id, thunkAPI) => {
    try {
      const res = await api.get(`/rank/difference-overriding-transactions/${id}`);
      return res.data;
    } catch (error) {
      return thunkAPI.rejectWithValue({
        error: getErrorMessage(error, "Failed to fetch difference overriding transaction"),
      });
    }
  }
);

const initialState = {
  rankData: null,
  loading: false,
  error: null,
  message: null,

  // ── Achiever batch state ──
  achieverBatches: [],
  achieverBatchesLoading: false,
  achieverBatchesError: null,
  approveLoading: false,
  approveError: null,

  // ── ✅ NAYA — All Ranks (dropdown list) state ──
  allRanks: [],
  allRanksLoading: false,
  allRanksError: null,

  // ── ✅ Monthly Bonus (Self Team Turnover + GTO) state ──
  monthlyBonusGenerateLoading: false,
  monthlyBonusGenerateError: null,

  monthlyBonusBatch: null,        // current batch meta (bonus_type se pata chalta hai kis type ka hai)
  monthlyBonusDetails: [],        // current batch ke detail rows
  monthlyBonusDetailsLoading: false,
  monthlyBonusDetailsError: null,

  selectBonusUsersLoading: false,
  selectBonusUsersError: null,

  monthlyBonusApproveLoading: false,
  monthlyBonusApproveError: null,

  deleteBonusDetailLoading: false,
  deleteBonusDetailError: null,

  // ── ✅ Month-wise batch list state ──
  allBatches: [],
  allBatchesLoading: false,
  allBatchesError: null,

  // ── ✅ NAYA — Difference Referral Transactions state ──
  differenceReferralTransactions: [],
  differenceReferralTransactionsLoading: false,
  differenceReferralTransactionsError: null,

  differenceReferralTransaction: null,          // single record (by id)
  differenceReferralTransactionLoading: false,
  differenceReferralTransactionError: null,

  // ── ✅ NAYA — Difference Overriding Transactions state ──
  differenceOverridingTransactions: [],
  differenceOverridingTransactionsLoading: false,
  differenceOverridingTransactionsError: null,

  differenceOverridingTransaction: null,        // single record (by id)
  differenceOverridingTransactionLoading: false,
  differenceOverridingTransactionError: null,
};

const rankSlice = createSlice({
  name: "rank",
  initialState,
  reducers: {
    clearErrors: (state) => {
      state.error = null;
    },
    clearMessage: (state) => {
      state.message = null;
    },
    clearRankData: (state) => {
      state.rankData = null;
    },
    clearAchieverBatchErrors: (state) => {
      state.achieverBatchesError = null;
      state.approveError = null;
    },
    // ✅ NAYA
    clearAllRanksError: (state) => {
      state.allRanksError = null;
    },
    // ✅ NAYA
    clearMonthlyBonusErrors: (state) => {
      state.monthlyBonusGenerateError = null;
      state.monthlyBonusDetailsError = null;
      state.selectBonusUsersError = null;
      state.monthlyBonusApproveError = null;
      state.deleteBonusDetailError = null;
    },
    clearMonthlyBonusBatch: (state) => {
      state.monthlyBonusBatch = null;
      state.monthlyBonusDetails = [];
    },
    // ✅ NAYA — Difference Referral/Overriding error + record clearers
    clearDifferenceReferralErrors: (state) => {
      state.differenceReferralTransactionsError = null;
      state.differenceReferralTransactionError = null;
    },
    clearDifferenceReferralTransaction: (state) => {
      state.differenceReferralTransaction = null;
    },
    clearDifferenceOverridingErrors: (state) => {
      state.differenceOverridingTransactionsError = null;
      state.differenceOverridingTransactionError = null;
    },
    clearDifferenceOverridingTransaction: (state) => {
      state.differenceOverridingTransaction = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // ── getUserRank ──
      .addCase(getUserRank.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getUserRank.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
        state.rankData = action.payload?.data || action.payload;
      })
      .addCase(getUserRank.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.error;
      })

      // ── getUserRankById ──
      .addCase(getUserRankById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getUserRankById.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
        state.rankData = action.payload.data;
      })
      .addCase(getUserRankById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.error;
      })

      // ── ✅ NAYA — getAllRanks ──
      .addCase(getAllRanks.pending, (state) => {
        state.allRanksLoading = true;
        state.allRanksError = null;
      })
      .addCase(getAllRanks.fulfilled, (state, action) => {
        state.allRanksLoading = false;
        state.allRanks = action.payload.ranks || [];
      })
      .addCase(getAllRanks.rejected, (state, action) => {
        state.allRanksLoading = false;
        state.allRanksError = action.payload?.error;
      })

      // ── getReadyAchieverBatches ──
      .addCase(getReadyAchieverBatches.pending, (state) => {
        state.achieverBatchesLoading = true;
        state.achieverBatchesError = null;
      })
      .addCase(getReadyAchieverBatches.fulfilled, (state, action) => {
        state.achieverBatchesLoading = false;
        state.achieverBatches = action.payload.batches || [];
      })
      .addCase(getReadyAchieverBatches.rejected, (state, action) => {
        state.achieverBatchesLoading = false;
        state.achieverBatchesError = action.payload?.error;
      })

      // ── approveAchieverBatch ──
      .addCase(approveAchieverBatch.pending, (state) => {
        state.approveLoading = true;
        state.approveError = null;
      })
      .addCase(approveAchieverBatch.fulfilled, (state, action) => {
        state.approveLoading = false;
        state.message = action.payload.message;
        // approved batch ko list se hata do
        state.achieverBatches = state.achieverBatches.filter(
          (b) => b.rankId !== action.payload.rankId
        );
      })
      .addCase(approveAchieverBatch.rejected, (state, action) => {
        state.approveLoading = false;
        state.approveError = action.payload?.error;
      })

      // ── ✅ generateSelfTeamTurnoverBatch ──
      .addCase(generateSelfTeamTurnoverBatch.pending, (state) => {
        state.monthlyBonusGenerateLoading = true;
        state.monthlyBonusGenerateError = null;
      })
      .addCase(generateSelfTeamTurnoverBatch.fulfilled, (state, action) => {
        state.monthlyBonusGenerateLoading = false;
        state.message = action.payload.message;
      })
      .addCase(generateSelfTeamTurnoverBatch.rejected, (state, action) => {
        state.monthlyBonusGenerateLoading = false;
        state.monthlyBonusGenerateError = action.payload?.error;
      })

      // ── ✅ generateGtoBatch ──
      .addCase(generateGtoBatch.pending, (state) => {
        state.monthlyBonusGenerateLoading = true;
        state.monthlyBonusGenerateError = null;
      })
      .addCase(generateGtoBatch.fulfilled, (state, action) => {
        state.monthlyBonusGenerateLoading = false;
        state.message = action.payload.message;
      })
      .addCase(generateGtoBatch.rejected, (state, action) => {
        state.monthlyBonusGenerateLoading = false;
        state.monthlyBonusGenerateError = action.payload?.error;
      })

      // ── ✅ getBatchWithDetails ──
      .addCase(getBatchWithDetails.pending, (state) => {
        state.monthlyBonusDetailsLoading = true;
        state.monthlyBonusDetailsError = null;
      })
      .addCase(getBatchWithDetails.fulfilled, (state, action) => {
        state.monthlyBonusDetailsLoading = false;
        state.monthlyBonusBatch = action.payload.batch;
        state.monthlyBonusDetails = action.payload.details || [];
      })
      .addCase(getBatchWithDetails.rejected, (state, action) => {
        state.monthlyBonusDetailsLoading = false;
        state.monthlyBonusDetailsError = action.payload?.error;
      })

      // ── ✅ selectBonusUsers ──
      .addCase(selectBonusUsers.pending, (state) => {
        state.selectBonusUsersLoading = true;
        state.selectBonusUsersError = null;
      })
      .addCase(selectBonusUsers.fulfilled, (state, action) => {
        state.selectBonusUsersLoading = false;
        state.message = action.payload.message;
        // local details me selected flag update kar do (agar row me user_id hai)
        const { userIds } = action.payload;
        state.monthlyBonusDetails = state.monthlyBonusDetails.map((d) => ({
          ...d,
          selected: userIds.includes(d.user_id),
        }));
      })
      .addCase(selectBonusUsers.rejected, (state, action) => {
        state.selectBonusUsersLoading = false;
        state.selectBonusUsersError = action.payload?.error;
      })

      // ── ✅ approveSelfTeamTurnoverBatch ──
      .addCase(approveSelfTeamTurnoverBatch.pending, (state) => {
        state.monthlyBonusApproveLoading = true;
        state.monthlyBonusApproveError = null;
      })
      .addCase(approveSelfTeamTurnoverBatch.fulfilled, (state, action) => {
        state.monthlyBonusApproveLoading = false;
        state.message = action.payload.message;
        if (state.monthlyBonusBatch?.id === action.payload.batchId) {
          state.monthlyBonusBatch = null;
          state.monthlyBonusDetails = [];
        }
      })
      .addCase(approveSelfTeamTurnoverBatch.rejected, (state, action) => {
        state.monthlyBonusApproveLoading = false;
        state.monthlyBonusApproveError = action.payload?.error;
      })

      // ── ✅ approveGtoBatch ──
      .addCase(approveGtoBatch.pending, (state) => {
        state.monthlyBonusApproveLoading = true;
        state.monthlyBonusApproveError = null;
      })
      .addCase(approveGtoBatch.fulfilled, (state, action) => {
        state.monthlyBonusApproveLoading = false;
        state.message = action.payload.message;
        if (state.monthlyBonusBatch?.id === action.payload.batchId) {
          state.monthlyBonusBatch = null;
          state.monthlyBonusDetails = [];
        }
      })
      .addCase(approveGtoBatch.rejected, (state, action) => {
        state.monthlyBonusApproveLoading = false;
        state.monthlyBonusApproveError = action.payload?.error;
      })

      // ── ✅ deleteBonusDetail ──
      .addCase(deleteBonusDetail.pending, (state) => {
        state.deleteBonusDetailLoading = true;
        state.deleteBonusDetailError = null;
      })
      .addCase(deleteBonusDetail.fulfilled, (state, action) => {
        state.deleteBonusDetailLoading = false;
        state.message = action.payload.message;
        // deleted row ko local details se hata do
        state.monthlyBonusDetails = state.monthlyBonusDetails.filter(
          (d) => d.id !== action.payload.detailId
        );
      })
      .addCase(deleteBonusDetail.rejected, (state, action) => {
        state.deleteBonusDetailLoading = false;
        state.deleteBonusDetailError = action.payload?.error;
      })

      // ── ✅ getAllBatches (month-wise list) ──
      .addCase(getAllBatches.pending, (state) => {
        state.allBatchesLoading = true;
        state.allBatchesError = null;
      })
      .addCase(getAllBatches.fulfilled, (state, action) => {
        state.allBatchesLoading = false;
        state.allBatches = action.payload.batches || [];
      })
      .addCase(getAllBatches.rejected, (state, action) => {
        state.allBatchesLoading = false;
        state.allBatchesError = action.payload?.error;
      })

      // ── ✅ NAYA — getAllDifferenceReferralTransactions ──
      .addCase(getAllDifferenceReferralTransactions.pending, (state) => {
        state.differenceReferralTransactionsLoading = true;
        state.differenceReferralTransactionsError = null;
      })
      .addCase(getAllDifferenceReferralTransactions.fulfilled, (state, action) => {
        state.differenceReferralTransactionsLoading = false;
        state.differenceReferralTransactions = action.payload.data || [];
      })
      .addCase(getAllDifferenceReferralTransactions.rejected, (state, action) => {
        state.differenceReferralTransactionsLoading = false;
        state.differenceReferralTransactionsError = action.payload?.error;
      })

      // ── ✅ NAYA — getDifferenceReferralTransactionById ──
      .addCase(getDifferenceReferralTransactionById.pending, (state) => {
        state.differenceReferralTransactionLoading = true;
        state.differenceReferralTransactionError = null;
      })
      .addCase(getDifferenceReferralTransactionById.fulfilled, (state, action) => {
        state.differenceReferralTransactionLoading = false;
        state.differenceReferralTransaction = action.payload.data || null;
      })
      .addCase(getDifferenceReferralTransactionById.rejected, (state, action) => {
        state.differenceReferralTransactionLoading = false;
        state.differenceReferralTransactionError = action.payload?.error;
      })

      // ── ✅ NAYA — getAllDifferenceOverridingTransactions ──
      .addCase(getAllDifferenceOverridingTransactions.pending, (state) => {
        state.differenceOverridingTransactionsLoading = true;
        state.differenceOverridingTransactionsError = null;
      })
      .addCase(getAllDifferenceOverridingTransactions.fulfilled, (state, action) => {
        state.differenceOverridingTransactionsLoading = false;
        state.differenceOverridingTransactions = action.payload.data || [];
      })
      .addCase(getAllDifferenceOverridingTransactions.rejected, (state, action) => {
        state.differenceOverridingTransactionsLoading = false;
        state.differenceOverridingTransactionsError = action.payload?.error;
      })

      // ── ✅ NAYA — getDifferenceOverridingTransactionById ──
      .addCase(getDifferenceOverridingTransactionById.pending, (state) => {
        state.differenceOverridingTransactionLoading = true;
        state.differenceOverridingTransactionError = null;
      })
      .addCase(getDifferenceOverridingTransactionById.fulfilled, (state, action) => {
        state.differenceOverridingTransactionLoading = false;
        state.differenceOverridingTransaction = action.payload.data || null;
      })
      .addCase(getDifferenceOverridingTransactionById.rejected, (state, action) => {
        state.differenceOverridingTransactionLoading = false;
        state.differenceOverridingTransactionError = action.payload?.error;
      });
  },
});

export const {
  clearErrors,
  clearMessage,
  clearRankData,
  clearAchieverBatchErrors,
  clearAllRanksError,
  clearMonthlyBonusErrors,
  clearMonthlyBonusBatch,
  clearDifferenceReferralErrors,
  clearDifferenceReferralTransaction,
  clearDifferenceOverridingErrors,
  clearDifferenceOverridingTransaction,
} = rankSlice.actions;
export default rankSlice.reducer;
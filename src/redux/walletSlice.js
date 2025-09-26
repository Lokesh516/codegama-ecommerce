import { createSlice } from "@reduxjs/toolkit";

const walletSlice = createSlice({
  name: "wallet",
  initialState: { balance: 1000, transactions: [] },
  reducers: {
    addMoney: (state, action) => {
      state.balance += action.payload;
      state.transactions.push({ type: "credit", amount: action.payload });
    },
    deductMoney: (state, action) => {
      state.balance -= action.payload;
      state.transactions.push({ type: "debit", amount: action.payload });
    },
  },
});

export const { addMoney, deductMoney } = walletSlice.actions;
export default walletSlice.reducer;

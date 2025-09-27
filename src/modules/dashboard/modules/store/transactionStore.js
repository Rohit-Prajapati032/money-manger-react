// src/modules/dashboard/modules/store/transactionStore.js
import { create } from "zustand";

const useTransactionStore = create((set, get) => ({
  transactions: JSON.parse(localStorage.getItem("transactions")) || [],

  addTransaction: (type, amount, category, date, note, method) => {
    const transactions = get().transactions;
    const newTransaction = {
      id: Date.now(),
      type,
      amount: parseFloat(amount),
      category,
      date,
      note,
      method,
    };
    const updatedTransaction = [newTransaction, ...transactions];
    // console.log(updatedTransaction);
    set({ transactions: updatedTransaction });
    localStorage.setItem("transactions", JSON.stringify(updatedTransaction));
  },

}));

// 👇 Default export
export default useTransactionStore;

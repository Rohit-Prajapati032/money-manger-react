import { useState } from "react";
import useTransactionStore from "../store/transactionStore.js";

const TransactionForm = () => {
  const [type, setType] = useState("Income");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);
  const [note, setNote] = useState("");
  const [method, setMethod] = useState("Cash");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(""); // ✅ Success message state

  const addTransaction = useTransactionStore((state) => state.addTransaction);

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validation
    if (!amount || isNaN(amount) || amount <= 0 || !category || !type || !method) {
      setError("⚠️ Please fill all mandatory fields correctly");
      setSuccess("");
      return;
    }

    // Add transaction
    addTransaction(type, parseFloat(amount), category, date, note, method);

    setError("");
    setSuccess("✅ Transaction added successfully!");

    // Reset form
    setAmount("");
    setCategory("");
    setDate(new Date().toISOString().split("T")[0]);
    setMethod("Cash");
    setType("Income");
    setNote("");

    // Success message auto-hide
    setTimeout(() => {
      setSuccess("");
    }, 3000);
  };

  return (
    <div className="card p-4 mb-4 shadow-sm" style={{ maxWidth: "100vw" }}>
      <h4 className="mb-3">Add Transaction</h4>

      {error && <div className="alert alert-danger">{error}</div>}
      {success && <div className="alert alert-success">{success}</div>}

      <form onSubmit={handleSubmit}>
        {/* Transaction Type + Amount */}
        <div className="row mb-3">
          <div className="col-md-6">
            <label className="form-label">Transaction Type*</label>
            <select
              className="form-select"
              value={type}
              onChange={(e) => setType(e.target.value)}
            >
              <option value="Income">Income</option>
              <option value="Expense">Expense</option>
            </select>
          </div>
          <div className="col-md-6">
            <label className="form-label">Amount*</label>
            <input
              type="number"
              className="form-control"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="Enter amount"
            />
          </div>
        </div>

        {/* Category + Date */}
        <div className="row mb-3">
          <div className="col-md-6">
            <label className="form-label">Category*</label>
            <select
              className="form-select"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option value="">Select Category</option>
              <option value="Salary">Salary</option>
              <option value="Rent">Rent</option>
              <option value="Groceries">Groceries</option>
              <option value="Food">Food</option>
              <option value="Transport">Transport</option>
              <option value="Bills">Bills</option>
              <option value="Entertainment">Entertainment</option>
              <option value="Other">Other</option>
            </select>
          </div>
          <div className="col-md-6">
            <label className="form-label">Date*</label>
            <input
              type="date"
              className="form-control"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
          </div>
        </div>

        {/* Payment Method + Note */}
        <div className="row mb-3">
          <div className="col-md-6">
            <label className="form-label">Payment Method</label>
            <select
              className="form-select"
              value={method}
              onChange={(e) => setMethod(e.target.value)}
            >
              <option value="Cash">Cash</option>
              <option value="UPI">UPI</option>
              <option value="Card">Card</option>
              <option value="Bank Transfer">Bank Transfer</option>
            </select>
          </div>
          <div className="col-md-6">
            <label className="form-label">Note</label>
            <input
              type="text"
              className="form-control"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Optional note"
            />
          </div>
        </div>

        <button type="submit" className="btn btn-success w-100">
          Add Transaction
        </button>
      </form>
    </div>
  );
};

export default TransactionForm;

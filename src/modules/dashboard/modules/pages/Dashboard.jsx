import DashboardNavbar from "../../shared/DashboardNavbar";
import { Outlet } from "react-router-dom";
import Sidebar from "../../shared/Sidebar";
import useTransactionStore from "../store/transactionStore";
import useAuthStore from "../../../shared/store/userAuthStore";
import { useState } from "react";

const Dashboard = () => {
  const transactions = useTransactionStore((state) => state.transactions);
  const user = useAuthStore((state) => state.user);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // calculate totals
  const totalIncome = transactions
    .filter((tx) => tx.type === "Income")
    .reduce((sum, tx) => sum + tx.amount, 0);

  const totalExpense = transactions
    .filter((tx) => tx.type === "Expense")
    .reduce((sum, tx) => sum + tx.amount, 0);

  const balance = totalIncome - totalExpense;

  return (
    <div className="dashboard-container">
      {/* Navbar with toggle button for sidebar */}
      <DashboardNavbar onMenuClick={() => setSidebarOpen(!sidebarOpen)} />

      <div className="d-flex">
        {/* Sidebar (hidden on mobile, toggleable) */}
        <div
          className={`sidebar bg-white shadow ${
            sidebarOpen ? "d-block" : "d-none d-md-block"
          }`}
          style={{ width: "250px", minHeight: "100vh" }}
        >
          <Sidebar />
        </div>

        {/* Main Content */}
        <div className="flex-grow-1 p-3 p-md-4 bg-light vh-100 overflow-auto">
          <h2 className="mb-4 text-center text-md-start">
            Welcome {user?.name || "Guest"} 🚀
          </h2>

          {/* Summary Cards */}
          <div className="row g-3 mb-4">
            <div className="col-12 col-md-4">
              <div className="card text-white bg-success h-100 shadow-sm">
                <div className="card-body text-center text-md-start">
                  <h5 className="card-title">Total Income</h5>
                  <p className="card-text fs-4">₹{totalIncome}</p>
                </div>
              </div>
            </div>

            <div className="col-12 col-md-4">
              <div className="card text-white bg-danger h-100 shadow-sm">
                <div className="card-body text-center text-md-start">
                  <h5 className="card-title">Total Expenses</h5>
                  <p className="card-text fs-4">₹{totalExpense}</p>
                </div>
              </div>
            </div>

            <div className="col-12 col-md-4">
              <div className="card text-white bg-primary h-100 shadow-sm">
                <div className="card-body text-center text-md-start">
                  <h5 className="card-title">Balance</h5>
                  <p className="card-text fs-4">₹{balance}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Nested pages like Transactions/Settings */}
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

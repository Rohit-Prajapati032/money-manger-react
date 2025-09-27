import { Route, Routes } from "react-router-dom";
import Home from "./modules/landing/pages/Home";
import About from "./modules/landing/components/About";
import Servicee from "./modules/landing/components/Services";
import Contact from "./modules/landing/components/Contsct";
import Login from "./modules/landing/components/Login";
import Register from "./modules/landing/components/Register";
import Footer from "./modules/landing/shared/fotter";

import Navbar from "./modules/landing/shared/Navbar";
import Dashboard from "./modules/dashboard/modules/pages/Dashboard";
import DashboardNavbar from "./modules/dashboard/shared/DashboardNavbar";
import Transactions from "./modules/dashboard/modules/pages/Transactions";
import Settings from "./modules/dashboard/modules/pages/Settings";
import ProtectedRoute from "./modules/dashboard/shared/ProtectedRoute";
import TransactionForm from "./modules/dashboard/modules/components/TransactionForm";

const App = () => {
  return (
    <>
      <Routes>
        <Route
          path="/*"
          element={
            <>
              <Navbar />
              <Home />
              <Footer />
            </>
          }
        />
        <Route
          path="/about"
          element={
            <>
              <Navbar />
              <About />
              <Footer />
            </>
          }
        />
        <Route
          path="/services"
          element={
            <>
              <Navbar />
              <Servicee />
              <Footer />
            </>
          }
        />
        <Route
          path="/contact"
          element={
            <>
              <Navbar />
              <Contact />
              <Footer />
            </>
          }
        />
        <Route
          path="/login"
          element={
            <>
              <Navbar />
              <Login />
              <Footer />
            </>
          }
        />
        <Route
          path="/register"
          element={
            <>
              <Navbar />
              <Register />
              <Footer />
            </>
          }
        />

        {/* Protected Dashboard Route */}
        {/* <Route
          path="/dashboard/*"
          element={<><DashboardNavbar/><Dashboard />  <Footer /></>}/> 
          <Route path="transactions" element={<Transactions />} />
          <Route path="settings" element={<Settings />} /> */}

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        >
          <Route index element={<TransactionForm/>} />
          <Route path="transactions" element={<Transactions />} />
          <Route path="settings" element={<Settings />} />
          
        </Route>
      </Routes>
    </>
  );
};

export default App;

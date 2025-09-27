import { Link, useLocation, useNavigate } from "react-router-dom";
import useAuthStore from "../../shared/store/userAuthStore"; // ensure correct path

const DashboardNavbar = () => {
  const logout = useAuthStore(state => state.logout); // Zustand logout
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout(); // call logout function
    navigate("/"); // redirect to landing page
  };

  const navItems = [
    { name: "Home", path: "/dashboard" },
    { name: "Transactions", path: "/dashboard/transactions" },
    { name: "Settings", path: "/dashboard/settings" },
  ];

  return (
    <nav
      className="navbar navbar-expand-lg navbar-dark shadow-sm sticky-top"
      style={{ backgroundColor: "#006400", minHeight: "70px" }} // dark green + taller
    >
      <div className="container-fluid">
        <Link
          className="navbar-brand text-light fw-bold"
          to="/dashboard"
          style={{ fontSize: "1.8rem" }}
        >
          Money Manager
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#dashboardNavbar"
          aria-controls="dashboardNavbar"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="dashboardNavbar">
          <ul className="navbar-nav ms-auto mb-2 mb-lg-0 align-items-center">
            {navItems.map((item) => (
              <li className="nav-item" key={item.name}>
                <Link
                  to={item.path}
                  className={`nav-link ${
                    location.pathname === item.path ? "active fw-bold" : ""
                  }`}
                  style={{ fontSize: "1.1rem" }}
                >
                  {item.name}
                </Link>
              </li>
            ))}
            <li className="nav-item ms-3">
              <button
                onClick={handleLogout}
                className="btn btn-danger fw-bold"
                style={{ fontSize: "1rem", padding: "6px 14px" }}
              >
                Logout
              </button>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default DashboardNavbar;

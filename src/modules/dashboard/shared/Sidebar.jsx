import { Link, useLocation } from "react-router-dom";

const Sidebar = () => {
  const location = useLocation();
  const navItems = [
    { name: "Home", path: "/dashboard" },
    { name: "Transactions", path: "/dashboard/transactions" },
    { name: "Settings", path: "/dashboard/settings" },
  ];

  return (
    <div className="bg-dark text-white vh-100 p-3" style={{ width: "220px" }}>
      <h5 className="text-success fw-bold mb-4">Dashboard Menu</h5>
      <ul className="nav flex-column">
        {navItems.map((item) => (
          <li className="nav-item mb-2" key={item.name}>
            <Link
              to={item.path}
              className={`nav-link text-white ${
                location.pathname === item.path ? "active fw-bold bg-secondary rounded" : ""
              }`}
            >
              {item.name}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Sidebar;

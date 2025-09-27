import { use, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import useAuthStore from "../../shared/store/userAuthStore";

const Register = () => {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");

  const handleRegister = (e) => {
    e.preventDefault();

    if (!name || !email || !password || !confirm) {
      setError("Please fill all fields");
      return;
    }

    if (password !== confirm) {
      setError("Passwords do not match");
      return;
    }

   useAuthStore.getState().register(name, email, password);
   console.log(useAuthStore.getState().user);
    alert("Registration successful!");
    navigate("/login"); // after register, redirect to login
  };

  return (
    <div
      className="d-flex justify-content-center align-items-center"
      style={{
        minHeight: "70vh",
        backgroundColor: "#f8f9fa",
        paddingTop: "80px", // Navbar ke liye space
      }}
    >
      <div
        className="card shadow-lg p-4"
        style={{
          maxWidth: "450px",
          width: "100%",
          borderRadius: "15px",
        }}
      >
        <div className="text-center mb-4">
          <h2 className="fw-bold" style={{ color: "#28a745" }}>
            Create Account
          </h2>
          <p className="text-muted">Fill in the details to register</p>
        </div>

        {error && <div className="alert alert-danger">{error}</div>}

        <form onSubmit={handleRegister}>
          <div className="mb-3">
            <label className="form-label fw-semibold">Full Name</label>
            <input
              type="text"
              className="form-control form-control-lg"
              placeholder="Enter your full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div className="mb-3">
            <label className="form-label fw-semibold">Email address</label>
            <input
              type="email"
              className="form-control form-control-lg"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="mb-3">
            <label className="form-label fw-semibold">Password</label>
            <input
              type="password"
              className="form-control form-control-lg"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <div className="mb-3">
            <label className="form-label fw-semibold">Confirm Password</label>
            <input
              type="password"
              className="form-control form-control-lg"
              placeholder="Confirm password"
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
            />
          </div>

          <button
            type="submit"
            className="btn btn-success w-100 btn-lg fw-bold"
            style={{ letterSpacing: "1px" }}
          >
            Register
          </button>
        </form>

        <div className="mt-3 text-center">
          <p className="mb-0 text-muted">
            Already have an account?{" "}
            <Link to="/login" className="text-success fw-semibold">
              Login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;

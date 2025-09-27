import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import useAuthStore from "../../shared/store/userAuthStore";

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

   const handleSubmit= (e) => {
    e.preventDefault();
    const success = useAuthStore.getState().login(email, password);
    // console.log(email,password);
    if (success) {
      navigate("/dashboard");
    } else {
      setError("Invalid email or password");
    }
  };

  return (
    <div
      className="d-flex justify-content-center align-items-center"
      style={{ minHeight: "100vh", backgroundColor: "#f8f9fa" }}
    >
      <div className="card shadow-lg p-4" style={{ maxWidth: "400px", width: "100%", borderRadius: "15px" }}>
        <div className="text-center mb-4">
          <h2 className="fw-bold" style={{ color: "#ff6666" }}>Money Manager</h2>
          <p className="text-muted">Login to your account</p>
        </div>

        {error && <div className="alert alert-danger">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label htmlFor="email" className="form-label fw-semibold">Email address</label>
            <input
              type="email"
              className="form-control form-control-lg"
              id="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="mb-3">
            <label htmlFor="password" className="form-label fw-semibold">Password</label>
            <input
              type="password"
              className="form-control form-control-lg"
              id="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button
            type="submit"
            className="btn btn-danger w-100 btn-lg fw-bold"
            style={{ letterSpacing: "1px" }}
          >
            Login
          </button>
        </form>

        <div className="mt-3 text-center">
          <p className="mb-0 text-muted">
            Don’t have an account?{" "}
            <Link to="/register" className="text-danger fw-semibold">
              Register
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;

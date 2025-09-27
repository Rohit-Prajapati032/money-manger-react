import { useState } from "react";

const Settings = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSave = (e) => {
    e.preventDefault();
    alert("✅ Settings saved!");
  };

  return (
    <div className="container my-4">
      <h3 className="mb-3 text-center">Settings</h3>
      
      <form
        onSubmit={handleSave}
        className="mx-auto p-4 shadow-sm rounded bg-white"
        style={{ maxWidth: "600px" }} // ✅ center + responsive width
      >
        {/* Full Name */}
        <div className="mb-3">
          <label className="form-label fw-semibold">Full Name</label>
          <input
            type="text"
            className="form-control"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter your full name"
          />
        </div>

        {/* Email */}
        <div className="mb-3">
          <label className="form-label fw-semibold">Email Address</label>
          <input
            type="email"
            className="form-control"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
          />
        </div>

        {/* Password */}
        <div className="mb-3">
          <label className="form-label fw-semibold">Password</label>
          <input
            type="password"
            className="form-control"
            value={password}
            onChange={(e) => setPassword(e.target.value)} // ✅ fixed bug (pehle email update ho raha tha)
            placeholder="Enter new password"
          />
        </div>

        {/* Save Button */}
        <div className="d-grid">
          <button type="submit" className="btn btn-success btn-lg">
            Save Changes
          </button>
        </div>
      </form>
    </div>
  );
};

export default Settings;

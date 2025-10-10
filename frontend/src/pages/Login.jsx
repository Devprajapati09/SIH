import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
// (For demo we won't call backend — only navigation)
export default function Login() {
  const navigate = useNavigate();
  const [role, setRole] = useState("employee");

  const handleSubmit = (e) => {
    e.preventDefault();
    // replace with real auth call later
    if (role === "employee") navigate("/employee");
    else navigate("/committee");
  };

  return (
    <div className="form-card">
      <h2>Login</h2>
      <form onSubmit={handleSubmit}>
        <label>Email</label>
        <input type="email" required />
        <label>Password</label>
        <input type="password" required />
        <label>Login as</label>
        <select value={role} onChange={(e) => setRole(e.target.value)}>
          <option value="employee">Employee</option>
          <option value="committee">Committee</option>
        </select>
        <button className="btn" type="submit">Login</button>
      </form>
      <p style={{marginTop:10}}>
        New employee? <Link to="/signup">Sign up here</Link>
      </p>
    </div>
  );
}

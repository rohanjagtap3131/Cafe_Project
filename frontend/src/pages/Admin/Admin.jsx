import React, { useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./Admin.css";

const AdminLogin = ({ setShowAdminLogin }) => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    if (username === "Tanmay7575" && password === "Tanmay@7575") {
      toast.success("Login successfully");
      setTimeout(() => {
        window.open("https://thegoldenbean-admin.onrender.com", "_self");
      }, 2000);
    } else {
      toast.error("Please enter valid info");
    }
  };
  
 

  return (
    <div className="admin-login-overlay">
      <ToastContainer position="top-right" autoClose={3000} />
      <div className="admin-login-container">
        <h2 className="admin-login-title">Admin Login</h2>
        <input
          type="text"
          placeholder="Username"
          className="admin-login-input"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <input
          type="password"
          placeholder="Password"
          className="admin-login-input"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button onClick={handleLogin} className="admin-login-button">Login</button>
      </div>
    </div>
  );
};

export default AdminLogin;

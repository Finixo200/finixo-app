import React, { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { loginUser, getUser } from "../auth";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Check if already logged in
  useEffect(() => {
    const checkUser = async () => {
      try {
        await getUser();
        navigate("/dashboard");
      } catch (err) {}
    };

    checkUser();
  }, [navigate]);

  // Handle Login
  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      await loginUser(email, password);
      alert("Login Successful!");
      navigate("/home");
    } catch (err) {
      alert("Login Failed!");
      console.log(err);
    }
  };

  return (
    <div style={container}>
      <h2>Login</h2>

      <form onSubmit={handleLogin} style={form}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button type="submit">Login</button>
      </form>

      <p>
        New user? <Link to="/register">Register</Link>
      </p>
    </div>
  );
}

export default Login;

// Simple CSS
const container = {
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  marginTop: "80px",
};

const form = {
  display: "flex",
  flexDirection: "column",
  width: "250px",
  gap: "10px",
};

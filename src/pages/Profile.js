import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Profile() {

  const navigate = useNavigate();

  const [tab, setTab] = useState("info");

  const [user, setUser] = useState({
    name: "",
    email: "",
    password: "",
    wallet: ""
  });

  const handleChange = (e) => {
    setUser({
      ...user,
      [e.target.name]: e.target.value
    });
  };

  const saveInfo = () => {
    alert("Profile Updated ✅");
  };

  const saveWallet = () => {
    alert("Nano Wallet Saved ✅");
  };

  return (
    <div style={container}>

      <h2>👤 My Account</h2>

      {/* Tabs */}
      <div style={tabs}>

        <button onClick={()=>setTab("info")}>Personal Info</button>
        <button onClick={()=>setTab("wallet")}>Nano Wallet</button>
        <button onClick={()=>setTab("app")}>Download App</button>

      </div>

      {/* Personal Info */}
      {tab === "info" && (
        <div style={card}>

          <h3>Update Profile</h3>

          <input
            name="name"
            placeholder="Name"
            onChange={handleChange}
          />

          <input
            name="email"
            placeholder="Email"
            onChange={handleChange}
          />

          <input
            name="password"
            type="password"
            placeholder="New Password"
            onChange={handleChange}
          />

          <button onClick={saveInfo}>Save</button>

        </div>
      )}

      {/* Wallet */}
      {tab === "wallet" && (
        <div style={card}>

          <h3>Nano Wallet Address</h3>

          <input
            name="wallet"
            placeholder="nano_..."
            onChange={handleChange}
          />

          <button onClick={saveWallet}>Save Wallet</button>

        </div>
      )}

      {/* App Download */}
      {tab === "app" && (
        <div style={card}>

          <h3>Download App</h3>

          <a
            href="/app.apk"
            download
          >
            <button>Download APK</button>
          </a>

        </div>
      )}

      {/* Logout */}
      <button
        style={logout}
        onClick={()=>navigate("/")}>
        Logout
      </button>

    </div>
  );
}

/* Styles */

const container = {
  width: "350px",
  margin: "60px auto",
  textAlign: "center"
};

const tabs = {
  display: "flex",
  justifyContent: "space-around",
  marginBottom: "20px"
};

const card = {
  display: "flex",
  flexDirection: "column",
  gap: "10px",
  padding: "20px",
  border: "1px solid gray",
  borderRadius: "5px"
};

const logout = {
  marginTop: "30px",
  background: "red",
  color: "white",
  padding: "10px",
  border: "none",
  cursor: "pointer"
};

export default Profile;

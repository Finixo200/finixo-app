import React from "react";
import { useNavigate } from "react-router-dom";
import BottomNav from "../components/BottomNav";
import { logoutUser } from "../auth";

export default function Dashboard() {
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logoutUser();
    navigate("/login");
  };

  return (
    <div style={styles.page}>
      {/* Top Card */}
      <div style={styles.top}>
        <h3>User ID: 70601***</h3>

        <div style={styles.row}>
          <div>
            <p>Balance (NANO)</p>
            <h4>12.45</h4>
          </div>

          <div>
            <p>Level</p>
            <h4>VIP 2</h4>
          </div>
        </div>
      </div>

      {/* Menu List */}
      <div style={styles.menu}>

        <MenuItem text="Personal Information" onClick={()=>navigate("/profile")} />
        <MenuItem text="Wallet Address" onClick={()=>navigate("/wallet")} />
        <MenuItem text="Task Records" />
        <MenuItem text="Daily Statement" />
        <MenuItem text="Team Reports" />

        <div style={styles.logout} onClick={handleLogout}>
          Logout
        </div>

      </div>

      <BottomNav />
    </div>
  );
}

/* Menu Component */
function MenuItem({ text, onClick }) {
  return (
    <div style={styles.item} onClick={onClick}>
      {text}
      <span>›</span>
    </div>
  );
}

/* Styles */

const styles = {
  page: {
    paddingBottom: "70px",
    background: "#f5f5f5",
    minHeight: "100vh",
  },

  top: {
    background: "#111",
    color: "#fff",
    padding: "20px",
  },

  row: {
    display: "flex",
    justifyContent: "space-between",
    marginTop: "10px",
  },

  menu: {
    background: "#fff",
    marginTop: "10px",
  },

  item: {
    display: "flex",
    justifyContent: "space-between",
    padding: "15px",
    borderBottom: "1px solid #eee",
    cursor: "pointer",
    fontWeight: "500",
  },

  logout: {
    padding: "15px",
    textAlign: "center",
    color: "red",
    fontWeight: "600",
    cursor: "pointer",
  },
};

import React from "react";
import BottomNav from "../components/BottomNav";

export default function Home() {
  return (
    <div style={styles.page}>

      <h2>🏠 Home</h2>

      <div style={styles.box}>
        We Provide Full Range of Services
      </div>

      <div style={styles.grid}>

        <div style={styles.card}>Withdraw</div>
        <div style={styles.card}>Recharge</div>
        <div style={styles.card}>Invite Rewards</div>
        <div style={styles.card}>News Center</div>
        <div style={styles.card}>Company Profile</div>
        <div style={styles.card}>Tutorial</div>

      </div>

      <BottomNav />

    </div>
  );
}

const styles = {
  page: {
    padding: "20px",
    paddingBottom: "80px",
  },

  box: {
    background: "#1976d2",
    color: "#fff",
    padding: "15px",
    borderRadius: "8px",
    marginBottom: "15px",
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "10px",
  },

  card: {
    padding: "15px",
    border: "1px solid #ddd",
    borderRadius: "6px",
    textAlign: "center",
  },
};

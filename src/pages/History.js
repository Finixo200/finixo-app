import React, { useState } from "react";
import BottomNav from "../components/BottomNav";

export default function History() {

  // Demo profit data (abhi fake, baad me backend se ayega)
  const [profits] = useState([
    {
      id: 1,
      title: "Daily VIP Bonus",
      amount: "+0.35 NANO",
      date: "Today"
    },
    {
      id: 2,
      title: "Referral Reward",
      amount: "+0.12 NANO",
      date: "Yesterday"
    },
    {
      id: 3,
      title: "Task Completion",
      amount: "+0.20 NANO",
      date: "2 Days Ago"
    }
  ]);

  return (
    <div style={styles.page}>

      <h2 style={styles.title}>💰 Profit History</h2>

      {profits.length === 0 ? (
        <p>No income yet</p>
      ) : (
        profits.map((item) => (
          <div key={item.id} style={styles.card}>

            <div>
              <h4>{item.title}</h4>
              <p style={styles.date}>{item.date}</p>
            </div>

            <div style={styles.amount}>
              {item.amount}
            </div>

          </div>
        ))
      )}

      <BottomNav />
    </div>
  );
}


/* Styles */

const styles = {

  page: {
    padding: "15px",
    paddingBottom: "70px",
    background: "#f5f5f5",
    minHeight: "100vh"
  },

  title: {
    textAlign: "center",
    marginBottom: "15px"
  },

  card: {
    background: "#fff",
    padding: "15px",
    borderRadius: "8px",
    marginBottom: "10px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    boxShadow: "0 0 5px rgba(0,0,0,0.1)"
  },

  date: {
    fontSize: "12px",
    color: "#777"
  },

  amount: {
    fontWeight: "bold",
    color: "green"
  }
};

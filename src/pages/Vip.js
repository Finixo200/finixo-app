import React from "react";
import BottomNav from "../components/BottomNav";

export default function Vip() {
  return (
    <div style={styles.page}>

      <h2>💎 VIP Plans (Nano)</h2>

      <div style={styles.plan}>
        VIP 1 — <b>30 NANO</b><br/>
        Daily Income: <b>1 NANO / day</b>
      </div>

      <div style={styles.plan}>
        VIP 2 — <b>86 NANO</b><br/>
        Daily Income: <b>3 NANO / day</b>
      </div>

      <div style={styles.plan}>
        VIP 3 — <b>257 NANO</b><br/>
        Daily Income: <b>9 NANO / day</b>
      </div>

      <div style={styles.plan}>
        VIP 4–8 → <i>Coming Soon 🚧</i>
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

  plan: {
    border: "1px solid #ddd",
    padding: "15px",
    marginBottom: "10px",
    borderRadius: "6px",
    background: "#f9f9f9",
    fontSize: "16px"
  },
};

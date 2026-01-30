import React from "react";
import { useNavigate, useLocation } from "react-router-dom";

export default function BottomNav() {
  const navigate = useNavigate();
  const location = useLocation();

  const tabs = [
    { name: "Home", path: "/home" },
    { name: "Task", path: "/task" },
    { name: "VIP", path: "/vip" },
    { name: "Profits", path: "/history" },
    { name: "My", path: "/dashboard" },
  ];

  return (
    <div style={styles.nav}>
      {tabs.map((tab) => (
        <div
          key={tab.path}
          onClick={() => navigate(tab.path)}
          style={{
            ...styles.tab,
            color: location.pathname === tab.path ? "#1976d2" : "#555",
          }}
        >
          {tab.name}
        </div>
      ))}
    </div>
  );
}

const styles = {
  nav: {
    position: "fixed",
    bottom: 0,
    left: 0,
    right: 0,
    display: "flex",
    background: "#fff",
    borderTop: "1px solid #ddd",
    height: "55px",
  },
  tab: {
    flex: 1,
    textAlign: "center",
    lineHeight: "55px",
    fontWeight: "600",
    cursor: "pointer",
  },
};

import React, { useEffect, useState } from "react";
import { account } from "../appwrite";
import { addProfit } from "../appwrite";

export default function Tasks() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadUser();
  }, []);

  const loadUser = async () => {
    const u = await account.get();
    setUser(u);
  };

  const completeTask = async () => {
    if (loading) return;

    setLoading(true);

    // Fake verification delay (future me real hoga)
    setTimeout(async () => {
      await addProfit(user.$id, 0.15, "task");

      alert("Task completed! +0.15 NANO");

      setLoading(false);
    }, 5000); // 5 sec wait
  };

  return (
    <div style={styles.page}>
      <h2>📝 Available Tasks</h2>

      <div style={styles.taskBox}>
        <p>👉 Watch 1 ad & verify</p>

        <button onClick={completeTask} disabled={loading}>
          {loading ? "Verifying..." : "Complete Task"}
        </button>
      </div>
    </div>
  );
}

const styles = {
  page: {
    padding: "20px"
  },
  taskBox: {
    background: "#f2f2f2",
    padding: "15px",
    borderRadius: "10px"
  }
};

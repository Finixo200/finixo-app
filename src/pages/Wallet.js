import React, { useEffect, useState } from "react";
import { getUser, getProfile, saveProfile } from "../auth";

export default function Wallet() {

  const [wallet, setWallet] = useState("");
  const [user, setUser] = useState(null);
  const [status, setStatus] = useState("");

  // Load User + Wallet
  useEffect(() => {

    async function loadData() {

      const u = await getUser();
      setUser(u);

      if (u) {
        const profile = await getProfile(u.$id);

        if (profile?.wallet) {
          setWallet(profile.wallet);
        }
      }
    }

    loadData();

  }, []);




  // Save Wallet
  const saveWallet = async () => {

    if (!wallet) {
      alert("Enter Nano Wallet Address");
      return;
    }

    await saveProfile(user.$id, {
      wallet: wallet
    });

    setStatus("Wallet Saved ✅");
  };




  return (
    <div style={styles.page}>

      <h2>💳 Nano Wallet</h2>

      <input
        type="text"
        placeholder="Enter Nano Wallet Address"
        value={wallet}
        onChange={(e) => setWallet(e.target.value)}
        style={styles.input}
      />

      <button onClick={saveWallet} style={styles.btn}>
        Save Wallet
      </button>

      <p>{status}</p>

    </div>
  );
}




const styles = {

  page: {
    padding: "30px",
    maxWidth: "400px",
    margin: "auto"
  },

  input: {
    width: "100%",
    padding: "12px",
    margin: "10px 0",
    fontSize: "16px"
  },

  btn: {
    width: "100%",
    padding: "12px",
    background: "#007bff",
    color: "#fff",
    border: "none",
    cursor: "pointer"
  }
};

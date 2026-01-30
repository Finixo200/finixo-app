import React, { useState } from "react";

function Withdraw() {
  const [amount, setAmount] = useState("");

  const handleWithdraw = () => {
    if (!amount) {
      alert("Enter amount first");
      return;
    }

    alert("Withdrawal request sent: " + amount + " Nano");
    setAmount("");
  };

  return (
    <div style={{ padding: "30px", textAlign: "center" }}>
      <h1>💸 Withdraw</h1>

      <input
        type="number"
        placeholder="Enter amount (Nano)"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        style={{ padding: "10px", width: "250px" }}
      />

      <br />
      <br />

      <button onClick={handleWithdraw} style={{ padding: "10px 20px" }}>
        Withdraw
      </button>
    </div>
  );
}

export default Withdraw;

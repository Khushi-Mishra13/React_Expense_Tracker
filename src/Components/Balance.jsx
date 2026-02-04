import React from "react";

function Balance({ transactions }) {
  const amounts = transactions.map(t => t.amount);
  const total = amounts.reduce((acc, val) => acc + val, 0);

  return (
    <div>
      <h3>Total Balance</h3>
      <h2>₹ {total}</h2>
    </div>
  );
}

export default Balance;
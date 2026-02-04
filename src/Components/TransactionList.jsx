import React from "react";

function TransactionList({ transactions, onDelete }) {
  return (
    <div>
      <h3>History</h3>
      <ul>
        {transactions.map(t => (
          <li key={t.id}>
            {t.text} : ₹ {t.amount}
            <button onClick={() => onDelete(t.id)}>❌</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TransactionList;
import React, { useState, useEffect } from "react";
import ExpenseForm from "./Components/ExpenseForm";
import TransactionList from "./Components/TransactionList";
import Balance from "./Components/Balance";

function App() {
  const [transactions, setTransactions] = useState([]);
  const [filter, setFilter] = useState("all");

  // Load from localStorage
  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("transactions"));
    if (stored) setTransactions(stored);
  }, []);

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem("transactions", JSON.stringify(transactions));
  }, [transactions]);

  const addTransaction = (transaction) => {
    setTransactions([...transactions, transaction]);
  };

  const deleteTransaction = (id) => {
    setTransactions(transactions.filter(t => t.id !== id));
  };

  const filteredTransactions = transactions.filter(t => {
    if (filter === "income") return t.amount > 0;
    if (filter === "expense") return t.amount < 0;
    return true;
  });

  return (
    <div style={{ padding: "20px", maxWidth: "400px" }}>
      <h2>Expense Tracker</h2>

      <Balance transactions={transactions} />

      <ExpenseForm onAdd={addTransaction} />

      <select onChange={(e) => setFilter(e.target.value)}>
        <option value="all">All</option>
        <option value="income">Income</option>
        <option value="expense">Expense</option>
      </select>

      <TransactionList
        transactions={filteredTransactions}
        onDelete={deleteTransaction}
      />
    </div>
  );
}

export default App;
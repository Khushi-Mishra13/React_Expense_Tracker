import React, { useState } from "react";

function ExpenseForm({ onAdd }) {
  const [text, setText] = useState("");
  const [amount, setAmount] = useState("");

  const submitHandler = (e) => {
    e.preventDefault();

    onAdd({
      id: Math.random(),
      text,
      amount: Number(amount)
    });

    setText("");
    setAmount("");
  };

  return (
    <form onSubmit={submitHandler}>
      <input
        placeholder="Description"
        value={text}
        onChange={(e) => setText(e.target.value)}
        required
      />
      <input
        type="number"
        placeholder="Amount (+income / -expense)"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        required
      />
      <button>Add Transaction</button>
    </form>
  );
}

export default ExpenseForm;
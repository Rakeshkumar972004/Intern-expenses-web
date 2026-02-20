import React, { useState, useEffect, useRef, useMemo, useCallback } from "react";

function App() {
  const [expenses, setExpenses] = useState([]);
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [error, setError] = useState("");
  const inputRef = useRef();

  // Focus input on first render
  useEffect(() => {
    inputRef.current.focus();
  }, []);

  // Load from localStorage
  useEffect(() => {
    const savedExpenses = JSON.parse(localStorage.getItem("expenses"));
    if (savedExpenses) {
      setExpenses(savedExpenses);
    }
  }, []);

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem("expenses", JSON.stringify(expenses));
  }, [expenses]);

  // Add Expense
  const addExpense = useCallback(
    (e) => {
      e.preventDefault();

      if (!title.trim() || !amount) {
        setError("Please enter valid title and amount");
        return;
      }

      const newExpense = {
        id: Date.now(),
        title,
        amount: parseFloat(amount),
      };

      setExpenses((prev) => [...prev, newExpense]);
      setTitle("");
      setAmount("");
      setError("");
      inputRef.current.focus();
    },
    [title, amount]
  );

  // Delete Expense
  const deleteExpense = useCallback((id) => {
    setExpenses((prev) => prev.filter((item) => item.id !== id));
  }, []);

  // Calculate Total (useMemo optimization)
  const totalAmount = useMemo(() => {
    return expenses.reduce((total, item) => total + item.amount, 0);
  }, [expenses]);

  return (
    <div style={styles.container}>
      <h2>💰 Expense Tracker</h2>

      <form onSubmit={addExpense} style={styles.form}>
        <input
          ref={inputRef}
          type="text"
          placeholder="Enter Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={styles.input}
        />
        <input
          type="number"
          placeholder="Enter Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          style={styles.input}
        />
        <button type="submit" style={styles.button}>
          Add
        </button>
      </form>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <ul style={styles.list}>
        {expenses.map((exp) => (
          <li key={exp.id} style={styles.listItem}>
            <span>
              {exp.title} - ₹{exp.amount}
            </span>
            <button
              onClick={() => deleteExpense(exp.id)}
              style={styles.deleteBtn}
            >
              ❌
            </button>
          </li>
        ))}
      </ul>

      <h3>Total: ₹{totalAmount}</h3>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: "500px",
    margin: "40px auto",
    padding: "20px",
    textAlign: "center",
    border: "1px solid #ddd",
    borderRadius: "10px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
  },
  form: {
    display: "flex",
    gap: "10px",
    marginBottom: "20px",
  },
  input: {
    flex: 1,
    padding: "8px",
  },
  button: {
    padding: "8px 12px",
    cursor: "pointer",
  },
  list: {
    listStyle: "none",
    padding: 0,
  },
  listItem: {
    display: "flex",
    justifyContent: "space-between",
    padding: "8px",
    borderBottom: "1px solid #eee",
  },
  deleteBtn: {
    background: "red",
    color: "white",
    border: "none",
    cursor: "pointer",
    padding: "4px 8px",
    borderRadius: "5px",
  },
};

export default App;
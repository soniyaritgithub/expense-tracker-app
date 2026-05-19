import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [transactions, setTransactions] = useState([]);
  const [text, setText] = useState("");
  const [amount, setAmount] = useState("");
  const [loading, setLoading] = useState(true);

  // Fake loading spinner
  useEffect(() => {
    setTimeout(() => {
      setLoading(false);
    }, 1500);
  }, []);

  // Add Transaction
  const addTransaction = (e) => {
    e.preventDefault();

    if (text === "" || amount === "") return;

    const newTransaction = {
      id: Date.now(),
      text,
      amount: +amount,
    };

    setTransactions([newTransaction, ...transactions]);

    setText("");
    setAmount("");
  };

  // Delete Transaction
  const deleteTransaction = (id) => {
    const updated = transactions.filter((item) => item.id !== id);
    setTransactions(updated);
  };

  // Calculations
  const amounts = transactions.map((item) => item.amount);

  const income = amounts
    .filter((item) => item > 0)
    .reduce((acc, item) => acc + item, 0)
    .toFixed(2);

  const expense = (
    amounts
      .filter((item) => item < 0)
      .reduce((acc, item) => acc + item, 0) * -1
  ).toFixed(2);

  const balance = (
    amounts.reduce((acc, item) => acc + item, 0)
  ).toFixed(2);

  return (
    <div className="app">
      <div className="overlay"></div>

      <div className="container">
        <h1 className="title">💰 Expense Tracker</h1>

        {loading ? (
          <div className="spinner"></div>
        ) : (
          <>
            {/* Balance Card */}
            <div className="balance-card">
              <h2>Total Balance</h2>
              <h1>₹ {balance}</h1>
            </div>

            {/* Income Expense */}
            <div className="summary">
              <div className="income-box">
                <h3>Income</h3>
                <p>₹ {income}</p>
              </div>

              <div className="expense-box">
                <h3>Expense</h3>
                <p>₹ {expense}</p>
              </div>
            </div>

            {/* Form */}
            <form className="form" onSubmit={addTransaction}>
              <input
                type="text"
                placeholder="Enter title..."
                value={text}
                onChange={(e) => setText(e.target.value)}
              />

              <input
                type="number"
                placeholder="Enter amount (+income, -expense)"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
              />

              <button type="submit">Add Transaction</button>
            </form>

            {/* Transaction List */}
            <div className="transaction-list">
              {transactions.length === 0 ? (
                <h2 className="empty">No Transactions Yet</h2>
              ) : (
                transactions.map((item) => (
                  <div
                    className={`transaction ${
                      item.amount < 0 ? "minus" : "plus"
                    }`}
                    key={item.id}
                  >
                    <div>
                      <h3>{item.text}</h3>
                      <p>
                        ₹ {Math.abs(item.amount)}
                      </p>
                    </div>

                    <button onClick={() => deleteTransaction(item.id)}>
                      ❌
                    </button>
                  </div>
                ))
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default App;
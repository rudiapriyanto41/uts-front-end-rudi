import React, { useState } from 'react';
import { Header } from './components/Header';
import { Balance } from './components/Balance';
import { TransactionList } from './components/TransactionList';
import { AddTransaction } from './components/AddTransaction';
import './App.css';

function App() {
  const [transactions, setTransactions] = useState([]);
  const [initialBalance, setInitialBalance] = useState(0);

  const addTransaction = (transaction) => {
    setTransactions([transaction, ...transactions]);
  };

  const deleteTransaction = (id) => {
    setTransactions(transactions.filter(transaction => transaction.id !== id));
  };

  return (
    <div className="container-outer">
      <div className="container">
        <Header />
        <Balance transactions={transactions} initialBalance={initialBalance} setInitialBalance={setInitialBalance} />
        <TransactionList transactions={transactions} deleteTransaction={deleteTransaction} />
        <AddTransaction addTransaction={addTransaction} />
      </div>
    </div>
  );
}

export default App;

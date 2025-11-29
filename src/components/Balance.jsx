import React from 'react';

export const Balance = ({ transactions, initialBalance, setInitialBalance }) => {
    const amounts = transactions.map(transaction => transaction.amount);

    const totalTransactions = amounts.reduce((acc, item) => acc + item, 0);
    const total = Number(initialBalance) + totalTransactions;

    const income = amounts
        .filter(item => item > 0)
        .reduce((acc, item) => acc + item, 0);

    const expense = (
        amounts.filter(item => item < 0).reduce((acc, item) => acc + item, 0) *
        -1
    );

    const formatCurrency = (amount) => {
        return 'Rp. ' + Number(amount).toLocaleString('id-ID');
    }

    return (
        <>
            <div style={{ marginBottom: '20px' }}>
                <label htmlFor="initial-balance" style={{ display: 'block', marginBottom: '5px' }}>Initial Balance (Saldo Awal)</label>
                <input
                    type="number"
                    id="initial-balance"
                    value={initialBalance}
                    onChange={(e) => setInitialBalance(e.target.value)}
                    placeholder="Enter initial balance..."
                />
            </div>
            <h4>Your Balance</h4>
            <h1 id="balance">{formatCurrency(total)}</h1>
            <div className="inc-exp-container">
                <div>
                    <h4>Income</h4>
                    <p id="money-plus" className="money plus">+{formatCurrency(income)}</p>
                </div>
                <div>
                    <h4>Expense</h4>
                    <p id="money-minus" className="money minus">-{formatCurrency(expense)}</p>
                </div>
            </div>
        </>
    )
}

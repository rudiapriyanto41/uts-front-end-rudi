import React from 'react';

export const TransactionList = ({ transactions, deleteTransaction }) => {
    const formatCurrency = (amount) => {
        return 'Rp. ' + Math.abs(amount).toLocaleString('id-ID');
    }

    return (
        <>
            <h3>History</h3>
            <ul className="list">
                {transactions.map(transaction => (
                    <li key={transaction.id} className={transaction.amount < 0 ? 'minus' : 'plus'}>
                        {transaction.text} <span>{transaction.amount < 0 ? '-' : '+'}{formatCurrency(transaction.amount)}</span>
                        <button onClick={() => deleteTransaction(transaction.id)} className="delete-btn">x</button>
                    </li>
                ))}
            </ul>
        </>
    )
}

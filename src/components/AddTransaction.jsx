import React, { useState } from 'react';

export const AddTransaction = ({ addTransaction }) => {
    const [text, setText] = useState('');
    const [amount, setAmount] = useState(0);
    const [type, setType] = useState('income');

    const onSubmit = e => {
        e.preventDefault();

        if (!text || !amount) {
            alert('Please add a text and amount');
            return;
        }

        const signedAmount = type === 'expense' ? -Math.abs(amount) : Math.abs(amount);

        const newTransaction = {
            id: Math.floor(Math.random() * 100000000),
            text,
            amount: +signedAmount,
            date: new Date().toISOString()
        }

        addTransaction(newTransaction);
        setText('');
        setAmount(0);
        setType('income');
    }

    return (
        <>
            <h3>Add new transaction</h3>
            <form onSubmit={onSubmit}>
                <div className="form-control">
                    <label htmlFor="text">Text</label>
                    <input type="text" value={text} onChange={(e) => setText(e.target.value)} placeholder="Enter text..." />
                </div>
                <div className="form-control">
                    <label htmlFor="amount">Amount</label>
                    <input type="number" value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="Enter amount..." />
                </div>
                <div className="form-control">
                    <label>Type</label>
                    <div style={{ display: 'flex', gap: '10px' }}>
                        <label>
                            <input
                                type="radio"
                                value="income"
                                checked={type === 'income'}
                                onChange={(e) => setType(e.target.value)}
                            /> Income
                        </label>
                        <label>
                            <input
                                type="radio"
                                value="expense"
                                checked={type === 'expense'}
                                onChange={(e) => setType(e.target.value)}
                            /> Expense
                        </label>
                    </div>
                </div>
                <button className="btn">Add transaction</button>
            </form>
        </>
    )
}

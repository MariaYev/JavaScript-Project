import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './bill-payment.css';

function BillPayment() {
  const navigate = useNavigate();

  const [category, setCategory] = useState('');
  const [recipient, setRecipient] = useState('');
  const [accountNumber, setAccountNumber] = useState('');
  const [amount, setAmount] = useState('');
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();

    const paymentAmount = Number(amount);

    if (
      !category ||
      !recipient.trim() ||
      !accountNumber.trim() ||
      !Number.isFinite(paymentAmount) ||
      paymentAmount <= 0
    ) {
      setMessage('Please fill in all fields correctly.');
      setMessageType('error');
      return;
    }

    setMessage(
      `Payment of $${paymentAmount.toFixed(2)} for ${category} was completed successfully!`
    );
    setMessageType('success');

    setCategory('');
    setRecipient('');
    setAccountNumber('');
    setAmount('');
  };

  return (
    <div className="payment-container">
      <header className="page-header">
        <button
          type="button"
          className="back-button"
          onClick={() => navigate('/dashboard')}
        >
          ← Back
        </button>

        <h1>Bill Payment</h1>
        <p>Pay your bills quickly and easily</p>
      </header>

      <main className="payment-card">
        <h2>Make a Payment</h2>
        <p className="subtitle">Enter your payment details below</p>

        <form id="payment-form" onSubmit={handleSubmit}>
          <label htmlFor="category">Payment Category</label>
          <select
            id="category"
            value={category}
            onChange={(event) => setCategory(event.target.value)}
            required
          >
            <option value="">Select category</option>
            <option value="Electricity">Electricity</option>
            <option value="Water">Water</option>
            <option value="Internet">Internet</option>
            <option value="Phone">Phone</option>
            <option value="Other">Other</option>
          </select>

          <label htmlFor="recipient">Recipient Name</label>
          <input
            type="text"
            id="recipient"
            placeholder="Enter recipient name"
            value={recipient}
            onChange={(event) => setRecipient(event.target.value)}
            required
          />

          <label htmlFor="account-number">Account Number</label>
          <input
            type="text"
            id="account-number"
            placeholder="Enter account number"
            value={accountNumber}
            onChange={(event) => setAccountNumber(event.target.value)}
            required
          />

          <label htmlFor="amount">Payment Amount ($)</label>
          <input
            type="number"
            id="amount"
            placeholder="0.00"
            min="0.01"
            step="0.01"
            value={amount}
            onChange={(event) => setAmount(event.target.value)}
            required
          />

          <button type="submit" className="pay-button">
            Pay Now
          </button>

          {message && (
            <p className={messageType} aria-live="polite">
              {message}
            </p>
          )}
        </form>
      </main>
    </div>
  );
}

export default BillPayment;
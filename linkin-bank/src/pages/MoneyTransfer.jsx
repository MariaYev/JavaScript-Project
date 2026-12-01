import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './money-transfer.css';

function MoneyTransfer() {
  const navigate = useNavigate();
  const [recipient, setRecipient] = useState('');
  const [accountNumber, setAccountNumber] = useState('');
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();

    const transferAmount = Number(amount);

    if (
      !recipient.trim() ||
      !accountNumber.trim() ||
      !Number.isFinite(transferAmount) ||
      transferAmount <= 0
    ) {
      setMessage('Please fill in all required fields correctly.');
      setMessageType('error');
      return;
    }

    setMessage(
      `Transfer of €${transferAmount.toFixed(2)} to ${recipient} was completed successfully!`
    );
    setMessageType('success');

    setRecipient('');
    setAccountNumber('');
    setAmount('');
    setDescription('');
  };

  return (
    <main className="transfer-container">
      <header className="transfer-header">
        <button
          type="button"
          className="transfer-back-button"
          onClick={() => navigate('/transactions')}
        >
          ← Back to Transactions
        </button>

        <h1>Money Transfer</h1>
        <p>Send money quickly and easily.</p>
      </header>

      <section className="transfer-card">
        <h2>Transfer Details</h2>
        <p className="transfer-subtitle">Enter the recipient's information below.</p>

        <form className="transfer-form" onSubmit={handleSubmit}>
          <div>
            <label htmlFor="recipient">Recipient Name</label>
            <input
              type="text"
              id="recipient"
              placeholder="Enter recipient name"
              value={recipient}
              onChange={(event) => setRecipient(event.target.value)}
              required
            />
          </div>

          <div>
            <label htmlFor="account-number">Account Number</label>
            <input
              type="text"
              id="account-number"
              placeholder="Enter account number"
              value={accountNumber}
              onChange={(event) => setAccountNumber(event.target.value)}
              required/>
          </div>

          <div>
            <label htmlFor="transfer-amount">Amount ($)</label>
            <input
              type="number"
              id="transfer-amount"
              placeholder="0.00"
              min="0.01"
              step="0.01"
              value={amount}
              onChange={(event) => setAmount(event.target.value)}
              required/>
          </div>

          <div>
            <label htmlFor="description">Description (optional)</label>
            <input
              type="text"
              id="description"
              placeholder="What is this transfer for?"
              value={description}
              onChange={(event) => setDescription(event.target.value)}
            />
          </div>

          <button type="submit" className="send-money-button">Send Money</button>

          {message && (
            <p className={messageType} aria-live="polite">{message}</p>
          )}
        </form>
      </section>
    </main>
  );
}

export default MoneyTransfer;
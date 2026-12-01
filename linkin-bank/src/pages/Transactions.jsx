import { useState } from 'react';
import './transactions.css';
import { useNavigate } from 'react-router-dom';

function Transactions() {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');


  const transactions = [
    {
      id: 1,
      name: 'Grocery Store',
      category: 'Shopping',
      date: '28 Nov 2026',
      amount: -45.00,
      type: 'expense',
    },
    {
      id: 2,
      name: 'Monthly Salary',
      category: 'Income',
      date: '27 Nov 2026',
      amount: 2000.00,
      type: 'income',
    },
    {
      id: 3,
      name: 'Online Shopping',
      category: 'Shopping',
      date: '26 Nov 2026',
      amount: -89.99,
      type: 'expense',
    },
    {
      id: 4,
      name: 'Freelance Payment',
      category: 'Income',
      date: '25 Nov 2026',
      amount: 350.00,
      type: 'income',
    },
    {
      id: 5,
      name: 'Electricity Bill',
      category: 'Bills',
      date: '24 Nov 2026',
      amount: -75.50,
      type: 'expense',
    },
    {
      id: 6,
      name: 'Restaurant',
      category: 'Food',
      date: '22 Nov 2026',
      amount: -32.00,
      type: 'expense',
    },
  ];

  const filteredTransactions = transactions.filter((transaction) => {
    const matchesSearch = transaction.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesFilter =
      filter === 'all' || transaction.type === filter;

    return matchesSearch && matchesFilter;
  });

  return (
    <main className="transactions-page">
      <header className="transactions-header">
        <div className="transactions-title">
          <h1>Transactions</h1>
          <p>View and manage your recent transactions.</p>
        </div>

        <button
          type="button"
          className="transfer-button"
          onClick={() => navigate('/money-transfer')}
        >
          Transfer Money →
        </button>
      </header>
      <section className="transactions-controls">
        <input
          type="text"
          placeholder="Search transactions..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />

        <select
          value={filter}
          onChange={(event) => setFilter(event.target.value)}
        >
          <option value="all">All transactions</option>
          <option value="income">Income</option>
          <option value="expense">Expenses</option>
        </select>
      </section>

      <section className="transactions-list">
        <h2>All Transactions</h2>

        {filteredTransactions.length > 0 ? (
          filteredTransactions.map((transaction) => (
            <div className="transaction-item" key={transaction.id}>
              <div className="transaction-info">
                <strong>{transaction.name}</strong>
                <small>
                  {transaction.category} · {transaction.date}
                </small>
              </div>

              <span className={transaction.type}>
                {transaction.amount > 0 ? '+' : '-'}€
                {Math.abs(transaction.amount).toFixed(2)}
              </span>
            </div>
          ))
        ) : (
          <p className="no-transactions">
            No transactions found.
          </p>
        )}
      </section>
    </main>
  );
}

export default Transactions;
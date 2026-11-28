
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './dashboard.css';

function Dashboard() {
  const navigate = useNavigate();

  const [menuOpen, setMenuOpen] = useState(false);
  const [sidebarClosed, setSidebarClosed] = useState(false);

  const transactions = [
    {
      id: 1,
      name: 'Grocery Store',
      date: 'Today, 10:30',
      amount: '-€45.00',
      type: 'expense',
    },
    {
      id: 2,
      name: 'Monthly Salary',
      date: 'Yesterday, 09:00',
      amount: '+€2,000.00',
      type: 'income',
    },
    {
      id: 3,
      name: 'Online Shopping',
      date: '20 Nov, 15:45',
      amount: '-€89.99',
      type: 'expense',
    },
  ];

  const handleMenuClick = () => {
    if (window.innerWidth <= 768) {
      setMenuOpen(!menuOpen);
    } else {
      setSidebarClosed(!sidebarClosed);
    }
  };

  const handleLogout = () => {
    navigate('/login');
  };

  return (
    <>
      <aside
        className={`sidebar ${menuOpen ? 'open' : ''} ${
          sidebarClosed ? 'closed' : ''
        }`}
        id="sidebar"
      >
        <div className="profile">
          <div className="profile-avatar">UN</div>
          <h3>User</h3>
          <p>yourmail@example.com</p>
        </div>

        <nav className="navigation">
          <button
            className="nav-link active"
            onClick={() => navigate('/dashboard')}
          >
            <span>My Dashboard</span>
          </button>

          <button className="nav-link" onClick={() => navigate('/services')}>
            <span>Services</span>
          </button>

          <button
            className="nav-link"
            onClick={() => navigate('/bill-payment')}
          >
            <span>Bill Payment</span>
          </button>

          <button className="nav-link" onClick={() => navigate('/mailbox')}>
            <span>Mailbox</span>
          </button>
        </nav>

        <button className="logout-button" onClick={handleLogout}>
          ↪ <span>Log out</span>
        </button>
      </aside>

      <div
        className={`overlay ${menuOpen ? 'visible' : ''}`}
        id="overlay"
        onClick={() => setMenuOpen(false)}
      />

      <main
        className={`main-content ${sidebarClosed ? 'sidebar-hidden' : ''}`}
      >
        <header className="top-bar">
          <button className="menu-button" onClick={handleMenuClick}>
            ☰
          </button>

          <h2>Linkin Bank</h2>
          <div className="user-icon">UN</div>
        </header>

        <section className="bank-card-section">
          <div className="bank-card">
            <div className="card-top">
              <span>LINKIN BANK</span>
              <span>VISA</span>
            </div>

            <div className="chip"></div>

            <p className="card-number">0000 5678 9012 1234</p>

            <div className="card-bottom">
              <div>
                <small>CARD HOLDER</small>
                <p>Your Name</p>
              </div>

              <div>
                <small>VALID THRU</small>
                <p>12/28</p>
              </div>
            </div>
          </div>

          <div className="card-details">
            <h2>My Card</h2>
            <p>Card number: **** **** **** 1234</p>
            <p>Card status: <span className="status">Active</span></p>
            <p>Account type: Personal</p>
            <p>Last updated: Today</p>
          </div>

          <div className="card-illustration">
            <img src="/images/card.png" alt="Bank illustration" />
          </div>
        </section>

        <h2 className="section-title">Your account summary</h2>

        <section className="dashboard-grid">
          <div className="info-card">
            <h3>Current Balance</h3>
            <p className="amount">€2,500.00</p>
            <small>Available balance</small>
          </div>

          <div className="info-card">
            <h3>Credit Limit</h3>
            <p className="amount">€5,000.00</p>
            <small>Available: €3,500.00</small>
            <div className="progress-bar">
              <div className="progress orange"></div>
            </div>
          </div>

          <div className="info-card">
            <h3>Last Payment</h3>
            <p className="amount">€150.00</p>
            <small>Payment completed</small>
          </div>

          <div className="info-card">
            <h3>Savings</h3>
            <p className="amount">€1,200.00</p>
            <small>Your savings account</small>
            <div className="progress-bar">
              <div className="progress green"></div>
            </div>
          </div>
        </section>

        <section className="transactions">
          <h2 className="section-title">Recent Transactions</h2>

          {transactions.map((transaction) => (
            <div className="transaction" key={transaction.id}>
              <div>
                <strong>{transaction.name}</strong>
                <small>{transaction.date}</small>
              </div>

              <span className={transaction.type}>
                {transaction.amount}
              </span>
            </div>
          ))}

          <button
            className="details-button"
            onClick={() => navigate('/transactions')}
          >
            See More
          </button>
        </section>
      </main>
    </>
  );
}

export default Dashboard;

import { Link, useNavigate } from 'react-router-dom';
import { addNotification, clearCurrentUser, formatCurrency, getTransactions, getUsers, maskAccount, setCurrentUser } from '../utils/storage';

function Dashboard({ currentUser, onLogout }) {
  const navigate = useNavigate();
  const users = getUsers();
  const liveUser = users.find((user) => user.accountNumber === currentUser?.accountNumber) || currentUser;
  const transactions = getTransactions().filter((item) => item.senderAccount === liveUser?.accountNumber);

  const handleLogout = () => {
    clearCurrentUser();
    addNotification('Logged out successfully.', 'info');
    onLogout();
    navigate('/login');
  };

  const handleRefresh = () => {
    if (!liveUser) {
      return;
    }

    setCurrentUser(liveUser);
    addNotification('Dashboard refreshed.', 'info');
  };

  if (!liveUser) {
    return null;
  }

  return (
    <section className="page-shell dashboard-page">
      <div className="dashboard-header">
        <div>
          <span className="eyebrow">Welcome back</span>
          <h2>{liveUser.fullName}</h2>
          <p>Account number: {maskAccount(liveUser.accountNumber)}</p>
        </div>
        <div className="account-card">
          <span>Available Balance</span>
          <strong>{formatCurrency(liveUser.balance)}</strong>
        </div>
      </div>

      <div className="dashboard-actions">
        <Link className="primary-button" to="/transfer">Transfer Money</Link>
        <Link className="ghost-button" to="/history">Transaction History</Link>
        <button className="ghost-button" type="button" onClick={handleRefresh}>
          Refresh Account
        </button>
        <button className="ghost-button" type="button" onClick={handleLogout}>
          Logout
        </button>
      </div>

      <div className="dashboard-grid">
        <article className="card-block">
          <h3>Recent Activity</h3>
          {transactions.length === 0 ? (
            <p>No transfers yet. Start by sending money from the transfer page.</p>
          ) : (
            <ul className="activity-list">
              {transactions.slice(0, 5).map((item) => (
                <li key={item.transactionId}>
                  <strong>{item.receiverName}</strong>
                  <span>{formatCurrency(item.amount)}</span>
                </li>
              ))}
            </ul>
          )}
        </article>

        <article className="card-block">
          <h3>Security Status</h3>
          <p>OTP verification, captcha login, and inactivity logout are active in this demo.</p>
          <p>Last login: {liveUser.lastLoginAt ? new Date(liveUser.lastLoginAt).toLocaleString() : 'Not available'}</p>
        </article>
      </div>
    </section>
  );
}

export default Dashboard;

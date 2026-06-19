import { useLocation, useNavigate } from 'react-router-dom';
import { formatCurrency, formatDateTime, getTransactions } from '../utils/storage';

function Success() {
  const navigate = useNavigate();
  const location = useLocation();
  const transactions = getTransactions();
  const transaction = transactions.find((item) => item.transactionId === location.state?.transactionId) || transactions[0];

  const handlePrint = () => window.print();

  const handleDownload = () => {
    if (!transaction) {
      return;
    }

    const receiptText = `Transaction Receipt\nID: ${transaction.transactionId}\nSender: ${transaction.senderName}\nReceiver: ${transaction.receiverName}\nAmount: ${formatCurrency(transaction.amount)}\nDate: ${formatDateTime(transaction.date)}`;
    const file = new Blob([receiptText], { type: 'text/plain' });
    const url = URL.createObjectURL(file);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = `receipt-${transaction.transactionId}.txt`;
    anchor.click();
    URL.revokeObjectURL(url);
  };

  if (!transaction) {
    return (
      <section className="page-shell auth-page">
        <div className="auth-card">
          <h2>No transaction found</h2>
          <button className="primary-button" type="button" onClick={() => navigate('/dashboard')}>
            Go to Dashboard
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="page-shell success-page">
      <div className="success-card">
        <div className="success-badge">Transfer Successful</div>
        <h2>Money transferred securely</h2>
        <p>Your payment has been processed and stored in transaction history.</p>

        <div className="receipt-box">
          <p><strong>Transaction ID:</strong> {transaction.transactionId}</p>
          <p><strong>Date &amp; Time:</strong> {formatDateTime(transaction.date)}</p>
          <p><strong>Sender:</strong> {transaction.senderName} ({transaction.senderAccount})</p>
          <p><strong>Receiver:</strong> {transaction.receiverName} ({transaction.receiverAccount})</p>
          <p><strong>Amount:</strong> {formatCurrency(transaction.amount)}</p>
          <p><strong>Status:</strong> {transaction.status}</p>
        </div>

        <div className="modal-actions">
          <button className="ghost-button" type="button" onClick={handleDownload}>
            Download Receipt
          </button>
          <button className="ghost-button" type="button" onClick={handlePrint}>
            Print Receipt
          </button>
          <button className="primary-button" type="button" onClick={() => navigate('/history')}>
            View History
          </button>
        </div>
      </div>
    </section>
  );
}

export default Success;

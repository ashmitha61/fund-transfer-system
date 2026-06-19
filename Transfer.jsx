import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Loader from '../components/Loader';
import OTPModal from '../components/OTPModal';
import { addNotification, formatCurrency, getTransactions, getUsers, setCurrentUser, setTransactions, setUsers } from '../utils/storage';

function createOtp() {
  return String(Math.floor(100000 + Math.random() * 900000));
}

function createTransactionId() {
  return `TXN-${Date.now().toString().slice(-8)}-${Math.floor(Math.random() * 900 + 100)}`;
}

const IFSC_OPTIONS = [
  { code: 'SBIN0001234', bank: 'State Bank of India' },
  { code: 'HDFC0005678', bank: 'HDFC Bank' },
  { code: 'ICIC0009012', bank: 'ICICI Bank' },
  { code: 'PUNB0003456', bank: 'Punjab National Bank' },
];

function Transfer({ currentUser, onUserChange }) {
  const navigate = useNavigate();
  const [form, setForm] = useState({ receiverAccount: '', receiverName: '', amount: '', ifsc: '' });
  const [loading, setLoading] = useState(false);
  const [warning, setWarning] = useState('');
  const [error, setError] = useState('');
  const [otp, setOtp] = useState('');
  const [showOtp, setShowOtp] = useState(false);
  const [pendingTransfer, setPendingTransfer] = useState(null);

  const users = getUsers();
  const liveUser = users.find((user) => user.accountNumber === currentUser?.accountNumber) || currentUser;

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((currentForm) => ({ ...currentForm, [name]: value }));
  };

  const startOtpFlow = () => {
    setOtp(createOtp());
    setShowOtp(true);
    addNotification('OTP sent to registered mobile number.', 'info');
  };

  const handleTransferSubmit = (event) => {
    event.preventDefault();
    setError('');
    setWarning('');

    if (!liveUser) {
      setError('No logged in user found. Please login again.');
      return;
    }

    const amountValue = Number(form.amount);

    if (!form.receiverAccount || !form.receiverName || !form.amount || !form.ifsc) {
      setError('Please fill all transfer details.');
      return;
    }

    if (!/^\d{8,18}$/.test(form.receiverAccount)) {
      setError('Receiver account number is invalid.');
      return;
    }

    if (!/^[A-Z]{4}0[A-Z0-9]{6}$/.test(form.ifsc.toUpperCase())) {
      setError('Enter a valid IFSC code format.');
      return;
    }

    if (Number.isNaN(amountValue) || amountValue <= 0) {
      setError('Amount should be greater than zero.');
      return;
    }

    if (amountValue > liveUser.balance) {
      setError('Transfer amount cannot exceed available balance.');
      return;
    }

    if (amountValue >= 50000) {
      setWarning('Large transfer detected. Please verify receiver details carefully.');
    }

    if (!window.confirm('Do you want to continue with this transfer?')) {
      return;
    }

    setPendingTransfer({ ...form, amount: amountValue });
    startOtpFlow();
  };

  const handleOtpSuccess = () => {
    if (!pendingTransfer || !liveUser) {
      return;
    }

    setLoading(true);

    window.setTimeout(() => {
      const usersList = getUsers();
      const nextUsers = usersList.map((user) =>
        user.accountNumber === liveUser.accountNumber
          ? { ...user, balance: user.balance - pendingTransfer.amount }
          : user,
      );

      const updatedSender = nextUsers.find((user) => user.accountNumber === liveUser.accountNumber);
      const newTransaction = {
        transactionId: createTransactionId(),
        senderName: liveUser.fullName,
        senderAccount: liveUser.accountNumber,
        receiverName: pendingTransfer.receiverName,
        receiverAccount: pendingTransfer.receiverAccount,
        ifsc: pendingTransfer.ifsc.toUpperCase(),
        amount: pendingTransfer.amount,
        status: 'Success',
        date: new Date().toISOString(),
      };

      const nextTransactions = [newTransaction, ...getTransactions()];

      setUsers(nextUsers);
      setTransactions(nextTransactions);
      setCurrentUser(updatedSender);
      onUserChange(updatedSender);
      addNotification('Transfer completed successfully.', 'success');
      setShowOtp(false);
      setLoading(false);
      navigate('/success', { state: { transactionId: newTransaction.transactionId } });
    }, 900);
  };

  const handleOtpClose = (message) => {
    setShowOtp(false);
    setPendingTransfer(null);
    setLoading(false);

    if (message) {
      setError(message);
    }
  };

  const handleResendOtp = () => {
    setOtp(createOtp());
    addNotification('OTP resent successfully.', 'info');
  };

  if (!liveUser) {
    return null;
  }

  return (
    <section className="page-shell form-page">
      <div className="auth-card transfer-card">
        <span className="eyebrow">Fund transfer</span>
        <h2>Transfer money securely</h2>
        <p>Sender account is auto-filled and balance is checked before moving to OTP verification.</p>

        <form className="auth-form" onSubmit={handleTransferSubmit}>
          <input value={liveUser.accountNumber} readOnly placeholder="Sender Account" />
          <input name="receiverAccount" value={form.receiverAccount} onChange={handleChange} placeholder="Receiver Account Number" />
          <input name="receiverName" value={form.receiverName} onChange={handleChange} placeholder="Receiver Name" />
          <input name="amount" value={form.amount} onChange={handleChange} type="number" placeholder="Amount" />
          <select name="ifsc" value={form.ifsc} onChange={handleChange}>
            <option value="">Select IFSC Code</option>
            {IFSC_OPTIONS.map(({ code, bank }) => (
              <option key={code} value={code}>
                {code} — {bank}
              </option>
            ))}
          </select>

          <div className="transfer-summary">
            <span>Available balance</span>
            <strong>{formatCurrency(liveUser.balance)}</strong>
          </div>

          {warning && <p className="warning-text">{warning}</p>}
          {error && <p className="error-text">{error}</p>}

          <button className="primary-button" type="submit" disabled={loading}>
            {loading ? 'Processing...' : 'Generate OTP'}
          </button>
        </form>

        {loading && <Loader />}
      </div>

      <OTPModal
        otp={otp}
        isOpen={showOtp}
        onClose={handleOtpClose}
        onVerify={handleOtpSuccess}
        onResend={handleResendOtp}
      />
    </section>
  );
}

export default Transfer;

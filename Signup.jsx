import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { addNotification, getUsers, setUsers } from '../utils/storage';

const initialForm = {
  fullName: '',
  email: '',
  phone: '',
  accountNumber: '',
  password: '',
  confirmPassword: '',
};

function Signup() {
  const navigate = useNavigate();
  const [form, setForm] = useState(initialForm);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((currentForm) => ({ ...currentForm, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!form.fullName || !form.email || !form.phone || !form.accountNumber || !form.password || !form.confirmPassword) {
      setError('Please fill in every field.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setError('Enter a valid email address.');
      return;
    }

    if (!/^\d{10}$/.test(form.phone)) {
      setError('Phone number must have 10 digits.');
      return;
    }

    if (!/^\d{8,18}$/.test(form.accountNumber)) {
      setError('Account number must contain 8 to 18 digits.');
      return;
    }

    if (form.password.length < 6) {
      setError('Password must be at least 6 characters long.');
      return;
    }

    if (form.password !== form.confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    const users = getUsers();
    const userExists = users.some(
      (user) => user.email.toLowerCase() === form.email.toLowerCase() || user.accountNumber === form.accountNumber,
    );

    if (userExists) {
      setError('An account with this email or account number already exists.');
      return;
    }

    const nextUsers = [
      ...users,
      {
        ...form,
        balance: 25000,
        failedAttempts: 0,
        locked: false,
      },
    ];

    setUsers(nextUsers);
    addNotification('Account created successfully.', 'success');
    setSuccess('Signup successful. Please login with your credentials.');
    setForm(initialForm);

    window.setTimeout(() => navigate('/login'), 1200);
  };

  return (
    <section className="page-shell auth-page">
      <div className="auth-card">
        <span className="eyebrow">Create account</span>
        <h2>Signup for secure banking access</h2>
        <p>All form validation happens on the frontend using beginner-friendly ReactJS.</p>

        <form className="auth-form" onSubmit={handleSubmit}>
          <input name="fullName" value={form.fullName} onChange={handleChange} placeholder="Full Name" />
          <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="Email" />
          <input name="phone" value={form.phone} onChange={handleChange} placeholder="Phone Number" />
          <input name="accountNumber" value={form.accountNumber} onChange={handleChange} placeholder="Account Number" />
          <div className="password-row">
            <input
              name="password"
              type={showPassword ? 'text' : 'password'}
              value={form.password}
              onChange={handleChange}
              onCopy={(event) => event.preventDefault()}
              onPaste={(event) => event.preventDefault()}
              placeholder="Password"
            />
            <button type="button" className="ghost-button inline" onClick={() => setShowPassword(!showPassword)}>
              {showPassword ? 'Hide' : 'Show'}
            </button>
          </div>
          <input
            name="confirmPassword"
            type={showPassword ? 'text' : 'password'}
            value={form.confirmPassword}
            onChange={handleChange}
            onCopy={(event) => event.preventDefault()}
            onPaste={(event) => event.preventDefault()}
            placeholder="Confirm Password"
          />

          {error && <p className="error-text">{error}</p>}
          {success && <p className="success-text">{success}</p>}

          <button className="primary-button" type="submit">
            Create Account
          </button>
        </form>

        <p className="auth-footer">
          Already registered? <Link to="/login">Login here</Link>
        </p>
      </div>
    </section>
  );
}

export default Signup;

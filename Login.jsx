import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { addNotification, getCurrentUser, getUsers, setCurrentUser, setUsers } from '../utils/storage';

function createCaptcha() {
  const first = Math.floor(Math.random() * 9) + 1;
  const second = Math.floor(Math.random() * 9) + 1;
  return {
    question: `${first} + ${second}`,
    answer: String(first + second),
  };
}

function Login({ onLogin }) {
  const navigate = useNavigate();
  const [form, setForm] = useState({ identifier: '', password: '', captcha: '', remember: true });
  const [error, setError] = useState('');
  const [captcha, setCaptcha] = useState(createCaptcha());
  const [attempts, setAttempts] = useState(0);
  const [locked, setLocked] = useState(false);

  useEffect(() => {
    const currentUser = getCurrentUser();
    if (currentUser) {
      navigate('/dashboard');
    }
  }, [navigate]);

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;
    setForm((currentForm) => ({
      ...currentForm,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (locked) {
      setError('Account is locked after 3 failed attempts.');
      return;
    }

    if (form.captcha.trim() !== captcha.answer) {
      setError('Captcha answer is incorrect.');
      setCaptcha(createCaptcha());
      return;
    }

    const users = getUsers();
    const match = users.find(
      (user) =>
        (user.email.toLowerCase() === form.identifier.toLowerCase() || user.accountNumber === form.identifier) &&
        user.password === form.password,
    );

    if (!match) {
      const nextAttempts = attempts + 1;
      setAttempts(nextAttempts);
      setError(`Invalid login. Attempt ${nextAttempts} of 3.`);

      if (nextAttempts >= 3) {
        setLocked(true);
        setError('Account locked after 3 failed attempts.');

        const nextUsers = users.map((user) => {
          const matchedUser = user.email.toLowerCase() === form.identifier.toLowerCase() || user.accountNumber === form.identifier;
          return matchedUser ? { ...user, locked: true } : user;
        });
        setUsers(nextUsers);
      }

      setCaptcha(createCaptcha());
      return;
    }

    if (match.locked) {
      setError('This account is locked. Please contact support.');
      return;
    }

    const nextUser = { ...match, lastLoginAt: new Date().toISOString() };
    setCurrentUser(nextUser);
    addNotification('Login successful.', 'success');
    onLogin(nextUser);
    setAttempts(0);
    navigate('/dashboard');
  };

  return (
    <section className="page-shell auth-page">
      <div className="auth-card login-card">
        <span className="eyebrow">Secure login</span>
        <h2>Login to your dashboard</h2>
        <p>Use your email or account number along with password and captcha.</p>

        <form className="auth-form" onSubmit={handleSubmit}>
          <input name="identifier" value={form.identifier} onChange={handleChange} placeholder="Email or Account Number" />
          <input
            name="password"
            type="password"
            value={form.password}
            onChange={handleChange}
            onCopy={(event) => event.preventDefault()}
            onPaste={(event) => event.preventDefault()}
            placeholder="Password"
          />
          <div className="captcha-box">
            <span>Solve captcha: {captcha.question} = ?</span>
            <input name="captcha" value={form.captcha} onChange={handleChange} placeholder="Captcha answer" />
          </div>
          <label className="checkbox-row">
            <input type="checkbox" name="remember" checked={form.remember} onChange={handleChange} />
            Remember me
          </label>

          {error && <p className="error-text">{error}</p>}

          <button className="primary-button" type="submit" disabled={locked}>
            Login Now
          </button>
        </form>

        <div className="demo-note">
          <p>Demo user: demo@bank.com / Bank@123</p>
        </div>

        <p className="auth-footer">
          New here? <Link to="/signup">Create an account</Link>
        </p>
      </div>
    </section>
  );
}

export default Login;

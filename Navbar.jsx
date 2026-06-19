import { Link, NavLink } from 'react-router-dom';
import NotificationBell from './NotificationBell';

function Navbar({ currentUser, onLogout, theme, onToggleTheme }) {
  return (
    <header className="navbar">
      <Link to="/" className="brand" aria-label="Fund Transfer System home">
        <span className="brand-mark">FT</span>
        <span>
          <strong>Fund Transfer</strong>
          <small>Secure banking demo</small>
        </span>
      </Link>

      <nav className="nav-links">
        <NavLink to="/" end>
          Home
        </NavLink>
        <NavLink to="/login">Login</NavLink>
        <NavLink to="/signup">Signup</NavLink>
        <NavLink to="/about">About</NavLink>
        {currentUser && <NavLink to="/dashboard">Dashboard</NavLink>}
      </nav>

      <div className="nav-actions">
        <button className="ghost-button" type="button" onClick={onToggleTheme}>
          {theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
        </button>
        {currentUser && <NotificationBell />}
        {currentUser && (
          <button className="primary-button small" type="button" onClick={onLogout}>
            Logout
          </button>
        )}
      </div>
    </header>
  );
}

export default Navbar;

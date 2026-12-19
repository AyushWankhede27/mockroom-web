import { Link, NavLink, useNavigate } from 'react-router-dom';
import Icon from '../Icon/index.js';
import ThemeToggle from '../ThemeToggle/index.js';
import { useAuth } from '../../context/AuthContext.jsx';
import './index.css';

const LINKS = [
  { to: '/dashboard', label: 'Home', icon: 'home' },
  { to: '/interview', label: 'Interview', icon: 'interview' },
  { to: '/feedback', label: 'Feedback', icon: 'feedback' },
  { to: '/history', label: 'History', icon: 'history' },
  { to: '/help', label: 'Help', icon: 'help' },
  { to: '/profile', label: 'Profile', icon: 'user' },
];

export default function Sidebar() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <aside className="rail">
      <Link to="/dashboard" className="rail__logo" aria-label="MockRoom home">
        <Icon name="interview" size={16} />
      </Link>

      <nav className="rail__nav" aria-label="Primary">
        {LINKS.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) => `rail__link${isActive ? ' is-active' : ''}`}
          >
            <span className="rail__dot">
              <Icon name={link.icon} size={18} />
            </span>
            <span>{link.label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="rail__spacer" />
      <div className="rail__tools">
        <ThemeToggle />
        <button className="rail__logout" onClick={handleLogout} aria-label="Sign out" title="Sign out">
          <Icon name="logout" size={18} />
        </button>
      </div>
    </aside>
  );
}

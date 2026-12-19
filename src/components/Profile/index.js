import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../Icon/index.js';
import StatCard from '../StatCard/index.js';
import { ROLES } from '../../data/mock.js';
import { useAuth } from '../../context/AuthContext.jsx';
import { api } from '../../services/api.js';
import './index.css';

const PREF_KEY = 'mockroom.prefs';

function readPrefs() {
  try {
    return JSON.parse(localStorage.getItem(PREF_KEY)) ?? {};
  } catch {
    return {};
  }
}

function writePrefs(prefs) {
  try {
    localStorage.setItem(PREF_KEY, JSON.stringify(prefs));
  } catch {
    // Storage can be blocked; the choice still applies for this visit.
  }
}

export default function Profile() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [sessions, setSessions] = useState([]);
  const [prefs, setPrefs] = useState(readPrefs);

  useEffect(() => {
    api.getSessions().then(setSessions);
  }, []);

  const initials = (user?.name ?? '')
    .split(/[\s._-]+/)
    .slice(0, 2)
    .map((part) => part[0] ?? '')
    .join('')
    .toUpperCase();

  const average = sessions.length
    ? Math.round(sessions.reduce((sum, s) => sum + s.score, 0) / sessions.length)
    : 0;
  const best = sessions.reduce((max, s) => Math.max(max, s.score), 0);

  const updatePref = (key, value) => {
    const next = { ...prefs, [key]: value };
    setPrefs(next);
    writePrefs(next);
  };

  const handleSignOut = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="page profile">
      <header className="page__head">
        <div>
          <p className="eyebrow">Profile</p>
          <h1>Your profile</h1>
          <p className="page__sub">Your account, practice stats and goals.</p>
        </div>
      </header>

      <div className="profile__grid">
        <section className="card profile__card">
          <span className="profile__avatar" aria-hidden="true">{initials || 'MR'}</span>
          <h2>{user?.name}</h2>
          <p className="muted">{user?.email}</p>

          <div className="profile__stats">
            <StatCard label="Interviews" value={sessions.length} />
            <StatCard label="Average" value={average} />
            <StatCard label="Best" value={best} />
          </div>

          <button className="btn btn-ghost btn-block" onClick={handleSignOut}>
            <Icon name="logout" size={16} /> Sign out
          </button>
        </section>

        <div className="profile__side">
          <section className="card">
            <h2>Practice goals</h2>
            <p className="muted profile__hint">Saved on this device.</p>
            <div className="profile__form">
              <label className="field">
                <span>Target role</span>
                <select
                  className="input"
                  value={prefs.targetRole ?? 'frontend'}
                  onChange={(e) => updatePref('targetRole', e.target.value)}
                >
                  {ROLES.map((r) => (
                    <option key={r.id} value={r.id}>{r.label}</option>
                  ))}
                </select>
              </label>

              <label className="field">
                <span>Sessions per week</span>
                <select
                  className="input"
                  value={prefs.weeklyGoal ?? 3}
                  onChange={(e) => updatePref('weeklyGoal', Number(e.target.value))}
                >
                  {[1, 2, 3, 4, 5, 6, 7].map((n) => (
                    <option key={n} value={n}>{n}</option>
                  ))}
                </select>
              </label>
            </div>
          </section>

          <section className="card">
            <h2>Account</h2>
            <div className="profile__row">
              <span>Name</span>
              <strong>{user?.name}</strong>
            </div>
            <div className="profile__row">
              <span>Email</span>
              <strong>{user?.email}</strong>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

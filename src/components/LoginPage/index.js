import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../Icon/index.js';
import LoginPreview from '../LoginPreview/index.js';
import ThemeToggle from '../ThemeToggle/index.js';
import { useAuth } from '../../context/AuthContext.jsx';
import './index.css';

const ROLE_NAMES = ['Frontend', 'Backend', 'Full Stack', 'Data Analyst', 'DevOps'];

export default function LoginPage() {
  const { login, register } = useAuth();
  const navigate = useNavigate();
  const [mode, setMode] = useState('signin');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const signingUp = mode === 'signup';
    if (signingUp && !name.trim()) {
      setError('Enter your name.');
      return;
    }
    if (!/^\S+@\S+\.\S+$/.test(email) || password.length < 8) {
      setError('Enter a valid email and a password of at least 8 characters.');
      return;
    }
    setBusy(true);
    setError('');
    try {
      if (signingUp) await register(name.trim(), email.trim(), password);
      else await login(email.trim(), password);
      navigate('/dashboard', { replace: true });
    } catch (err) {
      setError(err.message || 'Something went wrong. Try again.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="auth">

      <header className="auth__nav">
        <div className="auth__nav-inner">
          <span className="auth__logo">
            <span className="auth__mark">MR</span>
            MockRoom
          </span>
          <ThemeToggle />
        </div>
      </header>

      <main className="auth__wrap">
        <section className="auth__page">
          <div className="auth__story">
            <p className="auth__eyebrow">Voice · Code · Feedback</p>
            <h1 className="auth__headline">
              Practise the interview<br />
              you <em>actually</em> have to pass.
            </h1>
            <p className="auth__lede">
              Natalie asks role-based questions, listens while you think out loud,
              and scores you as you code. Practise whenever you want and keep a record of every attempt.
            </p>
            <LoginPreview />
            <div className="auth__roles">
              {ROLE_NAMES.map((r) => <span key={r}>{r}</span>)}
            </div>
          </div>

          <section className="auth__card">
            <h2>{mode === 'signup' ? 'Create your account' : 'Welcome back'}</h2>
            <p className="auth__sub">
              {mode === 'signup' ? 'Start practising in under a minute.' : 'Sign in to continue your practice.'}
            </p>

            <button type="button" className="auth__google">
              <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
                <path fill="#4285F4" d="M22.5 12.2c0-.8-.1-1.5-.2-2.2H12v4.2h5.9c-.3 1.3-1 2.5-2.2 3.3v2.7h3.6c2.1-1.9 3.2-4.8 3.2-8z" />
                <path fill="#34A853" d="M12 23c3 0 5.5-1 7.3-2.7l-3.6-2.7c-1 .7-2.2 1.1-3.7 1.1-2.9 0-5.3-1.9-6.2-4.6H2.1v2.8C3.9 20.6 7.7 23 12 23z" />
                <path fill="#FBBC05" d="M5.8 14.1c-.2-.7-.4-1.4-.4-2.1s.1-1.5.4-2.1V7.1H2.1C1.4 8.5 1 10.2 1 12s.4 3.5 1.1 4.9l3.7-2.8z" />
                <path fill="#EA4335" d="M12 5.4c1.6 0 3.1.6 4.2 1.6l3.2-3.2C17.5 2.1 15 1 12 1 7.7 1 3.9 3.4 2.1 7.1l3.7 2.8C6.7 7.3 9.1 5.4 12 5.4z" />
              </svg>
              Continue with Google
            </button>

            <div className="auth__divider">or</div>

            {error && <div className="auth__error" role="alert">{error}</div>}

            <form onSubmit={handleSubmit} noValidate>
              {mode === 'signup' && (
                <label className="auth__field">
                  <span>Full name</span>
                  <div className="auth__input-wrap">
                    <Icon name="user" size={17} />
                    <input
                      className="auth__input"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      autoComplete="name"
                    />
                  </div>
                </label>
              )}

              <label className="auth__field">
                <span>Email</span>
                <div className="auth__input-wrap">
                  <Icon name="mail" size={17} />
                  <input
                    className="auth__input"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@college.edu"
                    autoComplete="email"
                  />
                </div>
              </label>

              <label className="auth__field">
                <span>Password {mode === 'signin' && <a href="#forgot">Forgot?</a>}</span>
                <div className="auth__input-wrap">
                  <Icon name="lock" size={17} />
                  <input
                    className="auth__input has-toggle"
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="At least 8 characters"
                    autoComplete={mode === 'signup' ? 'new-password' : 'current-password'}
                  />
                  <button
                    type="button"
                    className="auth__toggle"
                    onClick={() => setShowPassword((s) => !s)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    <Icon name="eye" size={17} />
                  </button>
                </div>
              </label>

              <label className="auth__check">
                <input type="checkbox" /> Keep me signed in
              </label>

              <button className="auth__submit" type="submit" disabled={busy}>
                {busy ? 'Please wait…' : mode === 'signup' ? 'Create account' : 'Sign in'}
                {!busy && <Icon name="arrow" size={16} />}
              </button>
            </form>

            <p className="auth__signup">
              {mode === 'signup' ? 'Already have an account? ' : 'New to MockRoom? '}
              <button
                type="button"
                className="auth__link-btn"
                onClick={() => { setMode(mode === 'signup' ? 'signin' : 'signup'); setError(''); }}
              >
                {mode === 'signup' ? 'Sign in' : 'Create a free account'}
              </button>
            </p>
            <p className="auth__foot">Free · Practise at your own pace</p>
          </section>
        </section>
      </main>
    </div>
  );
}

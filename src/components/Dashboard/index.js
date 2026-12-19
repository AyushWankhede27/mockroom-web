import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Icon from '../Icon/index.js';
import StatCard from '../StatCard/index.js';
import { QUESTIONS, ROLES } from '../../data/mock.js';
import { useAuth } from '../../context/AuthContext.jsx';
import { api } from '../../services/api.js';
import './index.css';

export default function Dashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [sessions, setSessions] = useState([]);

  useEffect(() => {
    api.getSessions().then(setSessions);
  }, []);

  const latest = sessions[0]?.score ?? 0;
  const first = sessions.at(-1)?.score ?? latest;
  const change = first ? Math.round(((latest - first) / first) * 100) : 0;
  const firstName = user?.name?.split(' ')[0];

  return (
    <div className="page dashboard">
      <header className="page__head">
        <div>
          <h1>Hi{firstName ? `, ${firstName}` : ''}</h1>
          <p className="page__sub">Practise a role, or pick up where you left off.</p>
        </div>
        <button className="btn btn-primary" onClick={() => navigate('/interview')}>
          Start an interview <Icon name="arrow" size={16} />
        </button>
      </header>

      <section className="dashboard__stats">
        <StatCard label="Interviews completed" value={sessions.length} />
        <StatCard label="Latest score" value={latest} suffix="/100" />
        <StatCard label="Change since first session" value={`${change > 0 ? '+' : ''}${change}%`} icon="trend" />
      </section>

      <section>
        <div className="section-head">
          <h2>Featured roles</h2>
          <Link to="/interview">See all</Link>
        </div>
        <div className="dashboard__featured">
          {ROLES.slice(0, 4).map((role) => (
            <article key={role.id} className="card role-tile">
              <span className="role-tile__icon">
                <Icon name="interview" size={20} />
              </span>
              <h3>{role.label}</h3>
              <p className="muted">{role.desc}</p>
              <div className="role-tile__foot">
                <span className="pill">{QUESTIONS[role.id]?.length ?? 0} questions</span>
                <button className="btn btn-primary btn-sm" onClick={() => navigate(`/interview/${role.id}`)}>
                  Start
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section>
        <div className="section-head">
          <h2>Your recent practice</h2>
          <Link to="/history">View all</Link>
        </div>
        {sessions.length ? (
          <div className="dashboard__recent">
            {sessions.slice(0, 3).map((s) => (
              <Link key={s.id} to={`/feedback/${s.id}`} className="card progress-card">
                <div>
                  <p className="progress-card__role">{s.role}</p>
                  <h3>{s.topic}</h3>
                  <p className="muted">{s.date}</p>
                </div>
                <div className="progress-card__bar" aria-hidden="true">
                  <span style={{ width: `${s.score}%` }} />
                </div>
                <p className="progress-card__meta">{s.score}/100 overall</p>
              </Link>
            ))}
          </div>
        ) : (
          <p className="card empty">No interviews yet. Start one above to see your progress here.</p>
        )}
      </section>
    </div>
  );
}

import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../Icon/index.js';
import StatCard from '../StatCard/index.js';
import HistoryList from '../HistoryList/index.js';
import ScoreCard from '../ScoreCard/index.js';
import { ROLES } from '../../data/mock.js';
import { api } from '../../services/api.js';
import './index.css';

const CATEGORIES = [
  ['technical', 'Technical accuracy'],
  ['communication', 'Communication'],
  ['confidence', 'Confidence'],
  ['problemSolving', 'Problem solving'],
  ['completeness', 'Completeness'],
];

export default function HistoryPage() {
  const [sessions, setSessions] = useState([]);
  const [filter, setFilter] = useState('all');
  const [selectedId, setSelectedId] = useState(null);

  useEffect(() => {
    api.getSessions().then(setSessions);
  }, []);

  const visible = filter === 'all' ? sessions : sessions.filter((s) => s.roleId === filter);
  const selected = visible.find((s) => s.id === selectedId) ?? visible[0] ?? null;
  const average = visible.length
    ? Math.round(visible.reduce((sum, s) => sum + s.score, 0) / visible.length)
    : 0;
  const best = visible.reduce((max, s) => Math.max(max, s.score), 0);

  const filters = [{ id: 'all', label: 'All roles' }, ...ROLES];

  return (
    <div className="page history-page">
      <header className="page__head">
        <div>
          <p className="eyebrow">History</p>
          <h1>Your interviews</h1>
          <p className="page__sub">Every session, scored and saved.</p>
        </div>
      </header>

      <div className="history-page__filters" role="group" aria-label="Filter by role">
        {filters.map((f) => (
          <button
            key={f.id}
            type="button"
            className={`chip-btn${filter === f.id ? ' is-on' : ''}`}
            aria-pressed={filter === f.id}
            onClick={() => {
              setFilter(f.id);
              setSelectedId(null);
            }}
          >
            {f.label}
          </button>
        ))}
      </div>

      <section className="history-page__stats">
        <StatCard label="Sessions" value={visible.length} />
        <StatCard label="Average score" value={average} suffix="/100" />
        <StatCard label="Best score" value={best} suffix="/100" />
      </section>

      <div className="history-page__layout">
        <HistoryList items={visible} selectedId={selected?.id} onSelect={setSelectedId} />

        <aside className="card history__detail">
          {selected ? (
            <>
              <p className="eyebrow">{selected.role} · {selected.date}</p>
              <h2>{selected.topic}</h2>
              <p className="history__score">
                {selected.score}
                <span>/100</span>
              </p>
              <div className="history__cats">
                {CATEGORIES.map(([key, label]) => (
                  <ScoreCard key={key} label={label} value={selected.categories[key]} />
                ))}
              </div>
              <p className="history__summary">{selected.summary}</p>
              <div className="history__actions">
                <Link className="btn btn-ghost" to={`/feedback/${selected.id}`}>
                  Open full report <Icon name="arrow" size={15} />
                </Link>
                <Link className="btn btn-primary" to={`/interview/${selected.roleId}`}>
                  Practise again
                </Link>
              </div>
            </>
          ) : (
            <p className="empty">Pick a role above to see its sessions.</p>
          )}
        </aside>
      </div>
    </div>
  );
}

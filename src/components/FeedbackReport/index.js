import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import Icon from '../Icon/index.js';
import ScoreCard from '../ScoreCard/index.js';
import { api } from '../../services/api.js';
import './index.css';

const CATEGORIES = [
  ['technical', 'Technical accuracy'],
  ['communication', 'Communication'],
  ['confidence', 'Confidence'],
  ['problemSolving', 'Problem solving'],
  ['completeness', 'Completeness'],
];

export default function FeedbackReport() {
  const { sessionId } = useParams();
  const [data, setData] = useState(null);
  const [missing, setMissing] = useState(false);

  useEffect(() => {
    let alive = true;
    setData(null);
    setMissing(false);
    const load = sessionId ? api.getSession(sessionId) : api.getSessions().then((list) => list[0] ?? null);
    load
      .then((d) => {
        if (!alive) return;
        if (d) setData(d);
        else setMissing(true);
      })
      .catch(() => alive && setMissing(true));
    return () => {
      alive = false;
    };
  }, [sessionId]);

  if (missing) {
    return (
      <div className="page">
        <div className="card empty">
          <p>No feedback yet. Finish an interview to see your report here.</p>
          <Link className="btn btn-primary" to="/interview">Start an interview</Link>
        </div>
      </div>
    );
  }

  if (!data) {
    return <div className="page"><p className="muted">Loading your report…</p></div>;
  }

  return (
    <div className="page report">
      <header className="page__head">
        <div>
          <p className="eyebrow">{data.role} · {data.date}</p>
          <h1>Feedback report</h1>
          <p className="page__sub">{data.topic}</p>
        </div>
        <Link className="btn btn-ghost" to="/history">All sessions</Link>
      </header>

      <section className="card report__overall">
        <div>
          <p className="eyebrow">Overall score</p>
          <p className="report__score">
            {data.score}
            <span>/100</span>
          </p>
        </div>
        <p className="report__summary">{data.summary}</p>
      </section>

      <section className="report__scores">
        {CATEGORIES.map(([key, label]) => (
          <ScoreCard key={key} label={label} value={data.categories[key]} />
        ))}
      </section>

      <section className="report__cols">
        <div className="card">
          <h2><Icon name="check" size={18} /> Strengths</h2>
          <ul className="report__list">
            {data.strengths.map((s) => <li key={s}>{s}</li>)}
          </ul>
        </div>
        <div className="card">
          <h2><Icon name="trend" size={18} /> Improve next</h2>
          <ul className="report__list">
            {data.improvements.map((s) => <li key={s}>{s}</li>)}
          </ul>
        </div>
      </section>

      {data.excerpts?.length > 0 && (
        <section className="card">
          <h2>Answer excerpts</h2>
          {data.excerpts.map((e) => (
            <blockquote key={e.q} className="report__quote">
              <span>{e.q}</span>
              {e.a}
            </blockquote>
          ))}
        </section>
      )}
    </div>
  );
}

import './index.css';

export default function HistoryList({ items, selectedId, onSelect }) {
  if (!items.length) {
    return <p className="empty card">No interviews match this filter.</p>;
  }

  return (
    <ul className="history-list">
      {items.map((s) => {
        const selected = s.id === selectedId;
        return (
          <li key={s.id}>
            <button
              type="button"
              className={`card history-row${selected ? ' is-selected' : ''}`}
              aria-pressed={selected}
              onClick={() => onSelect(s.id)}
            >
              <span className="history-row__main">
                <span className="history-row__role">{s.role}</span>
                <strong className="history-row__topic">{s.topic}</strong>
                <span className="history-row__date">{s.date}</span>
              </span>
              <span className="history-row__bar" aria-hidden="true">
                <span style={{ width: `${s.score}%` }} />
              </span>
              <span className="history-row__score">{s.score}</span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}

import './index.css';

export default function ScoreCard({ label, value }) {
  const band = value >= 75 ? 'high' : value >= 60 ? 'mid' : 'low';
  return (
    <div className={`score-card score-card--${band}`}>
      <div className="score-card__top">
        <span>{label}</span>
        <strong>{value}</strong>
      </div>
      <div className="score-card__bar" role="meter" aria-label={label} aria-valuemin={0} aria-valuemax={100} aria-valuenow={value}>
        <span style={{ width: `${value}%` }} />
      </div>
    </div>
  );
}

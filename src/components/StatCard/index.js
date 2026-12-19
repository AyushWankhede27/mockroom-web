import Icon from '../Icon/index.js';
import './index.css';

export default function StatCard({ label, value, suffix, icon }) {
  return (
    <div className="card stat">
      {icon && (
        <span className="stat__icon">
          <Icon name={icon} size={18} />
        </span>
      )}
      <p className="stat__value">
        {value}
        {suffix && <small>{suffix}</small>}
      </p>
      <p className="stat__label">{label}</p>
    </div>
  );
}

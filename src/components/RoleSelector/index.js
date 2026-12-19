import { ROLES } from '../../data/mock.js';
import './index.css';

export default function RoleSelector({ value, onChange }) {
  return (
    <div className="role-selector">
      {ROLES.map((role) => {
        const selected = value === role.id;
        return (
          <button
            key={role.id}
            type="button"
            className={`role-option${selected ? ' is-selected' : ''}`}
            aria-pressed={selected}
            onClick={() => onChange(role.id)}
          >
            <strong>{role.label}</strong>
            <span>{role.desc}</span>
          </button>
        );
      })}
    </div>
  );
}

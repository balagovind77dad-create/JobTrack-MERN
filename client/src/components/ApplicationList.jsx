import { STATUSES } from '../api.js';

export default function ApplicationList({ items, onEdit, onDelete, onStatusChange }) {
  if (!items.length) return <p className="empty">No applications found.</p>;
  return (
    <ul className="list">
      {items.map((a) => (
        <li key={a._id} className="card item">
          <div className="item-head">
            <div>
              <strong>{a.company}</strong>
              <div>{a.role}</div>
              <small>
                {new Date(a.appliedDate).toLocaleDateString()}
                {a.location ? ` \u00b7 ${a.location}` : ''}
              </small>
            </div>
            <select className={`badge ${a.status}`} value={a.status} onChange={(e) => onStatusChange(a, e.target.value)} aria-label="Change status">
              {STATUSES.map((s) => <option key={s}>{s}</option>)}
            </select>
          </div>
          {a.notes && <p className="notes">{a.notes}</p>}
          <div className="row">
            {a.link && <a href={a.link} target="_blank" rel="noreferrer">Job link</a>}
            <button className="secondary" onClick={() => onEdit(a)}>Edit</button>
            <button className="danger" onClick={() => onDelete(a)}>Delete</button>
          </div>
        </li>
      ))}
    </ul>
  );
}

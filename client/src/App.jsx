import { useCallback, useEffect, useState } from 'react';
import { api, STATUSES } from './api.js';
import ApplicationForm from './components/ApplicationForm.jsx';
import ApplicationList from './components/ApplicationList.jsx';

export default function App() {
  const [items, setItems] = useState([]);
  const [stats, setStats] = useState(null);
  const [status, setStatus] = useState('');
  const [q, setQ] = useState('');
  const [editing, setEditing] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    setError('');
    try {
      const [list, st] = await Promise.all([api.list({ status, q }), api.stats()]);
      setItems(list);
      setStats(st);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [status, q]);

  // debounce search/filter changes
  useEffect(() => {
    const t = setTimeout(load, 250);
    return () => clearTimeout(t);
  }, [load]);

  async function handleSubmit(payload) {
    if (editing) {
      await api.update(editing._id, payload);
      setEditing(null);
    } else {
      await api.create(payload);
    }
    await load();
  }

  async function handleStatusChange(a, newStatus) {
    try {
      await api.update(a._id, { status: newStatus });
      await load();
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleDelete(a) {
    if (!window.confirm(`Delete ${a.role} at ${a.company}?`)) return;
    try {
      await api.remove(a._id);
      if (editing?._id === a._id) setEditing(null);
      await load();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="container">
      <header>
        <h1>JobTrack</h1>
        <p>Keep track of every internship and job application in one place.</p>
      </header>

      {stats && (
        <div className="stats">
          <div className="stat"><b>{stats.total}</b><span>Total</span></div>
          {STATUSES.map((s) => <div key={s} className="stat"><b>{stats[s]}</b><span>{s}</span></div>)}
        </div>
      )}

      <div className="layout">
        <ApplicationForm editing={editing} onSubmit={handleSubmit} onCancel={() => setEditing(null)} />
        <section>
          <div className="row filters">
            <input placeholder="Search company or role" value={q} onChange={(e) => setQ(e.target.value)} />
            <select value={status} onChange={(e) => setStatus(e.target.value)}>
              <option value="">All statuses</option>
              {STATUSES.map((s) => <option key={s}>{s}</option>)}
            </select>
          </div>
          {error && <p className="error" role="alert">{error}</p>}
          {loading ? <p>Loading...</p> : (
            <ApplicationList items={items} onEdit={setEditing} onDelete={handleDelete} onStatusChange={handleStatusChange} />
          )}
        </section>
      </div>
    </div>
  );
}

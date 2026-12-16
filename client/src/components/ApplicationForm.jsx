import { useEffect, useState } from 'react';
import { STATUSES } from '../api.js';

const empty = { company: '', role: '', status: 'Applied', appliedDate: '', location: '', link: '', notes: '' };
const toDateInput = (d) => (d ? new Date(d).toISOString().slice(0, 10) : '');

export default function ApplicationForm({ editing, onSubmit, onCancel }) {
  const [form, setForm] = useState(empty);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setForm(editing ? { ...empty, ...editing, appliedDate: toDateInput(editing.appliedDate) } : empty);
    setError('');
  }, [editing]);

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  async function handleSubmit(e) {
    e.preventDefault();
    if (!form.company.trim() || !form.role.trim()) return setError('Company and role are required.');
    if (form.link && !/^https?:\/\/\S+$/i.test(form.link)) return setError('Link must start with http:// or https://');
    setSaving(true);
    setError('');
    try {
      const payload = { ...form };
      if (!payload.appliedDate) delete payload.appliedDate;
      await onSubmit(payload);
      if (!editing) setForm(empty);
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <form className="card form" onSubmit={handleSubmit}>
      <h2>{editing ? 'Edit application' : 'Add application'}</h2>
      {error && <p className="error" role="alert">{error}</p>}
      <label>Company *<input value={form.company} onChange={set('company')} maxLength={100} /></label>
      <label>Role *<input value={form.role} onChange={set('role')} maxLength={100} /></label>
      <div className="row">
        <label>Status
          <select value={form.status} onChange={set('status')}>
            {STATUSES.map((s) => <option key={s}>{s}</option>)}
          </select>
        </label>
        <label>Applied on<input type="date" value={form.appliedDate} onChange={set('appliedDate')} /></label>
      </div>
      <label>Location<input value={form.location} onChange={set('location')} maxLength={100} /></label>
      <label>Job link<input value={form.link} onChange={set('link')} placeholder="https://..." /></label>
      <label>Notes<textarea rows={3} value={form.notes} onChange={set('notes')} maxLength={1000} /></label>
      <div className="row">
        <button type="submit" disabled={saving}>{saving ? 'Saving...' : editing ? 'Update' : 'Add'}</button>
        {editing && <button type="button" className="secondary" onClick={onCancel}>Cancel</button>}
      </div>
    </form>
  );
}

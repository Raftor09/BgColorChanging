import React from 'react';
import { branches, plans, students } from '../store/data.js';

export default function StudentForm({ user, editing, setEditing }) {
  const empty = { name: '', sex: '', age: '', location: '', phone: '', weight: '', height: '', plan: '', start: '', end: '', branchId: user.role === 'admin' ? '' : user.branchId };
  const [d, setD] = React.useState(editing ? { ...editing } : empty);
  const [msg, setMsg] = React.useState('');
  const availBranches = user.role === 'admin' ? branches : branches.filter(b => b.id === user.branchId);
  const submit = e => {
    e.preventDefault();
    if (editing) {
      Object.assign(editing, d); setMsg('Student updated!'); setEditing && setEditing(null); return;
    }
    students.push({ id: Date.now().toString(), ...d, active: true });
    setMsg('Student added!'); setD(empty);
  };
  return (
    <form className="modern" onSubmit={submit}>
      <h4 style={{ color: '#0781f4', marginTop: 0 }}>{editing ? 'Edit Member' : 'Add New Member'}</h4>
      <label>Name</label><input value={d.name} onChange={e => setD({ ...d, name: e.target.value })} required />
      <label>Sex</label><select value={d.sex} onChange={e => setD({ ...d, sex: e.target.value })} required>
        <option value="">Select</option><option>Male</option><option>Female</option><option>Other</option></select>
      <label>Age</label><input type="number" min="1" max="110" value={d.age} onChange={e => setD({ ...d, age: e.target.value })} required />
      <label>Location</label><input value={d.location} onChange={e => setD({ ...d, location: e.target.value })} required />
      <label>Phone</label><input pattern="\\d{10,}" maxLength="15" value={d.phone}
        onChange={e => setD({ ...d, phone: e.target.value.replace(/[^0-9]/g, '') })} required />
      <label>Weight (kg)</label><input type="number" value={d.weight} onChange={e => setD({ ...d, weight: e.target.value })} required />
      <label>Height (cm)</label><input type="number" value={d.height} onChange={e => setD({ ...d, height: e.target.value })} required />
      <label>Plan</label><select value={d.plan} onChange={e => setD({ ...d, plan: e.target.value })} required>
        <option value="">Select</option>{plans.map(p => <option key={p.id} value={p.id}>{p.name} (₹{p.price})</option>)}
      </select>
      <label>Start Date</label><input type="date" value={d.start} onChange={e => setD({ ...d, start: e.target.value })} required />
      <label>End Date</label><input type="date" value={d.end} onChange={e => setD({ ...d, end: e.target.value })} required />
      {user.role === 'admin' && <>
        <label>Branch</label><select value={d.branchId} onChange={e => setD({ ...d, branchId: e.target.value })} required>
          <option value="">Select</option>{availBranches.map(b => <option key={b.id} value={b.id}>{b.name}</option>)}
        </select></>}
      <button>{editing ? 'Save Changes' : 'Add Member'}</button>{msg && <div className="msg">{msg}</div>}
    </form>
  );
}
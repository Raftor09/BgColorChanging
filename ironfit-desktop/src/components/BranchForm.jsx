import React from 'react';
import { branches, users } from '../store/data.js';

export default function BranchForm() {
  const [d, setD] = React.useState({ id: '', name: '', user: '', pass: '' });
  const [msg, setMsg] = React.useState('');
  const submit = e => {
    e.preventDefault();
    if (branches.some(b => b.id === d.id)) { setMsg('Branch ID exists'); return; }
    branches.push({ id: d.id, name: d.name });
    users.push({ role: 'branch', username: d.user, password: d.pass, branchId: d.id });
    setMsg('Branch & user created'); setD({ id: '', name: '', user: '', pass: '' });
  };
  return (<form className="modern" onSubmit={submit}>
    <h4 style={{ color: '#0781f4', marginTop: 0 }}>Add Branch (+User)</h4>
    <label>ID</label><input value={d.id} onChange={e => setD({ ...d, id: e.target.value })} required />
    <label>Name</label><input value={d.name} onChange={e => setD({ ...d, name: e.target.value })} required />
    <label>Username</label><input value={d.user} onChange={e => setD({ ...d, user: e.target.value })} required />
    <label>Password</label><input type="password" value={d.pass} onChange={e => setD({ ...d, pass: e.target.value })} required />
    <button>Add Branch</button>{msg && <div className="msg">{msg}</div>}
  </form>);
}
import React from 'react';
import { users } from '../store/data.js';

export default function Login({ setUser }) {
  const [role, setRole] = React.useState('admin');
  const [u, setU] = React.useState('');
  const [p, setP] = React.useState('');
  const [err, setErr] = React.useState('');

  const submit = (e) => {
    e.preventDefault();
    const found = users.find(x => x.role === role && x.username === u && x.password === p);
    if (!found) { setErr('Wrong username or password'); return; }
    setErr(''); setUser(found);
  };

  return (<>
    <h3 style={{ color: '#0074d9' }}>Welcome to IronFit Gym</h3>
    <form className="modern" onSubmit={submit}>
      <div>
        <label><input type="radio" value="admin" checked={role === 'admin'} onChange={() => setRole('admin')} /> Admin</label>
        <label style={{ marginLeft: 20 }}><input type="radio" value="branch" checked={role === 'branch'} onChange={() => setRole('branch')} /> Branch User</label>
      </div>
      <label>Username</label><input value={u} onChange={e => setU(e.target.value)} required />
      <label>Password</label><input type="password" value={p} onChange={e => setP(e.target.value)} required />
      {err && <div className="err">{err}</div>}
      <button style={{ marginTop: 12, width: 140 }}>Login</button>
    </form>
  </>);
}
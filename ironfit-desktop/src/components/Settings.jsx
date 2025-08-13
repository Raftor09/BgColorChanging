import React from 'react';
import { users } from '../store/data.js';

export default function Settings({ user }) {
  const isAdmin = user.role === 'admin';
  const [msg, setMsg] = React.useState('');
  const [old, setOld] = React.useState('');
  const [nw, setNw] = React.useState('');
  const [name, setName] = React.useState(user.name || '');
  const save = e => {
    e.preventDefault();
    const me = users.find(u => u.username === user.username && u.role === 'admin');
    if (!me || me.password !== old) { setMsg('Incorrect current password'); return; }
    me.password = nw; me.name = name; setMsg('Updated!');
  };
  return (<>
    <h4 style={{ color: '#0781f4' }}>Settings</h4>
    {isAdmin ? <form className="modern" onSubmit={save}>
      <label>Name</label><input value={name} onChange={e => setName(e.target.value)} required />
      <label>Current Password</label><input type="password" value={old} onChange={e => setOld(e.target.value)} required />
      <label>New Password</label><input type="password" value={nw} onChange={e => setNw(e.target.value)} required />
      <button>Save</button>{msg && <div className="msg">{msg}</div>}
    </form> : <div className="modern">
      <p><strong>Username:</strong> {user.username}</p>
      <p>Contact admin to change your password.</p>
    </div>}
  </>);
}
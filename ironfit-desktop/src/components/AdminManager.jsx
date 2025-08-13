import React from 'react';
import { users } from '../store/data.js';
import Modal from './Modal.jsx';

export default function AdminManager({ current }) {
  const [edit, setEdit] = React.useState(null);
  const [d, setD] = React.useState({ name: '', user: '', pass: '' });
  const del = u => {
    if (u.username === current.username || !confirm('Delete admin?')) return;
    users.splice(users.findIndex(x => x.username === u.username), 1);
  };
  const add = e => { e.preventDefault(); users.push({ role: 'admin', username: d.user, password: d.pass, name: d.name }); setD({ name: '', user: '', pass: '' }); };
  const save = e => { e.preventDefault(); Object.assign(edit, { name: d.name, password: d.pass }); setEdit(null); };
  return (<>
    <h4 style={{ color: '#0781f4' }}>Admins</h4>
    <table><thead><tr><th>Name</th><th>Username</th><th>Actions</th></tr></thead>
      <tbody>{users.filter(u => u.role === 'admin').map(u => <tr key={u.username}>
        <td>{u.name}</td><td>{u.username}</td><td>
          <button className="icon-btn edit" onClick={() => { setEdit(u); setD({ ...u, user: u.username, pass: u.password }); }}>✏️</button>
          <button className="icon-btn del" onClick={() => del(u)}>🗑️</button>
        </td></tr>)}</tbody></table>
    <h5 style={{ marginTop: 24 }}>Add Admin</h5><form onSubmit={add}>
      <input placeholder="Name" value={d.name} onChange={e => setD({ ...d, name: e.target.value })} required />
      <input placeholder="Username" value={d.user} onChange={e => setD({ ...d, user: e.target.value })} required />
      <input placeholder="Password" type="password" value={d.pass} onChange={e => setD({ ...d, pass: e.target.value })} required />
      <button>Add Admin</button>
    </form>
    {edit && <Modal onClose={() => setEdit(null)}>
      <h4>Edit Admin {edit.username}</h4><form onSubmit={save}>
        <label>Name</label><input value={d.name} onChange={e => setD({ ...d, name: e.target.value })} required />
        <label>Password</label><input type="password" value={d.pass} onChange={e => setD({ ...d, pass: e.target.value })} required />
        <button>Save</button>
      </form></Modal>}
  </>);
}
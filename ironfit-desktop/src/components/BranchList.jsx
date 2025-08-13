import React from 'react';
import { branches, users, students } from '../store/data.js';
import Modal from './Modal.jsx';

export default function BranchList() {
  const [editB, setEditB] = React.useState(null);
  const [name, setName] = React.useState('');
  const [msg, setMsg] = React.useState('');
  const delBranch = id => {
    if (!confirm('Delete this branch?')) return;
    branches.splice(branches.findIndex(b => b.id === id), 1);
    users.forEach(u => { if (u.branchId === id) delete u.branchId; });
    students.forEach(s => { if (s.branchId === id) delete s.branchId; });
    setMsg('Branch deleted');
  };
  const save = e => { e.preventDefault(); editB.name = name; setMsg('Branch updated'); setEditB(null); };
  return (<>
    <h4 style={{ color: '#0781f4' }}>Branches</h4>{msg && <div className="msg">{msg}</div>}
    <table><thead><tr><th>ID</th><th>Name</th><th>Actions</th></tr></thead>
      <tbody>{branches.map(b => <tr key={b.id}><td>{b.id}</td><td>{b.name}</td><td>
        <button className="icon-btn edit" onClick={() => { setEditB(b); setName(b.name); }}>✏️</button>
        <button className="icon-btn del" onClick={() => delBranch(b.id)}>🗑️</button>
      </td></tr>)}</tbody></table>
    {editB && <Modal onClose={() => setEditB(null)}>
      <h4>Edit Branch {editB.id}</h4>
      <form onSubmit={save}>
        <label>Name</label><input value={name} onChange={e => setName(e.target.value)} required
          style={{ width: '100%', padding: 8, margin: '6px 0 12px 0' }} />
        <button style={{ padding: '.5em 1.2em' }}>Save</button>
      </form>
    </Modal>}
  </>);
}
import React from 'react';
import { students, plans, branches, daysLeft, formatDate } from '../store/data.js';
import Modal from './Modal.jsx';
import StudentForm from './StudentForm.jsx';

export default function StudentList({ user }) {
  const [q, setQ] = React.useState('');
  const [editObj, setEditObj] = React.useState(null);
  const filtered = students.filter(s => (user.role === 'admin' || s.branchId === user.branchId) &&
    (s.name.toLowerCase().includes(q.toLowerCase()) || s.phone.includes(q)))
    .sort((a, b) => daysLeft(a.end) - daysLeft(b.end));
  const colorBadge = dl => dl <= 0 ? 'red' : dl <= 7 ? 'orange' : 'green';
  return (<>
    <h4 style={{ color: '#0781f4' }}>Member Directory</h4>
    <input style={{ padding: '.55em', width: '320px', border: '1.5px solid #b6d3f7', borderRadius: '7px' }}
      placeholder="Search name or phone" value={q} onChange={e => setQ(e.target.value)} />
    <div className="card-list">
      {filtered.length === 0 ? <div style={{ marginTop: '2em', color: '#777' }}>No members found.</div> :
        filtered.map(s => {
          const dl = daysLeft(s.end), badge = colorBadge(dl);
          return (<div className="student-card" key={s.id}>
            <h4>{s.name}
              <button className="icon-btn edit" title="Edit" onClick={() => setEditObj(s)}>✏️</button>
            </h4>
            <div>Sex: <b>{s.sex}</b> | Age: <b>{s.age}</b></div>
            <div>Phone: <b>{s.phone}</b></div>
            <div>Location: <b>{s.location}</b></div>
            <div>Weight: <b>{s.weight} kg</b> | Height: <b>{s.height} cm</b></div>
            <div>Plan: <b>{plans.find(p => p.id === s.plan)?.name}</b></div>
            <div>Membership: <b>{formatDate(s.start)}</b> – <b>{formatDate(s.end)}</b>
              <span className={`badge ${badge}`}>{dl <= 0 ? 'Expired' : dl + ' days'}</span></div>
            <div>Branch: <b>{branches.find(b => b.id === s.branchId)?.name || '—'}</b></div>
          </div>);
        })}
    </div>
    {editObj && <Modal onClose={() => setEditObj(null)}>
      <StudentForm user={user} editing={editObj} setEditing={setEditObj} />
    </Modal>}
  </>);
}
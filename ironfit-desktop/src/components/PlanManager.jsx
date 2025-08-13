import React from 'react';
import { plans } from '../store/data.js';
import Modal from './Modal.jsx';

export default function PlanManager() {
  const [edit, setEdit] = React.useState(null);
  const [name, setName] = React.useState('');
  const [price, setPrice] = React.useState('');
  const del = id => { if (confirm('Delete plan?')) plans.splice(plans.findIndex(p => p.id === id), 1); };
  const save = e => { e.preventDefault(); edit.name = name; edit.price = +price; setEdit(null); };
  const add = e => { e.preventDefault(); const id = Date.now().toString(36); plans.push({ id, name, price: +price }); setName(''); setPrice(''); };
  return (<>
    <h4 style={{ color: '#0781f4' }}>Edit Plans</h4>
    <table><thead><tr><th>Name</th><th>Price</th><th>Actions</th></tr></thead>
      <tbody>{plans.map(p => <tr key={p.id}><td>{p.name}</td><td>₹{p.price}</td><td>
        <button className="icon-btn edit" onClick={() => { setEdit(p); setName(p.name); setPrice(p.price); }}>✏️</button>
        <button className="icon-btn del" onClick={() => del(p.id)}>🗑️</button>
      </td></tr>)}</tbody></table>
    <h5 style={{ marginTop: 24 }}>Add Plan</h5>
    <form onSubmit={add}>
      <input placeholder="Name" value={name} onChange={e => setName(e.target.value)} required />
      <input type="number" placeholder="Price" value={price} onChange={e => setPrice(e.target.value)} required />
      <button>Add</button>
    </form>
    {edit && <Modal onClose={() => setEdit(null)}>
      <h4>Edit Plan</h4><form onSubmit={save}>
        <label>Name</label><input value={name} onChange={e => setName(e.target.value)} required />
        <label>Price</label><input type="number" value={price} onChange={e => setPrice(e.target.value)} required />
        <button>Save</button>
      </form></Modal>}
  </>);
}
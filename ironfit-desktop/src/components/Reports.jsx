import React from 'react';
import { plans, students, daysLeft } from '../store/data.js';

export default function Reports() {
  const rows = plans.map(p => {
    const arr = students.filter(s => s.plan === p.id);
    return { plan: p.name, count: arr.length, active: arr.filter(s => daysLeft(s.end) > 0).length, revenue: p.price * arr.length };
  });
  return (<>
    <h4 style={{ color: '#0781f4' }}>Subscription-Wise Report</h4>
    <table><thead><tr><th>Plan</th><th>Members</th><th>Active</th><th>Revenue (₹)</th></tr></thead>
      <tbody>{rows.map(r => <tr key={r.plan}><td>{r.plan}</td><td>{r.count}</td>
        <td>{r.active}</td><td>{r.revenue}</td></tr>)}</tbody></table>
  </>);
}
import React from 'react';
import StudentList from './StudentList.jsx';
import StudentForm from './StudentForm.jsx';
import Reports from './Reports.jsx';
import BranchList from './BranchList.jsx';
import BranchForm from './BranchForm.jsx';
import PlanManager from './PlanManager.jsx';
import AdminManager from './AdminManager.jsx';
import Settings from './Settings.jsx';

export default function Dashboard({ user, logout, onExport, onImport }) {
  const isAdmin = user.role === 'admin';
  const [view, setView] = React.useState('home');
  return (<>
    <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
      <span style={{ fontWeight: 600, color: '#0074d9' }}>{isAdmin ? 'Admin' : 'Branch'} Dashboard</span>
      <button onClick={logout} style={{ background: '#f7b21b', color: '#fff' }}>Logout</button>
    </header>
    <nav>
      <button onClick={() => setView('students')}>Students</button>
      <button onClick={() => setView('addStudent')}>Add Student</button>
      {isAdmin && <button onClick={() => setView('reports')}>Reports</button>}
      {isAdmin && <>
        <button onClick={() => setView('branches')}>Branches</button>
        <button onClick={() => setView('addBranch')}>Add Branch</button>
        <button onClick={() => setView('plans')}>Edit Plans</button>
        <button onClick={() => setView('admins')}>Admins</button>
      </>}
      <button onClick={() => setView('settings')}>Settings</button>
      <div style={{ marginLeft: 'auto', display: 'flex', gap: '0.6rem' }}>
        <button onClick={onImport} style={{ background: '#0aa35e' }}>Import Excel</button>
        <button onClick={onExport} style={{ background: '#2b6aa1' }}>Export Excel</button>
      </div>
    </nav>
    {view === 'home' && <p style={{ fontSize: '1.1em', color: '#2b6aa1' }}>Select an option above.</p>}
    {view === 'students' && <StudentList user={user} />}
    {view === 'addStudent' && <StudentForm user={user} />}
    {view === 'reports' && isAdmin && <Reports />}
    {view === 'branches' && isAdmin && <BranchList />}
    {view === 'addBranch' && isAdmin && <BranchForm />}
    {view === 'plans' && isAdmin && <PlanManager />}
    {view === 'admins' && isAdmin && <AdminManager current={user} />}
    {view === 'settings' && <Settings user={user} />}
  </>);
}
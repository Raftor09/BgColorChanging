import React from 'react';
import Logo from './components/Logo.jsx';
import Login from './components/Login.jsx';
import Dashboard from './components/Dashboard.jsx';
import { users, branches, plans, students, replaceAllData } from './store/data.js';

export default function App() {
  const [user, setUser] = React.useState(null);
  const [notice, setNotice] = React.useState('');
  const [tick, setTick] = React.useState(0);

  const exportExcel = async () => {
    if (!window.api?.exportData) { setNotice('Export not available in this environment'); return; }
    const res = await window.api.exportData({ users, branches, plans, students });
    setNotice(res?.ok ? `Exported: ${res.path}` : 'Export canceled');
  };

  const importExcel = async () => {
    if (!window.api?.importData) { setNotice('Import not available in this environment'); return; }
    const res = await window.api.importData();
    if (res?.ok) {
      replaceAllData(res);
      if (!users.some(u => u.role === 'admin')) {
        users.push({ role: 'admin', username: 'admin', password: 'admin', name: 'Primary Admin' });
      }
      setTick(t => t + 1);
      setNotice('Data imported');
    } else {
      setNotice('Import canceled');
    }
  };

  return (
    <div className="wrapper">
      <Logo />
      {notice && <div className="msg" style={{ marginBottom: 10 }}>{notice}</div>}
      {user ? (
        <Dashboard key={tick} user={user} logout={() => setUser(null)} onExport={exportExcel} onImport={importExcel} />
      ) : (
        <Login setUser={setUser} />
      )}
      <footer>© 2025 IronFit Gym • admin@ironfit.com • +91 98765 43210</footer>
    </div>
  );
}
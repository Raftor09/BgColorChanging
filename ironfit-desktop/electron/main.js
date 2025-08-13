const { app, BrowserWindow, ipcMain, dialog } = require('electron');
const path = require('path');
const XLSX = require('xlsx');

let mainWindow;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1220,
    height: 820,
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      preload: path.join(__dirname, 'preload.js')
    }
  });

  const isDev = process.env.VITE_DEV === '1';
  if (isDev) {
    mainWindow.loadURL('http://localhost:5173');
    mainWindow.webContents.openDevTools({ mode: 'detach' });
  } else {
    mainWindow.loadFile(path.join(__dirname, '../dist/index.html'));
  }
}

app.whenReady().then(() => {
  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});

function dateValueToISO(value) {
  if (typeof value === 'number' && XLSX.SSF && XLSX.SSF.parse_date_code) {
    try {
      const d = XLSX.SSF.parse_date_code(value);
      if (d) {
        const js = new Date(Date.UTC(d.y, d.m - 1, d.d));
        return js.toISOString().slice(0, 10);
      }
    } catch (_) {}
  }
  if (!value) return '';
  const dt = new Date(value);
  return isNaN(dt) ? '' : dt.toISOString().slice(0, 10);
}

ipcMain.handle('export-data', async (_event, data) => {
  const { canceled, filePath } = await dialog.showSaveDialog({
    title: 'Export to Excel',
    defaultPath: 'ironfit-data.xlsx',
    filters: [{ name: 'Excel Workbook', extensions: ['xlsx'] }]
  });
  if (canceled || !filePath) return { ok: false, message: 'canceled' };

  const wb = XLSX.utils.book_new();
  const add = (name, arr) => {
    const ws = XLSX.utils.json_to_sheet(arr || []);
    XLSX.utils.book_append_sheet(wb, ws, name);
  };
  add('users', data.users);
  add('branches', data.branches);
  add('plans', data.plans);
  add('students', data.students);

  XLSX.writeFile(wb, filePath);
  return { ok: true, path: filePath };
});

ipcMain.handle('import-data', async () => {
  const { canceled, filePaths } = await dialog.showOpenDialog({
    title: 'Import Excel',
    filters: [{ name: 'Excel Workbook', extensions: ['xlsx'] }],
    properties: ['openFile']
  });
  if (canceled || !filePaths || !filePaths[0]) return { ok: false, message: 'canceled' };

  const wb = XLSX.readFile(filePaths[0]);
  const sheet = (n) => (wb.Sheets[n] ? XLSX.utils.sheet_to_json(wb.Sheets[n], { defval: '' }) : []);

  let users = sheet('users');
  let branches = sheet('branches');
  let plans = sheet('plans');
  let students = sheet('students');

  users = users.map((u) => ({
    role: String(u.role ?? u.Role ?? 'admin'),
    username: String(u.username ?? u.Username ?? ''),
    password: String(u.password ?? u.Password ?? ''),
    name: u.name !== undefined ? String(u.name) : undefined,
    branchId: u.branchId !== undefined ? String(u.branchId) : undefined
  }));

  branches = branches.map((b) => ({ id: String(b.id ?? b.ID ?? ''), name: String(b.name ?? b.Name ?? '') }));

  plans = plans.map((p) => ({
    id: String(p.id ?? p.ID ?? ''),
    name: String(p.name ?? p.Name ?? ''),
    price: Number(p.price ?? p.Price ?? 0)
  }));

  students = students.map((s) => ({
    id: String(s.id ?? s.ID ?? Date.now().toString()),
    name: String(s.name ?? s.Name ?? ''),
    sex: String(s.sex ?? s.Sex ?? ''),
    age: String(s.age ?? s.Age ?? ''),
    location: String(s.location ?? s.Location ?? ''),
    phone: String(s.phone ?? s.Phone ?? ''),
    weight: String(s.weight ?? s.Weight ?? ''),
    height: String(s.height ?? s.Height ?? ''),
    plan: String(s.plan ?? s.Plan ?? ''),
    start: dateValueToISO(s.start ?? s.Start ?? ''),
    end: dateValueToISO(s.end ?? s.End ?? ''),
    branchId: String(s.branchId ?? s.BranchId ?? ''),
    active: Boolean(s.active ?? s.Active ?? true)
  }));

  return { ok: true, path: filePaths[0], users, branches, plans, students };
});
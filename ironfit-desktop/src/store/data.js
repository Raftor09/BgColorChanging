// Shared in-memory demo data and helpers

export const users = [
  { role: 'admin', username: 'admin', password: 'admin', name: 'Primary Admin' },
  { role: 'branch', username: 'branch001', password: 'pass123', branchId: 'branch001' },
  { role: 'branch', username: 'branch002', password: 'pass456', branchId: 'branch002' }
];

export const branches = [
  { id: 'branch001', name: 'Downtown' },
  { id: 'branch002', name: 'Uptown' }
];

export const plans = [
  { id: 'basic', name: 'Basic', price: 500 },
  { id: 'standard', name: 'Standard', price: 1000 },
  { id: 'premium', name: 'Premium', price: 2000 }
];

export const students = [];

export const daysLeft = (end) => Math.ceil((new Date(end) - Date.now()) / 864e5);
export const formatDate = (d) => new Date(d).toLocaleDateString();
export const replaceContents = (arr, next) => { arr.splice(0, arr.length, ...(next || [])); };

export function replaceAllData({ users: u = [], branches: b = [], plans: p = [], students: s = [] }) {
  replaceContents(users, u);
  replaceContents(branches, b);
  replaceContents(plans, p);
  replaceContents(students, s);
}
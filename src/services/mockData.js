import { calcDailyHours } from '../utils/timeCalc';
import { toDateString } from '../utils/formatDate';

const today = new Date();
const todayStr = toDateString(today);

function daysAgo(n) {
  const d = new Date();
  d.setDate(d.getDate() - n);
  return d;
}

function makeLog(workerId, date, clockInHour, clockOutHour, status = 'completed') {
  const d = new Date(date);
  const clockIn = new Date(d);
  clockIn.setHours(clockInHour, 0, 0, 0);
  const clockOut = new Date(d);
  clockOut.setHours(clockOutHour, 0, 0, 0);
  const hours = status === 'completed' ? calcDailyHours(clockIn, clockOut) : { totalWorked: 0, normalHours: 0, overtimeHours: 0 };

  return {
    _id: `log-${workerId}-${toDateString(d)}`,
    worker: workerId,
    date: d,
    clockIn: status === 'active' ? clockIn : clockIn,
    clockOut: status === 'completed' ? clockOut : null,
    normalHours: hours.normalHours,
    overtimeHours: hours.overtimeHours,
    totalWorked: hours.totalWorked,
    status,
  };
}

export const mockUsers = [
  {
    _id: 'user-admin',
    name: 'Admin User',
    employeeId: 'admin',
    password: 'admin123',
    role: 'admin',
    phone: '+998901234567',
    position: 'Administrator',
    createdAt: daysAgo(365),
  },
  {
    _id: 'user-w001',
    name: 'Kim Jong Soo',
    employeeId: 'W001',
    password: '123456',
    role: 'worker',
    phone: '+821012345678',
    position: 'Ishlab chiqarish',
    createdAt: daysAgo(180),
  },
  {
    _id: 'user-w002',
    name: 'Park Min Ho',
    employeeId: 'W002',
    password: '123456',
    role: 'worker',
    phone: '+821098765432',
    position: 'Sifat nazorati',
    createdAt: daysAgo(120),
  },
  {
    _id: 'user-w003',
    name: 'Lee Soo Jin',
    employeeId: 'W003',
    password: '123456',
    role: 'worker',
    phone: '+821055512345',
    position: 'Ombor',
    createdAt: daysAgo(90),
  },
  {
    _id: 'user-w004',
    name: 'Choi Young',
    employeeId: 'W004',
    password: '123456',
    role: 'worker',
    phone: '+821077788899',
    position: 'Texnik xizmat',
    createdAt: daysAgo(60),
  },
];

export const mockWorkLogs = [
  // W001 — active today
  makeLog('user-w001', today, 8, 0, 'active'),
  makeLog('user-w001', daysAgo(1), 8, 18),
  makeLog('user-w001', daysAgo(2), 8, 17),
  makeLog('user-w001', daysAgo(3), 8, 19),
  makeLog('user-w001', daysAgo(4), 8, 17),
  makeLog('user-w001', daysAgo(5), 8, 16),
  makeLog('user-w001', daysAgo(7), 8, 17),

  // W002
  makeLog('user-w002', today, 8, 17, 'completed'),
  makeLog('user-w002', daysAgo(1), 8, 18),
  makeLog('user-w002', daysAgo(2), 8, 17),
  makeLog('user-w002', daysAgo(3), 8, 17),
  makeLog('user-w002', daysAgo(4), 8, 20),

  // W003
  makeLog('user-w003', today, 9, 17, 'completed'),
  makeLog('user-w003', daysAgo(1), 8, 17),
  makeLog('user-w003', daysAgo(2), 8, 16),

  // W004
  makeLog('user-w004', daysAgo(1), 8, 17),
  makeLog('user-w004', daysAgo(2), 8, 18),
];

export const mockPhotos = [
  {
    _id: 'photo-1',
    worker: 'user-w001',
    date: today,
    url: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=400&h=300&fit=crop',
    publicId: 'mock-photo-1',
    uploadedAt: (() => { const d = new Date(); d.setHours(8, 5, 0, 0); return d; })(),
  },
  {
    _id: 'photo-2',
    worker: 'user-w002',
    date: today,
    url: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=400&h=300&fit=crop',
    publicId: 'mock-photo-2',
    uploadedAt: new Date(),
  },
];

let workLogsStore = [...mockWorkLogs];
let photosStore = [...mockPhotos];
let currentUserId = null;

export function getWorkLogsStore() {
  return workLogsStore;
}

export function setWorkLogsStore(logs) {
  workLogsStore = logs;
}

export function getPhotosStore() {
  return photosStore;
}

export function setPhotosStore(photos) {
  photosStore = photos;
}

export function getCurrentUserId() {
  return currentUserId;
}

export function setCurrentUserId(id) {
  currentUserId = id;
}

export function findUserByCredentials(employeeId, password) {
  return mockUsers.find(
    (u) => u.employeeId === employeeId && u.password === password
  );
}

export function findUserById(id) {
  return mockUsers.find((u) => u._id === id);
}

export function getWorkerStats(workerId) {
  const logs = workLogsStore.filter(
    (l) => l.worker === workerId && l.status === 'completed'
  );
  const thisWeekLogs = logs.filter((l) => {
    const d = new Date(l.date);
    const now = new Date();
    const weekAgo = new Date(now);
    weekAgo.setDate(now.getDate() - 7);
    return d >= weekAgo;
  });

  const totalNormal = logs.reduce((s, l) => s + l.normalHours, 0);
  const totalOvertime = logs.reduce((s, l) => s + l.overtimeHours, 0);
  const weekNormal = thisWeekLogs.reduce((s, l) => s + l.normalHours, 0);
  const weekOvertime = thisWeekLogs.reduce((s, l) => s + l.overtimeHours, 0);

  const todayLog = workLogsStore.find(
    (l) => l.worker === workerId && toDateString(l.date) === todayStr
  );

  return {
    todayLog,
    totalNormal: parseFloat(totalNormal.toFixed(2)),
    totalOvertime: parseFloat(totalOvertime.toFixed(2)),
    weekNormal: parseFloat(weekNormal.toFixed(2)),
    weekOvertime: parseFloat(weekOvertime.toFixed(2)),
    completedDays: logs.length,
  };
}

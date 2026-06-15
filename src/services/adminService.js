import api, { API_ORIGIN } from './api';
import { toDateString } from '../utils/formatDate';

function extractErrorMessage(err, fallback) {
  const message = err.response?.data?.message;
  if (Array.isArray(message)) return message.join(', ');
  return message || fallback;
}

export async function getAllWorkers() {
  try {
    const [workersRes, dailyRes, weeklyRes] = await Promise.all([
      api.get('/workers', { params: { role: 'worker' } }),
      api.get('/reports/daily'),
      api.get('/reports/weekly'),
    ]);

    const dailyMap = new Map(dailyRes.data.map((d) => [d.workerId, d]));
    const weeklyMap = new Map(weeklyRes.data.map((w) => [w.workerId, w]));

    return workersRes.data.map((worker) => {
      const daily = dailyMap.get(worker._id);
      const weekly = weeklyMap.get(worker._id);
      return {
        ...worker,
        todayStatus: daily?.status || 'absent',
        todayNormal: daily?.normalHours || 0,
        todayOvertime: daily?.overtimeHours || 0,
        weekTotal: weekly?.totalWorked || 0,
      };
    });
  } catch (err) {
    throw new Error(extractErrorMessage(err, "Ishchilar ro'yxatini olishda xatolik"));
  }
}

export async function getWorkerDetail(id) {
  try {
    const { data } = await api.get(`/reports/worker/${id}`);
    const photos = (data.photos || []).map((photo) => ({
      ...photo,
      url: `${API_ORIGIN}${photo.url}`,
    }));
    return { ...data, photos };
  } catch (err) {
    throw new Error(extractErrorMessage(err, 'Ishchi topilmadi'));
  }
}

export async function getDailyReport(date) {
  try {
    const params = date ? { date: toDateString(date) } : {};
    const { data } = await api.get('/reports/daily', { params });
    return data;
  } catch (err) {
    throw new Error(extractErrorMessage(err, 'Kunlik hisobotni olishda xatolik'));
  }
}

export async function getWeeklyReport() {
  try {
    const { data } = await api.get('/reports/weekly');
    return data;
  } catch (err) {
    throw new Error(extractErrorMessage(err, 'Haftalik hisobotni olishda xatolik'));
  }
}

export async function getMonthlyReport() {
  try {
    const { data } = await api.get('/reports/monthly');
    return data;
  } catch (err) {
    throw new Error(extractErrorMessage(err, 'Oylik hisobotni olishda xatolik'));
  }
}

export async function getDashboardStats() {
  try {
    const { data } = await api.get('/reports/dashboard');
    return data;
  } catch (err) {
    throw new Error(extractErrorMessage(err, 'Statistikani olishda xatolik'));
  }
}

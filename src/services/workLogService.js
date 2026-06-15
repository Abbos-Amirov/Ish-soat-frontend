import api from './api';

function extractErrorMessage(err, fallback) {
  const message = err.response?.data?.message;
  if (Array.isArray(message)) return message.join(', ');
  return message || fallback;
}

export async function clockIn() {
  try {
    const { data } = await api.post('/work-hours/clock-in');
    return data;
  } catch (err) {
    throw new Error(extractErrorMessage(err, 'Ish boshlashda xatolik'));
  }
}

export async function clockOut() {
  try {
    const { data } = await api.post('/work-hours/clock-out');
    return data;
  } catch (err) {
    throw new Error(extractErrorMessage(err, 'Ish tugatishda xatolik'));
  }
}

export async function getToday() {
  try {
    const { data } = await api.get('/work-hours/today');
    return data;
  } catch (err) {
    throw new Error(extractErrorMessage(err, "Bugungi ma'lumotni olishda xatolik"));
  }
}

export async function getHistory(days = 7) {
  try {
    const { data } = await api.get('/work-hours/history', { params: { days } });
    return data;
  } catch (err) {
    throw new Error(extractErrorMessage(err, 'Tarixni olishda xatolik'));
  }
}

export async function getWeekly() {
  try {
    const { data } = await api.get('/work-hours/weekly');
    return data;
  } catch (err) {
    throw new Error(extractErrorMessage(err, "Haftalik ma'lumotni olishda xatolik"));
  }
}

export async function getMonthly() {
  try {
    const { data } = await api.get('/work-hours/monthly');
    return data;
  } catch (err) {
    throw new Error(extractErrorMessage(err, "Oylik ma'lumotni olishda xatolik"));
  }
}

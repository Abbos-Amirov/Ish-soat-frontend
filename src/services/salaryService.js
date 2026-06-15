import api from './api';

function extractErrorMessage(err, fallback) {
  const message = err.response?.data?.message;
  if (Array.isArray(message)) return message.join(', ');
  return message || fallback;
}

export async function getAllSalaries(status) {
  try {
    const params = {};
    if (status) params.status = status;
    const { data } = await api.get('/salary', { params });
    return data;
  } catch (err) {
    throw new Error(extractErrorMessage(err, 'Maosh ro‘yxatini olishda xatolik'));
  }
}

export async function getSalaryByWorker(workerId) {
  try {
    const { data } = await api.get(`/salary/worker/${workerId}`);
    return data;
  } catch (err) {
    throw new Error(extractErrorMessage(err, 'Maosh ma‘lumotlarini olishda xatolik'));
  }
}

export async function getMySalaries() {
  try {
    const { data } = await api.get('/salary/me');
    return data;
  } catch (err) {
    throw new Error(extractErrorMessage(err, 'Sizning maosh tarixi olib kelinmadi'));
  }
}

export async function generateSalary(dto) {
  try {
    const { data } = await api.post('/salary/generate', dto);
    return data;
  } catch (err) {
    throw new Error(extractErrorMessage(err, 'Maoshni generatsiya qilishda xatolik'));
  }
}

export async function updateSalaryStatus(id, status) {
  try {
    const { data } = await api.patch(`/salary/${id}/status`, { status });
    return data;
  } catch (err) {
    throw new Error(extractErrorMessage(err, 'Maosh holatini yangilashda xatolik'));
  }
}

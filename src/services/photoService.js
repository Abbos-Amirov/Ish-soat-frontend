import api, { API_ORIGIN } from './api';

function extractErrorMessage(err, fallback) {
  const message = err.response?.data?.message;
  if (Array.isArray(message)) return message.join(', ');
  return message || fallback;
}

function withFullUrl(photo) {
  if (!photo) return null;
  return { ...photo, url: `${API_ORIGIN}${photo.url}` };
}

export async function uploadPhoto(file) {
  try {
    const formData = new FormData();
    formData.append('photo', file);
    const { data } = await api.post('/photos/upload', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return withFullUrl(data);
  } catch (err) {
    throw new Error(extractErrorMessage(err, 'Rasm yuklashda xatolik'));
  }
}

export async function getTodayPhoto() {
  try {
    const { data } = await api.get('/photos/today');
    return withFullUrl(data);
  } catch (err) {
    throw new Error(extractErrorMessage(err, "Bugungi rasmni olishda xatolik"));
  }
}

export async function getHistory(limit = 10) {
  try {
    const { data } = await api.get('/photos/history', { params: { limit } });
    return data.map(withFullUrl);
  } catch (err) {
    throw new Error(extractErrorMessage(err, 'Rasm tarixini olishda xatolik'));
  }
}

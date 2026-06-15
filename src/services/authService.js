import api from './api';

function extractErrorMessage(err, fallback) {
  const message = err.response?.data?.message;
  if (Array.isArray(message)) return message.join(', ');
  return message || fallback;
}

export async function login(employeeId, password) {
  try {
    const { data } = await api.post('/auth/login', { employeeId, password });
    localStorage.setItem('token', data.token);
    localStorage.setItem('user', JSON.stringify(data.user));
    return data;
  } catch (err) {
    throw new Error(extractErrorMessage(err, "ID yoki parol noto'g'ri"));
  }
}

export async function register(form) {
  try {
    const { data } = await api.post('/auth/register', form);
    localStorage.setItem('token', data.token);
    localStorage.setItem('user', JSON.stringify(data.user));
    return data;
  } catch (err) {
    throw new Error(extractErrorMessage(err, "Ro'yxatdan o'tishda xatolik"));
  }
}

export async function getMe() {
  const { data } = await api.get('/auth/me');
  localStorage.setItem('user', JSON.stringify(data));
  return data;
}

export async function updateProfile(form) {
  try {
    const { data } = await api.patch('/workers/me', form);
    localStorage.setItem('user', JSON.stringify(data));
    return data;
  } catch (err) {
    const message = err.response?.data?.message;
    throw new Error(Array.isArray(message) ? message.join(', ') : message || 'Profil yangilanmadi');
  }
}

export function logout() {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
}

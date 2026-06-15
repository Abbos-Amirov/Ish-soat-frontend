import api from './api';

function extractErrorMessage(err, fallback) {
  const message = err.response?.data?.message;
  if (Array.isArray(message)) return message.join(', ');
  return message || fallback;
}

export async function updateProfile(data) {
  try {
    const { data: updated } = await api.patch('/workers/me', data);
    return updated;
  } catch (err) {
    throw new Error(extractErrorMessage(err, 'Profil yangilanmadi'));
  }
}

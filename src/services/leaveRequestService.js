import api from './api';

function extractErrorMessage(err, fallback) {
  const message = err.response?.data?.message;
  if (Array.isArray(message)) return message.join(', ');
  return message || fallback;
}

export async function submitLeaveRequest(dto) {
  try {
    const { data } = await api.post('/leave-requests', dto);
    return data;
  } catch (err) {
    throw new Error(extractErrorMessage(err, 'So‘rov yuborishda xatolik yuz berdi'));
  }
}

export async function getOwnLeaveRequests() {
  try {
    const { data } = await api.get('/leave-requests/me');
    return data;
  } catch (err) {
    throw new Error(extractErrorMessage(err, 'So‘rovlar olinmadi'));
  }
}

export async function getLeaveRequests(status) {
  try {
    const params = {};
    if (status) params.status = status;
    const { data } = await api.get('/leave-requests', { params });
    return data;
  } catch (err) {
    throw new Error(extractErrorMessage(err, 'So‘rovlar ro‘yxati olinmadi'));
  }
}

export async function updateLeaveRequestStatus(id, status, response) {
  try {
    const { data } = await api.patch(`/leave-requests/${id}/status`, { status, response });
    return data;
  } catch (err) {
    throw new Error(extractErrorMessage(err, 'So‘rov statusini yangilashda xatolik yuz berdi'));
  }
}

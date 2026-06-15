import { useEffect, useState } from 'react';
import Loader from '../../components/common/Loader';
import Button from '../../components/common/Button';
import * as leaveService from '../../services/leaveRequestService';

const types = [
  { value: 'vacation', label: 'Ta’til' },
  { value: 'sick', label: 'Kasallik' },
  { value: 'late', label: 'Kechikish' },
  { value: 'other', label: 'Boshqa' },
];

export default function WorkerLeaveRequests() {
  const [requests, setRequests] = useState([]);
  const [form, setForm] = useState({ type: 'vacation', startDate: '', endDate: '', reason: '' });
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    refresh();
  }, []);

  const refresh = async () => {
    setLoading(true);
    try {
      setRequests(await leaveService.getOwnLeaveRequests());
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setMessage('');
    try {
      await leaveService.submitLeaveRequest(form);
      setMessage('So‘rov yuborildi');
      setForm({ type: 'vacation', startDate: '', endDate: '', reason: '' });
      await refresh();
    } catch (err) {
      setMessage(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="px-4 py-6 pb-24 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">So‘rovlar</h1>
        <p className="text-gray-500 mt-1">Ta’til, kechikish va boshqa ish so‘rovlari</p>
      </div>

      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Yangi so‘rov yuborish</h2>
        <form className="space-y-4" onSubmit={handleSubmit}>
          <div>
            <label className="block text-sm font-medium text-gray-700">Tur</label>
            <select
              value={form.type}
              onChange={(e) => setForm((prev) => ({ ...prev, type: e.target.value }))}
              className="mt-2 block w-full rounded-2xl border border-gray-200 px-4 py-3 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-100"
            >
              {types.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <label className="block text-sm font-medium text-gray-700">Boshlanish</label>
              <input
                type="date"
                value={form.startDate}
                onChange={(e) => setForm((prev) => ({ ...prev, startDate: e.target.value }))}
                className="mt-2 block w-full rounded-2xl border border-gray-200 px-4 py-3 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-100"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Tugash</label>
              <input
                type="date"
                value={form.endDate}
                onChange={(e) => setForm((prev) => ({ ...prev, endDate: e.target.value }))}
                className="mt-2 block w-full rounded-2xl border border-gray-200 px-4 py-3 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-100"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Sabab</label>
            <textarea
              value={form.reason}
              onChange={(e) => setForm((prev) => ({ ...prev, reason: e.target.value }))}
              rows={4}
              className="mt-2 block w-full rounded-2xl border border-gray-200 px-4 py-3 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-100"
            />
          </div>
          <div className="flex items-center justify-between gap-3">
            <Button type="submit" isLoading={submitting}>
              Yuborish
            </Button>
            {message && <p className="text-sm text-gray-500">{message}</p>}
          </div>
        </form>
      </div>

      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-6 border-b border-gray-100">
          <h2 className="text-lg font-semibold text-gray-900">Mening so‘rovlarim</h2>
        </div>
        {loading ? (
          <div className="p-6">
            <Loader size="lg" />
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-gray-50 border-b border-gray-100">
                <tr>
                  <th className="px-6 py-4 text-xs font-semibold uppercase text-gray-500">Tur</th>
                  <th className="px-6 py-4 text-xs font-semibold uppercase text-gray-500">Davr</th>
                  <th className="px-6 py-4 text-xs font-semibold uppercase text-gray-500">Holat</th>
                  <th className="px-6 py-4 text-xs font-semibold uppercase text-gray-500">Sabab</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {requests.map((request) => (
                  <tr key={request._id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 text-gray-900">{request.type}</td>
                    <td className="px-6 py-4 text-gray-500">
                      {new Date(request.startDate).toLocaleDateString()} -{' '}
                      {request.endDate ? new Date(request.endDate).toLocaleDateString() : '—'}
                    </td>
                    <td className="px-6 py-4">
                      <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-semibold text-gray-700">
                        {request.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-gray-500">{request.reason}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

import { useEffect, useState } from 'react';
import { CheckCircle2, XCircle, Search } from 'lucide-react';
import Loader from '../../components/common/Loader';
import Button from '../../components/common/Button';
import * as leaveService from '../../services/leaveRequestService';

const statusMap = {
  pending: { label: 'Pending', className: 'bg-yellow-100 text-yellow-700' },
  approved: { label: 'Approved', className: 'bg-green-100 text-green-700' },
  rejected: { label: 'Rejected', className: 'bg-red-100 text-red-700' },
};

export default function LeaveRequestsPage() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    setLoading(true);
    leaveService
      .getLeaveRequests(filter)
      .then(setRequests)
      .finally(() => setLoading(false));
  }, [filter]);

  const changeStatus = async (id, status) => {
    setLoading(true);
    try {
      await leaveService.updateLeaveRequestStatus(id, status);
      setRequests(await leaveService.getLeaveRequests(filter));
      setMessage('So‘rov holati yangilandi');
    } catch (err) {
      setMessage(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-8">
      <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Leave Requests</h1>
          <p className="text-gray-500 mt-1">Ishchilar ta’til va kechikish so‘rovlari</p>
        </div>
        <div className="flex gap-2">
          <Button variant="secondary" size="sm" onClick={() => setFilter('')}>
            Hammasi
          </Button>
          <Button variant="secondary" size="sm" onClick={() => setFilter('pending')}>
            Pending
          </Button>
          <Button variant="secondary" size="sm" onClick={() => setFilter('approved')}>
            Approved
          </Button>
          <Button variant="secondary" size="sm" onClick={() => setFilter('rejected')}>
            Rejected
          </Button>
        </div>
      </div>

      {message && <div className="mb-4 rounded-2xl bg-primary-50 border border-primary-100 p-4 text-sm text-primary-700">{message}</div>}

      {loading ? (
        <Loader size="lg" className="min-h-[60vh]" />
      ) : (
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-gray-50 border-b border-gray-100">
                <tr>
                  <th className="px-6 py-4 text-xs font-semibold uppercase text-gray-500">Ishchi</th>
                  <th className="px-6 py-4 text-xs font-semibold uppercase text-gray-500">Tur</th>
                  <th className="px-6 py-4 text-xs font-semibold uppercase text-gray-500">Davr</th>
                  <th className="px-6 py-4 text-xs font-semibold uppercase text-gray-500">Sabab</th>
                  <th className="px-6 py-4 text-xs font-semibold uppercase text-gray-500">Holat</th>
                  <th className="px-6 py-4 text-xs font-semibold uppercase text-gray-500">Harakat</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {requests.map((request) => {
                  const status = statusMap[request.status] || statusMap.pending;
                  return (
                    <tr key={request._id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 font-medium text-gray-900">{request.worker?.name || '—'}</td>
                      <td className="px-6 py-4 text-gray-500">{request.type}</td>
                      <td className="px-6 py-4 text-gray-500">
                        {new Date(request.startDate).toLocaleDateString()} -{' '}
                        {request.endDate ? new Date(request.endDate).toLocaleDateString() : '—'}
                      </td>
                      <td className="px-6 py-4 text-gray-500">{request.reason}</td>
                      <td className="px-6 py-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${status.className}`}>
                          {status.label}
                        </span>
                      </td>
                      <td className="px-6 py-4 space-x-2">
                        {request.status === 'pending' ? (
                          <>
                            <Button variant="success" size="sm" onClick={() => changeStatus(request._id, 'approved')}>
                              <CheckCircle2 size={14} />
                              Approve
                            </Button>
                            <Button variant="danger" size="sm" onClick={() => changeStatus(request._id, 'rejected')}>
                              <XCircle size={14} />
                              Reject
                            </Button>
                          </>
                        ) : (
                          <span className="text-sm text-gray-500">—</span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

import { useEffect, useState } from 'react';
import ExportButton from '../../components/admin/ExportButton';
import Loader from '../../components/common/Loader';
import { formatDate, formatTime } from '../../utils/formatDate';
import * as adminService from '../../services/adminService';

const tabs = [
  { id: 'daily', label: 'Kunlik' },
  { id: 'weekly', label: 'Haftalik' },
  { id: 'monthly', label: 'Oylik' },
];

export default function ReportsPage() {
  const [tab, setTab] = useState('daily');
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);

  useEffect(() => {
    setLoading(true);
    const fetchers = {
      daily: () => adminService.getDailyReport(date),
      weekly: () => adminService.getWeeklyReport(),
      monthly: () => adminService.getMonthlyReport(),
    };
    fetchers[tab]()
      .then(setData)
      .finally(() => setLoading(false));
  }, [tab, date]);

  const exportData = data.map((row) => {
    if (tab === 'daily') {
      return {
        Ism: row.name,
        ID: row.employeeId,
        Kirish: row.clockIn ? formatTime(row.clockIn) : '—',
        Chiqish: row.clockOut ? formatTime(row.clockOut) : '—',
        Normal: row.normalHours,
        Overtime: row.overtimeHours,
        Holat: row.status,
      };
    }
    return {
      Ism: row.name,
      ID: row.employeeId,
      Jami: row.totalWorked,
      Normal: row.normalHours || row.weeklyNormal,
      Overtime: row.overtimeHours || row.weeklyOvertime,
      Kunlar: row.daysWorked,
    };
  });

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Hisobotlar</h1>
          <p className="text-gray-500 mt-1">Kunlik, haftalik va oylik hisobotlar</p>
        </div>
        <ExportButton data={exportData} filename={`hisobot-${tab}`} />
      </div>

      <div className="flex items-center gap-4 mb-6">
        <div className="flex gap-2">
          {tabs.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
                tab === t.id
                  ? 'bg-primary-700 text-white'
                  : 'bg-white text-gray-600 border border-gray-200'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
        {tab === 'daily' && (
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="px-4 py-2 border border-gray-200 rounded-xl text-sm"
          />
        )}
      </div>

      {loading ? (
        <Loader size="lg" className="py-20" />
      ) : (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50 border-b">
                <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 uppercase">Ism</th>
                <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 uppercase">ID</th>
                {tab === 'daily' ? (
                  <>
                    <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 uppercase">Kirish</th>
                    <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 uppercase">Chiqish</th>
                    <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 uppercase">Normal</th>
                    <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 uppercase">OT</th>
                    <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 uppercase">Holat</th>
                  </>
                ) : (
                  <>
                    <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 uppercase">Jami</th>
                    <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 uppercase">Normal</th>
                    <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 uppercase">Overtime</th>
                    <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 uppercase">Kunlar</th>
                  </>
                )}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {data.map((row) => (
                <tr key={row.workerId || row.employeeId} className="hover:bg-gray-50">
                  <td className="px-6 py-4 font-medium">{row.name}</td>
                  <td className="px-6 py-4 text-gray-500">{row.employeeId}</td>
                  {tab === 'daily' ? (
                    <>
                      <td className="px-6 py-4">{row.clockIn ? formatTime(row.clockIn) : '—'}</td>
                      <td className="px-6 py-4">{row.clockOut ? formatTime(row.clockOut) : '—'}</td>
                      <td className="px-6 py-4 text-green-600">{row.normalHours}s</td>
                      <td className="px-6 py-4 text-orange-600">{row.overtimeHours}s</td>
                      <td className="px-6 py-4">
                        <span className={`text-xs px-2 py-1 rounded-full ${
                          row.status === 'active' ? 'bg-blue-100 text-blue-700' :
                          row.status === 'completed' ? 'bg-green-100 text-green-700' :
                          'bg-gray-100 text-gray-500'
                        }`}>
                          {row.status}
                        </span>
                      </td>
                    </>
                  ) : (
                    <>
                      <td className="px-6 py-4 font-medium">{row.totalWorked}s</td>
                      <td className="px-6 py-4 text-green-600">{row.normalHours || row.weeklyNormal}s</td>
                      <td className="px-6 py-4 text-orange-600">{row.overtimeHours || row.weeklyOvertime}s</td>
                      <td className="px-6 py-4">{row.daysWorked}</td>
                    </>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

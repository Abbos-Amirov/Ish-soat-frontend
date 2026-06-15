import { formatDate, formatTime, formatHours } from '../../utils/formatDate';

export default function WorkerDetail({ user, stats, logs, photos }) {
  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-primary-100 flex items-center justify-center text-primary-700 font-bold text-2xl">
            {user.name.charAt(0)}
          </div>
          <div>
            <h2 className="text-xl font-bold text-gray-900">{user.name}</h2>
            <p className="text-gray-500">{user.position} · {user.employeeId}</p>
            <p className="text-sm text-gray-400 mt-0.5">{user.phone}</p>
          </div>
        </div>

        <div className="grid grid-cols-4 gap-4 mt-6">
          {[
            { label: 'Jami normal', value: `${stats.totalNormal}s` },
            { label: 'Jami overtime', value: `${stats.totalOvertime}s` },
            { label: 'Hafta normal', value: `${stats.weekNormal}s` },
            { label: 'Ish kunlari', value: stats.completedDays },
          ].map((item) => (
            <div key={item.label} className="bg-gray-50 rounded-xl p-4 text-center">
              <p className="text-xs text-gray-500">{item.label}</p>
              <p className="text-lg font-bold text-gray-900 mt-1">{item.value}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100">
          <h3 className="font-semibold text-gray-900">Ish tarixi</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50">
                <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500">Sana</th>
                <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500">Kirish</th>
                <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500">Chiqish</th>
                <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500">Normal</th>
                <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500">Overtime</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {logs.map((log) => (
                <tr key={log._id} className="hover:bg-gray-50">
                  <td className="px-6 py-3 text-sm">{formatDate(log.date)}</td>
                  <td className="px-6 py-3 text-sm">{formatTime(log.clockIn)}</td>
                  <td className="px-6 py-3 text-sm">{log.clockOut ? formatTime(log.clockOut) : '—'}</td>
                  <td className="px-6 py-3 text-sm text-green-600">{formatHours(log.normalHours)}</td>
                  <td className="px-6 py-3 text-sm text-orange-600">{formatHours(log.overtimeHours)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {photos.length > 0 && (
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <h3 className="font-semibold text-gray-900 mb-4">Rasmlar</h3>
          <div className="grid grid-cols-4 gap-3">
            {photos.map((photo) => (
              <div key={photo._id} className="rounded-xl overflow-hidden">
                <img src={photo.url} alt="" className="w-full h-24 object-cover" />
                <p className="text-xs text-gray-400 p-2">{formatDate(photo.date)}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

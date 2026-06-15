import { formatDate, formatTime, formatHours } from '../../utils/formatDate';

const statusBadge = {
  active: { label: 'Faol', class: 'bg-blue-100 text-blue-700' },
  completed: { label: 'Tugagan', class: 'bg-green-100 text-green-700' },
};

export default function WorkHistory({ logs }) {
  if (!logs?.length) {
    return (
      <div className="text-center py-12 text-gray-400">
        <p className="text-lg">Tarix bo'sh</p>
        <p className="text-sm mt-1">Ish boshlaganingizdan keyin ko'rinadi</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {logs.map((log) => {
        const badge = statusBadge[log.status] || statusBadge.completed;
        return (
          <div
            key={log._id}
            className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100"
          >
            <div className="flex items-center justify-between mb-2">
              <span className="font-semibold text-gray-900">{formatDate(log.date)}</span>
              <span className={`text-xs px-2 py-1 rounded-full font-medium ${badge.class}`}>
                {badge.label}
              </span>
            </div>
            <div className="flex items-center gap-4 text-sm text-gray-500">
              <span>{formatTime(log.clockIn)} → {log.clockOut ? formatTime(log.clockOut) : '...'}</span>
            </div>
            {log.status === 'completed' && (
              <div className="flex gap-4 mt-2 text-sm">
                <span className="text-green-600 font-medium">
                  Normal: {formatHours(log.normalHours)}
                </span>
                {log.overtimeHours > 0 && (
                  <span className="text-orange-600 font-medium">
                    OT: {formatHours(log.overtimeHours)}
                  </span>
                )}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

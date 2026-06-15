import { useState } from 'react';
import { useWorkLogs } from '../../hooks/useWorkLogs';
import WorkHistory from '../../components/worker/WorkHistory';
import Loader from '../../components/common/Loader';
import { formatHours } from '../../utils/formatDate';

export default function WorkerHistoryPage() {
  const [days, setDays] = useState(7);
  const { history, weekly, monthly, isLoading } = useWorkLogs(days);

  if (isLoading) return <Loader size="lg" className="min-h-[60vh]" />;

  return (
    <div className="px-4 py-6 pb-24">
      <h1 className="text-2xl font-bold text-gray-900 mb-4">Ish tarixi</h1>

      <div className="flex gap-2 mb-4">
        {[7, 30].map((d) => (
          <button
            key={d}
            onClick={() => setDays(d)}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
              days === d
                ? 'bg-primary-700 text-white'
                : 'bg-white text-gray-600 border border-gray-200'
            }`}
          >
            {d} kun
          </button>
        ))}
      </div>

      {weekly && (
        <div className="bg-primary-50 rounded-2xl p-4 mb-4 border border-primary-100">
          <p className="text-sm text-primary-600 font-medium">Haftalik jami</p>
          <p className="text-2xl font-bold text-primary-800 mt-1">
            {formatHours(weekly.totalWorked)}
          </p>
          <p className="text-xs text-primary-500 mt-1">
            Normal: {weekly.weeklyNormal}s · Overtime: {weekly.weeklyOvertime}s
          </p>
        </div>
      )}

      {days === 30 && monthly && (
        <div className="bg-purple-50 rounded-2xl p-4 mb-4 border border-purple-100">
          <p className="text-sm text-purple-600 font-medium">Oylik jami ({monthly.daysWorked} kun)</p>
          <p className="text-2xl font-bold text-purple-800 mt-1">
            {formatHours(monthly.totalWorked)}
          </p>
        </div>
      )}

      <WorkHistory logs={history} />
    </div>
  );
}

import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

const statusConfig = {
  active: { label: 'Ishda', class: 'bg-blue-100 text-blue-700' },
  completed: { label: 'Tugadi', class: 'bg-green-100 text-green-700' },
  absent: { label: 'Yo\'q', class: 'bg-gray-100 text-gray-500' },
};

export default function WorkerTable({ workers }) {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-100">
              <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Ishchi</th>
              <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">ID</th>
              <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Lavozim</th>
              <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Bugun</th>
              <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Hafta</th>
              <th className="px-6 py-4" />
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {workers.map((worker) => {
              const status = statusConfig[worker.todayStatus] || statusConfig.absent;
              return (
                <tr key={worker._id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-primary-100 flex items-center justify-center text-primary-700 font-semibold text-sm">
                        {worker.name.charAt(0)}
                      </div>
                      <span className="font-medium text-gray-900">{worker.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-500">{worker.employeeId}</td>
                  <td className="px-6 py-4 text-sm text-gray-500">{worker.position}</td>
                  <td className="px-6 py-4">
                    <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${status.class}`}>
                      {status.label}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm font-medium text-gray-700">
                    {worker.weekTotal}s
                  </td>
                  <td className="px-6 py-4">
                    <Link
                      to={`/admin/workers/${worker._id}`}
                      className="text-primary-600 hover:text-primary-800 transition-colors"
                    >
                      <ChevronRight size={20} />
                    </Link>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

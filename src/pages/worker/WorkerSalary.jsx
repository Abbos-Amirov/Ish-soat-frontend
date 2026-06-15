import { useEffect, useState } from 'react';
import Loader from '../../components/common/Loader';
import * as salaryService from '../../services/salaryService';

export default function WorkerSalary() {
  const [salaries, setSalaries] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    salaryService
      .getMySalaries()
      .then(setSalaries)
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="px-4 py-6 pb-24">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Maosh tarixi</h1>
        <p className="text-gray-500 mt-1">Oylik maoshlaringiz va holati</p>
      </div>

      {loading ? (
        <Loader size="lg" className="min-h-[60vh]" />
      ) : (
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-gray-50 border-b border-gray-100">
                <tr>
                  <th className="px-6 py-4 text-xs font-semibold uppercase text-gray-500">Davr</th>
                  <th className="px-6 py-4 text-xs font-semibold uppercase text-gray-500">Normal</th>
                  <th className="px-6 py-4 text-xs font-semibold uppercase text-gray-500">Overtime</th>
                  <th className="px-6 py-4 text-xs font-semibold uppercase text-gray-500">Jami</th>
                  <th className="px-6 py-4 text-xs font-semibold uppercase text-gray-500">Holat</th>
                  <th className="px-6 py-4 text-xs font-semibold uppercase text-gray-500">To‘langan</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {salaries.map((salary) => (
                  <tr key={salary._id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 font-medium text-gray-900">{salary.periodLabel}</td>
                    <td className="px-6 py-4 text-green-600">{salary.normalPay}</td>
                    <td className="px-6 py-4 text-orange-600">{salary.overtimePay}</td>
                    <td className="px-6 py-4 font-semibold text-gray-900">{salary.totalPay}</td>
                    <td className="px-6 py-4 text-gray-500">{salary.status}</td>
                    <td className="px-6 py-4 text-gray-500">{salary.paidAt ? new Date(salary.paidAt).toLocaleDateString() : '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

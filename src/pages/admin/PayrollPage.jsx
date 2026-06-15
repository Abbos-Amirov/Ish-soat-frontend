import { useEffect, useState } from 'react';
import { Download, Plus, CheckCircle2, Clock } from 'lucide-react';
import Loader from '../../components/common/Loader';
import Button from '../../components/common/Button';
import * as salaryService from '../../services/salaryService';
import * as adminService from '../../services/adminService';

const statusMap = {
  pending: { label: 'Pending', className: 'bg-yellow-100 text-yellow-700' },
  paid: { label: 'Paid', className: 'bg-green-100 text-green-700' },
};

export default function PayrollPage() {
  const [salaries, setSalaries] = useState([]);
  const [workers, setWorkers] = useState([]);
  const [selectedWorker, setSelectedWorker] = useState('');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    setLoading(true);
    Promise.all([salaryService.getAllSalaries(statusFilter), adminService.getAllWorkers()])
      .then(([data, workerList]) => {
        setSalaries(data);
        setWorkers(workerList);
      })
      .finally(() => setLoading(false));
  }, [statusFilter]);

  const generateSalary = async () => {
    if (!selectedWorker || !dateFrom || !dateTo) {
      setMessage('Har bir maydon to‘ldirilishi kerak');
      return;
    }
    setSaving(true);
    try {
      await salaryService.generateSalary({
        workerId: selectedWorker,
        periodStart: dateFrom,
        periodEnd: dateTo,
      });
      setMessage('Maosh generatsiya qilindi');
      const data = await salaryService.getAllSalaries(statusFilter);
      setSalaries(data);
    } catch (err) {
      setMessage(err.message);
    } finally {
      setSaving(false);
    }
  };

  const markPaid = async (salaryId) => {
    setSaving(true);
    try {
      await salaryService.updateSalaryStatus(salaryId, 'paid');
      setSalaries(await salaryService.getAllSalaries(statusFilter));
    } catch (err) {
      setMessage(err.message);
    } finally {
      setSaving(false);
    }
  };

  const filtered = salaries.filter((row) =>
    statusFilter ? row.status === statusFilter : true,
  );

  return (
    <div className="p-8">
      <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Payroll</h1>
          <p className="text-gray-500 mt-1">Maosh generatsiyasi va holat boshqaruvi</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button variant="secondary" size="sm" onClick={() => setStatusFilter('')}>
            Hammasi
          </Button>
          <Button variant="secondary" size="sm" onClick={() => setStatusFilter('pending')}>
            Pending
          </Button>
          <Button variant="secondary" size="sm" onClick={() => setStatusFilter('paid')}>
            Paid
          </Button>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-[1.1fr_0.9fr] mb-8">
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6">
          <div className="grid gap-4 md:grid-cols-3">
            <div>
              <label className="block text-sm font-medium text-gray-700">Ishchi</label>
              <select
                value={selectedWorker}
                onChange={(e) => setSelectedWorker(e.target.value)}
                className="mt-2 block w-full rounded-2xl border border-gray-200 px-4 py-3 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-100"
              >
                <option value="">Tanlang</option>
                {workers.map((worker) => (
                  <option key={worker._id} value={worker._id}>
                    {worker.name} — {worker.employeeId}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Boshlanish</label>
              <input
                type="date"
                value={dateFrom}
                onChange={(e) => setDateFrom(e.target.value)}
                className="mt-2 block w-full rounded-2xl border border-gray-200 px-4 py-3 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-100"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Tugash</label>
              <input
                type="date"
                value={dateTo}
                onChange={(e) => setDateTo(e.target.value)}
                className="mt-2 block w-full rounded-2xl border border-gray-200 px-4 py-3 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-100"
              />
            </div>
          </div>
          <div className="mt-4 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <Button isLoading={saving} onClick={generateSalary}>
              <Plus size={16} />
              Generatsiya qilish
            </Button>
            {message && <p className="text-sm text-gray-500">{message}</p>}
          </div>
        </div>

        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-3">Tezkor</h2>
          <div className="space-y-3 text-sm text-gray-600">
            <div className="rounded-2xl bg-primary-50 p-4">
              <p className="font-medium text-gray-900">Pending</p>
              <p>To‘lanmagan maoshlarni ko‘rib chiqing va holatini o‘zgartiring.</p>
            </div>
            <div className="rounded-2xl bg-green-50 p-4">
              <p className="font-medium text-gray-900">Paid</p>
              <p>To‘langan holatdagi maoshlar avtomatik ravishda sanalanadi.</p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-6 border-b border-gray-100 flex items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-semibold text-gray-900">Maoshlar ro‘yxati</h2>
            <p className="text-sm text-gray-500">Yangi generatsiya qilingan maoshlarni bu yerda tekshiring.</p>
          </div>
          <Button variant="secondary" size="sm" onClick={() => window.print()}>
            <Download size={16} />
            Chop etish
          </Button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>
                <th className="px-6 py-4 text-xs font-semibold uppercase text-gray-500">Ishchi</th>
                <th className="px-6 py-4 text-xs font-semibold uppercase text-gray-500">Davr</th>
                <th className="px-6 py-4 text-xs font-semibold uppercase text-gray-500">Normal</th>
                <th className="px-6 py-4 text-xs font-semibold uppercase text-gray-500">Overtime</th>
                <th className="px-6 py-4 text-xs font-semibold uppercase text-gray-500">Jami</th>
                <th className="px-6 py-4 text-xs font-semibold uppercase text-gray-500">Holat</th>
                <th className="px-6 py-4 text-xs font-semibold uppercase text-gray-500">Harakat</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filtered.map((salary) => {
                const status = statusMap[salary.status] || statusMap.pending;
                return (
                  <tr key={salary._id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 font-medium text-gray-900">{salary.worker?.name || '—'}</td>
                    <td className="px-6 py-4 text-gray-500">{salary.periodLabel}</td>
                    <td className="px-6 py-4 text-green-600">{salary.normalPay}</td>
                    <td className="px-6 py-4 text-orange-600">{salary.overtimePay}</td>
                    <td className="px-6 py-4 font-semibold text-gray-900">{salary.totalPay}</td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${status.className}`}>
                        {status.label}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      {salary.status === 'pending' ? (
                        <Button variant="success" size="sm" isLoading={saving} onClick={() => markPaid(salary._id)}>
                          <CheckCircle2 size={14} />
                          To‘lash
                        </Button>
                      ) : (
                        <span className="text-sm text-gray-500">Tugatildi</span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

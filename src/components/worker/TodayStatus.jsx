import { useState } from 'react';
import { Clock, TrendingUp, Calendar } from 'lucide-react';
import { formatTime, formatHours, formatCurrency } from '../../utils/formatDate';
import { OVERTIME_MULTIPLIER, WORK_HOURS_PER_DAY } from '../../utils/constants';
import { calcOvertimePay } from '../../utils/timeCalc';
import Modal from '../common/Modal';

export default function TodayStatus({ todayLog, weekly, monthly, hourlyRate = 0 }) {
  const [showDetail, setShowDetail] = useState(false);
  const isActive = todayLog?.status === 'active';

  const elapsed = isActive
    ? (Date.now() - new Date(todayLog.clockIn)) / (1000 * 60 * 60)
    : todayLog?.totalWorked || 0;

  const overtimeToday = isActive
    ? Math.max(elapsed - WORK_HOURS_PER_DAY, 0)
    : todayLog?.overtimeHours || 0;

  const monthlyNormalPay = (monthly?.normalHours || 0) * hourlyRate;
  const monthlyOvertimePay = calcOvertimePay(monthly?.overtimeHours || 0, hourlyRate);
  const monthlyTotalPay = monthlyNormalPay + monthlyOvertimePay;

  const cards = [
    {
      icon: Clock,
      label: 'Bugun',
      value: isActive ? formatHours(elapsed) : formatHours(todayLog?.totalWorked || 0),
      sub: isActive
        ? `Boshlangan: ${formatTime(todayLog.clockIn)}`
        : todayLog?.clockOut
          ? `${formatTime(todayLog.clockIn)} → ${formatTime(todayLog.clockOut)}`
          : 'Ish boshlanmagan',
      color: 'bg-blue-50 text-blue-700',
      onClick: () => setShowDetail(true),
    },
    {
      icon: TrendingUp,
      label: 'Normal',
      value: formatHours(todayLog?.normalHours || 0),
      sub: 'Maks 8 soat/kun',
      color: 'bg-green-50 text-green-700',
    },
    {
      icon: TrendingUp,
      label: 'Overtime',
      value: formatHours(overtimeToday),
      sub: `×${OVERTIME_MULTIPLIER} koeffitsient`,
      color: 'bg-orange-50 text-orange-700',
    },
    {
      icon: Calendar,
      label: 'Hafta',
      value: formatHours(weekly?.totalWorked || 0),
      sub: `Normal: ${weekly?.weeklyNormal || 0}s / OT: ${weekly?.weeklyOvertime || 0}s`,
      color: 'bg-purple-50 text-purple-700',
    },
  ];

  return (
    <>
      <div className="grid grid-cols-2 gap-3">
        {cards.map(({ icon: Icon, label, value, sub, color, onClick }) => (
          <div
            key={label}
            onClick={onClick}
            className={`bg-white rounded-2xl p-4 shadow-sm border border-gray-100 ${
              onClick ? 'cursor-pointer active:scale-95 transition-transform' : ''
            }`}
          >
            <div className={`inline-flex p-2 rounded-lg mb-2 ${color}`}>
              <Icon size={16} />
            </div>
            <p className="text-xs text-gray-500 font-medium">{label}</p>
            <p className="text-lg font-bold text-gray-900 mt-0.5">{value}</p>
            <p className="text-xs text-gray-400 mt-1">{sub}</p>
          </div>
        ))}
      </div>

      <Modal isOpen={showDetail} onClose={() => setShowDetail(false)} title="Bugungi tafsilot" size="sm">
        <div className="space-y-4">
          <div className="bg-orange-50 rounded-xl p-4 border border-orange-100">
            <p className="text-sm text-orange-600 font-medium">Bugun qo'shimcha ishlangan</p>
            <p className="text-2xl font-bold text-orange-700 mt-1">{formatHours(overtimeToday)}</p>
            <p className="text-xs text-orange-400 mt-1">×{OVERTIME_MULTIPLIER} koeffitsient</p>
          </div>

          <div className="bg-purple-50 rounded-xl p-4 border border-purple-100">
            <p className="text-sm text-purple-600 font-medium">
              Oylik summa {monthly?.daysWorked != null && `(${monthly.daysWorked} kun)`}
            </p>
            <p className="text-2xl font-bold text-purple-700 mt-1">{formatCurrency(monthlyTotalPay)}</p>
            <p className="text-xs text-purple-400 mt-1">
              Normal: {formatHours(monthly?.normalHours || 0)} · Overtime: {formatHours(monthly?.overtimeHours || 0)}
            </p>
          </div>
        </div>
      </Modal>
    </>
  );
}

import { WORK_HOURS_PER_DAY, WEEKLY_NORMAL_HOURS, OVERTIME_MULTIPLIER, WORK_START, WORK_END } from '../../utils/constants';

export default function SettingsPage() {
  const settings = [
    { label: 'Ish boshlanish vaqti', value: WORK_START },
    { label: 'Ish tugash vaqti', value: WORK_END },
    { label: 'Kunlik normal soat', value: `${WORK_HOURS_PER_DAY} soat` },
    { label: 'Haftalik normal soat', value: `${WEEKLY_NORMAL_HOURS} soat` },
    { label: 'Overtime koeffitsient', value: `×${OVERTIME_MULTIPLIER}` },
    { label: 'Tushlik tanaffusi', value: '1 soat (6+ soat ishlaganda)' },
  ];

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold text-gray-900 mb-2">Sozlamalar</h1>
      <p className="text-gray-500 mb-8">Koreya ish soati qoidalari (mock rejim)</p>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 divide-y divide-gray-50 max-w-lg">
        {settings.map((s) => (
          <div key={s.label} className="flex items-center justify-between px-6 py-4">
            <span className="text-gray-600">{s.label}</span>
            <span className="font-semibold text-gray-900">{s.value}</span>
          </div>
        ))}
      </div>

      <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-xl max-w-lg">
        <p className="text-sm text-yellow-700">
          <strong>Mock rejim:</strong> Sozlamalar hozircha faqat ko'rsatish uchun. Backend ulanganda tahrirlash mumkin bo'ladi.
        </p>
      </div>
    </div>
  );
}

import { format, isToday, isYesterday } from 'date-fns';
import { uz } from 'date-fns/locale';

export function formatTime(date) {
  if (!date) return '--:--';
  return format(new Date(date), 'HH:mm');
}

export function formatDate(date) {
  if (!date) return '';
  return format(new Date(date), 'dd.MM.yyyy');
}

export function formatDateTime(date) {
  if (!date) return '';
  return format(new Date(date), 'dd.MM.yyyy HH:mm');
}

export function formatRelativeDate(date) {
  if (!date) return '';
  const d = new Date(date);
  if (isToday(d)) return `Bugun, ${format(d, 'HH:mm')}`;
  if (isYesterday(d)) return `Kecha, ${format(d, 'HH:mm')}`;
  return format(d, 'dd MMM yyyy, HH:mm', { locale: uz });
}

export function formatCurrency(amount) {
  if (amount == null) return "0 so'm";
  return `${Math.round(amount).toLocaleString('uz-UZ')} so'm`;
}

export function formatHours(hours) {
  if (hours == null) return '0 soat';
  const h = Math.floor(hours);
  const m = Math.round((hours - h) * 60);
  if (m === 0) return `${h} soat`;
  return `${h}s ${m}d`;
}

export function getWeekRange(date = new Date()) {
  const d = new Date(date);
  const day = d.getDay();
  const diff = d.getDate() - day + (day === 0 ? -6 : 1);
  const monday = new Date(d.setDate(diff));
  const sunday = new Date(monday);
  sunday.setDate(monday.getDate() + 6);
  return { start: monday, end: sunday };
}

export function toDateString(date = new Date()) {
  return format(new Date(date), 'yyyy-MM-dd');
}

import {
  WORK_HOURS_PER_DAY,
  WEEKLY_NORMAL_HOURS,
  OVERTIME_MULTIPLIER,
  LUNCH_BREAK_HOURS,
  MIN_HOURS_FOR_LUNCH,
} from './constants';

export function calcDailyHours(clockIn, clockOut) {
  const totalMs = new Date(clockOut) - new Date(clockIn);
  const totalHours = totalMs / (1000 * 60 * 60);

  const lunchBreak = totalHours >= MIN_HOURS_FOR_LUNCH ? LUNCH_BREAK_HOURS : 0;
  const workedHours = Math.max(totalHours - lunchBreak, 0);

  return {
    totalWorked: parseFloat(workedHours.toFixed(2)),
    normalHours: parseFloat(Math.min(workedHours, WORK_HOURS_PER_DAY).toFixed(2)),
    overtimeHours: parseFloat(Math.max(workedHours - WORK_HOURS_PER_DAY, 0).toFixed(2)),
  };
}

export function calcWeeklyHours(logs) {
  const totalWorked = logs.reduce(
    (sum, log) => sum + (log.normalHours || 0) + (log.overtimeHours || 0),
    0
  );

  return {
    totalWorked: parseFloat(totalWorked.toFixed(2)),
    weeklyNormal: parseFloat(Math.min(totalWorked, WEEKLY_NORMAL_HOURS).toFixed(2)),
    weeklyOvertime: parseFloat(Math.max(totalWorked - WEEKLY_NORMAL_HOURS, 0).toFixed(2)),
  };
}

export function calcOvertimePay(overtimeHours, hourlyRate = 10000) {
  return parseFloat((overtimeHours * hourlyRate * OVERTIME_MULTIPLIER).toFixed(0));
}

export { OVERTIME_MULTIPLIER };

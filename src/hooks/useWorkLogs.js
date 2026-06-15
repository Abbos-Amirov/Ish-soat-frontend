import { useEffect } from 'react';
import { useWorkStore } from '../store/workStore';

export function useWorkLogs(days = 7) {
  const { history, weekly, monthly, isLoading, error, fetchHistory, fetchWeekly, fetchMonthly } =
    useWorkStore();

  useEffect(() => {
    fetchHistory(days);
    fetchWeekly();
    if (days >= 30) fetchMonthly();
  }, [days, fetchHistory, fetchWeekly, fetchMonthly]);

  return { history, weekly, monthly, isLoading, error, refresh: () => fetchHistory(days) };
}

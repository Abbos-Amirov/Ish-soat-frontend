import { useEffect } from 'react';
import { useWorkStore } from '../store/workStore';

export function useClock() {
  const {
    todayLog,
    weekly,
    monthly,
    isLoading,
    isClocking,
    error,
    fetchToday,
    fetchWeekly,
    fetchMonthly,
    clockIn,
    clockOut,
    clearError,
  } = useWorkStore();

  useEffect(() => {
    fetchToday();
    fetchWeekly();
    fetchMonthly();
  }, [fetchToday, fetchWeekly, fetchMonthly]);

  const isActive = todayLog?.status === 'active';
  const isCompleted = todayLog?.status === 'completed';

  const handleToggle = async () => {
    if (isClocking) return;
    if (isActive) {
      await clockOut();
    } else if (!isCompleted) {
      await clockIn();
    }
  };

  return {
    todayLog,
    weekly,
    monthly,
    isLoading,
    isClocking,
    isActive,
    isCompleted,
    error,
    handleToggle,
    clockIn,
    clockOut,
    clearError,
    refresh: fetchToday,
  };
}

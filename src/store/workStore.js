import { create } from 'zustand';
import * as workLogService from '../services/workLogService';

export const useWorkStore = create((set, get) => ({
  todayLog: null,
  history: [],
  weekly: null,
  monthly: null,
  isLoading: false,
  isClocking: false,
  error: null,

  fetchToday: async () => {
    set({ isLoading: true });
    try {
      const todayLog = await workLogService.getToday();
      set({ todayLog, isLoading: false });
    } catch (err) {
      set({ error: err.message, isLoading: false });
    }
  },

  fetchHistory: async (days = 7) => {
    set({ isLoading: true });
    try {
      const history = await workLogService.getHistory(days);
      set({ history, isLoading: false });
    } catch (err) {
      set({ error: err.message, isLoading: false });
    }
  },

  fetchWeekly: async () => {
    try {
      const weekly = await workLogService.getWeekly();
      set({ weekly });
    } catch (err) {
      set({ error: err.message });
    }
  },

  fetchMonthly: async () => {
    try {
      const monthly = await workLogService.getMonthly();
      set({ monthly });
    } catch (err) {
      set({ error: err.message });
    }
  },

  clockIn: async () => {
    set({ isClocking: true, error: null });
    try {
      const todayLog = await workLogService.clockIn();
      set({ todayLog, isClocking: false });
      return todayLog;
    } catch (err) {
      set({ error: err.message, isClocking: false });
      throw err;
    }
  },

  clockOut: async () => {
    set({ isClocking: true, error: null });
    try {
      const todayLog = await workLogService.clockOut();
      set({ todayLog, isClocking: false });
      get().fetchWeekly();
      return todayLog;
    } catch (err) {
      set({ error: err.message, isClocking: false });
      throw err;
    }
  },

  clearError: () => set({ error: null }),
}));

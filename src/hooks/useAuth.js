import { useAuthStore } from '../store/authStore';

export function useAuth() {
  const { user, token, isLoading, error, login, register, logout, updateProfile, clearError } =
    useAuthStore();

  const isAuthenticated = !!token && !!user;
  const isAdmin = user?.role === 'admin';
  const isWorker = user?.role === 'worker';

  return {
    user,
    token,
    isLoading,
    error,
    isAuthenticated,
    isAdmin,
    isWorker,
    login,
    register,
    updateProfile,
    logout,
    clearError,
  };
}

import { Routes, Route, Navigate } from 'react-router-dom';
import ProtectedRoute from './ProtectedRoute';
import RoleRoute from './RoleRoute';

import LoginPage from '../pages/auth/LoginPage';
import RegisterPage from '../pages/auth/RegisterPage';

import WorkerLayout from '../pages/worker/WorkerLayout';
import WorkerDashboard from '../pages/worker/WorkerDashboard';
import WorkerHistory from '../pages/worker/WorkerHistory';
import WorkerSalary from '../pages/worker/WorkerSalary';
import WorkerLeaveRequests from '../pages/worker/WorkerLeaveRequests';
import WorkerProfile from '../pages/worker/WorkerProfile';

import AdminLayout from '../pages/admin/AdminLayout';
import AdminDashboard from '../pages/admin/AdminDashboard';
import WorkersListPage from '../pages/admin/WorkersListPage';
import WorkerDetailPage from '../pages/admin/WorkerDetailPage';
import ReportsPage from '../pages/admin/ReportsPage';
import PayrollPage from '../pages/admin/PayrollPage';
import LeaveRequestsPage from '../pages/admin/LeaveRequestsPage';
import SettingsPage from '../pages/admin/SettingsPage';

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />

      <Route
        path="/worker"
        element={
          <ProtectedRoute>
            <RoleRoute role="worker">
              <WorkerLayout />
            </RoleRoute>
          </ProtectedRoute>
        }
      >
        <Route index element={<WorkerDashboard />} />
        <Route path="history" element={<WorkerHistory />} />
        <Route path="salary" element={<WorkerSalary />} />
        <Route path="leave" element={<WorkerLeaveRequests />} />
        <Route path="profile" element={<WorkerProfile />} />
      </Route>

      <Route
        path="/admin"
        element={
          <ProtectedRoute>
            <RoleRoute role="admin">
              <AdminLayout />
            </RoleRoute>
          </ProtectedRoute>
        }
      >
        <Route index element={<AdminDashboard />} />
        <Route path="workers" element={<WorkersListPage />} />
        <Route path="workers/:id" element={<WorkerDetailPage />} />
        <Route path="payroll" element={<PayrollPage />} />
        <Route path="leave-requests" element={<LeaveRequestsPage />} />
        <Route path="reports" element={<ReportsPage />} />
        <Route path="settings" element={<SettingsPage />} />
      </Route>

      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}

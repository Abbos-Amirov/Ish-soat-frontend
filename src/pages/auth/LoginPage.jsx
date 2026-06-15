import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Clock } from 'lucide-react';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';
import Toast from '../../components/common/Toast';
import { useAuth } from '../../hooks/useAuth';
import { DEMO_ACCOUNTS } from '../../utils/constants';

export default function LoginPage() {
  const [employeeId, setEmployeeId] = useState('');
  const [password, setPassword] = useState('');
  const [toast, setToast] = useState(null);
  const { login, isLoading } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const user = await login(employeeId, password);
      navigate(user.role === 'admin' ? '/admin' : '/worker');
    } catch (err) {
      setToast({ message: err.message, type: 'error' });
    }
  };

  const fillDemo = (role) => {
    const acc = DEMO_ACCOUNTS[role];
    setEmployeeId(acc.employeeId);
    setPassword(acc.password);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-800 to-primary-950 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-white/10 rounded-2xl mb-4">
            <Clock size={32} className="text-white" />
          </div>
          <h1 className="text-3xl font-bold text-white">Ish Soati</h1>
          <p className="text-primary-200 mt-2">Worker Time Tracker</p>
        </div>

        <div className="bg-white rounded-3xl p-8 shadow-2xl">
          <h2 className="text-xl font-bold text-gray-900 mb-6">Kirish</h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              label="Ishchi ID"
              placeholder="W001 yoki admin"
              value={employeeId}
              onChange={(e) => setEmployeeId(e.target.value)}
              required
            />
            <Input
              label="Parol"
              type="password"
              placeholder="••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <Button type="submit" fullWidth size="lg" isLoading={isLoading}>
              Kirish
            </Button>
          </form>

          <div className="mt-6 pt-6 border-t border-gray-100">
            <p className="text-xs text-gray-400 text-center mb-3">Demo hisoblar</p>
            <div className="flex gap-2">
              <Button variant="secondary" size="sm" fullWidth onClick={() => fillDemo('worker')}>
                Ishchi (W001)
              </Button>
              <Button variant="secondary" size="sm" fullWidth onClick={() => fillDemo('admin')}>
                Admin
              </Button>
            </div>
          </div>

          <p className="text-center text-sm text-gray-500 mt-4">
            Ro'yxatdan o'tmaganmisiz?{' '}
            <Link to="/register" className="text-primary-600 font-medium hover:underline">
              Ro'yxatdan o'tish
            </Link>
          </p>
        </div>
      </div>

      {toast && (
        <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />
      )}
    </div>
  );
}

import { useEffect, useState } from 'react';
import { LogOut, User, Phone, Briefcase, Lock, Hash } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import Button from '../../components/common/Button';
import Toast from '../../components/common/Toast';

export default function WorkerProfile() {
  const { user, logout, updateProfile } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', phone: '', position: '', password: '', confirmPassword: '' });
  const [isSaving, setIsSaving] = useState(false);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    if (user) {
      setForm({
        name: user.name || '',
        phone: user.phone || '',
        position: user.position || '',
        password: '',
        confirmPassword: '',
      });
    }
  }, [user]);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const handleChange = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.password && form.password !== form.confirmPassword) {
      setToast({ type: 'error', message: 'Parollar mos emas' });
      return;
    }

    setIsSaving(true);
    try {
      await updateProfile({
        name: form.name,
        phone: form.phone,
        position: form.position,
        ...(form.password ? { password: form.password } : {}),
      });
      setToast({ type: 'success', message: 'Profil yangilandi' });
      setForm((prev) => ({ ...prev, password: '', confirmPassword: '' }));
    } catch (err) {
      setToast({ type: 'error', message: err.message });
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="px-4 py-6 pb-24 max-w-2xl mx-auto">
      <div className="text-center mb-8">
        <div className="w-20 h-20 rounded-full bg-primary-100 flex items-center justify-center text-primary-700 font-bold text-3xl mx-auto">
          {user?.name?.charAt(0)}
        </div>
        <h1 className="text-2xl font-bold text-gray-900 mt-4">{user?.name}</h1>
        <p className="text-gray-500">{user?.position || 'Lavozim belgilanmagan'}</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6 bg-white rounded-3xl shadow-sm border border-gray-100 p-6">
        <div>
          <label className="block text-sm font-medium text-gray-700">To‘liq ism</label>
          <input
            value={form.name}
            onChange={(e) => handleChange('name', e.target.value)}
            className="mt-2 block w-full rounded-2xl border border-gray-200 px-4 py-3 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-100"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Telefon</label>
          <input
            value={form.phone}
            onChange={(e) => handleChange('phone', e.target.value)}
            className="mt-2 block w-full rounded-2xl border border-gray-200 px-4 py-3 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-100"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Lavozim</label>
          <input
            value={form.position}
            onChange={(e) => handleChange('position', e.target.value)}
            className="mt-2 block w-full rounded-2xl border border-gray-200 px-4 py-3 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-100"
          />
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div>
            <label className="block text-sm font-medium text-gray-700">Yangi parol</label>
            <input
              type="password"
              value={form.password}
              onChange={(e) => handleChange('password', e.target.value)}
              className="mt-2 block w-full rounded-2xl border border-gray-200 px-4 py-3 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-100"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Parolni tasdiqlash</label>
            <input
              type="password"
              value={form.confirmPassword}
              onChange={(e) => handleChange('confirmPassword', e.target.value)}
              className="mt-2 block w-full rounded-2xl border border-gray-200 px-4 py-3 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-100"
            />
          </div>
        </div>

        <div className="flex flex-col gap-3 md:flex-row">
          <Button type="submit" isLoading={isSaving} fullWidth>
            <User size={18} />
            Saqlash
          </Button>
          <Button variant="ghost" fullWidth onClick={handleLogout}>
            <LogOut size={18} />
            Chiqish
          </Button>
        </div>
      </form>

      {toast && <Toast type={toast.type} message={toast.message} onClose={() => setToast(null)} />}
    </div>
  );
}

import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Clock } from 'lucide-react';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';
import Toast from '../../components/common/Toast';
import { useAuth } from '../../hooks/useAuth';

export default function RegisterPage() {
  const [form, setForm] = useState({ name: '', employeeId: '', password: '', phone: '', position: '' });
  const [toast, setToast] = useState(null);
  const { register, isLoading } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await register(form);
      navigate('/worker');
    } catch (err) {
      setToast({ message: err.message, type: 'error' });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-800 to-primary-950 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center w-14 h-14 bg-white/10 rounded-2xl mb-3">
            <Clock size={28} className="text-white" />
          </div>
          <h1 className="text-2xl font-bold text-white">Ro'yxatdan o'tish</h1>
        </div>

        <div className="bg-white rounded-3xl p-8 shadow-2xl">
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input label="To'liq ism" name="name" value={form.name} onChange={handleChange} required />
            <Input label="Ishchi ID" name="employeeId" value={form.employeeId} onChange={handleChange} required placeholder="W005" />
            <Input label="Parol" type="password" name="password" value={form.password} onChange={handleChange} required />
            <Input label="Telefon" name="phone" value={form.phone} onChange={handleChange} placeholder="+998..." />
            <Input label="Lavozim" name="position" value={form.position} onChange={handleChange} placeholder="Ishlab chiqarish" />
            <Button type="submit" fullWidth size="lg" isLoading={isLoading}>
              Ro'yxatdan o'tish
            </Button>
          </form>

          <p className="text-center text-sm text-gray-500 mt-4">
            Hisobingiz bormi?{' '}
            <Link to="/login" className="text-primary-600 font-medium hover:underline">
              Kirish
            </Link>
          </p>
        </div>
      </div>

      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
    </div>
  );
}

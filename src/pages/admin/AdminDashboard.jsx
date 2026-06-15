import { useEffect, useState } from 'react';
import { Users, UserCheck, UserX, Clock, TrendingUp } from 'lucide-react';
import StatsCard from '../../components/admin/StatsCard';
import WorkerTable from '../../components/admin/WorkerTable';
import Loader from '../../components/common/Loader';
import * as adminService from '../../services/adminService';

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [workers, setWorkers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([adminService.getDashboardStats(), adminService.getAllWorkers()])
      .then(([s, w]) => {
        setStats(s);
        setWorkers(w);
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <Loader size="lg" className="min-h-[60vh]" />;

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-500 mt-1">Bugungi ish holati va statistika</p>
      </div>

      <div className="grid grid-cols-4 gap-4 mb-8">
        <StatsCard title="Jami ishchilar" value={stats.totalWorkers} icon={Users} color="blue" />
        <StatsCard title="Hozir ishda" value={stats.activeToday} icon={UserCheck} color="green" subtitle="Faol ishchilar" />
        <StatsCard title="Tugagan" value={stats.completedToday} icon={Clock} color="purple" subtitle="Bugun yakunlangan" />
        <StatsCard title="Yo'q" value={stats.absentToday} icon={UserX} color="red" subtitle="Bugun kelmagan" />
      </div>

      <div className="grid grid-cols-2 gap-4 mb-8">
        <StatsCard
          title="Haftalik jami soat"
          value={`${stats.totalWeekHours}s`}
          icon={TrendingUp}
          color="blue"
        />
        <StatsCard
          title="Haftalik overtime"
          value={`${stats.totalOvertime}s`}
          icon={TrendingUp}
          color="orange"
          subtitle="×1.5 koeffitsient"
        />
      </div>

      <div>
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Ishchilar ro'yxati</h2>
        <WorkerTable workers={workers} />
      </div>
    </div>
  );
}

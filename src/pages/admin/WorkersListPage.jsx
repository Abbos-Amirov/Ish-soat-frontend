import { useEffect, useState } from 'react';
import WorkerTable from '../../components/admin/WorkerTable';
import Loader from '../../components/common/Loader';
import * as adminService from '../../services/adminService';

export default function WorkersListPage() {
  const [workers, setWorkers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    adminService.getAllWorkers().then(setWorkers).finally(() => setLoading(false));
  }, []);

  const filtered = workers.filter(
    (w) =>
      w.name.toLowerCase().includes(search.toLowerCase()) ||
      w.employeeId.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) return <Loader size="lg" className="min-h-[60vh]" />;

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Ishchilar</h1>
          <p className="text-gray-500 mt-1">{workers.length} ta ishchi</p>
        </div>
        <input
          type="search"
          placeholder="Qidirish..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="px-4 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 w-64"
        />
      </div>
      <WorkerTable workers={filtered} />
    </div>
  );
}

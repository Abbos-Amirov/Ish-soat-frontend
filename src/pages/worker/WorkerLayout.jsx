import { NavLink, Outlet } from 'react-router-dom';
import { Home, History, User, Clock, FileSpreadsheet } from 'lucide-react';

const navItems = [
  { to: '/worker', icon: Home, label: 'Bosh', end: true },
  { to: '/worker/history', icon: History, label: 'Tarix' },
  { to: '/worker/salary', icon: FileSpreadsheet, label: 'Maosh' },
  { to: '/worker/leave', icon: Clock, label: 'So‘rovlar' },
  { to: '/worker/profile', icon: User, label: 'Profil' },
];

export default function WorkerLayout() {
  return (
    <div className="min-h-screen bg-gray-50 max-w-md mx-auto relative">
      <Outlet />
      <nav className="mobile-nav">
        {navItems.map(({ to, icon: Icon, label, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              `flex flex-col items-center gap-1 px-4 py-1 rounded-xl transition-colors ${
                isActive ? 'text-primary-700' : 'text-gray-400'
              }`
            }
          >
            <Icon size={22} />
            <span className="text-xs font-medium">{label}</span>
          </NavLink>
        ))}
      </nav>
    </div>
  );
}

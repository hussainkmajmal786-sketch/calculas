import { LogOut, Menu } from 'lucide-react';
import { NavLink, Outlet } from 'react-router-dom';
import { useState } from 'react';
import { useAuth } from '../firebase/AuthContext';
import { navConfig } from '../utils/constants';
import ThemeToggle from '../components/ThemeToggle';
import NotificationBell from '../components/NotificationBell';

const DashboardLayout = () => {
  const { profile, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const links = navConfig[profile.role];

  return (
    <div className="min-h-screen bg-slate-100 text-slate-800 dark:bg-slate-900 dark:text-slate-100">
      <div className="flex min-h-screen">
        <aside className={`fixed z-20 h-full w-64 bg-ieee-darkBlue p-5 text-white transition-transform md:static ${open ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}`}>
          <h2 className="mb-8 text-xl font-bold">IEEE Volunteer Hub</h2>
          <nav className="space-y-2">
            {links.map(({ to, label, icon: Icon }) => (
              <NavLink
                key={to}
                to={to}
                end={to === `/${profile.role}`}
                className={({ isActive }) => `flex items-center gap-2 rounded-lg px-3 py-2 ${isActive ? 'bg-white/20' : 'hover:bg-white/10'}`}
              >
                <Icon size={16} /> {label}
              </NavLink>
            ))}
          </nav>
          <button onClick={logout} className="mt-8 flex items-center gap-2 rounded-lg border border-white/30 px-3 py-2 text-sm">
            <LogOut size={16} /> Sign out
          </button>
        </aside>

        <main className="flex-1 p-4 md:p-8">
          <header className="mb-6 flex items-center justify-between">
            <button className="md:hidden" onClick={() => setOpen((v) => !v)}>
              <Menu />
            </button>
            <div>
              <p className="text-sm text-slate-500">Welcome back</p>
              <h1 className="text-xl font-bold">{profile.name}</h1>
            </div>
            <div className="flex items-center gap-2">
              <NotificationBell count={3} />
              <ThemeToggle />
            </div>
          </header>
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;

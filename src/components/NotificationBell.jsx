import { Bell } from 'lucide-react';

const NotificationBell = ({ count = 0 }) => (
  <button type="button" className="relative rounded-full border border-slate-300 p-2 dark:border-slate-600">
    <Bell size={18} />
    {count > 0 && (
      <span className="absolute -right-1 -top-1 rounded-full bg-red-500 px-1.5 text-[10px] font-semibold text-white">
        {count}
      </span>
    )}
  </button>
);

export default NotificationBell;

import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../utils/ThemeContext';

const ThemeToggle = () => {
  const { dark, toggleTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="rounded-full border border-slate-300 p-2 text-slate-700 dark:border-slate-600 dark:text-slate-200"
      aria-label="Toggle theme"
    >
      {dark ? <Sun size={18} /> : <Moon size={18} />}
    </button>
  );
};

export default ThemeToggle;

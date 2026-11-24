import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../../hooks/useTheme';
import IconButton from '../ui/IconButton';

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <IconButton
      label={`Switch to ${isDark ? 'light' : 'dark'} theme`}
      icon={isDark ? Sun : Moon}
      onClick={toggleTheme}
    />
  );
}

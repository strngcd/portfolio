import { useTheme } from '../theme/ThemeProvider';
import { Moon, Sun } from './Icons';
import styles from './ThemeToggle.module.css';

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const next = theme === 'dark' ? 'light' : 'dark';

  // Both icons are rendered and CSS shows the one for the active theme, so the
  // icon is right from first paint, before JavaScript runs.
  return (
    <button
      type="button"
      className={styles.toggle}
      onClick={toggleTheme}
      aria-label={`Switch to ${next} theme`}
      title={`Switch to ${next} theme`}
    >
      <Sun className={styles.sun} />
      <Moon className={styles.moon} />
    </button>
  );
}

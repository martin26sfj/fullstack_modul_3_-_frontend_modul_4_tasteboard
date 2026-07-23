import { useTheme } from '../context/ThemeContext';
import './ThemeToggle.css';

// Knapp for å bytte mellom lys og mørk modus, plassert i Navbar
export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={toggleTheme}
      aria-label={theme === 'dark' ? 'Bytt til lys modus' : 'Bytt til mørk modus'}
    >
      {theme === 'dark' ? '☀️' : '🌙'}
    </button>
  );
}
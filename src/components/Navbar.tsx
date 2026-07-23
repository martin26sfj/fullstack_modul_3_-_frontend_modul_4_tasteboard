import { NavLink } from 'react-router-dom';
import { useFavorites } from '../context/FavoritesContext';
import ThemeToggle from './ThemeToggle';
import './Navbar.css';

// Navigasjon som er tilgjengelig uansett hvilken side brukeren er på.
export default function Navbar() {
  const { favorites } = useFavorites();

  return (
    <header className="navbar">
      <NavLink to="/" className="navbar-logo">
        🍲 Smakebit
      </NavLink>
      <nav className="navbar-links">
        <NavLink to="/" end>
          Hjem
        </NavLink>
        <NavLink to="/favorites">
          Favoritter
          {favorites.length > 0 && <span className="favorites-count">{favorites.length}</span>}
        </NavLink>
        <ThemeToggle />
      </nav>
    </header>
  );
}
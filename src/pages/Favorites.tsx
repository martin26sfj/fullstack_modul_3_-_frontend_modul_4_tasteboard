import { Link } from 'react-router-dom';
import RecipeGrid from '../components/RecipeGrid';
import { useFavorites } from '../context/FavoritesContext';
import './ResultsPage.css';

export default function Favorites() {
  const { favorites } = useFavorites();

  return (
    <div className="results-page">
      <div className="results-header">
        <h1>Mine favoritter</h1>
      </div>
      {favorites.length === 0 ? (
        <p className="no-favorites">
          Du har ingen lagrede favoritter ennå.{' '}
          <Link to="/">Utforsk oppskrifter</Link> og trykk på hjertet for å legge til.
        </p>
      ) : (
        <RecipeGrid recipes={favorites} loading={false} error={null} />
      )}
    </div>
  );
}
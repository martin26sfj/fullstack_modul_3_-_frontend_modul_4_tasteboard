import { Link } from 'react-router-dom';
import { useFavorites } from '../context/FavoritesContext';
import type { RecipeSummary } from '../types/recipe';
import './RecipeCard.css';

interface RecipeCardProps {
  recipe: RecipeSummary;
}

// Klikkbart kort som brukes i søkeresultater, filtreringslister og favoritter.
// Håndterer manglende bilde med en enkel placeholder.
export default function RecipeCard({ recipe }: RecipeCardProps) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const favorite = isFavorite(recipe.id);

  return (
    <div className="recipe-card">
      <Link to={`/recipe/${recipe.id}`} className="recipe-card-link">
        <div className="recipe-card-image-wrapper">
          {recipe.thumbnail ? (
            <img src={recipe.thumbnail} alt={recipe.name} loading="lazy" />
          ) : (
            <div className="recipe-card-placeholder">Ingen bilde</div>
          )}
        </div>
        <div className="recipe-card-torn" aria-hidden="true" />
        <h3>{recipe.name}</h3>
      </Link>
      <button
        type="button"
        className={`favorite-toggle ${favorite ? 'active' : ''}`}
        onClick={() => toggleFavorite(recipe)}
        aria-label={favorite ? 'Fjern fra favoritter' : 'Legg til i favoritter'}
        aria-pressed={favorite}
      >
        {favorite ? '♥' : '♡'}
      </button>
    </div>
  );
}
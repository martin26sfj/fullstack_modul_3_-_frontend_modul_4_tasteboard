import { useParams, Link } from 'react-router-dom';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';
import IngredientList from '../components/IngredientList';
import NoteEditor from '../components/NoteEditor';
import { useAsyncData } from '../hooks/useAsyncData';
import { useFavorites } from '../context/FavoritesContext';
import { getRecipeById } from '../services/mealApi';
import { translateCategory } from '../utils/translations';
import type { Recipe } from '../types/recipe';
import './RecipeDetail.css';

export default function RecipeDetail() {
  const { id } = useParams<{ id: string }>();
  const { isFavorite, toggleFavorite } = useFavorites();

  const { data: recipe, loading, error, reload } = useAsyncData<Recipe | null>(
    () => (id ? getRecipeById(id) : Promise.resolve(null)),
    [id],
    null
  );

  if (loading) return <LoadingSpinner label="Henter oppskrift..." />;
  if (error) return <ErrorMessage message={error} onRetry={reload} />;
  if (!recipe) {
    return <ErrorMessage message="Fant ikke denne oppskriften." />;
  }

  const favorite = isFavorite(recipe.id);

  return (
    <article className="recipe-detail">
      <div className="recipe-detail-hero">
        {recipe.thumbnail && <img src={recipe.thumbnail} alt={recipe.name} />}
        <div className="recipe-detail-hero-overlay">
          <div className="recipe-detail-meta">
            {recipe.category && (
              <span className="badge badge-category">{translateCategory(recipe.category)}</span>
            )}
            {recipe.area && <span className="badge badge-area">{recipe.area}</span>}
          </div>
          <h1>{recipe.name}</h1>
          <button
            type="button"
            className={`favorite-button ${favorite ? 'active' : ''}`}
            onClick={() =>
              toggleFavorite({ id: recipe.id, name: recipe.name, thumbnail: recipe.thumbnail })
            }
          >
            {favorite ? '♥ Fjern fra favoritter' : '♡ Legg til i favoritter'}
          </button>
        </div>
      </div>

      <div className="recipe-detail-body">
        <section>
          <h2>Ingredienser</h2>
          <IngredientList ingredients={recipe.ingredients} />
        </section>

        <section>
          <h2>Fremgangsmåte</h2>
          {recipe.instructions ? (
            <p className="instructions">{recipe.instructions}</p>
          ) : (
            <p className="no-instructions">Ingen fremgangsmåte tilgjengelig.</p>
          )}
        </section>

        {recipe.tags.length > 0 && (
          <section>
            <h2>Tags</h2>
            <div className="tag-list">
              {recipe.tags.map((tag) => (
                <span key={tag} className="tag">
                  {tag}
                </span>
              ))}
            </div>
          </section>
        )}

        <section className="external-links">
          {recipe.youtubeUrl && (
            <a href={recipe.youtubeUrl} target="_blank" rel="noopener noreferrer">
              ▶ Se video på YouTube
            </a>
          )}
          {recipe.sourceUrl && (
            <a href={recipe.sourceUrl} target="_blank" rel="noopener noreferrer">
              🔗 Original oppskrift
            </a>
          )}
        </section>

        <section>
          <NoteEditor recipeId={recipe.id} />
        </section>

        <Link to="/" className="back-link">
          ← Tilbake til forsiden
        </Link>
      </div>
    </article>
  );
}
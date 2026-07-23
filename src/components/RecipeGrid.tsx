import RecipeCard from './RecipeCard';
import LoadingSpinner from './LoadingSpinner';
import ErrorMessage from './ErrorMessage';
import EmptyState from './EmptyState';
import type { RecipeSummary } from '../types/recipe';
import './RecipeGrid.css';

interface RecipeGridProps {
  recipes: RecipeSummary[];
  loading: boolean;
  error: string | null;
  emptyMessage?: string;
  onRetry?: () => void;
}

// Delt komponent for alle resultatlister (søk, kategori, område, ingrediens).
// Håndterer de tre påkrevde tilstandene: loading, feil og tomt resultat.
export default function RecipeGrid({
  recipes,
  loading,
  error,
  emptyMessage = 'Ingen oppskrifter funnet.',
  onRetry,
}: RecipeGridProps) {
  if (loading) return <LoadingSpinner label="Henter oppskrifter..." />;
  if (error) return <ErrorMessage message={error} onRetry={onRetry} />;
  if (recipes.length === 0) return <EmptyState message={emptyMessage} />;

  return (
    <div className="recipe-grid">
      {recipes.map((recipe) => (
        <RecipeCard key={recipe.id} recipe={recipe} />
      ))}
    </div>
  );
}
import { useSearchParams } from 'react-router-dom';
import SearchBar from '../components/SearchBar';
import RecipeGrid from '../components/RecipeGrid';
import { useAsyncData } from '../hooks/useAsyncData';
import { searchRecipesByName } from '../services/mealApi';
import type { Recipe } from '../types/recipe';
import './ResultsPage.css';

export default function SearchResults() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') ?? '';

  const { data, loading, error, reload } = useAsyncData<Recipe[]>(
    () => (query ? searchRecipesByName(query) : Promise.resolve([])),
    [query],
    []
  );

  return (
    <div className="results-page">
      <div className="results-header">
        <h1>Søkeresultater for «{query}»</h1>
        <SearchBar />
      </div>
      <RecipeGrid
        recipes={data}
        loading={loading}
        error={error}
        onRetry={reload}
        emptyMessage={`Fant ingen oppskrifter som matcher «${query}».`}
      />
    </div>
  );
}
import { useParams } from 'react-router-dom';
import RecipeGrid from '../components/RecipeGrid';
import { useAsyncData } from '../hooks/useAsyncData';
import { filterByCategory, filterByArea, filterByIngredient } from '../services/mealApi';
import { translateCategory } from '../utils/translations';
import type { RecipeSummary } from '../types/recipe';
import './ResultsPage.css';

type FilterType = 'category' | 'area' | 'ingredient';

interface FilterTypeConfig {
  heading: string;
  fetcher: (value: string) => Promise<RecipeSummary[]>;
  emptyMessage: string;
}

const FILTER_CONFIG: Record<FilterType, FilterTypeConfig> = {
  category: {
    heading: 'Oppskrifter i kategorien',
    fetcher: filterByCategory,
    emptyMessage: 'Fant ingen oppskrifter for denne kategorien.',
  },
  area: {
    heading: 'Oppskrifter fra området',
    fetcher: filterByArea,
    emptyMessage: 'Fant ingen oppskrifter fra dette området.',
  },
  ingredient: {
    heading: 'Oppskrifter med ingrediensen',
    fetcher: filterByIngredient,
    emptyMessage: 'Fant ingen oppskrifter med denne ingrediensen.',
  },
};

interface FilterResultsProps {
  type: FilterType;
}

// Delt side for /category/:value, /area/:value og /ingredient/:value.
// Samme layout, bare ulikt API-kall og tekst avhengig av `type`.
export default function FilterResults({ type }: FilterResultsProps) {
  const { value } = useParams<{ value: string }>();
  const { heading, fetcher, emptyMessage } = FILTER_CONFIG[type];
  const filterValue = value ?? '';

  const displayValue = type === 'category' ? translateCategory(filterValue) : filterValue;

  const { data, loading, error, reload } = useAsyncData<RecipeSummary[]>(
    () => fetcher(filterValue),
    [filterValue],
    []
  );

  return (
    <div className="results-page">
      <div className="results-header">
        <h1>
          {heading} <span className="filter-value">{displayValue}</span>
        </h1>
      </div>
      <RecipeGrid
        recipes={data}
        loading={loading}
        error={error}
        onRetry={reload}
        emptyMessage={emptyMessage}
      />
    </div>
  );
}
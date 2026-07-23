import type { Ingredient } from '../types/recipe';
import './IngredientList.css';

interface IngredientListProps {
  ingredients: Ingredient[];
}

// Viser ingrediensene som en oversiktlig grid i stedet for API-ets
// rå strIngredientN/strMeasureN-felt.
export default function IngredientList({ ingredients }: IngredientListProps) {
  if (ingredients.length === 0) {
    return <p className="no-ingredients">Ingen ingrediensliste tilgjengelig for denne retten.</p>;
  }

  return (
    <ul className="ingredient-list">
      {ingredients.map((ingredient) => (
        <li key={ingredient.name}>
          <span className="ingredient-measure">{ingredient.measure || '—'}</span>
          <span className="ingredient-name">{ingredient.name}</span>
        </li>
      ))}
    </ul>
  );
}
import type {
  MealRaw,
  Recipe,
  Category,
  AreaListItem,
  IngredientListItem,
  RecipeSummary,
  Ingredient,
} from '../types/recipe';

// -----------------------------------------------------------------------
// mealApi.ts
// Samler alle kall mot TheMealDB Free API på ett sted (kun GET).
// -----------------------------------------------------------------------

const BASE_URL = 'https://www.themealdb.com/api/json/v1/1';

// Generisk hjelpefunksjon for GET-kall + feilhåndtering
async function get<T>(endpoint: string): Promise<T> {
  const response = await fetch(`${BASE_URL}${endpoint}`);

  if (!response.ok) {
    throw new Error(`API-kall feilet: ${response.status} ${response.statusText}`);
  }

  return response.json() as Promise<T>;
}

// Bygger en Ingredient-liste fra de 20 strIngredientN/strMeasureN-feltene.
// Hopper over tomme/manglende felt, slik at appen ikke krasjer på manglende data.
function extractIngredients(meal: MealRaw): Ingredient[] {
  const ingredients: Ingredient[] = [];

  for (let i = 1; i <= 20; i++) {
    const name = meal[`strIngredient${i}`];
    const measure = meal[`strMeasure${i}`];

    if (name && name.trim() !== '') {
      ingredients.push({
        name: name.trim(),
        measure: measure?.trim() || '',
      });
    }
  }

  return ingredients;
}

// Mapper én rå oppskrift fra API-et til vår rene Recipe-type
function mapMealToRecipe(meal: MealRaw): Recipe {
  return {
    id: meal.idMeal,
    name: meal.strMeal,
    category: meal.strCategory,
    area: meal.strArea,
    instructions: meal.strInstructions,
    thumbnail: meal.strMealThumb,
    tags: meal.strTags
      ? meal.strTags.split(',').map((tag) => tag.trim()).filter(Boolean)
      : [],
    youtubeUrl: meal.strYoutube || null,
    sourceUrl: meal.strSource || null,
    ingredients: extractIngredients(meal),
  };
}

// Mapper en rå oppskrift til det forenklede formatet brukt i lister/kort
function mapMealToSummary(meal: MealRaw): RecipeSummary {
  return {
    id: meal.idMeal,
    name: meal.strMeal,
    thumbnail: meal.strMealThumb,
  };
}

// --- Søk ---------------------------------------------------------------

// GET /search.php?s=  -  Søk etter navn
export async function searchRecipesByName(query: string): Promise<Recipe[]> {
  const data = await get<{ meals: MealRaw[] | null }>(
    `/search.php?s=${encodeURIComponent(query)}`
  );
  return (data.meals ?? []).map(mapMealToRecipe);
}

// --- Enkeltoppskrift -----------------------------------------------------

// GET /lookup.php?i=  -  Hente én oppskrift på id
export async function getRecipeById(id: string): Promise<Recipe | null> {
  const data = await get<{ meals: MealRaw[] | null }>(`/lookup.php?i=${id}`);
  const meal = data.meals?.[0];
  return meal ? mapMealToRecipe(meal) : null;
}

// GET /random.php  -  Én tilfeldig oppskrift
export async function getRandomRecipe(): Promise<Recipe | null> {
  const data = await get<{ meals: MealRaw[] | null }>('/random.php');
  const meal = data.meals?.[0];
  return meal ? mapMealToRecipe(meal) : null;
}

// --- Lister til filtre ---------------------------------------------------

// GET /categories.php  -  Alle kategorier m/ beskrivelse og bilde
export async function getCategories(): Promise<Category[]> {
  const data = await get<{ categories: Category[] | null }>('/categories.php');
  return data.categories ?? [];
}

// GET /list.php?a=list  -  Alle tilgjengelige områder (kjøkken/land)
export async function getAreas(): Promise<string[]> {
  const data = await get<{ meals: AreaListItem[] | null }>('/list.php?a=list');
  return (data.meals ?? []).map((item) => item.strArea);
}

// GET /list.php?i=list  -  Alle tilgjengelige ingredienser
export async function getIngredients(): Promise<IngredientListItem[]> {
  const data = await get<{ meals: IngredientListItem[] | null }>('/list.php?i=list');
  return data.meals ?? [];
}

// --- Filtrering (kun én filtertype av gangen, jf. gratisversjonen) -------

// GET /filter.php?c=  -  Oppskrifter i en gitt kategori
export async function filterByCategory(category: string): Promise<RecipeSummary[]> {
  const data = await get<{ meals: MealRaw[] | null }>(
    `/filter.php?c=${encodeURIComponent(category)}`
  );
  return (data.meals ?? []).map(mapMealToSummary);
}

// GET /filter.php?a=  -  Oppskrifter fra et gitt område
export async function filterByArea(area: string): Promise<RecipeSummary[]> {
  const data = await get<{ meals: MealRaw[] | null }>(
    `/filter.php?a=${encodeURIComponent(area)}`
  );
  return (data.meals ?? []).map(mapMealToSummary);
}

// GET /filter.php?i=  -  Oppskrifter med en gitt ingrediens
export async function filterByIngredient(ingredient: string): Promise<RecipeSummary[]> {
  const data = await get<{ meals: MealRaw[] | null }>(
    `/filter.php?i=${encodeURIComponent(ingredient)}`
  );
  return (data.meals ?? []).map(mapMealToSummary);
}
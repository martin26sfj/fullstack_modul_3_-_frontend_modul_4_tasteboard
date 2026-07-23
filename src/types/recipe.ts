// -----------------------------------------------------------------------
// Typer for TheMealDB API
//
// API-et returnerer ingredienser/mengder som 20 separate felt
// (strIngredient1..20, strMeasure1..20). MealRaw speiler dette rå formatet.
// -----------------------------------------------------------------------

// Rå oppskrift slik den kommer fra API-et (mange valgfrie felt)
export interface MealRaw {
  idMeal: string;
  strMeal: string;
  strDrinkAlternate: string | null;
  strCategory: string | null;
  strArea: string | null;
  strInstructions: string | null;
  strMealThumb: string | null;
  strTags: string | null;
  strYoutube: string | null;
  strSource: string | null;
  strImageSource: string | null;
  strCreativeCommonsConfirmed: string | null;
  dateModified: string | null;
  // strIngredient1..20 og strMeasure1..20 finnes også, men listes
  // ikke enkeltvis her siden de leses dynamisk i mapper-funksjonen.
  [key: `strIngredient${number}`]: string | null | undefined;
  [key: `strMeasure${number}`]: string | null | undefined;
}

// Én ingrediens + mengde, "flatet ut" fra strIngredientN/strMeasureN
export interface Ingredient {
  name: string;
  measure: string;
}

// Oppskrift slik den brukes i appen, etter transformasjon
export interface Recipe {
  id: string;
  name: string;
  category: string | null;
  area: string | null;
  instructions: string | null;
  thumbnail: string | null;
  tags: string[];
  youtubeUrl: string | null;
  sourceUrl: string | null;
  ingredients: Ingredient[];
}

// Kategori fra /categories.php
export interface Category {
  idCategory: string;
  strCategory: string;
  strCategoryThumb: string;
  strCategoryDescription: string;
}

// Enkelt listeelement fra /list.php?a=list og /list.php?i=list
export interface AreaListItem {
  strArea: string;
}

export interface IngredientListItem {
  idIngredient: string;
  strIngredient: string;
  strDescription: string | null;
  strType: string | null;
}

// Forenklet oppskrift slik den returneres fra filter.php (kun til lister/kort)
export interface RecipeSummary {
  id: string;
  name: string;
  thumbnail: string | null;
}

// Brukerens eget notat til en oppskrift, lagres i localStorage
export interface RecipeNote {
  recipeId: string;
  text: string;
  updatedAt: string;
}
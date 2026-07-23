// -----------------------------------------------------------------------
// translations.ts
// Oversetter TheMealDB sine kategorier til norsk for visning. Områder
// (land/kjøkken) vises på engelsk - det er vanlig praksis å bruke
// originalnavn for kjøkken/nasjonalitet selv i norsk tekst.
// Selve verdien som sendes til API-et forblir engelsk uansett - kun
// det som vises til brukeren oversettes.
// -----------------------------------------------------------------------

const CATEGORY_TRANSLATIONS: Record<string, string> = {
  Beef: 'Storfekjøtt',
  Chicken: 'Kylling',
  Dessert: 'Dessert',
  Lamb: 'Lam',
  Miscellaneous: 'Diverse',
  Pasta: 'Pasta',
  Pork: 'Svin',
  Seafood: 'Sjømat',
  Side: 'Tilbehør',
  Starter: 'Forrett',
  Vegan: 'Vegansk',
  Vegetarian: 'Vegetar',
  Breakfast: 'Frokost',
  Goat: 'Geit',
};

// Faller tilbake til det engelske navnet dersom det ikke finnes i
// oversettelsen (f.eks. hvis API-et legger til nye kategorier)
export function translateCategory(category: string): string {
  return CATEGORY_TRANSLATIONS[category] ?? category;
}

// Kuratert utvalg av vanlige ingredienser til forsidens "utforsk etter
// ingrediens"-seksjon. TheMealDB sin fulle liste har flere hundre
// oppføringer i alfabetisk rekkefølge (f.eks. "Baby Plum Tomatoes"),
// så et lite, oversatt utvalg gir en bedre opplevelse enn et rått utsnitt.
export interface FeaturedIngredient {
  name: string; // engelsk navn - brukes i URL og API-kall
  label: string; // norsk visningsnavn
}

export const FEATURED_INGREDIENTS: FeaturedIngredient[] = [
  { name: 'Chicken', label: 'Kylling' },
  { name: 'Beef', label: 'Storfekjøtt' },
  { name: 'Salmon', label: 'Laks' },
  { name: 'Pork', label: 'Svin' },
  { name: 'Potatoes', label: 'Poteter' },
  { name: 'Rice', label: 'Ris' },
  { name: 'Garlic', label: 'Hvitløk' },
  { name: 'Onions', label: 'Løk' },
  { name: 'Tomatoes', label: 'Tomater' },
  { name: 'Cheese', label: 'Ost' },
  { name: 'Eggs', label: 'Egg' },
  { name: 'Mushrooms', label: 'Sopp' },
];
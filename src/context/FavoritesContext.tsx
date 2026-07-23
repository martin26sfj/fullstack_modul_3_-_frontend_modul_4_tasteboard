import { createContext, useContext, useMemo, type ReactNode } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import type { RecipeSummary } from '../types/recipe';

// -----------------------------------------------------------------------
// FavoritesContext
// Gjør favoritter tilgjengelig i hele appen (Navbar, Detaljside,
// Favoritter-side) uten prop-drilling. Lagres i localStorage.
// -----------------------------------------------------------------------

interface FavoritesContextValue {
  favorites: RecipeSummary[];
  isFavorite: (id: string) => boolean;
  addFavorite: (recipe: RecipeSummary) => void;
  removeFavorite: (id: string) => void;
  toggleFavorite: (recipe: RecipeSummary) => void;
}

const FavoritesContext = createContext<FavoritesContextValue | undefined>(undefined);

export function FavoritesProvider({ children }: { children: ReactNode }) {
  const [favorites, setFavorites] = useLocalStorage<RecipeSummary[]>('favorites', []);

  const isFavorite = (id: string) => favorites.some((r) => r.id === id);

  const addFavorite = (recipe: RecipeSummary) => {
    setFavorites((prev) => (prev.some((r) => r.id === recipe.id) ? prev : [...prev, recipe]));
  };

  const removeFavorite = (id: string) => {
    setFavorites((prev) => prev.filter((r) => r.id !== id));
  };

  const toggleFavorite = (recipe: RecipeSummary) => {
    isFavorite(recipe.id) ? removeFavorite(recipe.id) : addFavorite(recipe);
  };

  const value = useMemo(
    () => ({ favorites, isFavorite, addFavorite, removeFavorite, toggleFavorite }),
    [favorites]
  );

  return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>;
}

// Custom hook for å konsumere contexten. Kaster feil dersom den brukes
// utenfor en <FavoritesProvider>, slik at feil oppdages tidlig.
export function useFavorites() {
  const context = useContext(FavoritesContext);
  if (!context) {
    throw new Error('useFavorites må brukes innenfor en <FavoritesProvider>');
  }
  return context;
}
import { useState, useEffect } from 'react';

// -----------------------------------------------------------------------
// useLocalStorage
// Generisk hook som oppfører seg som useState, men synkroniserer
// verdien til localStorage under gitt nøkkel. Brukes av
// FavoritesContext og NotesContext.
// -----------------------------------------------------------------------
export function useLocalStorage<T>(key: string, initialValue: T) {
  const [value, setValue] = useState<T>(() => {
    try {
      const stored = window.localStorage.getItem(key);
      return stored ? (JSON.parse(stored) as T) : initialValue;
    } catch {
      // Ugyldig JSON i localStorage skal ikke krasje appen
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // localStorage kan være full eller utilgjengelig (f.eks. privat modus)
      console.warn(`Kunne ikke lagre "${key}" til localStorage`);
    }
  }, [key, value]);

  return [value, setValue] as const;
}
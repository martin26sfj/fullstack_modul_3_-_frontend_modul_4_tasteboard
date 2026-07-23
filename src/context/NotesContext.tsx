import { createContext, useContext, useMemo, type ReactNode } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import type { RecipeNote } from '../types/recipe';

// -----------------------------------------------------------------------
// NotesContext
// Egne notater til oppskrifter, nøkkelet på recipeId. Lagres i
// localStorage som et oppslagsverk { [recipeId]: RecipeNote }.
// -----------------------------------------------------------------------

type NotesMap = Record<string, RecipeNote>;

interface NotesContextValue {
  getNote: (recipeId: string) => string;
  saveNote: (recipeId: string, text: string) => void;
  deleteNote: (recipeId: string) => void;
}

const NotesContext = createContext<NotesContextValue | undefined>(undefined);

export function NotesProvider({ children }: { children: ReactNode }) {
  const [notes, setNotes] = useLocalStorage<NotesMap>('recipeNotes', {});

  const getNote = (recipeId: string) => notes[recipeId]?.text ?? '';

  const saveNote = (recipeId: string, text: string) => {
    setNotes((prev) => ({
      ...prev,
      [recipeId]: { recipeId, text, updatedAt: new Date().toISOString() },
    }));
  };

  const deleteNote = (recipeId: string) => {
    setNotes((prev) => {
      const next = { ...prev };
      delete next[recipeId];
      return next;
    });
  };

  const value = useMemo(() => ({ getNote, saveNote, deleteNote }), [notes]);

  return <NotesContext.Provider value={value}>{children}</NotesContext.Provider>;
}

export function useNotes() {
  const context = useContext(NotesContext);
  if (!context) {
    throw new Error('useNotes må brukes innenfor en <NotesProvider>');
  }
  return context;
}
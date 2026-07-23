import { useEffect, useState } from 'react';
import { useNotes } from '../context/NotesContext';
import './NoteEditor.css';

interface NoteEditorProps {
  recipeId: string;
}

// Tekstfelt for brukerens eget notat til en oppskrift.
// Lagres til localStorage via NotesContext når brukeren trykker "Lagre".
export default function NoteEditor({ recipeId }: NoteEditorProps) {
  const { getNote, saveNote } = useNotes();
  const [text, setText] = useState(() => getNote(recipeId));
  const [savedMessageVisible, setSavedMessageVisible] = useState(false);

  // Bytt notatinnhold dersom brukeren navigerer til en annen oppskrift
  useEffect(() => {
    setText(getNote(recipeId));
  }, [recipeId]);

  const handleSave = () => {
    saveNote(recipeId, text);
    setSavedMessageVisible(true);
    setTimeout(() => setSavedMessageVisible(false), 2000);
  };

  return (
    <div className="note-editor">
      <label htmlFor="recipe-note">Mine notater</label>
      <textarea
        id="recipe-note"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Skriv egne notater, tilpasninger eller tips her..."
        rows={4}
      />
      <div className="note-editor-actions">
        <button type="button" onClick={handleSave}>
          Lagre notat
        </button>
        {savedMessageVisible && <span className="note-saved">Lagret ✓</span>}
      </div>
    </div>
  );
}
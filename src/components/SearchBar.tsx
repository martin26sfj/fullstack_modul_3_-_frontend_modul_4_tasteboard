import { useState, type FormEvent } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import './SearchBar.css';

interface SearchBarProps {
  placeholder?: string;
}

// Søkefelt som navigerer til /search?q=... ved innsending.
// Leser evt. eksisterende ?q= slik at feltet er forhåndsutfylt på søkesiden.
export default function SearchBar({ placeholder = 'Søk etter en oppskrift...' }: SearchBarProps) {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get('q') ?? '');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    if (trimmed) {
      navigate(`/search?q=${encodeURIComponent(trimmed)}`);
    }
  };

  return (
    <form className="search-bar" onSubmit={handleSubmit}>
      <input
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder={placeholder}
        aria-label="Søk etter oppskrift"
      />
      <button type="submit">Søk</button>
    </form>
  );
}
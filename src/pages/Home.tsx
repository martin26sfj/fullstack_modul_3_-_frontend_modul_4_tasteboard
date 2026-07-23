import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import SearchBar from '../components/SearchBar';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';
import { getRandomRecipe, getCategories, getAreas } from '../services/mealApi';
import { translateCategory, FEATURED_INGREDIENTS } from '../utils/translations';
import type { Recipe, Category } from '../types/recipe';
import './Home.css';

export default function Home() {
  const [randomRecipe, setRandomRecipe] = useState<Recipe | null>(null);
  const [randomLoading, setRandomLoading] = useState(true);
  const [randomError, setRandomError] = useState<string | null>(null);

  const [categories, setCategories] = useState<Category[]>([]);
  const [areas, setAreas] = useState<string[]>([]);
  const [browseLoading, setBrowseLoading] = useState(true);
  const [browseError, setBrowseError] = useState<string | null>(null);

  const loadRandomRecipe = () => {
    setRandomLoading(true);
    setRandomError(null);
    getRandomRecipe()
      .then((recipe) => setRandomRecipe(recipe))
      .catch(() => setRandomError('Klarte ikke å hente en tilfeldig oppskrift.'))
      .finally(() => setRandomLoading(false));
  };

  const loadBrowseLists = () => {
    setBrowseLoading(true);
    setBrowseError(null);
    Promise.all([getCategories(), getAreas()])
      .then(([categoriesData, areasData]) => {
        setCategories(categoriesData);
        setAreas(areasData);
      })
      .catch(() => setBrowseError('Klarte ikke å hente kategorier og områder.'))
      .finally(() => setBrowseLoading(false));
  };

  useEffect(() => {
    loadRandomRecipe();
    loadBrowseLists();
  }, []);

  return (
    <div className="home">
      <section className="hero">
        <h1>Finn din neste favorittrett</h1>
        <p>Søk blant tusenvis av oppskrifter, eller la deg inspirere under.</p>
        <SearchBar />
      </section>

      <section className="inspiration">
        <div className="section-header">
          <h2>Trenger du inspirasjon?</h2>
          <button type="button" onClick={loadRandomRecipe} className="shuffle-button">
            🎲 Ny tilfeldig oppskrift
          </button>
        </div>

        {randomLoading && <LoadingSpinner label="Finner en oppskrift..." />}
        {randomError && <ErrorMessage message={randomError} onRetry={loadRandomRecipe} />}
        {!randomLoading && !randomError && randomRecipe && (
          <Link to={`/recipe/${randomRecipe.id}`} className="random-recipe-card">
            {randomRecipe.thumbnail && (
              <img src={randomRecipe.thumbnail} alt={randomRecipe.name} />
            )}
            <div className="random-recipe-info">
              <span className="random-recipe-label">Dagens forslag</span>
              <h3>{randomRecipe.name}</h3>
              {randomRecipe.category && <p>{translateCategory(randomRecipe.category)}</p>}
            </div>
          </Link>
        )}
      </section>

      {browseLoading && <LoadingSpinner label="Henter kategorier og områder..." />}
      {browseError && <ErrorMessage message={browseError} onRetry={loadBrowseLists} />}

      {!browseLoading && !browseError && (
        <>
          <section className="browse-section">
            <h2>Utforsk etter kategori</h2>
            <div className="chip-grid">
              {categories.map((category) => (
                <Link
                  key={category.idCategory}
                  to={`/category/${encodeURIComponent(category.strCategory)}`}
                  className="category-chip"
                >
                  <img src={category.strCategoryThumb} alt="" loading="lazy" />
                  <span>{translateCategory(category.strCategory)}</span>
                </Link>
              ))}
            </div>
          </section>

          <section className="browse-section">
            <h2>Utforsk etter område</h2>
            <div className="chip-list">
              {areas.map((area) => (
                <Link key={area} to={`/area/${encodeURIComponent(area)}`} className="text-chip">
                  {area}
                </Link>
              ))}
            </div>
          </section>

          <section className="browse-section">
            <h2>Utforsk etter ingrediens</h2>
            <div className="chip-list">
              {FEATURED_INGREDIENTS.map((ingredient) => (
                <Link
                  key={ingredient.name}
                  to={`/ingredient/${encodeURIComponent(ingredient.name)}`}
                  className="text-chip"
                >
                  {ingredient.label}
                </Link>
              ))}
            </div>
          </section>
        </>
      )}
    </div>
  );
}
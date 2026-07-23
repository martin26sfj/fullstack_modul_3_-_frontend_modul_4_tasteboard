import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import SearchResults from './pages/SearchResults';
import FilterResults from './pages/FilterResults';
import RecipeDetail from './pages/RecipeDetail';
import Favorites from './pages/Favorites';
import './App.css';

// -----------------------------------------------------------------------
// App
// Definerer rutene i applikasjonen. Navbar rendres på alle sider siden
// den ligger utenfor <Routes>.
// -----------------------------------------------------------------------
function App() {
  return (
    <>
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/search" element={<SearchResults />} />
          <Route path="/category/:value" element={<FilterResults type="category" />} />
          <Route path="/area/:value" element={<FilterResults type="area" />} />
          <Route path="/ingredient/:value" element={<FilterResults type="ingredient" />} />
          <Route path="/recipe/:id" element={<RecipeDetail />} />
          <Route path="/favorites" element={<Favorites />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
    </>
  );
}

export default App;
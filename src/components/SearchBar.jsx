import { useState, useContext } from 'react';
import axios from 'axios';
import { RecipeContext } from '../context/RecipeContext';
import { API_KEY, BASE_URL } from '../api';

export function SearchBar() {
  const [query, setQuery] = useState('');
  const { setRecipes, setLoading, setError } = useContext(RecipeContext);

  const handleSearch = async (e) => {
    e.preventDefault();

    if (!query.trim()) return;

    setLoading(true);
    setError(null);

    try {
      const response = await axios.get(`${BASE_URL}/complexSearch`, {
        params: {
          apiKey: API_KEY,
          query: query,
          diet: 'vegetarian',
          number: 12,
        },
      });

      setRecipes(response.data.results);
    } catch (err) {
      const status = err.response ? err.response.status : 'No response';
      const detail = err.response?.data?.message || err.message;
      setError(`Error (${status}): ${detail}`);
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSearch} className="search-form">
      <input
        type="text"
        placeholder="Search vegetarian recipes (e.g. pasta, tofu, soup)..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="search-input"
      />
      <button type="submit" className="search-button">
        Search
      </button>
    </form>
  );
}
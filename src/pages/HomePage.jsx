import { useContext } from 'react';
import { RecipeContext } from '../context/RecipeContext';
import { SearchBar } from '../components/SearchBar';
import { RecipeCard } from '../components/RecipeCard';

export function HomePage() {
  const { recipes, loading, error } = useContext(RecipeContext);

  return (
    <div className="container">
      <header className="header">
        <h1>Vegetarian Recipes</h1>
        <p>Find delicious, vegetarian dishes for every occasion</p>
      </header>

      <SearchBar />

      {loading && <p className="status-message">Loading recipes...</p>}
      {error && <p className="error-message">{error}</p>}

      <div className="recipes-grid">
        {recipes.map((recipe) => (
          <RecipeCard key={recipe.id} recipe={recipe} />
        ))}
      </div>
    </div>
  );
}
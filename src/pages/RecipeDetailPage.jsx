import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { API_KEY, BASE_URL } from '../api';

export function RecipeDetailPage() {
  const { id } = useParams();

  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchRecipeDetails = async () => {
      try {
        setLoading(true);
        const response = await axios.get(`${BASE_URL}/${id}/information`, {
          params: {
            apiKey: API_KEY,
          },
        });
        setRecipe(response.data);
      } catch (err) {
        setError('Unable to load recipe details.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchRecipeDetails();
  }, [id]);

  if (loading) return <p className="status-message">Loading details...</p>;
  if (error) return <p className="error-message">{error}</p>;
  if (!recipe) return null;

  return (
    <div className="container detail-container">
      <Link to="/" className="back-button">
        ← Back to search
      </Link>

      <h1>{recipe.title}</h1>

      <img
        src={recipe.image}
        alt={recipe.title}
        className="detail-image"
      />

      <div className="recipe-meta">
        <span>Prep time: <strong>{recipe.readyInMinutes} min</strong></span>
        <span>Servings: <strong>{recipe.servings}</strong></span>
      </div>

      <h2>Ingredients</h2>
      <ul className="ingredients-list">
        {recipe.extendedIngredients.map((ingredient) => (
          <li key={ingredient.id}>{ingredient.original}</li>
        ))}
      </ul>

      <h2>Instructions</h2>
      {recipe.instructions ? (
        <div
          className="instructions"
          dangerouslySetInnerHTML={{ __html: recipe.instructions }}
        />
      ) : (
        <p>No detailed instructions available for this recipe.</p>
      )}
    </div>
  );
}
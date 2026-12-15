import { Link } from 'react-router-dom';

export function RecipeCard({ recipe }) {
  return (
    <div className="recipe-card">
      {/* Link porta all'URL /recipe/ID_DELLA_RICETTA senza ricaricare la pagina */}
      <Link to={`/recipe/${recipe.id}`} className="recipe-link">
        <img
          src={recipe.image}
          alt={recipe.title}
          className="recipe-image"
        />
        <h3 className="recipe-title">{recipe.title}</h3>
      </Link>
    </div>
  );
}
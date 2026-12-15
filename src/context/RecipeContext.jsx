import { createContext, useState } from 'react';

// 1. Creiamo il contenitore vuoto (il Context)
export const RecipeContext = createContext();

// 2. Creiamo il "Fornitore" (Provider) che conterrà i dati e li passerà a tutta l'app
export function RecipeProvider({ children }) {
  // Qui salveremo la lista delle ricette trovate da Spoonacular
  const [recipes, setRecipes] = useState([]);
  // Qui salveremo se l'app sta caricando i dati (utile per mostrare "Caricamento...")
  const [loading, setLoading] = useState(false);
  // Qui salveremo eventuali messaggi di errore
  const [error, setError] = useState(null);

  return (
    <RecipeContext.Provider
      value={{
        recipes,
        setRecipes,
        loading,
        setLoading,
        error,
        setError,
      }}
    >
      {children}
    </RecipeContext.Provider>
  );
}
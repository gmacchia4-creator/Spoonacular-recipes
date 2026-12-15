import { Routes, Route } from 'react-router-dom';
import { RecipeProvider } from './context/RecipeContext';
import { HomePage } from './pages/HomePage';
import { RecipeDetailPage } from './pages/RecipeDetailPage';
import './App.css';

function App() {
  return (
    <RecipeProvider>
      <Routes>
        {/* Quando l'URL è "/" mostra la HomePage */}
        <Route path="/" element={<HomePage />} />

        {/* Quando l'URL è "/recipe/qualcosa" mostra la pagina di dettaglio */}
        <Route path="/recipe/:id" element={<RecipeDetailPage />} />
      </Routes>
    </RecipeProvider>
  );
}

export default App;
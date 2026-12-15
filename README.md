# Vegetarian Recipes App 🥗

A responsive web application (https://spoonacular-recipes.netlify.app/) built with **React** that allows users to search exclusively for vegetarian recipes using the **Spoonacular Food API**.

## Features

- **Vegetarian-Only Search:** Uses the Spoonacular `complexSearch` endpoint with the `diet=vegetarian` parameter to filter out non-vegetarian dishes.
- **Recipe Grid:** Displays search results with each recipe's title and cover image.
- **Recipe Details Page:** Clicking on any recipe opens a dedicated view showing preparation time, servings, full ingredients list, and step-by-step cooking instructions.
- **Persistent Search State:** Keeps the search results in memory when navigating between the detail page and the home page.
- **Responsive Design:** Adapts seamlessly to desktop, tablet, and mobile screens.

## Technologies Used

- **React (Vite)** – Component-based UI architecture
- **React Router (`react-router-dom`)** – Client-side routing and dynamic URL parameters (`/recipe/:id`)
- **Axios** – HTTP requests to the Spoonacular API
- **React Hooks (`useState`, `useEffect`, `useContext`)** – State and lifecycle management
- **Context API** – Global state sharing across components
- **CSS3 (Grid & Media Queries)** – Clean and responsive layout

## Project Structure

```text
src/
├── components/
│   ├── RecipeCard.jsx       # Single recipe preview card (image + title)
│   └── SearchBar.jsx        # Search input and API request handler
├── context/
│   └── RecipeContext.jsx    # Global state for recipes, loading, and errors
├── pages/
│   ├── HomePage.jsx         # Main search view and results grid
│   └── RecipeDetailPage.jsx # Detailed view for a selected recipe
├── api.js                   # Spoonacular API base URL and API key configuration
├── App.css                  # Application styling and responsive rules
├── App.jsx                  # Route definitions and Context Provider wrapper
├── index.css                # Global base reset styles
└── main.jsx                 # Application entry point with BrowserRouter

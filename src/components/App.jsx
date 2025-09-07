import recipes from './demo.js';
import RecipeCard from "./recipe.jsx";


function App() {
  return (
    <div className="app">
  
      <h1 className="page-title">🍴 My Recipe Collection</h1>
      
      <h2 className="page-subtitle">Discover Delicious Drinks & Snacks</h2>

      <div className="cardContainer">
        {recipes.map((recipe, index) => (
          <RecipeCard key={index} {...recipe} />
        ))}
      </div>
    </div>
  );
}

export default App;

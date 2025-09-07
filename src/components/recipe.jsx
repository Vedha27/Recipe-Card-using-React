
import { useState } from "react";

function RecipeCard({ title, foodName, prepTime, 
  cookTime, author, image, ingredients, instructions }) {
  const [showDetails, setShowDetails] = useState(false); 
  return (
    <div className="card">
      <img src={image} alt={foodName} className="card-image" />
      <div className="card-content">
  <h2>{title}</h2>
  <p><strong>Food:</strong> {foodName}</p>
  <p><strong>Prep Time:</strong> {prepTime}</p>
  <p><strong>Cook Time:</strong> {cookTime}</p>
  <p className="author">👨‍🍳 By {author}</p>

  <button onClick={() => setShowDetails(!showDetails)} className="toggle-btn">
    {showDetails ? "Hide Details" : "Show Details"}
  </button>

  {showDetails ? (
    <div className="details">
      <h3>📝 Ingredients:</h3>
      <ul>
        {ingredients.map((item, idx) => <li key={idx}>{item}</li>)}
      </ul>
      <h3>👩‍🍳 Instructions:</h3>
      <ol>
        {instructions.map((step, idx) => <li key={idx}>{step}</li>)}
      </ol>
    </div>
  ):null}
</div>

    </div>
  );
}

export default RecipeCard;
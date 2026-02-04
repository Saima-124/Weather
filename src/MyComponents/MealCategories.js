import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

export default function MealsByCategory() {
  const { name } = useParams();
  const [meals, setMeals] = useState([]);

  useEffect(() => {
    fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?c=${name}`)
      .then(res => res.json())
      .then(data => setMeals(data.meals))
      .catch(err => console.error(err));
  }, [name]);

  return (
    <div>
      <h2>{name} Meals</h2>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
        {meals && meals.map(meal => (
          <Link 
            key={meal.idMeal} 
            to={`/meal/${meal.idMeal}`} 
            style={{ textDecoration: "none", color: "black" }}
          >
            <div style={{ border: "1px solid gray", padding: "10px", width: "200px" }}>
              <img src={meal.strMealThumb} alt={meal.strMeal} style={{ width: "100%" }} />
              <h3>{meal.strMeal}</h3>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

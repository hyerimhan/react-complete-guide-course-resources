import { useEffect, useState } from "react";
import MealItem from "./MealItem";

export default function Meals() {
  const [loadedMeals, setLoadedMeals] = useState([]);

  useEffect(() => {
    try {
      async function fetchMeals() {
        const response = await fetch("http://localhost:3000/meals");

        if (!response.ok) {
          return;
        }

        const meals = await response.json();
        setLoadedMeals(meals);
      }

      fetchMeals();
    } catch (error) {
      console.log(error);
    }
  }, []);

  return (
    <ul id="meals">
      {loadedMeals.map((meal) => (
        <MealItem
          key={meal.id}
          meal={meal}
        />
      ))}
    </ul>
  );
}

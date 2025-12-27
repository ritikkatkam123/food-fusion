import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchMeals } from "../features/food/foodSlice";
import { addToCart } from "../features/cart/cartSlice";
import { Link } from "react-router-dom";
import Loader from "../components/Loader";
import "./Menu.css";

function Menu() {
  const dispatch = useDispatch();
  const { meals, loading } = useSelector((state) => state.food);
  const reviewsByMeal = useSelector(
    (state) => state.reviews.reviewsByMeal
  );

  useEffect(() => {
    dispatch(fetchMeals());
  }, [dispatch]);

  if (loading) return <Loader />;

  return (
    <div className="menu-page">
      <h2 className="menu-title">Explore Our Menu 🍽️</h2>

      <div className="menu-grid">
        {meals.map((meal) => {
          const reviews = reviewsByMeal[meal.idMeal] || [];
          const avgRating =
            reviews.length === 0
              ? null
              : (
                  reviews.reduce((sum, r) => sum + r.rating, 0) /
                  reviews.length
                ).toFixed(1);

          return (
            <div key={meal.idMeal} className="menu-card">
              <img src={meal.strMealThumb} alt={meal.strMeal} />

              <div className="menu-card-body">
                <h4>{meal.strMeal}</h4>

                {avgRating && (
                  <p className="menu-rating">⭐ {avgRating} / 5</p>
                )}

                <div className="menu-actions">
                  <Link to={`/food/${meal.idMeal}`} className="menu-view">
                    View
                  </Link>

                  <button
                    className="menu-add"
                    onClick={() => dispatch(addToCart(meal))}
                  >
                    Add
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Menu;

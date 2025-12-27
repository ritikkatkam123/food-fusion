import { useDispatch } from "react-redux";
import { addToCart } from "../features/cart/cartSlice";
import { Link } from "react-router-dom";

function FoodCard({ meal }) {
  const dispatch = useDispatch();

  return (
    <div className="card">
      <img src={meal.strMealThumb} alt={meal.strMeal} />
      <h3>{meal.strMeal}</h3>

      <div className="card-actions">
        <Link to={`/food/${meal.idMeal}`}>View</Link>
        <button onClick={() => dispatch(addToCart(meal))}>
          Add to Cart
        </button>
      </div>
    </div>
  );
}

export default FoodCard;

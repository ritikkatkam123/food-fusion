import React from "react";

import { useEffect } from "react";
import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchMealById } from "../features/food/foodSlice";
import { addToCart } from "../features/cart/cartSlice";
import Loader from "../components/Loader";
import Reviews from "../components/Reviews";

function FoodDetails() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { selectedMeal, loading } = useSelector((state) => state.food);

  useEffect(() => {
    dispatch(fetchMealById(id));
  }, [dispatch, id]);

  if (loading || !selectedMeal) return <Loader />;

  return (
    <div>
      <img src={selectedMeal.strMealThumb} width="300" />
      <h2>{selectedMeal.strMeal}</h2>
      <button onClick={() => dispatch(addToCart(selectedMeal))}>
        Add to Cart
      </button>
      <Reviews mealId={selectedMeal.idMeal} />
    </div>
  );
}

export default FoodDetails;

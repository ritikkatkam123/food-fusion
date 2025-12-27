import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addReview } from "../features/reviews/reviewsSlice";
import "./Reviews.css";

function Reviews({ mealId }) {
  const dispatch = useDispatch();
  const reviews = useSelector(
    (state) => state.reviews.reviewsByMeal[mealId] || []
  );

  const [rating, setRating] = useState(5);
  const [text, setText] = useState("");

  const submitReview = () => {
    if (!text.trim()) return;

    dispatch(addReview({ mealId, rating, text }));
    setText("");
    setRating(5);
  };

  const averageRating =
    reviews.length === 0
      ? 0
      : (
          reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
        ).toFixed(1);

  return (
    <div className="reviews">
      <h3>
        Reviews ⭐ {reviews.length > 0 && `(${averageRating}/5)`}
      </h3>

      {/* Review Form */}
      <div className="review-form">
        <select value={rating} onChange={(e) => setRating(+e.target.value)}>
          {[5, 4, 3, 2, 1].map((r) => (
            <option key={r} value={r}>
              {r} ⭐
            </option>
          ))}
        </select>

        <textarea
          placeholder="Write your review..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />

        <button onClick={submitReview}>Submit Review</button>
      </div>

      {/* Reviews List */}
      {reviews.map((review, index) => (
        <div key={index} className="review-item">
          <strong>{"⭐".repeat(review.rating)}</strong>
          <p>{review.text}</p>
        </div>
      ))}
    </div>
  );
}

export default Reviews;

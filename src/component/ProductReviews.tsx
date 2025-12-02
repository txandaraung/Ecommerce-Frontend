import React, { useEffect, useState } from "react";
import Header from "./header";
import axios from "axios";
import { useParams } from "react-router-dom";
import { showToastError, showToastSuccess } from "../Utils/alert";

interface User {
  email: string;
}

interface Product {
  id: number;
  title: string;
}

interface Review {
  id: number;
  productId: number;
  message: string;
  rating: number;
  userEmail: string;
  product: Product;
  createdAt: string;
  reply: string; 
}

const ProductReviews = () => {
  const { id } = useParams<{ id: string }>();
  const productId = Number(id); // Convert string to number
  const [reviews, setReviews] = useState<Review[]>([]);
  const [newReview, setNewReview] = useState({
    rating: 0,
    message: "", // Changed from 'comment' to match backend
  });
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const getFeedback = async () => {
      try {
        setLoading(true);
        const token = localStorage.getItem("token");
        if (!token) {
          throw new Error("Please log in to view reviews.");
        }
        const response = await axios.get(`http://localhost:9090/api/v1/feedback/product/${productId}`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        setReviews(response.data);
        console.log("Reviews:", response.data);
      } catch (error: any) {
        console.error("Error fetching reviews:", error);
        setError(error.response?.data?.message || error.message || "Failed to fetch reviews.");
      } finally {
        setLoading(false);
      }
    };
    if (!isNaN(productId)) {
      getFeedback();
    } else {
      setError("Invalid product ID.");
      setLoading(false);
    }
  }, [productId]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        throw new Error("Please log in to submit a review.");
      }
      const response = await axios.post(
        "http://localhost:9090/api/v1/feedback",
        {
          productId,
          message: newReview.message,
          rating: newReview.rating,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      setReviews([...reviews, response.data]); // Add new review to state
      setNewReview({ rating: 0, message: "" }); // Reset form
      // setSubmitted(true);
      // setTimeout(() => setSubmitted(false), 3000); // Hide success message after 3s
      showToastSuccess("Review Submitted successfully")
      // console.log("Review submitted:", response.data);
    } catch (error: any) {
      showToastError(error.response?.data?.message)
      // console.error("Error submitting review:", error);
      // setError(error.response?.data?.message || "Failed to submit review.");
    }
  };

  if (loading) {
    return (
      <>
        <Header />
        <div className="mt-6 max-w-3xl mx-auto">
          <p>Loading reviews...</p>
        </div>
      </>
    );
  }

  if (error) {
    return (
      <>
        <Header />
        <div className="mt-6 max-w-3xl mx-auto">
          <p className="text-red-600">{error}</p>
        </div>
      </>
    );
  }

  return (
    <>
      <Header />
      <div className="mt-6 max-w-3xl mx-auto">
        <div className="bg-white p-6 rounded-lg shadow-md mt-4">
          <h2 className="text-2xl font-semibold mb-4 text-gray-800">Customer Reviews</h2>

          {reviews.length === 0 ? (
            <p className="text-gray-600">No reviews yet. Be the first to leave one!</p>
          ) : (
            reviews.map((review) => (
              <div key={review.id} className="border-b pb-5 mb-5">
                <div className="flex justify-between items-center mb-1">
                  <span className="font-semibold text-gray-700">{review.userEmail}</span>
                  <span className="text-sm text-gray-400">
                    {new Date(review.createdAt).toDateString()}
                  </span>
                </div>
                <div className="text-yellow-500 mb-1">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <span key={index}>{index < review.rating ? "★" : "☆"}</span>
                  ))}
                </div>
                <p className="text-gray-700 text-sm">{review.message}</p>
                {review.reply && (
                  <div className="mt-2 pl-4 border-l-2 border-yellow-400">
                    <p className="text-sm text-gray-600 italic">
                      <strong className="text-black">Vendor reply:</strong> {review.reply}
                    </p>
                  </div>
                )}
              </div>
            ))
          )}

          <div className="mt-6">
            <h3 className="text-lg font-semibold mb-2 text-gray-800">Write a Review</h3>
            {submitted && (
              <p className="text-green-600 text-sm mb-3">Thanks for your feedback!</p>
            )}
            {error && <p className="text-red-600 text-sm mb-3">{error}</p>}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Rating</label>
                <select
                  value={newReview.rating}
                  onChange={(e) => setNewReview({ ...newReview, rating: Number(e.target.value) })}
                  required
                  className="w-full border border-gray-300 px-3 py-2 rounded-md"
                >
                  <option value={0}>Select rating</option>
                  {[1, 2, 3, 4, 5].map((r) => (
                    <option key={r} value={r}>
                      {r} Star{r > 1 ? "s" : ""}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Comment</label>
                <textarea
                  rows={3}
                  value={newReview.message}
                  onChange={(e) => setNewReview({ ...newReview, message: e.target.value })}
                  required
                  className="w-full border border-gray-300 px-3 py-2 rounded-md"
                  placeholder="What did you like or dislike?"
                />
              </div>

              <button
                type="submit"
                className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700"
              >
                Submit Review
              </button>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default ProductReviews;
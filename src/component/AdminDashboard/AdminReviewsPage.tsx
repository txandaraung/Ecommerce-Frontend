import axios from "axios";
import { useEffect, useState } from "react";
import { FaTrashAlt, FaStar } from "react-icons/fa";

// const mockReviews = [
//   {
//     id: 1,
//     user: "John Doe",
//     product: "iPhone 14 Pro Max",
//     rating: 5,
//     comment: "Amazing phone! Super fast and great camera.",
//     date: "2025-06-10",
//   },
//   {
//     id: 2,
//     user: "Grace Smith",
//     product: "Adidas Sneakers",
//     rating: 4,
//     comment: "Comfortable and stylish. Good value.",
//     date: "2025-06-11",
//   },
//   {
//     id: 3,
//     user: "Daniel Igwe",
//     product: "Smart TV 50 inch",
//     rating: 3,
//     comment: "Nice display but weak audio.",
//     date: "2025-06-12",
//   },
// ];

interface Review {
  id: number;
  productId: number;
  message: string;
  rating: number;
  userEmail: String;
  // product: Product;
  productName: string;
  createdAt: string;
  // vendorReply?: string; // Uncomment when supported by backend
}

const AdminReviewsPage = () => {
   const [feedback,setFeedBack] = useState<Review[]>([])

  useEffect(() => {
    const getFeedback = async () => {
      try {
        // setLoading(true);
        const token = localStorage.getItem("token");
        if (!token) {
          throw new Error("Please log in to view reviews.");
        }
        const response = await axios.get(`http://localhost:9090/api/v1/admin/feedbacks`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        setFeedBack(response.data);
        console.log("Reviews:", response.data);
      } catch (error: any) {
        console.error("Error fetching reviews:", error);
        // setError(error.response?.data?.message || error.message || "Failed to fetch reviews.");
      } finally {
        // setLoading(false);
      }
    };
    getFeedback()
  })

  //  const handleDelete = async () => {
  //   try {
  //     const token = localStorage.getItem("token");
  //     await axios.delete(`http://localhost:9090/api/v1/products/${deleteProductId}`, {
  //       headers: {
  //         Authorization: `Bearer ${token}`,
  //       },
  //     });
  //   } catch (error) {
  //     console.error(error);
  //     alert("Failed to delete product.");
  //   }
  // };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-semibold mb-6">All Reviews</h2>

      <div className="space-y-4">
        {feedback.map((review) => (
          <div
            key={review.id}
            className="bg-white shadow-md rounded-lg p-4 flex justify-between items-start"
          >
            <div>
              <div className="flex items-center justify-between">
                <p className="font-semibold text-gray-800">{review.userEmail}</p>
                <span className="text-sm text-gray-400 ml-4">
                  {new Date(review.createdAt).toLocaleDateString()}
                </span>
              </div>
              <p className="text-gray-600 text-sm mt-1">
                Reviewed: <span className="font-medium">{review.productName}</span>
              </p>
              <div className="flex items-center text-yellow-500 mt-1">
                {[...Array(5)].map((_, index) => (
                  <FaStar
                    key={index}
                    className={`h-4 w-4 ${
                      index < review.rating ? "text-yellow-400" : "text-gray-300"
                    }`}
                  />
                ))}
              </div>
              <p className="text-gray-700 mt-2 text-sm">{review.message}</p>
            </div>

            <button className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-md text-sm flex items-center">
              <FaTrashAlt className="mr-1" />
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminReviewsPage;

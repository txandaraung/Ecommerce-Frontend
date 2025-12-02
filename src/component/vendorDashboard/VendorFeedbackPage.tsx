import axios from "axios";
import { useEffect, useState } from "react";
import { FaStar } from "react-icons/fa";
import Reply from "../../Utils/reply";


// const feedbackData = [
//   {
//     id: 1,
//     productName: "Wireless Earbuds",
//     user: {
//       name: "Jane Doe",
//       avatar: "https://i.pravatar.cc/40?img=1",
//     },
//     date: "June 14, 2025",
//     comment: "Great sound quality, battery life is impressive!",
//     rating: 4,
//   },
//   {
//     id: 2,
//     productName: "Bluetooth Speaker",
//     user: {
//       name: "John Smith",
//       avatar: "https://i.pravatar.cc/40?img=2",
//     },
//     date: "June 12, 2025",
//     comment: "Loud and clear. Packaging was nice.",
//     rating: 5,
//   },
//   // Add more entries as needed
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
  profilePictureUrl: string;
  // vendorReply?: string; // Uncomment when supported by backend
}

export default function VendorFeedbackPage() {
   const [feedbacks,setFeedBacks] = useState<Review[]>([])
    const [showReplyModal, setShowReplyModal] = useState(false);
  const [selectedFeedback, setSelectedFeedback] = useState(null);

   const openReplyModal = (feedback: any) => {
    setSelectedFeedback(feedback);
    setShowReplyModal(true);
  };
      // const [products, setProducts] = useState([]);

      // useEffect(() => {
  //   // Mock data fetch or replace with real API call
  //    const user = localStorage.getItem("user");
  //    const id = user.id || null;
  //    const GetData = async () => {
  //     try {
  //       const result = await axios.get(`http/localhost:9090/api/vendors/product/${id}`)
  //       setProducts(result.data.data);
  //      alert(result)
  //     } catch (error:any) {
  //       alert(error)
  //     }
       
  //    }
  //    GetData()
  // }, []);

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
          setFeedBacks(response.data);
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


  return (
    <div className="max-w-5xl mx-auto px-6 py-10 w-[950px]">
      <h1 className="text-2xl font-bold mb-6">Product Feedback</h1>

      <div className="space-y-6">
        {feedbacks.map((feedback) => (
          <div key={feedback.id} className="bg-white rounded-lg shadow p-5">
            <div className="mb-2">
              <p className="text-sm text-gray-500">Product: <span className="font-medium text-black">{feedback.productName}</span></p>
            </div>

            <div className="flex items-start gap-4">
              <img
                src={feedback.profilePictureUrl}
                alt=""
                className="w-10 h-10 rounded-full object-cover"
              />
              <div className="flex-1">
                <div className="flex justify-between items-center mb-1">
                  <p className="font-semibold">{feedback.userEmail}</p>
                  <p className="text-xs text-gray-400">{feedback.createdAt}</p>
                </div>
                <p className="text-gray-700 mb-2">{feedback.message}</p>
                
                <div className="flex items-center justify-between hover:underline cursor-pointer">
                <div className="flex items-center gap-1">
                  {Array.from({ length: feedback.rating }).map((_, i) => (
                    <FaStar
                      key={i}
                      className={i < feedback.rating ? "text-yellow-400" : "text-gray-300"}
                    />
                  ))}
                </div>
                 <p
            onClick={() => openReplyModal(feedback)}
            className="text-sm text-black cursor-pointer"
          >
            Reply
          </p>
                </div>
               
              </div>
            </div>
          </div>
        ))}
      </div>
         {showReplyModal && selectedFeedback && (
        <Reply
          closeModal={() => setShowReplyModal(false)}
          item={selectedFeedback}
        />
      )}
    </div>
  );
}

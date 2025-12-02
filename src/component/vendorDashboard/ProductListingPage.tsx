import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import Loader from "../../Utils/Loader";

interface Product {
  id: number;
  title: string;
  description: string;
  price: number;
  imageUrls: string[];
  contactInfo: string;
  postedAt: string;
  sellerUsername: string;
  thumbnail: string;
  category: string;
  vendorId: string;
  viewCount: number;
  // images: string[]
}

const ProductListingPage = () => {
  const [products, setProducts] = useState<Product[]>([]);
   const [feedbacks, setFeedbacks] = useState([]);
   const [loading, setLoading] = useState(false);

  useEffect(() => {
    const GetProduct = async () => {
      try {
        setLoading(true)
        const token = localStorage.getItem("token")
        const response = await axios.get("http://localhost:9090/api/v1/products",)
        console.log(response.data)

        const result = await axios.get(`http://localhost:9090/api/v1/admin/feedbacks`, {
          headers: {
            Authorization: `Bearer ${token}`
          }
        })

        const sortedProducts = response.data.sort((a: Product, b: Product) => b.viewCount - a.viewCount);
        setProducts(sortedProducts)
        setFeedbacks(result.data);
        //  alert(response)
      } catch (error: any) {
        alert(error)
      }finally{
        setLoading(false);
      }
    }
    GetProduct()
  }, [])

  // useEffect(() => {
  //   // Mock data fetch or replace with real API call
  //    const user = localStorage.getItem("user");
  //    const id = user.id || null;
  //    const GetData = async () => {
  //     try {
  //       const result = await axios.get(`http/localhost:9090/api/products/vendor/${id}`)
  //       setProducts(result.data.data);
  //      alert(result)
  //     } catch (error:any) {
  //       alert(error)
  //     }

  //    }
  //    GetData()
  // }, []);

  // const products = [
  //   {
  //     id: 1,
  //     name: "Wireless Headphones",
  //     price: "$99",
  //     image: image1,
  //     views: 132,
  //     comments: 8,
  //   },
  //   {
  //     id: 2,
  //     name: "Smart Watch",
  //     price: "$199",
  //     image:image1,
  //     views: 87,
  //     comments: 5,
  //   },
  //   {
  //     id: 3,
  //     name: "Bluetooth Speaker",
  //     price: "$49",
  //     image: image1,
  //     views: 203,
  //     comments: 12,
  //   },
  // ];

  return (
    <>
    {loading && <Loader/>}
    <div className="p-6 bg-gray-50 min-h-screen w-[950px]">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-semibold">Your Products</h1>
        <Link
          to="/vendor/dashboard/create"
          className="bg-black text-white px-4 py-2 rounded hover:bg-gray-800"
        >
          + Add Product
        </Link>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((product) => (
          <div
            key={product.id}
            className="bg-white rounded-lg shadow p-4 hover:shadow-md transition"
          >
            <img
              src={product.imageUrls[0]}
              alt={product.title}
              className="w-full h-48 object-contain rounded-md mb-4"
            />
            <h2 className="text-lg font-medium mb-2">{product.title}</h2>
            <p className="text-gray-700 font-semibold mb-2">${product.price}</p>
            <p className="text-sm text-gray-500">Views: {product.viewCount}</p>
            <p className="text-sm text-gray-500">Comments: {feedbacks.length}</p>

            <div className="flex gap-2 mt-4">
              <Link
                to={`/vendor/dashboard/edit-product/${product.id}`}
                className="text-sm text-blue-600 hover:underline"
              >
                Edit
              </Link>
              <Link
                to={`/vendor/dashboard/product-comments/${product.id}`}
                className="text-sm text-green-600 hover:underline"
              >
                View Comments
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
    </>
  );
};

export default ProductListingPage;

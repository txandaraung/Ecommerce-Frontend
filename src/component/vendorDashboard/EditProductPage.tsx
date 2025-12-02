import axios from "axios";
import { useState } from "react";
import { FaSave, FaArrowLeft } from "react-icons/fa";
import { useNavigate, useParams } from "react-router-dom";

export default function EditProductPage() {
  const navigate = useNavigate();
  const {id} = useParams()

  const [formData, setFormData] = useState({
    name: "Apple MacBook Pro 2023",
    price: "₦1,200,000",
    category: "Electronics",
    description: "A high-end laptop for professionals.",
    image: "https://via.placeholder.com/300x200",
  });

  const handleChange = (e: any) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    try {
      const response = await axios.put(`http/localhost:9090/api/products/${id}`,formData)
      alert(response)
       console.log("Product updated:", formData);
    } catch (error:any) {
       alert(error)
    }
   
  };

  return (
    <div className="p-6 md:p-10 w-[940px]  mx-auto">
      <div className="flex items-center gap-4 mb-6">
        <button
          onClick={() => navigate("/vendor/dashboard/products")}
          className="flex items-center gap-2 text-sm text-gray-600 hover:text-black"
        >
          <FaArrowLeft /> Back to Products
        </button>
      </div>

      <h2 className="text-2xl font-bold mb-4">Edit Product</h2>

      <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-md space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium mb-1">Product Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="w-full border border-gray-300 px-4 py-2 rounded-md"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Price</label>
            <input
              type="text"
              name="price"
              value={formData.price}
              onChange={handleChange}
              className="w-full border border-gray-300 px-4 py-2 rounded-md"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Category</label>
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              className="w-full border border-gray-300 px-4 py-2 rounded-md"
            >
              <option value="">Select category</option>
              <option value="Electronics">Electronics</option>
              <option value="Fashion">Fashion</option>
              <option value="Home & Living">Home & Living</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Image URL</label>
            <input
              type="text"
              name="image"
              value={formData.image}
              onChange={handleChange}
              className="w-full border border-gray-300 px-4 py-2 rounded-md"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Description</label>
          <textarea
            name="description"
            rows={4}
            value={formData.description}
            onChange={handleChange}
            className="w-full border border-gray-300 px-4 py-2 rounded-md"
          ></textarea>
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            className="flex items-center gap-2 bg-black text-white px-6 py-2 rounded-md hover:bg-gray-800"
          >
            <FaSave /> Save Changes
          </button>
        </div>
      </form>
    </div>
  );
}

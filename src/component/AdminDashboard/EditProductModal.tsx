import { useState } from "react";
import { showToastSuccess } from "../../Utils/alert";

interface Product {
  id: number;
  title: string;
  description: string;
  price: number;
  imageUrl: string;
  contactInfo: string;
  postedAt: string;
  sellerUsername: string;
  thumbnail: string;
  category: string;
  vendorId: string;
}

interface Props {
  product: Product;
  onClose: () => void;
  onSave: (updatedProduct: Product) => void;
}

export default function EditProductModal({ product, onClose, onSave }: Props) {
  const [formData, setFormData] = useState(product);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: name === "price" ? parseFloat(value) : value });
  };

  const handleSubmit = () => {
    onSave(formData);
    showToastSuccess("Product Edited Successfully")
  };

  return (
    <>
      <div className="fixed top-0 left-0 w-full h-screen bg-black bg-opacity-40 z-40" onClick={onClose}></div>

      <div className="fixed z-50 top-1/2 left-1/2 w-[95%] sm:w-[400px] bg-white rounded-lg p-6 transform -translate-x-1/2 -translate-y-1/2 shadow-lg">
        <h2 className="text-xl font-semibold mb-4 text-center">Edit Product</h2>

        <div className="space-y-4">
          <div>
            <label className="block text-sm mb-1">Title</label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              className="w-full border px-3 py-2 rounded"
            />
          </div>

          <div>
            <label className="block text-sm mb-1">Price</label>
            <input
              type="number"
              name="price"
              value={formData.price}
              onChange={handleChange}
              className="w-full border px-3 py-2 rounded"
            />
          </div>

          <div>
            <label className="block text-sm mb-1">Category</label>
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              className="w-full border px-3 py-2 rounded"
            >
              <option value="">Select category</option>
              <option value="Electronics">Electronics</option>
              <option value="Fashion">Fashion</option>
              <option value="Food">Food</option>
              <option value="Home">Home</option>
              <option value="Books">Books</option>
            </select>
          </div>

          <div>
            <label className="block text-sm mb-1">Description</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows={3}
              className="w-full border px-3 py-2 rounded"
            ></textarea>
          </div>

          <div>
            <label className="block text-sm mb-1">Image URL</label>
            <input
              type="text"
              name="imageUrl"
              value={formData.imageUrl}
              onChange={handleChange}
              className="w-full border px-3 py-2 rounded"
            />
          </div>
        </div>

        <div className="flex justify-end gap-3 mt-6">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-gray-200 text-gray-800 rounded hover:bg-gray-300"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
          >
            Save Changes
          </button>
        </div>
      </div>
    </>
  );
}

import axios from 'axios';
import { useState } from 'react';
import {
  FaBoxOpen, FaDollarSign, FaList, FaFileAlt,
  FaImage, FaPlus, FaTimes
} from 'react-icons/fa';
import { showToastError, showToastSuccess } from '../../Utils/alert';
import Loader from '../../Utils/Loader';

export default function CreateProductPage() {
  const [product, setProduct] = useState({
    title: '',
    price: '',
    category: '',
    description: '',
    images: [] as File[],
  });
  const [imagePreviews, setImagePreviews] = useState<string[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setProduct({ ...product, [name]: value });
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files ? Array.from(e.target.files) : [];
    setProduct({ ...product, images: files });
    setImagePreviews(files.map((file) => URL.createObjectURL(file)));
  };

  const removeImage = (index: number) => {
    const newImages = product.images.filter((_, i) => i !== index);
    const newPreviews = imagePreviews.filter((_, i) => i !== index);
    setProduct({ ...product, images: newImages });
    setImagePreviews(newPreviews);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const token = localStorage.getItem('token');
      if (!token) throw new Error('Please log in to create a product.');

      // 1. Create product without images
      const productBody = {
        title: product.title,
        description: product.description,
        price: parseFloat(product.price),
        category: product.category,
      };

      const createRes = await axios.post('http://localhost:9090/api/v1/products', productBody, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const productId = createRes.data.id;
      console.log('Product created:', createRes.data);

      // 2. Upload images to /image/{productId}
      if (product.images.length > 0) {
        const formData = new FormData();
        product.images.forEach((img) => formData.append('image', img)); // key is "image"

        await axios.post(`http://localhost:9090/api/v1/products/image/${productId}`, formData, {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'multipart/form-data',
          },
        });
        console.log('Images uploaded!');
      }

      showToastSuccess('Product created successfully!');
      // navigate('/dashboard/products');
    } catch (error: any) {
      console.error('Error:', error);
      showToastError(error.response?.data?.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-6 py-10">
      <h1 className="text-2xl font-bold mb-6">Create New Product</h1>
      {error && <p className="text-red-600 mb-4">{error}</p>}
      {loading && <Loader />}

      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-white p-6 rounded-lg shadow">
        <div>
          <label className="text-sm font-medium mb-1 flex items-center gap-2">
            <FaBoxOpen /> Product Name
          </label>
          <input
            name="title"
            value={product.title}
            onChange={handleChange}
            type="text"
            placeholder="e.g., Wireless Earbuds"
            className="w-full border border-gray-300 px-3 py-2 rounded-md"
            required
          />
        </div>

        <div>
          <label className="text-sm font-medium mb-1 flex items-center gap-2">
            <FaDollarSign /> Price
          </label>
          <input
            name="price"
            value={product.price}
            onChange={handleChange}
            type="number"
            step="0.01"
            placeholder="e.g., 15000"
            className="w-full border border-gray-300 px-3 py-2 rounded-md"
            required
          />
        </div>

        <div>
          <label className="text-sm font-medium mb-1 flex items-center gap-2">
            <FaList /> Category
          </label>
          <select
            name="category"
            value={product.category}
            onChange={handleChange}
            className="w-full border border-gray-300 px-3 py-2 rounded-md"
            required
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
          <label className="text-sm font-medium mb-1 flex items-center gap-2">
            <FaImage /> Upload Images
          </label>
          <input
            type="file"
            accept="image/*"
            multiple
            onChange={handleImageChange}
            className="w-full border border-gray-300 px-3 py-2 rounded-md"
          />
          {imagePreviews.length > 0 && (
            <div className="mt-2 flex flex-wrap gap-2">
              {imagePreviews.map((preview, index) => (
                <div key={index} className="relative">
                  <img src={preview} alt={`Preview ${index}`} className="w-20 h-20 object-cover rounded" />
                  <button
                    type="button"
                    onClick={() => removeImage(index)}
                    className="absolute top-0 right-0 bg-red-600 text-white rounded-full p-1"
                  >
                    <FaTimes size={12} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="md:col-span-2">
          <label className="text-sm font-medium mb-1 flex items-center gap-2">
            <FaFileAlt /> Description
          </label>
          <textarea
            name="description"
            value={product.description}
            onChange={handleChange}
            rows={4}
            placeholder="Enter product details..."
            className="w-full border border-gray-300 px-3 py-2 rounded-md"
            required
          />
        </div>

        <div className="md:col-span-2 flex justify-end">
          <button
            type="submit"
            disabled={loading}
            className={`flex items-center gap-2 px-5 py-2 rounded transition ${
              loading ? 'bg-gray-400 cursor-not-allowed' : 'bg-black text-white hover:bg-gray-800'
            }`}
          >
            <FaPlus /> Create Product
          </button>
        </div>
      </form>
    </div>
  );
}

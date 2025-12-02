import axios from "axios";
import { useEffect, useState } from "react";
import { FaSearch, FaEye,FaPen, FaTrash } from "react-icons/fa";
import ConfirmSubmit from "../../Utils/ConfirmSubmit";
import EditProductModal from "./EditProductModal";
import { showToastError, showToastSuccess } from "../../Utils/alert";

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

const AdminProductsPage = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [editProductId, setEditProductId] = useState<number | null>(null);
  const [deleteProductId, setDeleteProductId] = useState<number | null>(null);

  useEffect(() => {
    const fetchAll = async () => {
      try {
        const result = await axios.get("http://localhost:9090/api/v1/products");
        setProducts(result.data);
      } catch (error) {
        alert("Failed to fetch products.");
      }
    };
    fetchAll();
  }, []);

  const handleUpdate = (updatedProduct: Product) => {
    setProducts((prev) =>
      prev.map((product) => (product.id === updatedProduct.id ? updatedProduct : product))
    );
    setEditProductId(null);
  };

  const handleDelete = async () => {
    if (deleteProductId === null) return;
    try {
      const token = localStorage.getItem("token");
      await axios.delete(`http://localhost:9090/api/v1/products/${deleteProductId}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setProducts(products.filter((product) => product.id !== deleteProductId));
      showToastSuccess("Product Deleted Successfully")
      setDeleteProductId(null);
    } catch (error:any) {
      console.error(error);
      showToastError("Failed to delete product.")
    }
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-semibold">All Products</h2>
        <div className="flex items-center border border-gray-300 rounded-md px-3 py-1 bg-white">
          <FaSearch className="text-gray-400" />
          <input
            type="text"
            placeholder="Search products..."
            className="outline-none ml-2 text-sm"
          />
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full table-auto bg-white shadow rounded-lg overflow-hidden">
          <thead className="bg-gray-100 text-left text-sm text-gray-600">
            <tr>
              <th className="p-4">Product Name</th>
              <th className="p-4">Vendor</th>
              <th className="p-4">Category</th>
              <th className="p-4">Price</th>
              <th className="p-4">Views</th>
              <th className="p-4 text-center">Action</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <tr key={product.id} className="border-t text-sm hover:bg-gray-50">
                <td className="p-4">{product.title}</td>
                <td className="p-4">{product.vendorId}</td>
                <td className="p-4">{product.category}</td>
                <td className="p-4">₦{product.price.toLocaleString()}</td>
                <td className="p-4 flex items-center gap-1">
                  <FaEye className="text-gray-500" /> 12
                </td>
                <td className="p-4 text-center space-x-2">
                  <button
                    onClick={() => setEditProductId(product.id)}
                    className="bg-green-500 hover:bg-green-600 text-white text-xs px-3 py-1 rounded inline-flex items-center"
                  >
                    <FaPen className="mr-1" />
                    Update
                  </button>
                  <button
                    onClick={() => setDeleteProductId(product.id)}
                    className="bg-red-500 hover:bg-red-600 text-white text-xs px-3 py-1 rounded inline-flex items-center"
                  >
                    <FaTrash className="mr-1" />
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Edit modal */}
      {editProductId !== null && (
        <EditProductModal
          product={products.find((p) => p.id === editProductId)!}
          onClose={() => setEditProductId(null)}
          onSave={handleUpdate}
        />
      )}

      {/* Delete confirmation modal */}
      {deleteProductId !== null && (
        <ConfirmSubmit
          closeModal={() => setDeleteProductId(null)}
          submit={handleDelete}
        />
      )}
    </div>
  );
};

export default AdminProductsPage;

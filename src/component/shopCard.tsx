import { useEffect, useState } from 'react'
import ProductCard from './ProductCard'
import ProductModal from './productModal'
import FilterBar from './filterBar'
import ProductListItem from './ProductListItem'
import axios from 'axios'
import Loader from '../Utils/Loader'
import { useNavigate, useParams } from 'react-router-dom'

interface Product {
  id: number;
  title: string;
  description: string;
  price: number;
  imageUrls: string[];
  contactInfo: string;
  postedAt: string;
  sellerUsername: string;
  sellerProfile: string;
  thumbnail: string;
  category: string;
  vendorId: string;
  viewCount: number;
}

export default function ShopCard() {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [layout, setLayout] = useState<'grid' | 'list'>('grid');
  const [sortBy, setSortBy] = useState("default");
  const [maxPrice, setMaxPrice] = useState<number>(1000);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);
  const { productId } = useParams();
  const navigate = useNavigate();

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 8;


  useEffect(() => {
  if (productId && products.length > 0) {
    const foundProduct = products.find(p => p.id === Number(productId));
    if (foundProduct) {
      setSelectedProduct(foundProduct);
      setIsModalOpen(true);
    }
  }
}, [productId, products]);

  const handleOpen = (product: Product) => {
    setSelectedProduct(product);
    setIsModalOpen(true);
     navigate(`/shop/${product.id}`, { replace: false });
  }

  const handleClose = () => {
  setIsModalOpen(false);
  setSelectedProduct(null);
  navigate("/shop");
};

  useEffect(() => {
    const GetProduct = async () => {
      try {
        setLoading(true);
        const token = localStorage.getItem("token");
        const response = await axios.get("http://localhost:9090/api/v1/products", {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });
        setProducts(response.data);
      } catch (error: any) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    GetProduct();
  }, []);

    const handleOpenView = async (product: Product) => {
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        throw new Error('Please log in to view product details.');
      }
      await axios.post(`http://localhost:9090/api/v1/products/${product.id}/view`, {}, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
       setProducts(products.map(p => 
        p.id === product.id ? { ...p, viewCount: p.viewCount + 1 } : p
      ).sort((a, b) => b.viewCount - a.viewCount));
      setSelectedProduct(product);
      setIsModalOpen(true);
    } catch (error: any) {
      console.error('Error incrementing view count:', error);
      // setError(error.response?.data?.message || 'Failed to record view.');
    }
  };

  // Filtering and sorting
const filteredProducts = products
  .filter(product =>
    selectedCategories.length === 0 || selectedCategories.includes(product.category)
  )
  .filter(product => product.price <= maxPrice);


  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === 'price-asc') return a.price - b.price;
    if (sortBy === 'price-desc') return b.price - a.price;
    if (sortBy === 'name-asc') return a.title.localeCompare(b.title);
    if (sortBy === 'name-desc') return b.title.localeCompare(a.title);
    return 0;
  });

  // Pagination logic
  const indexOfLastProduct = currentPage * productsPerPage;
  const indexOfFirstProduct = indexOfLastProduct - productsPerPage;
  const paginatedProducts = sortedProducts.slice(indexOfFirstProduct, indexOfLastProduct);
  const totalPages = Math.ceil(sortedProducts.length / productsPerPage);

  return (
    <>
      {loading && <Loader />}
      <FilterBar
        products={products}
        selectedCategories={selectedCategories}
        setSelectedCategories={setSelectedCategories}
        layout={layout}
        setLayout={setLayout}
        showCount={productsPerPage}
        setShowCount={() => {}} // no-op since it's handled here
        sortBy={sortBy}
        setSortBy={setSortBy}
        maxPrice={maxPrice}
        setMaxPrice={setMaxPrice}
      />

      <div className="min-h-screen p-10">
        <h1 className="text-3xl font-bold mb-8">Our Products</h1>

        <div className={`${layout === 'grid' ? 'grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6' : 'flex flex-col gap-6'}`}>
          {paginatedProducts.map((product) =>
            layout === 'grid' ? (
              <ProductCard
                key={product.id}
                product={product}
                onClick={() => handleOpenView(product)}
              />
            ) : (
              <ProductListItem
                key={product.id}
                product={product}
                onClick={() => handleOpenView(product)}
              />
            )
          )}
        </div>

        <ProductModal
          product={selectedProduct}
          open={isModalOpen}
          onClose={handleClose}
        />

        {/* Pagination Controls */}
        {totalPages > 1 && (
          <div className="flex gap-3 items-center justify-center mt-10">
            <button
              onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
              className={`w-[55px] h-[35px] rounded-md text-[12px] ${
                currentPage === 1 ? 'bg-gray-200 text-gray-500' : 'bg-[rgb(249,241,231)]'
              }`}
            >
              Prev
            </button>

            {[...Array(totalPages)].map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentPage(i + 1)}
                className={`w-[35px] h-[35px] rounded-md text-[12px] ${
                  currentPage === i + 1
                    ? 'bg-[rgb(184,142,47)] text-white'
                    : 'bg-[rgb(249,241,231)]'
                }`}
              >
                {i + 1}
              </button>
            ))}

            <button
              onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
              disabled={currentPage === totalPages}
              className={`w-[55px] h-[35px] rounded-md text-[12px] ${
                currentPage === totalPages ? 'bg-gray-200 text-gray-500' : 'bg-[rgb(249,241,231)]'
              }`}
            >
              Next
            </button>
          </div>
        )}
      </div>
    </>
  );
}

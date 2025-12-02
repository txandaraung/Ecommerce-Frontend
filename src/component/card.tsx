// pages/index.tsx
import { useEffect, useState } from 'react'
import ProductCard from './ProductCard'
import ProductModal from './productModal'
import image1 from "../assets/image-1.png"
import axios from 'axios'
import Loader from '../Utils/Loader'


// const products = [
//   {
//     id: "1",
//     name: 'Classic White Tee',
//     price: 29.99,
//     category: 'Clothing',
//     imageSrc: image1,
//     imageAlt: 'White T-shirt folded neatly',
//     images: [
//       image1,
//       image1,
//       image1
//     ]
//   },
//   {
//      id: "2",
//     name: 'Gray Hoodie',
//     price: 59.99,
//     category: 'Clothing',
//     imageSrc: image1,
//     imageAlt: 'Gray hoodie on hanger',
//     images: [
//       image1,
//       image1,
//       image1
//     ]
//   },
//   {
//      id: "3",
//     name: 'Black Denim Jacket',
//     price: 89.99,
//     category: 'Furniture',
//     imageSrc: image1,
//     imageAlt: 'Black denim jacket laid flat',
//     images: [
//       image1,
//       image1,
//       image1
//     ]
//   },
//   {
//      id: "4",
//     name: 'Brown chair',
//     price: 89.99,
//     category: 'Drinks',
//     imageSrc: image1,
//     imageAlt: 'Black denim jacket laid flat',
//     images: [
//       image1,
//       image1,
//       image1
//     ]
//   },
//   {
//      id: "5",
//     name: 'White chair',
//     price: 89.99,
//     category: 'Shoes',
//     imageSrc: image1,
//     imageAlt: 'Black denim jacket laid flat',
//     images: [
//       image1,
//       image1,
//       image1
//     ]
//   },
//   {
//      id: "6",
//     name: 'Black chair',
//     price: 89.99,
//     category: 'Electronics',
//     imageSrc: image1,
//     imageAlt: 'Black denim jacket laid flat',
//     images: [
//       image1,
//       image1,
//       image1
//     ]
//   },
//   {
//      id: "7",
//     name: 'Red chair',
//     price: 89.99,
//     category: 'Books',
//     imageSrc: image1,
//     imageAlt: 'Black denim jacket laid flat',
//     images: [
//       image1,
//       image1,
//       image1
//     ]
//   },
//   {
//      id: "8",
//     name: 'Orange chair',
//     price: 89.99,
//     category: 'Furniture',
//     imageSrc: image1,
//     imageAlt: 'Black denim jacket laid flat',
//     images: [
//       image1,
//       image1,
//       image1
//     ]
//   }
// ]

interface Product{
    id: number;
    title: string;
    description: string;
    price: number;
    imageUrls: string[];
    contactInfo:string;
    postedAt: string;
    sellerUsername: string;
    sellerProfile: string;
    thumbnail: string;
    category: string;
    vendorId: string;
    viewCount: number;
}

export default function Card() {
  const [selectedProduct, setSelectedProduct] = useState<typeof products[0] | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(false)

  // const handleOpen = (product: typeof products[0]) => {
  //   setSelectedProduct(product)
  //   setIsModalOpen(true)
  // }

 useEffect(() => {
  const GetProduct = async () => {
    try {
      setLoading(true);
      const response = await axios.get("http://localhost:9090/api/v1/products");
      console.log(response.data);

      const sortedProducts = response.data
        .sort((a: Product, b: Product) => b.viewCount - a.viewCount)
        .slice(0, 8); // ✅ Limit to top 6

      setProducts(sortedProducts);
    } catch (error: any) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  GetProduct();
}, []);




   const handleOpen = async (product: Product) => {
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

  return (
    <>
     {loading && <Loader/>}
    <div className="h-[100%] px-12 pt-10 pb-16 ">
      <h1 className="text-3xl font-bold mb-8 text-center">Our Products</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        {products.map((product) => (
          <ProductCard key={product.title} product={product} onClick={() => handleOpen(product)} />
        ))}
      </div>

      <ProductModal product={selectedProduct} open={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
    </>
  )
}

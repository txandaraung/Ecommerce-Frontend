import { Dialog, DialogPanel, DialogBackdrop } from '@headlessui/react'
import { XMarkIcon } from '@heroicons/react/24/outline'
import profile from "../assets/profile-img.png"
import { Link } from 'react-router-dom'
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";
import { useEffect, useState } from 'react';
import { useCart } from '../contexts/CartContexts';
import ProductReviews from './ProductReviews';
import { IoEyeOutline } from 'react-icons/io5';
import axios from 'axios';
import ShareButton from './Share';

interface Product {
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
    // images: string[]
}

interface Feedbacks {
  id: number;
  title: number;
  viewCount: number;
}

interface ProductModalProps {
  product: Product | null
  open: boolean
  onClose: () => void
}

export default function ProductModal({ product, open, onClose }: ProductModalProps) {
  const { dispatch } = useCart();
  const [opens, setOpens] = useState(false);
  const [showReviews, setShowReviews] = useState(false);
   const [totalViews, setTotalViews] = useState<Feedbacks[]>([])

   useEffect(() => {
       const GetTotalViews = async () => {
         try {
          const token = localStorage.getItem("token")
           const result = await axios.get(`http://localhost:9090/api/v1/products/views`,{
            headers: {
              Authorization: `Bearer ${token}`
            }
          }) 
           console.log(result.data)
            const sortedViews = result.data.sort((a: Feedbacks, b: Feedbacks) => b.viewCount - a.viewCount);
          setTotalViews(sortedViews);
          //  alert(response)
         } catch (error:any) {
          //  alert(error)
          console.log(error)
         } 
       }
       GetTotalViews()
    }, [])

  if (!product) return null

  return (
    <Dialog open={open} onClose={onClose} className="relative z-50">
      <DialogBackdrop className="fixed inset-0 bg-black/30" />

      <div className="fixed inset-0 flex items-center justify-center p-4 overflow-auto">
        <DialogPanel className="relative bg-white p-6 rounded-lg w-full max-w-3xl shadow-xl">
          <button
            onClick={onClose}
            className="absolute top-3 right-3 text-gray-500 hover:text-black"
          >
            <XMarkIcon className="h-5 w-5" />
          </button>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Product Image */}
            <div className="relative group w-full">
              <img
                src={product.imageUrls[0]}
                // alt={product.imageAlt}
                className="w-full h-[300px] object-cover rounded-lg"
              />

              {/* Hover overlay */}
              <div 
              onClick={() => setOpens(true)}  
               className="absolute inset-0 bg-black bg-opacity-50 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity duration-300 rounded-lg cursor-pointer">
                <button
                  className="text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-opacity-90 transition"
                >
                  Preview
                </button>
              </div>

              {/* Lightbox */}
              <Lightbox
                open={opens}
                close={() => setOpens(false)}
                slides={(product?.imageUrls ?? []).map((img) => ({ src: img as string }))}

              />
            </div>



            <div className="space-y-4">
              <h2 className="text-2xl font-bold">{product.title}</h2>
              <p className="text-xl text-gray-700">${product.price}</p>

              <p className="text-sm text-gray-600">
                {product.description || "it is a comfy couch, brown in color which was imported from china"}
              </p>

              <Link to={`/vendorProfile/${product.vendorId}`}>
                <div className=' flex items-center gap-3 mt-3'>
                  <img className='w-[30px] h-[30px] rounded-full' src={product.sellerProfile} alt="" />
                  <p>{product.sellerUsername}</p>
                </div>
              </Link>


              {/* <p>mode: pickup</p> */}

              {/* Color Selection */}
              {/* <div>
                <label className="text-sm font-medium text-gray-700">Color</label>
                <div className="flex space-x-2 mt-1">
                  {(product.colors || ['White', 'Gray', 'Black']).map((color) => (
                    <button
                      key={color}
                      className="w-6 h-6 rounded-full border-2 border-gray-300"
                      style={{ backgroundColor: color.toLowerCase() }}
                    />
                  ))}
                </div>
              </div> */}

              {/* Size Selection */}
              {/* <div>
                <label className="text-sm font-medium text-gray-700">Size</label>
                <div className="flex space-x-2 mt-1">
                  {(product.sizes || ['S', 'M', 'L', 'XL']).map((size) => (
                    <button
                      key={size}
                      className="px-2 py-1 border rounded text-sm hover:bg-gray-100"
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div> */}

              {/* Quantity */}
              <div className="flex items-center space-x-2">
                <label className="text-sm font-medium text-gray-700">Quantity</label>
                <input
                  type="number"
                  min={1}
                  defaultValue={1}
                  className="w-16 border border-gray-300 rounded px-2 py-1 text-sm"
                />
              </div>

              {/* Add to Cart Button */}
              <div className="pt-4">
                <button
                  onClick={() =>
                    dispatch({
                      type: "ADD_TO_CART",
                      payload: {
                        id: product.id,
                        title: product.title,
                        price: product.price,
                        imageUrl: product.imageUrls[0],
                        quantity: 1,
                      },
                    })
                  }
                  className="w-full bg-black text-white py-2 rounded hover:bg-gray-800"
                >
                  Add to Cart
                </button>

              </div>

              {/* Stock Info */}

              <p
                className="text-xs text-green-600 cursor-pointer hover:underline"
              >
                <Link to={`/reviews/${product.id}`}>see reviews</Link>
              </p>
              <div className='flex gap-2 items-center absolute bottom-1 right-3'>
                 <ShareButton productId={product.id} /> 
                      <IoEyeOutline/>  
                       <p className='text-[13px]'>{product.viewCount + 1}</p>     
              </div>
            </div>
          </div>
        </DialogPanel>
      </div>
    </Dialog>
  )
}

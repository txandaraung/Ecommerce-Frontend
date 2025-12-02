import React, { useEffect, useState } from 'react'
import profile from "../assets/profile-img.png"
import { IoEyeOutline } from "react-icons/io5";
import axios from 'axios';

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
}

interface Feedbacks {
  id: number;
  title: number;
  viewCount: number;
}

interface ProductCardProps {
  product: Product
  onClick: () => void
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onClick }) => {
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

  return (
    <div
      onClick={onClick}
      className="cursor-pointer max-w-xs rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition"
    >
      <div className=''>
       <img
        src={product.imageUrls[0]}
        // alt={product.imageAlt}
        className="w-full h-64 object-contain"
      />
      </div>
     
     <div className='bg-[rgb(244,245,247)]'>
        <div className="px-4 py-1">
        <h3 className="text-lg font-medium text-gray-900">{product.title}</h3>
        <p className="text-sm text-gray-600">${product.price}</p>
         <p className="text-sm text-gray-600">{product.category}</p>
      </div>
      <div className='flex justify-between pr-5'>
      <div className='px-4 pb-3 flex items-center gap-3'>
        <img className='w-[30px] h-[30px] rounded-full' src={product.sellerProfile} alt="" />
         <p>{product.sellerUsername}</p>
      </div>
      <div className='flex gap-2 items-center'>
        <IoEyeOutline/> 
        <p  className='text-[13px]'>{product.viewCount}</p>  
    
      </div>
      </div>
     </div>
     
    
    </div>
  )
}

export default ProductCard

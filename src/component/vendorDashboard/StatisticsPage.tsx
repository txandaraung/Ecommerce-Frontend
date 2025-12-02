// VendorDashboard.tsx
import { useEffect, useState } from "react";
import VendorHeader from "./VendorsHeader";
import axios from "axios";

interface Feedbacks {
  id: number;
  title: number;
  viewCount: number;
}

interface Product {
    id: number;
    title: string;
    description: string;
    price: number;
    imageUrls: string[];
    contactInfo:string;
    postedAt: string;
    sellerUsername: string;
    thumbnail: string;
    category: string;
    vendorId: string;
    viewCount: number;
    // images: string[]
}

const VendorOverview = () => {
  // const [stats, setStats] = useState({
  //   totalProducts: 0,
  //   totalViews: 0,
  //   totalFeedback: 0,
  // });
  // const [products, setProducts] = useState([]);
  const [feedbacks, setFeedbacks] = useState([]);
  const [products, setProducts] = useState<Product[]>([])
  const [totalViews, setTotalViews] = useState<Feedbacks[]>([]);

   useEffect(() => {
     const GetProduct = async () => {
       try {
        const token = localStorage.getItem("token")
         const response = await axios.get("http://localhost:9090/api/v1/products")
         
          const result = await axios.get(`http://localhost:9090/api/v1/admin/feedbacks`,{
          headers: {
            Authorization: `Bearer ${token}`
          }
        })

         const results = await axios.get(`http://localhost:9090/api/v1/products/views`,{
          headers: {
            Authorization: `Bearer ${token}`
          }
        })
         console.log(results)
         console.log(response.data)
         setProducts(response.data)
        setFeedbacks(result.data);
            const sortedViews = result.data.sort((a: Feedbacks, b: Feedbacks) => b.viewCount - a.viewCount);
        setTotalViews(sortedViews);
        //  alert(response)
       } catch (error:any) {
         alert(error)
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



  return (
    <>
    <div className="flex flex-col gap-5">
    <VendorHeader/>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <StatCard title="Total Products" value={products.length} color="bg-blue-500" />
          <StatCard title="Total Views" value={0} color="bg-green-500" />
     
     
      <StatCard title="Total Feedback" value={feedbacks.length} color="bg-purple-500" />

      <div className="md:col-span-3 mt-10">
        <h2 className="text-xl font-semibold mb-4">Recent Products</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {
            products.map((product) => (
              <div key={product.id} className="bg-white p-4 rounded-lg shadow">
              <img src={product.imageUrls[0]} alt="Product" className="rounded mb-2 h-[200px]" />
              <h3 className="text-lg font-medium">{product.title}</h3>
              <p className="text-sm text-gray-500">View count: {product.viewCount}</p>
            </div>
            ))
          }
          {/* {[...Array(6)].map((_, i) => (
            <div key={i} className="bg-white p-4 rounded-lg shadow">
              <img src={image1} alt="Product" className="rounded mb-2" />
              <h3 className="text-lg font-medium">Product {i + 1}</h3>
              <p className="text-sm text-gray-500">View Count: {Math.floor(Math.random() * 100)}</p>
            </div>
          ))} */}

        </div>
      </div>
    </div>
    </div>
     </>
  );
};

const StatCard = ({ title, value, color }: { title: string; value: number; color: string }) => (
  <div className={`p-6 rounded-lg text-white shadow ${color}`}>
    <p className="text-sm uppercase tracking-wide">{title}</p>
    <h3 className="text-3xl font-bold mt-1">{value}</h3>
  </div>
);

export default VendorOverview;

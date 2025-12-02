import axios from 'axios';
import { useEffect, useState } from 'react';
// import { FaUserCircle } from 'react-icons/fa';
import profile from "../../assets/default-profile.png"


interface Vendor {
   id: number;
   firstName: string;
   lastName: string;
   email: string;
   phone: string;
   businessName: string;
   businessAddress: string;
   businessDescription: string;
   status: string;
   profilePictureUrl: string;
   instagramLink: string;
   twitterLink: string;
   whatsappLink: string;
   phoneNumber: string;
   products: [];
}
const VendorHeader = () => {
  const [vendor, setVendor] = useState<Vendor | null>(null)
  // const vendor = {
  //   name: 'Daniel Igwe',
  //   business: 'Daniel’s Electronics',
  //   avatar: 'https://i.pravatar.cc/40?img=12' // Placeholder avatar image
  // };

  useEffect(() => {
    const GetVendorProfile = async () => {
      try {
           const token = localStorage.getItem("token")
      const response = await axios.get("http://localhost:9090/api/v1/vendors/profile", {
        headers: {
          Authorization: `Bearer ${token}`
        }
      })
      setVendor(response.data)
      } catch (error) {
        console.log(error)
      }
   

    }
    GetVendorProfile()
  })

  return (
    <header className="flex items-center justify-between bg-white border rounded-xl px-4 py-3 w-[960px]">
      {/* Left Side */}
      <div className="text-xl font-bold text-gray-800">
         Dashboard
      </div>

      {/* Right Side */}
      <div className="flex items-center gap-4">
        <div className="text-right">
          <p className="text-sm font-medium text-gray-800">{vendor?.firstName}</p>
          <p className="text-xs text-gray-500">{vendor?.email}</p>
        </div>
        <img
           src={vendor?.profilePictureUrl || profile}
          alt="Vendor Avatar"
          className="w-10 h-10 rounded-full object-cover border border-gray-300"
        />
      </div>
    </header>
  );
};

export default VendorHeader;

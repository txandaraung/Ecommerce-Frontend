import Logo from "../assets/Logo.png";
import userIcon from "../assets/icons/user-icon.svg";
import heartIcon from "../assets/icons/heart-icon.svg";
import cartIcon from "../assets/icons/cart-icon.svg";
import { Link } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import RegisterOptionModal from "./RegisterOptionModal";
import { useCart } from "../contexts/CartContexts";
import HeaderSearch from "./HeaderSearch";
import axios from "axios";
import DropdownSearch from "./DropdownSearch";
import { CiLogout } from "react-icons/ci";

// const products = [
//   { id: "1", name: 'Classic White Tee', price: '$29.99', category: 'Clothing', imageSrc: image1, imageAlt: '', images: [image1, image1, image1] },
//   { id: "2", name: 'Gray Hoodie', price: '$59.99', category: 'Clothing', imageSrc: image1, imageAlt: '', images: [image1, image1, image1] },
//   { id: "3", name: 'Black Denim Jacket', price: '$89.99', category: 'Furniture', imageSrc: image1, imageAlt: '', images: [image1, image1, image1] },
//   { id: "4", name: 'Brown chair', price: '$89.99', category: 'Drinks', imageSrc: image1, imageAlt: '', images: [image1, image1, image1] },
//   { id: "5", name: 'White chair', price: '$89.99', category: 'Shoes', imageSrc: image1, imageAlt: '', images: [image1, image1, image1] },
//   { id: "6", name: 'Black chair', price: '$89.99', category: 'Electronics', imageSrc: image1, imageAlt: '', images: [image1, image1, image1] },
//   { id: "7", name: 'Red chair', price: '$89.99', category: 'Books', imageSrc: image1, imageAlt: '', images: [image1, image1, image1] },
//   { id: "8", name: 'Orange chair', price: '$89.99', category: 'Furniture', imageSrc: image1, imageAlt: '', images: [image1, image1, image1] }
// ];
interface Product{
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
}

const Header = () => {
  const { state } = useCart();
  const cartItems = state.items;

  const [showModal, setShowModal] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [user, setUser] = useState<any>(null);
  const dropdownRef = useRef(null);
  const [products, setProducts] = useState<Product[]>([])
  
useEffect(() => {
     const GetProduct = async () => {
       try {
        const token = localStorage.getItem("token")
         const response = await axios.get("http://localhost:9090/api/v1/products", {
          headers: {
            Authorization: `Bearer ${token}`
          }
         })
         console.log(response.data)
         setProducts(response.data)
        //  alert(response)
       } catch (error:any) {
        //  alert(error)
        console.log(error)
       } 
     }
     GetProduct()
  }, [])

  useEffect(() => {
    const getProfile = async () => {
      const token = localStorage.getItem("token");
      if (!token) return;

      try {
        const response = await axios.get("http://localhost:9090/api/v1/users/me", {
          headers: { Authorization: `Bearer ${token}` }
        });
        localStorage.setItem("user", JSON.stringify(response.data));
        setUser(response.data);
      } catch (error) {
        console.error("Error fetching user:", error);
      }
    };
    getProfile();
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !(dropdownRef.current as any).contains(event.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelect = (role: "user" | "vendor") => {
    setShowModal(false);
    console.log("Selected role:", role);
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.location.href = '/login';
  };

  return (
    <>
      <nav className="flex justify-between items-center px-10 py-4 border border-solid border-bottom relative">
        <div>
          <img className="w-[145px]" src={Logo} alt="Logo" />
        </div>

        <div className="flex items-center gap-10">
          <Link to="/"><span className="font-medium text-[15px] text-[black]">Home</span></Link>
          <Link to="/shop"><span className="font-medium text-[15px] text-[black]">Shop</span></Link>
          <Link to="/vendor"><span className="font-medium text-[15px] text-[black]">Vendor</span></Link>
          <Link to="/contact"><span className="font-medium text-[15px] text-[black]">Contact</span></Link>
        </div>

        <div className="flex items-center gap-5 relative" ref={dropdownRef}>
          {user ? (
            <>
              <div onClick={() => setDropdownOpen(prev => !prev)} className="cursor-pointer flex items-center gap-2">
                <img
                  className="w-[30px] h-[30px] rounded-full object-cover"
                  src={user.profilePictureUrl || `https://ui-avatars.com/api/?name=${user.firstName}`}
                  alt="User"
                />
                <span className="text-sm text-gray-700">{user.firstName}</span>
              </div>

              {dropdownOpen && (
                <div className="absolute top-14 right-0 bg-white shadow-lg rounded-md p-4 w-56 z-50">
                  <Link to="/profile" className="block py-2 hover:text-blue-600">My Profile</Link>
                  <Link to="/Cart" className="py-2 hover:text-blue-600 flex gap-2 items-center">
                    Cart
                    <div className="relative">
                      <img className="w-[20px]" src={cartIcon} alt="" />
                      <div className="w-[12px] h-[12px] bg-[rgb(184,142,47)] flex items-center justify-center rounded-full absolute top-0 left-3">
                        <p className="text-white text-[8px]">{cartItems.length}</p>
                      </div>
                    </div>
                  </Link>
                  <div className="py-2 flex gap-2 flex-col">
                    <DropdownSearch productSuggestions={products} />
                  </div>

                  <button
                    onClick={logout}
                    className="flex items-center gap-2 w-full text-left text-black hover:text-red-700 py-2"
                  >
                    Logout
                    <CiLogout/>
                  </button>
                </div>
              )}
            </>
          ) : (
            <div className="flex items-center gap-5">
              {/* <Link to="/login">
                       <img className="w-[20px]" src={userIcon} alt="" />
                    </Link> */}
              <div
                className="cursor-pointer"
                onClick={() => setShowModal(true)}>
                <img className="w-[20px]" src={userIcon} alt="" />
              </div>
              <HeaderSearch productSuggestions={products} />
              <img className="w-[20px]" src={heartIcon} alt="" />
              <Link to="/Cart">
                <div className="relative">
                  <img className="w-[20px]" src={cartIcon} alt="" />
                  <div className="w-[12px] h-[12px] bg-[rgb(184,142,47)] flex items-center justify-center rounded-full absolute top-0 left-3">
                    <p className="text-white text-[8px]">{cartItems.length}</p>
                  </div>
                </div>

              </Link>

            </div>
          )}

        </div>
      </nav>

      {showModal && (
        <RegisterOptionModal onClose={() => setShowModal(false)} onSelect={handleSelect} />
      )}
    </>
  );
};

export default Header;

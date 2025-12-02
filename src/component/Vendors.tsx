import Header from './header';
// import Footer from '../home/Footer';
import { LuSearch } from 'react-icons/lu';
import { FaArrowRight } from 'react-icons/fa6';
import { useEffect, useState } from 'react';
import image from "../assets/hero-bg.png"
import Footer from './Footer';
import { Link } from 'react-router-dom';
import axios from 'axios';
import Loader from '../Utils/Loader';

interface Stores {
   id: number;
   fullName: string;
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

const StoresPage = () => {
    const [searchQuery, setSearchQuery] = useState('');
    const [stores, setStores] = useState<Stores[]>([]);
    const [loading, setLoading] = useState(false)

      useEffect(() => {
       const GetVendors = async () => {
         try {
            setLoading(true)
            const token = localStorage.getItem("token");
           const response = await axios.get("http://localhost:9090/api/v1/admin/vendors",{
            headers:{
                Authorization: `Bearer ${token}`
            }
           })
           setStores(response.data)
           console.log(response.data)
         } catch (error:any) {
           alert(error)
         }finally{
            setLoading(false)
         }
       }
       GetVendors()
    }, [])

    const filteredStores = stores.filter((store) =>
        store.businessName.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <>
        {loading && <Loader/>}
            <Header />
            <div className="w-full text-gray-700 font-[Lato] text-base leading-6">
                <div className="max-w-[1610px] mx-auto text-center mb-[50px]">
                    <section className="relative flex justify-center items-center w-full h-[300px]" style={{
                        backgroundImage: `url(${image})`,
                        backgroundSize: "cover",
                        backgroundRepeat: "no-repeat",
                        backgroundPosition: "center"
                    }}>
                        {/* Overlay */}
                        <div className="absolute inset-0 bg-black bg-opacity-15 z-0" />

                        {/* Content */}
                        <h1 className="text-[40px] font-medium z-10 text-black">Vendors</h1>
                    </section>
                    <div className="flex justify-center mt-10">
                        <div className="w-full max-w-[500px]">
                            <form className="relative" onSubmit={(e) => e.preventDefault()}>
                                <input
                                    type="text"
                                    placeholder="Search vendor..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    className="w-full h-[64px] px-[30px] pr-[50px] rounded-full border border-[#ececec] shadow-[20px_20px_40px_rgba(0,0,0,0.07)] text-gray-800 font-[Lato] text-base focus:outline-none"
                                />
                                <button
                                    type="submit"
                                    className="absolute right-0 top-1/2 -translate-y-1/2 text-xl text-[#242424] px-6 bg-transparent border-none"
                                >
                                    <LuSearch />
                                </button>
                            </form>
                        </div>
                    </div>
                </div>

                <div className="mb-[30px] px-[110px]">
                    <p className="text-gray-700 text-base font-normal mb-1">
                        We have <span className="text-[#3BB77E] font-semibold">{filteredStores.length}</span> vendors now
                    </p>
                </div>

                <div className="ml-28 grid grid-cols-3 gap-4 w-[1070px] mb-16">
                    {filteredStores.map((store, index) => (
                        <div key={index} className="w-[304px] bg-white border border-[#ececec] rounded-[15px] overflow-hidden transition hover:border-[#3BB77E] hover:shadow-md">
                            <div className="p-6 pt-[25px]">
                                <div className="flex justify-center">
                                    <a href="#">
                                        <img src={store.profilePictureUrl} alt={store.businessName} className="max-w-[144px] h-[144px] rounded-full object-contain" />
                                    </a>
                                </div>
                            </div>
                            <div className="p-[20px] pb-[30px]">
                                <div className="flex justify-between items-end mb-[30px]">
                                    <div className="overflow-hidden">
                                        <span className="text-sm text-[#B6B6B6]">Since 2024</span>
                                        <h4 className="truncate text-[24px] font-bold text-[#253D4E] font-[Quicksand] mb-1">
                                            <a href="#" className="text-[#253D6D]">{store.businessName}</a>
                                        </h4>
                                        <p className="text-gray-700 text-base font-normal mb-1">{store.products.length}</p>
                                        <div className="flex items-center">
                                            <div className="w-[60px] h-[12px] bg-[url('https://nest.botble.com/themes/nest/imgs/theme/rating-stars.png')] bg-[0_-12px] bg-repeat-x transition-all duration-500">
                                                <div
                                                    className="h-[12px] bg-[url('https://nest.botble.com/themes/nest/imgs/theme/rating-stars.png')] bg-[0_0] bg-repeat-x"
                                                    style={{ width: `80%` }}
                                                ></div>
                                            </div>
                                            <span className="text-sm text-[#B6B6B6] ml-2">(4)</span>
                                        </div>
                                    </div>
                                </div>

                                <ul className="text-sm text-gray-700 mb-[20px] space-y-2">
                                    <li className="flex items-center">
                                        <img src="https://nest.botble.com/themes/nest/imgs/theme/icons/icon-location.svg" alt="Address" className="mr-1" />
                                        <strong className="mx-1">Address:</strong> {store.businessAddress}
                                    </li>
                                    <li className="flex items-center">
                                        <img src="https://nest.botble.com/themes/nest/imgs/theme/icons/icon-contact.svg" alt="Phone" className="mr-1" />
                                        <strong className="mx-1">Call Us:</strong> <span dir="ltr">{store.phoneNumber}</span>
                                    </li>
                                </ul>

                                <Link
                                    to={`/vendorProfile/${store.id}`}
                                    className="inline-flex items-center text-white text-xs font-bold bg-[rgb(184,142,47)] rounded px-3 py-2 hover:bg-[#ffb21d] transition"
                                >
                                    Visit Profile <FaArrowRight className="text-sm ml-1" />
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            <Footer />
        </>
    );
};

export default StoresPage;

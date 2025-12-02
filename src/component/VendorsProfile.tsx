
import axios from 'axios';
import { useState, useEffect } from 'react';
import { IoLogoWhatsapp, IoMdCall } from 'react-icons/io';
import { AiFillTwitterCircle } from 'react-icons/ai';
import { BsInstagram } from 'react-icons/bs';
import { GrLocation } from 'react-icons/gr';
import { IoCartOutline } from 'react-icons/io5';
import { useParams } from 'react-router-dom';
import { useCart } from '../contexts/CartContexts';
import Header from './header';
import Footer from './Footer';
import ReportVendorModal from './ReportVendorModal';
import profile from '../assets/profile-img.png';
import image1 from '../assets/hero-bg.png';
import Loader from '../Utils/Loader';
import { showToastError, showToastSuccess } from '../Utils/alert';
import SubscribeButton from '../Utils/SuscribeButton';

interface Product {
  id: number;
  title: string | null;
  description: string | null;
  price: number | null;
  imageUrls: string[] | null; // Updated to allow null
  contactInfo: string | null;
  category: string | null;
  sellerUsername: string | null;
  postedAt: string | null;
}

interface Vendor {
  id: number;
  firstName: string | null;
  lastName: string | null;
  email: string;
  phoneNumber: string | null;
  businessName: string | null;
  businessAddress: string | null;
  businessDescription: string | null;
  status: string | null;
  profilePictureUrl: string | null;
  isSubscribed: boolean;
  instagramLink: string | null;
  twitterLink: string | null;
  whatsappLink: string | null;
  restricted: boolean;
  createdAt: string | null;
  products: Product[];
}

const VendorProfilePage = () => {
  const [showReportModal, setShowReportModal] = useState(false);
  const { dispatch } = useCart();
  const { id } = useParams<{ id: string }>();
  const [vendorProfile, setVendorProfile] = useState<Vendor | null>(null);
   const [subscribers, setSubscribers] = useState<Vendor[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
 const formatToInternational = (phone?: string | null) => {
  if (!phone) return '';
  return phone.startsWith('0')
    ? `234${phone.slice(1)}`
    : phone; // in case it's already international
};

const whatsappNumber = formatToInternational(vendorProfile?.phoneNumber);

   console.log(whatsappNumber)
   const whatsappURL = `https://wa.me/${whatsappNumber}`;

  useEffect(() => {
    const getVendorsProfile = async () => {
      setLoading(true);
      setError(null);

      try {
        const token = localStorage.getItem('token');
        if (!token) {
          throw new Error('Please log in to view vendor profile.');
        }

        const response = await axios.get(`http://localhost:9090/api/v1/vendors/${id}`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

         const result = await axios.get(`http://localhost:9090/api/v1/subscriptions/vendor/${id}`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        console.log('Vendor Profile:', response.data);
        setVendorProfile(response.data);
        setSubscribers(result.data);
        console.log(result.data)
      } catch (error: any) {
        console.error('Error fetching vendor profile:', error);
        if (error.response?.status === 401) {
          setError('Session expired or invalid. Please log in again.');
          localStorage.removeItem('token');
          setTimeout(() => (window.location.href = '/login'), 2000);
        } else if (error.response?.status === 404) {
          setError('Vendor not found.');
        } else if (error.response?.status === 403) {
          setError('User is not a vendor.');
        } else {
          setError(error.response?.data?.message || 'Failed to fetch vendor profile.');
        }
      } finally {
        setLoading(false);
      }
    };
    getVendorsProfile();
  }, [id]);

  // useEffect(() => {
  //   const GetAllSubscribers = () => {
  //     try {
        
  //     } catch (error) {
        
  //     }
  //   }
  //   GetAllSubscribers()
  // },[id])

  const handleReportSubmit = async (data: { reason: string; message?: string }) => {
    try {
      const userId = id;
      await axios.post(
        'http://localhost:9090/api/v1/reports/vendor',
        {
          userId,
          ...data,
        },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`,
          },
        }
      );
      showToastSuccess('Thank you! Report submitted.')
      // alert('Thank you! Report submitted.');
    } catch (error: any) {
      console.error('Error submitting report:', error);
      showToastError(error.response?.data?.message)
      // alert(error.response?.data?.message || 'Failed to submit report');
    }
    setShowReportModal(false);
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-8 font-sans">
        <Header />
        <Loader />
        <Footer />
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-8 font-sans">
        <Header />
        <p className="text-red-600">{error}</p>
        <Footer />
      </div>
    );
  }

  if (!vendorProfile) {
    return null;
  }

  return (
    <>
      <Header />
      <section
        className="relative flex justify-center items-center w-full h-[300px]"
        style={{
          backgroundImage: `url(${image1})`,
          backgroundSize: 'cover',
          backgroundRepeat: 'no-repeat',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-15 z-0" />
        <h1 className="text-[37px] font-medium z-10 text-white">Vendor Profile</h1>
      </section>
      <div className="max-w-7xl mx-auto px-4 py-8 font-sans">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Profile Card */}
          <div className="w-full lg:w-1/4 bg-[#e6f2f8] p-6 rounded-2xl shadow">
          <div className='flex items-start justify-between'>
             <img
              src={vendorProfile.profilePictureUrl || profile}
              alt="Vendor Logo"
              className="w-20 h-20 object-contain mb-4 rounded-full"
            />
           <SubscribeButton vendorId={vendorProfile?.id} />
          </div>
            
            <p className="text-sm text-gray-500">Since {vendorProfile.createdAt?.substring(0, 4) || '2025'}</p>
            <h2 className="text-[20px] font-bold text-gray-800">{vendorProfile.businessName || `${vendorProfile.firstName || ''} ${vendorProfile.lastName || ''}`}</h2>
            <div className="flex items-center gap-2 text-sm my-1">
               <span className="text-gray-700 text-[14px] font-semibold">@{vendorProfile.businessName}</span>
               <span className="text-gray-600 text-[14px] font-medium">{subscribers.length} subscribers</span>
            </div>
            <p className="text-sm text-gray-600">{vendorProfile.businessDescription || 'No description available.'}</p>
            <div className="mt-4">
              <h4 className="text-md font-semibold text-gray-700 mb-2">Follow Us</h4>
              <div className="flex gap-3 text-xl text-[rgb(184,142,47)]">
                {whatsappURL && (
                  <a href={whatsappURL} target="_blank" rel="noopener noreferrer">
                    <IoLogoWhatsapp />
                  </a>
                )}
                {vendorProfile.instagramLink && (
                  <a href={vendorProfile.instagramLink} target="_blank" rel="noopener noreferrer">
                    <BsInstagram />
                  </a>
                )}
                {vendorProfile.twitterLink && (
                  <a href={vendorProfile.twitterLink} target="_blank" rel="noopener noreferrer">
                    <AiFillTwitterCircle />
                  </a>
                )}
              </div>
            </div>

            <div className="mt-4 text-sm text-gray-700">
              <div className="flex items-start gap-1">
                <GrLocation className="w-[30px]" />
                <div>
                  <strong>Address:</strong> {vendorProfile.businessAddress || 'No address provided'}
                </div>
              </div>
              <div className="mt-2 flex items-center gap-1">
                <IoMdCall />
                <strong>Call Us:</strong> {vendorProfile.phoneNumber || 'No phone number provided'}
              </div>
            </div>
          </div>

          {/* Product Section */}
          <div className="w-full lg:w-3/4">
            <div className="flex justify-between items-center mb-4">
              <p className="text-lg">
                We found <span className="text-[rgb(184,142,47)] font-bold">{vendorProfile.products.length}</span> items for you!
              </p>
              <button
                onClick={() => setShowReportModal(true)}
                className="bg-[rgb(184,142,47)] text-white px-4 py-1 rounded hover:bg-[rgb(164,122,27)] transition text-sm"
              >
                Report
              </button>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
              {vendorProfile.products.map((product) => (
                <div key={product.id} className="bg-white rounded-xl p-4 shadow text-center relative">
                  <img
                    src={product.imageUrls?.[0] || profile}
                    alt={product.title || 'Product'}
                    className="w-full h-40 object-contain mb-3"
                  />

                  <p className="text-xs text-gray-500">{product.category || 'No category'}</p>
                  <p className="text-sm font-medium text-gray-800 truncate">{product.title || 'Untitled Product'}</p>
                  <div className="flex justify-center gap-1 text-yellow-400 text-sm mb-1">
                    {'★'.repeat(4)}{'☆'.repeat(1)}
                  </div>
                  <p className="text-xs text-gray-500">
                    Sold by{' '}
                    <span className="text-[rgb(184,142,47)] font-medium">
                      {vendorProfile.businessName || 'Vendor'}
                    </span>
                  </p>
                  <div className="my-2">
                    <span className="text-[rgb(184,142,47)] font-bold text-lg">
                      {product.price ? `₦${product.price.toFixed(2)}` : 'Price not available'}
                    </span>
                  </div>
                  <button
                    onClick={() =>
                      dispatch({
                        type: 'ADD_TO_CART',
                        payload: {
                          id: product.id,
                          title: product.title || 'Untitled Product',
                          price: product.price || 0,
                          imageUrl: product.imageUrls && product.imageUrls.length > 0 ? product.imageUrls[0] : profile,
                          quantity: 1,
                        },
                      })
                    }
                    disabled={!product.price}
                    className="flex items-center gap-2 ml-20 mt-1 bg-[rgb(184,142,47)] hover:bg-[rgb(164,122,27)] text-white text-sm px-4 py-1 rounded disabled:opacity-50 transition"
                  >
                    <IoCartOutline /> Add
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <ReportVendorModal
        isOpen={showReportModal}
        onClose={() => setShowReportModal(false)}
        onSubmit={handleReportSubmit}
      />
      <Footer />
    </>
  );
};

export default VendorProfilePage;

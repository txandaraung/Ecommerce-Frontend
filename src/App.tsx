import { Route, BrowserRouter as Router, Routes } from 'react-router-dom'
import './App.css'
import Login from './component/login'
import HomePage from './component/HomePage'
import Signup from './component/signUp'
import UserDashboard from './component/Userdashboard'
import ForgetPassword from './component/forgetPassword'
import SendOtpPage from './component/SendOtpPage'
import VendorProfilePage from './component/VendorsProfile'
import VendorSignup from './component/vendorSignup'
import Cart from './component/cart'
import { CartProvider } from './contexts/CartContexts'
import Shop from './component/Shop'

// Vendor Dashboard Pages
import VendorDashboard from './component/vendorDashboard/vendorDashboard'
import VendorOverview from './component/vendorDashboard/StatisticsPage'
import ProductListingPage from './component/vendorDashboard/ProductListingPage'
import EditProductPage from './component/vendorDashboard/EditProductPage'
import CreateProductPage from './component/vendorDashboard/CreateProductsPage'
import VendorFeedbackPage from './component/vendorDashboard/VendorFeedbackPage'
import EditVendorProfilePage from './component/vendorDashboard/EditProfileVendorPage'
import AdminDashboardLayout from './component/AdminDashboard/AdminDashboardLayout'
import AdminStatsPage from './component/AdminDashboard/AdminStatsPage'
import AdminUsersPage from './component/AdminDashboard/AdminUsersPage'
import AdminVendorsPage from './component/AdminDashboard/AdminVendorsPage'
import AdminProductsPage from './component/AdminDashboard/AdminProductPage'
import AdminReportsPage from './component/AdminDashboard/AdminReportsPage'
import RestrictedAccountsPage from './component/AdminDashboard/RestrictedAccountsPage'
import AdminReviewsPage from './component/AdminDashboard/AdminReviewsPage'
import ProductReviews from './component/ProductReviews'
import StoresPage from './component/Vendors'
import Contact from './component/Contact'
import Profile from './component/Profile'
import Loader from './Utils/Loader'
import ProductModal from './component/productModal'
import ShopCard from './component/shopCard'

function App() {
  return (
    <CartProvider>
      <Router>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signUp" element={<Signup />} />
          <Route path="/vendorSignup" element={<VendorSignup />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/shop/:productId?" element={<ShopCard/>} />
          <Route path="/vendor" element={<StoresPage/>} />
          <Route path="/reviews/:id" element={<ProductReviews/>} />
          <Route path="/contact" element={<Contact/>} />
          <Route path="/userDashboard" element={<UserDashboard />} />
          <Route path="/profile" element={<Profile/>} />
          <Route path="/vendorProfile/:id" element={<VendorProfilePage />} />
          <Route path="/forgetPassword" element={<ForgetPassword />} />
          <Route path="/sendOtp" element={<SendOtpPage />} />

          {/* ✅ Vendor Dashboard Nested Routes */}
          <Route path="/vendor/dashboard" element={<VendorDashboard/>}>
            <Route index element={<VendorOverview />} />
            <Route path="products" element={<ProductListingPage/>} />
            <Route path="edit-product/:id" element={<EditProductPage/>} />
            <Route path="create" element={<CreateProductPage/>} />
            <Route path="product-comments/:id" element={<VendorFeedbackPage/>} />
             <Route path="feedback" element={<VendorFeedbackPage/>} />
            <Route path="profile" element={<EditVendorProfilePage/>} />
          </Route>

            <Route path="/admin/dashboard" element={<AdminDashboardLayout/>}>
            <Route index element={<AdminStatsPage/>} />
            <Route path="users" element={<AdminUsersPage/>} />
            <Route path="vendors" element={<AdminVendorsPage/>} />
            <Route path="products" element={<AdminProductsPage/>} />
            <Route path="reports" element={<AdminReportsPage/>} />
            <Route path="reviews" element={<AdminReviewsPage/>} />
            <Route path="restricted" element={<RestrictedAccountsPage/>} />
          </Route>
        </Routes>
      </Router>
    </CartProvider>
  )
}

export default App;

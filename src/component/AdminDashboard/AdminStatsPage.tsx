import { FaUsers, FaBoxOpen, FaStore, FaStar, FaFlag, FaBan } from "react-icons/fa";
import AdminAnalytics from "./AnalyticsPage";
import { useEffect, useState } from "react";
import axios from "axios";

interface Overview {
  totalUsers: number;
  totalVendors: number;
  totalProducts: number;
  totalReports: number;
  totalReviews: number;
  totalRestrictedAccounts: number;
}

const AdminStatsPage = () => {
  const [overview, setOverview] = useState<Overview | null>(null)

  useEffect(() => {
    const fetchAll = async () => {
      try {
        const token = localStorage.getItem("token")
      const result = await axios.get("http://localhost:9090/api/v1/admin/overview",{
        headers: {
          Authorization: `Bearer ${token}`
        }
      })
      setOverview(result.data)
      console.log(result.data)
      } catch (error:any) {
        console.log(error)
      // alert(error)
      }
    }
    fetchAll()
  }, [])

  return (
    <>
      <div className="p-6">
        <h2 className="text-2xl font-semibold mb-6">Admin Dashboard Overview</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
          <div className="bg-white shadow rounded-lg p-5 flex items-center gap-4">
            <FaUsers className="text-blue-500 text-3xl" />
            <div>
              <h3 className="text-sm text-gray-500">Total Users</h3>
              <p className="text-xl font-bold">{overview?.totalUsers}</p>
            </div>
          </div>

          <div className="bg-white shadow rounded-lg p-5 flex items-center gap-4">
            <FaStore className="text-green-500 text-3xl" />
            <div>
              <h3 className="text-sm text-gray-500">Total Vendors</h3>
              <p className="text-xl font-bold">{overview?.totalVendors}</p>
            </div>
          </div>

          <div className="bg-white shadow rounded-lg p-5 flex items-center gap-4">
            <FaBoxOpen className="text-yellow-500 text-3xl" />
            <div>
              <h3 className="text-sm text-gray-500">Total Products</h3>
              <p className="text-xl font-bold">{overview?.totalProducts}</p>
            </div>
          </div>

          <div className="bg-white shadow rounded-lg p-5 flex items-center gap-4">
            <FaStar className="text-purple-500 text-3xl" />
            <div>
              <h3 className="text-sm text-gray-500">Total Reviews</h3>
              <p className="text-xl font-bold">{overview?.totalReviews}</p>
            </div>
          </div>

          <div className="bg-white shadow rounded-lg p-5 flex items-center gap-4">
            <FaFlag className="text-red-500 text-3xl" />
            <div>
              <h3 className="text-sm text-gray-500">Total Reports</h3>
              <p className="text-xl font-bold">{overview?.totalReports}</p>
            </div>
          </div>

          <div className="bg-white shadow rounded-lg p-5 flex items-center gap-4">
            <FaBan className="text-gray-600 text-3xl" />
            <div>
              <h3 className="text-sm text-gray-500">Restricted Accounts</h3>
              <p className="text-xl font-bold">{overview?.totalRestrictedAccounts}</p>
            </div>
          </div>
        </div>
      </div>
      <AdminAnalytics />
    </>
  );
};

export default AdminStatsPage;

import axios from "axios";
import { useEffect, useState } from "react";
import { FaSearch, FaBan, FaCheckCircle } from "react-icons/fa";
import { showToastError, showToastSuccess } from "../../Utils/alert";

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
  profileImageUrl: string | null;
  instagramLink: string | null;
  twitterLink: string | null;
  whatsappLink: string | null;
  restricted: boolean;
  createdAt: string | null;
  products: [];
}

const AdminVendorsPage = () => {
  const [vendors, setVendors] = useState<Vendor[]>([]);

  useEffect(() => {
    const fetchAll = async () => {
      try {
        const token = localStorage.getItem("token");
        const result = await axios.get("http://localhost:9090/api/v1/admin/vendors", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        setVendors(result.data);
      } catch (error: any) {
        alert(error.message || "Failed to fetch vendors.");
      }
    };
    fetchAll();
  }, []);

  const toggleRestriction = async (id: number, restrict: boolean) => {
    try {
      const token = localStorage.getItem("token");
      await axios.put(
        `http://localhost:9090/api/v1/admin/${restrict ? "restrict" : "unrestrict"}/${id}`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      showToastSuccess("Vendor Restricted Successfully")
      // Update the vendor status locally
      setVendors((prev) =>
        prev.map((v) =>
          v.id === id
            ? {
                ...v,
                status: restrict ? "restricted" : "active",
                restricted: restrict,
              }
            : v
        )
      );
    } catch (error:any) {
      showToastError(error)
      console.error("Error toggling restriction:", error);
    }
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-semibold">All Vendors</h2>
        <div className="flex items-center border border-gray-300 rounded-md px-3 py-1 bg-white">
          <FaSearch className="text-gray-400" />
          <input
            type="text"
            placeholder="Search vendors..."
            className="outline-none ml-2 text-sm"
          />
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full table-auto bg-white shadow rounded-lg overflow-hidden">
          <thead className="bg-gray-100 text-left text-sm text-gray-600">
            <tr>
              <th className="p-4">Vendor Name</th>
              <th className="p-4">Email</th>
              <th className="p-4">Date Registered</th>
              <th className="p-4">Products Posted</th>
              <th className="p-4">Status</th>
              <th className="p-4 text-center">Action</th>
            </tr>
          </thead>
          <tbody>
            {vendors.map((vendor) => (
              <tr key={vendor.id} className="border-t text-sm hover:bg-gray-50">
                <td className="p-4">
                  {vendor.firstName} {vendor.lastName}
                </td>
                <td className="p-4">{vendor.email}</td>
                <td className="p-4">
                  {vendor.createdAt ? new Date(vendor.createdAt).toLocaleDateString() : "N/A"}
                </td>
                <td className="p-4">{vendor.products.length}</td>
                <td className="p-4 capitalize">
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-medium ${
                      vendor.status === "restricted"
                        ? "bg-red-100 text-red-600"
                        : "bg-green-100 text-green-600"
                    }`}
                  >
                    {vendor.status}
                  </span>
                </td>
                <td className="p-4 text-center">
                  {vendor.status === "restricted" ? (
                    <button
                      onClick={() => toggleRestriction(vendor.id, false)}
                      className="bg-green-500 hover:bg-green-600 text-white text-xs px-3 py-1 rounded inline-flex items-center"
                    >
                      <FaCheckCircle className="mr-1" />
                      Unrestrict
                    </button>
                  ) : (
                    <button
                      onClick={() => toggleRestriction(vendor.id, true)}
                      className="bg-red-500 hover:bg-red-600 text-white text-xs px-3 py-1 rounded inline-flex items-center"
                    >
                      <FaBan className="mr-1" />
                      Restrict
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminVendorsPage;

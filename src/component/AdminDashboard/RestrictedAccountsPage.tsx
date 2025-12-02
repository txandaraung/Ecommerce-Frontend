import axios from "axios";
import { useEffect, useState } from "react";
import { FaUnlock } from "react-icons/fa";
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

const RestrictedAccountsPage = () => {
  const [restrictedAccounts, setRestrictedAccounts] = useState<Vendor[]>([]);

  useEffect(() => {
    const fetchAll = async () => {
      try {
        const token = localStorage.getItem("token");
        const result = await axios.get("http://localhost:9090/api/v1/admin/restricted-vendors", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        setRestrictedAccounts(result.data);
      } catch (error: any) {
        alert("Failed to fetch restricted accounts");
        console.error(error);
      }
    };
    fetchAll();
  }, []);

  const unRestrict = async (id: number) => {
    try {
      const token = localStorage.getItem("token");
      await axios.put(
        `http://localhost:9090/api/v1/admin/unRestrict/${id}`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      setRestrictedAccounts((prev) => prev.filter((vendor) => vendor.id !== id));
      showToastSuccess("Vendor Unrestricted Successfully")
    } catch (error:any) {
      console.error("Error unrestricting account:", error);
      showToastError("Error unrestricting account:")
    }
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-semibold mb-6">Restricted Accounts</h2>

      <div className="overflow-x-auto">
        <table className="w-full table-auto bg-white shadow rounded-lg">
          <thead className="bg-gray-100 text-sm text-gray-600">
            <tr>
              <th className="p-4 text-left">Username</th>
              <th className="p-4 text-left">Account Type</th>
              <th className="p-4 text-left">Status</th>
              <th className="p-4 text-left">Date Restricted</th>
              <th className="p-4 text-center">Action</th>
            </tr>
          </thead>
          <tbody>
            {restrictedAccounts.map((acc) => (
              <tr key={acc.id} className="border-t text-sm hover:bg-gray-50">
                <td className="p-4 font-medium">{acc.businessName || "N/A"}</td>
                <td className="p-4">Vendor</td>
                <td className="p-4 capitalize">{acc.status || "restricted"}</td>
                <td className="p-4">
                  {acc.createdAt ? new Date(acc.createdAt).toLocaleDateString() : "N/A"}
                </td>
                <td className="p-4 text-center">
                  <button
                    onClick={() => unRestrict(acc.id)}
                    className="bg-green-500 text-white text-xs px-3 py-1 rounded hover:bg-green-600 inline-flex items-center"
                  >
                    <FaUnlock className="mr-1" />
                    Unrestrict
                  </button>
                </td>
              </tr>
            ))}
            {restrictedAccounts.length === 0 && (
              <tr>
                <td colSpan={5} className="text-center text-sm p-6 text-gray-400">
                  No restricted accounts found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default RestrictedAccountsPage;

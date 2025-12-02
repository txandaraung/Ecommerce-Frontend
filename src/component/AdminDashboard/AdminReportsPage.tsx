import axios from "axios";
import { useEffect, useState } from "react";
import { FaBan, FaCheck } from "react-icons/fa";

// const mockReports = [
//   {
//     id: 1,
//     reportedUser: "vendor_techhub",
//     type: "Vendor",
//     reason: "Selling fake products",
//     reportedBy: "john_doe",
//     date: "2025-06-12",
//     status: "pending",
//   },
//   {
//     id: 2,
//     reportedUser: "user_grace22",
//     type: "User",
//     reason: "Abusive messages to vendor",
//     reportedBy: "vendor_sneakpeek",
//     date: "2025-06-13",
//     status: "pending",
//   },
//   {
//     id: 3,
//     reportedUser: "vendor_classyfits",
//     type: "Vendor",
//     reason: "Delayed delivery",
//     reportedBy: "chioma_okoro",
//     date: "2025-06-13",
//     status: "restricted",
//   },
// ];

interface Reports {
  id: number;
  reason: string;
  message: string;
  reportedByEmail: string;
  vendorName: string;
  status: string;
  createdAt: string;
}

const AdminReportsPage = () => {

   const [reports,setReports] = useState<Reports[]>([])

   useEffect(() => {
      const fetchAll = async () => {
        try {
          const token = localStorage.getItem("token")
        const result = await axios.get("http://localhost:9090/api/v1/admin/reports", {
          headers: {
            Authorization: `Bearer ${token}`
          }
        })
        setReports(result.data)
        console.log(result.data)
        } catch (error:any) {
        alert(error)
        }
      }
      fetchAll()
    }, [])

  return (
    <div className="p-6">
      <h2 className="text-2xl font-semibold mb-6">Reports</h2>

      <div className="overflow-x-auto">
        <table className="w-full table-auto bg-white shadow rounded-lg">
          <thead className="bg-gray-100 text-sm text-gray-600">
            <tr>
              <th className="p-4 text-left">User/Vendor</th>
              <th className="p-4 text-left">Type</th>
              <th className="p-4 text-left">Reason</th>
              <th className="p-4 text-left">Reported By</th>
              <th className="p-4 text-left">Date</th>
              <th className="p-4 text-left">Status</th>
              <th className="p-4 text-center">Action</th>
            </tr>
          </thead>
          <tbody>
            {reports.map((report) => (
              <tr key={report.id} className="border-t text-sm hover:bg-gray-50">
                <td className="p-4 font-medium">{report.vendorName}</td>
                <td className="p-4">{report.reason}</td>
                <td className="p-4">{report.message}</td>
                <td className="p-4">{report.reportedByEmail}</td>
                <td className="p-4">
                  {new Date(report.createdAt).toLocaleDateString()}
                </td>
                <td className="p-4 capitalize">
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-medium ${
                      report.status === "restricted"
                        ? "bg-red-100 text-red-600"
                        : report.status === "ignored"
                        ? "bg-gray-200 text-gray-600"
                        : "bg-yellow-100 text-yellow-600"
                    }`}
                  >
                    {report.status}
                  </span>
                </td>
                <td className="p-4 text-center space-x-2">
                  {report.status === "ACTIVE" && (
                    <>
                      <button className="bg-red-500 text-white text-xs px-3 py-1 rounded hover:bg-red-600 inline-flex items-center">
                        <FaBan className="mr-1" />
                        Restrict
                      </button>
                      <button className="bg-green-500 text-white text-xs px-3 py-1 rounded hover:bg-green-600 inline-flex items-center">
                        <FaCheck className="mr-1" />
                        Ignore
                      </button>
                    </>
                  )}
                  {report.status === "restricted" && (
                    <span className="text-xs text-red-600 font-medium">
                      Restricted
                    </span>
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

export default AdminReportsPage;

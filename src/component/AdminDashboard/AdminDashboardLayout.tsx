// src/layouts/AdminDashboardLayout.tsx
import { useState } from "react";
import { Outlet, Link, useLocation } from "react-router-dom";
import { FiUsers, FiBox, FiMessageCircle, FiAlertCircle, FiUserCheck, FiMenu } from "react-icons/fi";

const AdminSidebar = ({ isOpen, toggleSidebar }: { isOpen: boolean; toggleSidebar: () => void }) => {
  const location = useLocation();

  const navLinks = [
    { label: "Dashboard", to: "/admin/dashboard", icon: <FiUserCheck /> },
    { label: "Users", to: "/admin/dashboard/users", icon: <FiUsers /> },
    { label: "Vendors", to: "/admin/dashboard/vendors", icon: <FiUserCheck /> },
    { label: "Products", to: "/admin/dashboard/products", icon: <FiBox /> },
    { label: "Reviews", to: "/admin/dashboard/reviews", icon: <FiMessageCircle /> },
    { label: "Reports", to: "/admin/dashboard/reports", icon: <FiAlertCircle /> },
    { label: "Restricted", to: "/admin/dashboard/restricted", icon: <FiUserCheck /> },
  ];

  return (
    <aside className={`bg-black text-white h-screen p-4 fixed top-0 left-0 transition-all duration-300 z-50 ${isOpen ? 'w-64' : 'w-16'}`}>
      <div className="mb-8 flex justify-between items-center">
        <h1 className={`text-xl font-bold ${!isOpen && 'hidden'}`}>Admin</h1>
        <button className="text-white" onClick={toggleSidebar}><FiMenu /></button>
      </div>
      <nav className="flex flex-col gap-4">
        {navLinks.map(({ label, to, icon }) => (
          <Link
            key={to}
            to={to}
            className={`flex items-center gap-2 px-2 py-2 rounded hover:bg-white hover:text-black transition ${location.pathname === to ? 'bg-white text-black' : ''}`}
          >
            <span>{icon}</span>
            {isOpen && <span>{label}</span>}
          </Link>
        ))}
      </nav>
    </aside>
  );
};

export default function AdminDashboardLayout() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  return (
    <div className="flex">
      <AdminSidebar isOpen={isSidebarOpen} toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)} />
      <div className={`flex-1 transition-all duration-300 ${isSidebarOpen ? 'ml-64' : 'ml-16'} bg-gray-50 min-h-screen p-6`}>
        <Outlet />
      </div>
    </div>
  );
}

import { Link, useLocation } from "react-router-dom";
import { FiHome, FiBox, FiPlusCircle, FiMessageSquare, FiUser } from "react-icons/fi";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa6";
import { CiLogout } from "react-icons/ci";

const navItems = [
  { name: "Dashboard", icon: <FiHome />, path: "/vendor/dashboard" },
  { name: "My Products", icon: <FiBox />, path: "/vendor/dashboard/products" },
  { name: "Create Product", icon: <FiPlusCircle />, path: "/vendor/dashboard/create" },
  { name: "Feedback", icon: <FiMessageSquare />, path: "/vendor/dashboard/feedback" },
  { name: "Profile", icon: <FiUser />, path: "/vendor/dashboard/profile" },
  { name: "Logout", icon: <CiLogout/>, path: "/login" },
];

export default function Sidebar({ isOpen, setIsOpen }: { isOpen: boolean; setIsOpen: (open: boolean) => void }) {
  const location = useLocation();
//   const [isOpen, setIsOpen] = useState(true);

  return (
    <aside className={`fixed bg-white shadow-md h-screen p-4 transition-all duration-300 ${isOpen ? "w-[260px]" : "w-20"} z-30`}>
      <div className="flex items-center justify-between mb-8">
        <h2 className={`text-xl font-bold transition-opacity ${isOpen ? "opacity-100" : "opacity-0"}`}>
          Vendor
        </h2>
          <div
        className={`p-2 absolute ${isOpen ? "left-52" : "left-5"} transition-all duration-300  top-3 bg-gray-200 rounded-full shadow cursor-pointer z-10`}
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? <FaChevronLeft /> : <FaChevronRight/>}
      </div>
      </div>

      <nav className="space-y-2">
        {navItems.map((item) => (
          <Link
            key={item.name}
            to={item.path}
            className={`flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
              location.pathname === item.path
                ? "bg-black text-white"
                : "text-gray-700 hover:bg-gray-100"
            }`}
          >
            <span className="text-lg">{item.icon}</span>
            {isOpen && <span>{item.name}</span>}
          </Link>
        ))}
      </nav>
    </aside>
  );
}

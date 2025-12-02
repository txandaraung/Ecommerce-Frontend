// pages/vendor-dashboard/index.tsx

import { Outlet } from "react-router-dom";
import Sidebar from "./sidebar";
import { useState } from "react";


export default function VendorDashboard() {
    const [isOpen, setIsOpen] = useState(true);
    return (
        <div className={`min-h-screen flex bg-gray-100`}>
            <Sidebar isOpen={isOpen} setIsOpen={setIsOpen} />
            <div className="flex">
                {/* <div className="px-6 pt-2 w-[100%] flex justify-end">
                    <VendorHeader />
                </div> */}
                <main className={`flex px-6 py-3 overflow-y-auto ml-64  transition-all duration-300`}>
                    <Outlet />
                </main>
            </div>
        </div>
    );
}

import React from "react";
import { useNavigate } from "react-router-dom";

interface Props {
  onClose: () => void;
  onSelect: (role: "user" | "vendor") => void;
}

const RegisterOptionModal: React.FC<Props> = ({ onClose }) => {
    const navigate = useNavigate();
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center">
      <div className="bg-white rounded-xl shadow-lg p-8 w-[90%] max-w-3xl relative animate-fade-in">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-4 text-gray-600 hover:text-red-500 text-xl"
        >
          &times;
        </button>

        {/* Title */}
        <h2 className="text-2xl font-semibold text-center text-gray-800 mb-6">
          Choose Registration Type
        </h2>

        {/* Split options */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div
            onClick={() => navigate("signUp")}
            className="cursor-pointer bg-gray-50 border border-gray-200 rounded-lg p-6 hover:shadow-lg transition"
          >
            <h3 className="text-xl font-semibold text-gray-800 mb-2">
              Register as a User
            </h3>
            <p className="text-gray-600">
              Access products, view Vendors, and view Vendors Profile.
            </p>
          </div>
           
          <div
            onClick={() => navigate("vendorSignUp")}
            className="cursor-pointer bg-gray-50 border border-gray-200 rounded-lg p-6 hover:shadow-lg transition"
          >
            <h3 className="text-xl font-semibold text-gray-800 mb-2">
              Register as a Vendor
            </h3>
            <p className="text-gray-600">
              Sell your items, manage listings, and view your dashboard.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegisterOptionModal;

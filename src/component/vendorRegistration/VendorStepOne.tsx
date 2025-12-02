// components/VendorStepOne.tsx
import React from "react";

interface StepOneProps {
  formData: {
    firstName: string;
    lastName: string;
    email: string;
    phoneNumber: string;
    password: string;
    confirmPassword: string;
  };
  setFormData: (data: any) => void;
  nextStep: () => void;
}

const VendorStepOne: React.FC<StepOneProps> = ({ formData, setFormData, nextStep }) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, files } = e.target;
    if (files) {
      setFormData((prev: any) => ({ ...prev, [name]: files[0] }));
    } else {
      setFormData((prev: any) => ({ ...prev, [name]: value }));
    }
  };

   const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    nextStep();
  };

  return (
    <form onSubmit={handleSubmit}>
    <div className="max-w-xl mx-auto bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-4">Basic Information</h2>

      {/* <div className="w-full bg-gray-200 rounded-full h-2.5 mb-6">
        <div className="bg-blue-600 h-2.5 rounded-full w-1/3"></div>
      </div> */}

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium">First Name</label>
          <input
            type="text"
            name="firstName"
            value={formData.firstName}
            onChange={handleChange}
            className="w-full border px-3 py-2 rounded-md"
            placeholder="e.g. Daniel Igwe"
          />
        </div>

        <div>
          <label className="block text-sm font-medium">Last Name</label>
          <input
            type="text"
            name="lastName"
            value={formData.lastName}
            onChange={handleChange}
            className="w-full border px-3 py-2 rounded-md"
            placeholder="e.g. Daniel Igwe"
          />
        </div>

        <div>
          <label className="block text-sm font-medium">Email Address</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className="w-full border px-3 py-2 rounded-md"
            placeholder="e.g. daniel@example.com"
          />
        </div>

        <div>
          <label className="block text-sm font-medium">Phone Number</label>
          <input
            type="tel"
            name="phoneNumber"
            value={formData.phoneNumber}
            onChange={handleChange}
            className="w-full border px-3 py-2 rounded-md"
            placeholder="e.g. 08123456789"
          />
        </div>

        <div>
          <label className="block text-sm font-medium">Password</label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            className="w-full border px-3 py-2 rounded-md"
          />
        </div>

        <div>
          <label className="block text-sm font-medium">Confirm Password</label>
          <input
            type="password"
            name="confirmPassword"
            value={formData.confirmPassword}
            onChange={handleChange}
            className="w-full border px-3 py-2 rounded-md"
          />
        </div>

        {/* <div>
          <label className="block text-sm font-medium">Profile Picture (optional)</label>
          <input
            type="file"
            name="profileImage"
            onChange={handleChange}
            className="w-full"
          />
          {formData.profileImage && (
            <img
              src={URL.createObjectURL(formData.profileImage)}
              alt="preview"
              className="mt-2 h-24 w-24 object-cover rounded-full"
            />
          )}
        </div> */}

        <button
          type="submit"
          className="w-full mt-4 bg-[rgb(184,142,47)] text-white py-2 rounded-md hover:bg-[rgb(184,142,47)]"
        >
          Next
        </button>
      </div>
    </div>
      </form>
  );
};

export default VendorStepOne;

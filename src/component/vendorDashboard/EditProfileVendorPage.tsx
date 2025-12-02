import axios from 'axios';
import { useState, useEffect } from 'react';
import { FiUser, FiMail, FiPhone, FiMapPin, FiImage, FiSave } from 'react-icons/fi';
// import { showToastError, showToastSuccess } from '@/utils/alerts'; 
// import Header from '../header';
import { showToastError, showToastSuccess } from '../../Utils/alert';

interface VendorProfile {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  state: string;
  city: string;
  profilePictureUrl?: string;
}

export default function EditVendorProfilePage() {
  const [formData, setFormData] = useState<VendorProfile>({
    id: 0,
    firstName: '',
    lastName: '',
    email: '',
    phoneNumber: '',
    state: '',
    city: '',
    profilePictureUrl: '',
  });

  const [profileImage, setProfileImage] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);

  useEffect(() => {
    const fetchVendorProfile = async () => {
      try {
        const token = localStorage.getItem('token');
        if (!token) throw new Error('Please log in to view your profile.');

        const response = await axios.get('http://localhost:9090/api/v1/vendors/profile', {
          headers: { Authorization: `Bearer ${token}` },
        });

        const profile = response.data;
        setFormData(profile);
        setPreviewUrl(profile.profilePictureUrl || null);
      } catch (error: any) {
        const message =
          error.response?.data?.message || error.message || 'Failed to load profile.';
        showToastError(message);
        if ([401, 403].includes(error.response?.status)) {
          localStorage.removeItem('token');
          setTimeout(() => (window.location.href = '/login'), 2000);
        }
      }
    };

    fetchVendorProfile();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, files } = e.target as HTMLInputElement;

    if (name === 'profileImage' && files) {
      const file = files[0];
      if (!file.type.startsWith('image/')) {
        showToastError('Please upload a valid image file.');
        return;
      }
      setProfileImage(file);
      setPreviewUrl(URL.createObjectURL(file));
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const token = localStorage.getItem('token');
      if (!token) throw new Error('Please log in to update your profile.');

      // Validate email
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
        throw new Error('Invalid email format.');
      }

      // 1. Update profile text fields
      await axios.patch(
        `http://localhost:9090/api/v1/users/profile`,
        {
          firstName: formData.firstName,
          lastName: formData.lastName,
          email: formData.email,
          phoneNumber: formData.phoneNumber,
          state: formData.state,
          city: formData.city,
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      // 2. Upload profile image (if selected)
      if (profileImage) {
        const imgForm = new FormData();
        imgForm.append('file', profileImage);

        const imageResponse = await axios.patch(
          `http://localhost:9090/api/v1/users/profile-picture`,
          imgForm,
          {
            headers: {
              Authorization: `Bearer ${token}`,
              'Content-Type': 'multipart/form-data',
            },
          }
        );

        const imageUrl = imageResponse.data.profilePictureUrl;
        setFormData((prev) => ({ ...prev, profilePictureUrl: imageUrl }));
        setPreviewUrl(imageUrl);
      }

      showToastSuccess('Profile updated successfully!');
    } catch (error: any) {
      const message =
        error.response?.data?.message || error.message || 'Failed to update profile.';
      showToastError(message);

      if (error.response?.status === 401) {
        localStorage.removeItem('token');
        setTimeout(() => (window.location.href = '/login'), 2000);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full bg-gray-100 flex justify-center items-center px-4 py-10">
      <div className="w-[900px] bg-white p-8 rounded-lg shadow-lg">
        <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">Edit Vendor Profile</h2>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Profile Image Section */}
          <div className="flex flex-col items-center gap-4 mb-6">
            {previewUrl ? (
              <img
                src={previewUrl}
                alt="Profile"
                className="w-20 h-20 rounded-full object-cover border-4 border-[rgb(184,142,47)]"
              />
            ) : (
              <div className="w-20 h-20 bg-gray-200 rounded-full flex items-center justify-center text-gray-500 text-2xl">
                <FiUser />
              </div>
            )}

            <label className="flex items-center gap-2 bg-[rgb(184,142,47)] text-white px-4 py-2 rounded-md cursor-pointer hover:bg-[rgb(164,122,27)] transition">
              <FiImage /> Upload New Image
              <input
                type="file"
                name="profileImage"
                accept="image/*"
                className="hidden"
                onChange={handleChange}
              />
            </label>
          </div>

          {/* Form Fields */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="text-sm font-medium text-gray-600 mb-1 flex items-center gap-2">
                <FiUser /> First Name
              </label>
              <input
                type="text"
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                className="w-full border border-gray-300 px-3 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-[rgb(184,142,47)]"
                required
              />
            </div>
            <div>
              <label className="text-sm font-medium text-gray-600 mb-1 flex items-center gap-2">
                <FiUser /> Last Name
              </label>
              <input
                type="text"
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                className="w-full border border-gray-300 px-3 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-[rgb(184,142,47)]"
                required
              />
            </div>
            <div className="md:col-span-2">
              <label className="text-sm font-medium text-gray-600 mb-1 flex items-center gap-2">
                <FiMail /> Email
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full border border-gray-300 px-3 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-[rgb(184,142,47)]"
                required
              />
            </div>
            <div>
              <label className="text-sm font-medium text-gray-600 mb-1 flex items-center gap-2">
                <FiPhone /> Phone
              </label>
              <input
                type="tel"
                name="phoneNumber"
                value={formData.phoneNumber}
                onChange={handleChange}
                className="w-full border border-gray-300 px-3 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-[rgb(184,142,47)]"
                required
              />
            </div>
            <div>
              <label className="text-sm font-medium text-gray-600 mb-1 flex items-center gap-2">
                <FiMapPin /> State
              </label>
              <select
                name="state"
                value={formData.state}
                onChange={handleChange}
                className="w-full border border-gray-300 px-3 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-[rgb(184,142,47)]"
                required
              >
                <option value="">Select state</option>
                <option value="Lagos">Lagos</option>
                <option value="Abuja">Abuja</option>
                <option value="Oyo">Oyo</option>
                <option value="Rivers">Rivers</option>
              </select>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-600 mb-1 flex items-center gap-2">
                <FiMapPin /> City
              </label>
              <input
                type="text"
                name="city"
                value={formData.city}
                onChange={handleChange}
                className="w-full border border-gray-300 px-3 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-[rgb(184,142,47)]"
                required
              />
            </div>
          </div>

          <div className="flex justify-end mt-6">
            <button
              type="submit"
              disabled={loading}
              className={`flex items-center gap-2 px-6 py-3 rounded-md transition ${
                loading ? 'bg-gray-400 cursor-not-allowed' : 'bg-[rgb(184,142,47)] text-white hover:bg-[rgb(164,122,27)]'
              }`}
            >
              <FiSave /> {loading ? 'Saving...' : 'Save Changes'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

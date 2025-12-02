
import { useEffect, useState } from 'react';
import axios from 'axios';
import Header from './header';
import { FaUser, FaEnvelope, FaImage, FaSave } from 'react-icons/fa';
import { showToastError, showToastSuccess } from '../Utils/alert';

interface User {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  profilePictureUrl?: string;
}

const Profile = () => {
  const [user, setUser] = useState<User | null>(null);
  const [profileImage, setProfileImage] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);

  useEffect(() => {
    const fetchUserProfile = async () => {
      try {
        const token = localStorage.getItem('token');
        if (!token) {
          throw new Error('Please log in to view your profile.');
        }

        const response = await axios.get('http://localhost:9090/api/v1/users/me', {
          headers: { Authorization: `Bearer ${token}` },
        });

        setUser(response.data);
        localStorage.setItem('user', JSON.stringify(response.data));
      } catch (error: any) {
        console.error('Error fetching profile:', error);
        setError(error.response?.data?.message || error.message || 'Failed to load profile.');
      }
    };

    fetchUserProfile();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (user) {
      setUser({ ...user, [e.target.name]: e.target.value });
    }
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setProfileImage(file);
      setPreviewUrl(URL.createObjectURL(file));
    }
  };

  const handleSave = async () => {
    if (!user) return;

    setError(null);
    setLoading(true);

    try {
      const token = localStorage.getItem('token');
      if (!token) {
        throw new Error('Please log in to update your profile.');
      }

      // Update profile fields
      const updateResponse = await axios.patch(
        `http://localhost:9090/api/v1/users/profile`,
        {
          firstName: user.firstName,
          lastName: user.lastName,
          email: user.email,
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      // Update profile image if provided
      if (profileImage) {
        const formData = new FormData();
        formData.append('file', profileImage);
        const imageResponse = await axios.patch(
          `http://localhost:9090/api/v1/users/profile-picture`,
          formData,
          {
            headers: {
              Authorization: `Bearer ${token}`,
              'Content-Type': 'multipart/form-data',
            },
          }
        );
        setUser({ ...user, profilePictureUrl: imageResponse.data.profilePictureUrl });
      }

      // Update local storage
      localStorage.setItem('user', JSON.stringify(updateResponse.data));
         showToastSuccess("Profile updated successfully!")
    } catch (error: any) {
      console.error('Error updating profile:', error);
      showToastError("Error updating profile")
      setError(error.response?.data?.message || error.message || 'Failed to update profile.');
    } finally {
      setLoading(false);
    }
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        {error ? (
          <p className="text-red-600">{error}</p>
        ) : (
          <p className="text-gray-600">Loading profile...</p>
        )}
      </div>
    );
  }

  return (
    <>
      <Header />
      <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4 py-8">
        <div className="w-full max-w-3xl bg-white p-8 rounded-lg shadow-lg">
          <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">My Profile</h2>

          {error && <p className="text-red-600 mb-4 text-center">{error}</p>}
          {loading && <p className="text-gray-600 mb-4 text-center">Updating profile...</p>}

          <div className="flex flex-col items-center gap-6 mb-8">
            <div className="relative w-32 h-32 rounded-full overflow-hidden border-4 border-gray-200">
              <img
                src={previewUrl || user.profilePictureUrl || 'https://via.placeholder.com/150'}
                alt="Profile"
                className="w-full h-full object-cover"
              />
            </div>
            <label className="flex items-center gap-2 bg-gray-200 text-gray-700 px-4 py-2 rounded-md cursor-pointer hover:bg-gray-300 transition">
              <FaImage /> Upload Profile Picture
              <input
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                className="hidden"
              />
            </label>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="flex items-center gap-2 text-sm font-medium text-gray-600 mb-1">
                <FaUser /> First Name
              </label>
              <input
                name="firstName"
                value={user.firstName || ''}
                onChange={handleChange}
                className="w-full border border-gray-300 px-3 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-[rgb(184,142,47)]"
                placeholder="Enter first name"
              />
            </div>
            <div>
              <label className="flex items-center gap-2 text-sm font-medium text-gray-600 mb-1">
                <FaUser /> Last Name
              </label>
              <input
                name="lastName"
                value={user.lastName || ''}
                onChange={handleChange}
                className="w-full border border-gray-300 px-3 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-[rgb(184,142,47)]"
                placeholder="Enter last name"
              />
            </div>
            <div className="md:col-span-2">
              <label className="flex items-center gap-2 text-sm font-medium text-gray-600 mb-1">
                <FaEnvelope /> Email
              </label>
              <input
                name="email"
                value={user.email || ''}
                onChange={handleChange}
                className="w-full border border-gray-300 px-3 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-[rgb(184,142,47)]"
                placeholder="Enter email"
              />
            </div>
          </div>

          <button
            onClick={handleSave}
            disabled={loading}
            className={`mt-8 w-full flex items-center justify-center gap-2 py-3 rounded-md transition ${
              loading ? 'bg-gray-400 cursor-not-allowed' : 'bg-[rgb(184,142,47)] text-white hover:bg-[rgb(164,122,27)]'
            }`}
          >
            <FaSave /> Save Changes
          </button>
        </div>
      </div>
    </>
  );
};

export default Profile;

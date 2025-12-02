
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import logo from '../assets/Logo.png';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Loader from '../Utils/Loader';
import { showToastSuccess } from '../Utils/alert';

interface LoginResponse {
  access_token: string;
  token_type: string;
  expires_in: number;
  user: any | null;
  roles: string[] | null;
}

interface Role {
  id: number;
  name: string;
  description: string;
  permissions: { id: number; name: string; description: string }[];
}

interface UserProfileResponse {
  id: number;
  firstName: string | null;
  lastName: string | null;
  email: string;
  status: string;
  createdAt: string;
  updatedAt: string;
  profilePictureUrl: string | null;
  phoneNumber: string | null;
  businessName: string | null;
  businessType: string | null;
  businessCategory: string | null;
  yearsInBusiness: string | null;
  businessPhoneNumber: string | null;
  businessEmail: string | null;
  businessAddress: string | null;
  businessDescription: string | null;
  state: string | null;
  city: string | null;
  postalCode: string | null;
  instagramLink: string | null;
  whatsappLink: string | null;
  tiktokLink: string | null;
  profileImageUrl: string | null;
  roles: Role[];
  restricted: boolean;
  lga: string | null;
  websiteLink: string | null;
}

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    // Show toast loader
    const toastId = toast.loading('Signing in...', { position: 'top-right' });

    try {
      // Step 1: Login request
      const loginResponse = await axios.post<LoginResponse>(
        'http://localhost:9090/api/v1/auth/login',
        { email, password },
        { headers: { 'Content-Type': 'application/json' } }
      );

      const { access_token } = loginResponse.data;
      if (!access_token) {
        toast.update(toastId, {
          render: 'No token received from server',
          type: 'error',
          isLoading: false,
          autoClose: 3000,
        });
        setError('No token received from server');
        return;
      }

      // Store token
      localStorage.setItem('token', access_token);

      // Step 2: Fetch user profile
      const profileResponse = await axios.get<UserProfileResponse>(
        'http://localhost:9090/api/v1/users/me',
        {
          headers: { Authorization: `Bearer ${access_token}` },
        }
      );

      const user = profileResponse.data;
      localStorage.setItem('user', JSON.stringify(user));

      // Step 3: Extract role names and navigate
      const userRoles = user.roles ? user.roles.map((role: Role) => role.name) : [];
      if (userRoles.length === 0) {
        toast.update(toastId, {
          render: 'No roles found, defaulting to home',
          type: 'warning',
          isLoading: false,
          autoClose: 3000,
        });
        navigate('/');
      } else if (userRoles.includes('ROLE_ADMIN')) {
        toast.update(toastId, {
          render: 'Login successful! Redirecting to admin dashboard...',
          type: 'success',
          isLoading: false,
          autoClose: 3000,
        });
        navigate('/admin/dashboard');
      } else if (userRoles.includes('ROLE_VENDOR')) {
        toast.update(toastId, {
          render: 'Login successful! Redirecting to vendor dashboard...',
          type: 'success',
          isLoading: false,
          autoClose: 3000,
        });
        navigate('/vendor/dashboard');
      } else if (userRoles.includes('ROLE_USER')) {
        toast.update(toastId, {
          render: 'Login successful! Redirecting to home...',
          type: 'success',
          isLoading: false,
          autoClose: 3000,
        });
        navigate('/');
      } else {
        toast.update(toastId, {
          render: 'Unknown role',
          type: 'error',
          isLoading: false,
          autoClose: 3000,
        });
        setError('Unknown role');
      }
    } catch (err: any) {
      const errorMessage =
        err.response?.data?.message || err.message || 'Failed to login';
      toast.update(toastId, {
        render: errorMessage,
        type: 'error',
        isLoading: false,
        autoClose: 3000,
      });
      setError(errorMessage);
      console.error('Login error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {loading && <Loader />}
      <div className="flex justify-center mt-5 px-6 py-12 lg:px-8">
        <div>
          <div className="sm:mx-auto sm:w-full sm:max-w-sm">
            <img alt="Your Company" src={logo} className="mx-auto h-10 w-auto" />
            <h2 className="mt-6 text-center text-2xl font-bold tracking-tight text-gray-900">
              Sign in to your account
            </h2>
          </div>

          <div className="border border-solid border-gainsboro rounded-lg w-[390px] h-[330px] pt-9 px-7 mt-10 sm:mx-auto">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-gray-900"
                >
                  Email address
                </label>
                <div className="mt-2">
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    autoComplete="email"
                    className="border border-solid border-gainsboro block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-[rgb(184,142,47)] sm:text-sm"
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="password"
                    className="block text-sm font-medium text-gray-900"
                  >
                    Password
                  </label>
                  <div className="text-sm">
                    <a
                      href="/sendOtp"
                      className="font-semibold text-[rgb(184,142,47)] hover:text-[rgb(184,142,47)]"
                    >
                      Forgot password?
                    </a>
                  </div>
                </div>
                <div className="mt-2">
                  <input
                    id="password"
                    name="password"
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    autoComplete="current-password"
                    className="border border-solid border-gainsboro block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-[rgb(184,142,47)] sm:text-sm"
                  />
                </div>
              </div>

              <div>
                <button
                  type="submit"
                  disabled={loading}
                  className="flex w-full justify-center rounded-md bg-[rgb(184,142,47)] px-3 py-1.5 text-sm font-semibold text-white shadow-xs hover:bg-[rgb(184,142,47)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
                >
                  {loading ? 'Signing in...' : 'Sign in'}
                </button>
              </div>
            </form>

            <p className="mt-10 text-center text-sm text-gray-500">
              Not a member?{' '}
              <a
                href="/signUp"
                className="font-semibold text-[rgb(184,142,47)] hover:text-[rgb(184,142,47)]"
              >
                Sign Up
              </a>
            </p>
          </div>
        </div>
      </div>
      <ToastContainer position="top-right" autoClose={3000} />
    </>
  );
}

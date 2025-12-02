import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import logo from "../assets/Logo.png";
import Swal from 'sweetalert2';
import { showToastError, showToastSuccess } from "../Utils/alert";
import Loader from "../Utils/Loader";

export default function Signup() {
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();
    const [error, setError] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        try {
            const response = await fetch('http://localhost:9090/api/v1/auth/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ firstName, lastName, email, password }),
            });

            if (!response.ok) {
                const errorData = await response.json();
                setError(errorData.message || 'Login failed');
                return;
            }

            const data = await response.json();
            console.log(data)
            showToastSuccess("Registered Successful")
            navigate('/login')
        } catch (err: any) {
            const message = err.response?.data?.message || "Something went wrong!";
            setError('Network error');
            showToastError(message)
            console.error(err);
        } finally {
            setLoading(false);
        }
    };


    return (
        <>
        {loading && <Loader/>}
        <div className="flex justify-center mt-5 px-6 py-12 lg:px-8">
            <div className="">
                <div className="sm:mx-auto sm:w-full sm:max-w-sm">
                    <img alt="Your Company" src={logo} className="mx-auto h-10 w-auto" />
                    <h2 className="mt-6 text-center text-2xl font-bold tracking-tight text-gray-900">
                        Create your account
                    </h2>
                </div>

                <div className="border border-solid border-gainsboro rounded-lg w-[390px] h-[510px] pt-9 px-7 mt-9 sm:mx-auto">
                    <form onSubmit={handleSubmit} className="space-y-6">

                        <div>
                            <label htmlFor="firstName" className="block text-sm font-medium text-gray-900">
                                FirstName
                            </label>
                            <div className="mt-2">
                                <input
                                    id="firstName"
                                    name="firstName"
                                    type="text"
                                    required
                                    value={firstName}
                                    onChange={(e) => setFirstName(e.target.value)}
                                    autoComplete="name"
                                    className="border border-solid border-gainsboro block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-[rgb(184,142,47)] sm:text-sm"
                                />
                            </div>
                        </div>

                        <div>
                            <label htmlFor="firstName" className="block text-sm font-medium text-gray-900">
                                LastName
                            </label>
                            <div className="mt-2">
                                <input
                                    id="lastName"
                                    name="lastName"
                                    type="text"
                                    required
                                    value={lastName}
                                    onChange={(e) => setLastName(e.target.value)}
                                    autoComplete="name"
                                    className="border border-solid border-gainsboro block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-[rgb(184,142,47)] sm:text-sm"
                                />
                            </div>
                        </div>

                        <div>
                            <label htmlFor="email" className="block text-sm font-medium text-gray-900">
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
                                <label htmlFor="password" className="block text-sm font-medium text-gray-900">
                                    Password
                                </label>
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
                                {loading ? "Signing in..." : "Sign in"}
                            </button>
                        </div>
                    </form>

                    <p className="mt-10 text-center text-sm text-gray-500">
                        Not a member?{" "}
                        <a href="/login" className="font-semibold text-[rgb(184,142,47)] hover:text-[rgb(184,142,47)]">
                            Login
                        </a>
                    </p>
                </div>
            </div>
        </div>
        </>
    );
}

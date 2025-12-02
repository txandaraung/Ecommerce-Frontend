import { useState, useEffect } from "react";
import logo from "../assets/Logo.png";
import Swal from "sweetalert2";
import { showToastError, showToastSuccess } from "../Utils/alert";

export default function ForgetPassword() {
    const [token, setToken] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [email, setEmail] = useState(""); // You still need it to send in body

    useEffect(() => {
        const storedEmail = localStorage.getItem("resetEmail");
        if (storedEmail) {
            setEmail(storedEmail);
        } else {
            // Optional: Redirect or show error if no email found
            showToastError("No email found. Please start password reset again.");
        }
    }, []);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            const response = await fetch("http://localhost:9090/api/v1/auth/reset-password", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ email, token, newPassword }),
            });

            const data = await response.json();
            console.log(data);

            if (response.ok) {
                showToastSuccess("Password reset successful!");
                localStorage.removeItem("resetEmail"); // Optional cleanup
            } else {
                showToastError(data.message || "Failed to reset password");
            }
        } catch (err: any) {
            console.error("Error:", err);
            const message = err.response?.data?.message || "Something went wrong!";
            showToastError(message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex justify-center mt-5 px-6 py-12 lg:px-8">
            <div className="rounded-lg w-[39%] pt-5 pb-10">
                <div className="sm:mx-auto sm:w-full sm:max-w-sm">
                    <img alt="Your Company" src={logo} className="mx-auto h-10 w-auto" />
                    <h2 className="mt-8 text-center text-2xl font-bold tracking-tight text-gray-900">
                        Reset Your Password
                    </h2>
                </div>

                <div className="mt-10 border border-solid border-gainsboro p-10 rounded-xl sm:mx-auto sm:w-full sm:max-w-sm">
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <label htmlFor="otp" className="block text-sm font-medium text-gray-900">
                                OTP
                            </label>
                            <div className="mt-2">
                                <input
                                    id="otp"
                                    name="otp"
                                    type="text"
                                    required
                                    value={token}
                                    onChange={(e) => setToken(e.target.value)}
                                    className="border border-solid border-gainsboro block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-[rgb(184,142,47)] sm:text-sm"
                                />
                            </div>
                        </div>

                        <div>
                            <label htmlFor="newPassword" className="block text-sm font-medium text-gray-900">
                                New Password
                            </label>
                            <div className="mt-2">
                                <input
                                    id="newPassword"
                                    name="newPassword"
                                    type="password"
                                    required
                                    value={newPassword}
                                    onChange={(e) => setNewPassword(e.target.value)}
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
                                {loading ? "Resetting..." : "Reset Password"}
                            </button>
                        </div>
                    </form>

                    <p className="mt-10 text-center text-sm text-gray-500">
                        Remembered your password?{" "}
                        <a href="/login" className="font-semibold text-[rgb(184,142,47)] hover:text-[rgb(184,142,47)]">
                            Login here
                        </a>
                    </p>
                </div>
            </div>
        </div>
    );
}

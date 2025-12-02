import { useState } from "react";
import logo from "../assets/Logo.png";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import { showToastError, showToastSuccess } from "../Utils/alert";

export default function SendOtpPage() {
    const [email, setEmail] = useState("");
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate()

    const handleSendOtp = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            const response = await fetch("http://localhost:9090/api/v1/auth/forgot-password", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ email })
            });

            const data = await response.json();
            console.log(data);

            if (response.ok) {
                 localStorage.setItem("resetEmail", email);
                showToastSuccess("OTP sent successfully. Check your email.")
                navigate("/forgetPassword")
            } else {
                showToastError("Failed to send OTP")
                // alert(data.message || "Failed to send OTP");
            }
        } catch (err: any) {
            console.error("Error:", err);
             const message = err.response?.data?.message || "Something went wrong!";
                        Swal.fire({
                            icon: "error",
                            title: "Error",
                            text: message,
                            showConfirmButton: true,
                        });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex justify-center mt-5 px-6 py-12 lg:px-8">
            <div className=" rounded-lg w-[39%] pt-5 pb-10">
                <div className="sm:mx-auto sm:w-full sm:max-w-sm">
                    <img alt="Your Company" src={logo} className="mx-auto h-10 w-auto" />
                    <h2 className="mt-10 text-center text-2xl font-bold tracking-tight text-gray-900">
                        Forgot Password?
                    </h2>
                    <p className="text-sm text-gray-500 text-center mt-1">
                        Enter your email to receive an OTP
                    </p>
                </div>

                <div className="mt-10 border border-solid border-gainsboro p-7 rounded-xl sm:mx-auto sm:w-full sm:max-w-sm">
                    <form onSubmit={handleSendOtp} className="space-y-6">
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
                                {loading ? "Sending OTP..." : "Send OTP"}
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

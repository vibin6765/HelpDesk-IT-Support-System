
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Headset, Eye, EyeOff } from "lucide-react";
import api from "../services/api";

function Register() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        confirmPassword: ""
    });

    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
        setError("");
        setSuccess("");
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setSuccess("");

        if (
            !formData.name.trim() ||
            !formData.email.trim() ||
            !formData.password ||
            !formData.confirmPassword
        ) {
            setError("Please fill in all fields.");
            return;
        }

        if (formData.password.length < 6) {
            setError("Password must contain at least 6 characters.");
            return;
        }

        if (formData.password !== formData.confirmPassword) {
            setError("Passwords do not match.");
            return;
        }

        try {
            setLoading(true);

            await api.post("/auth/register", {
                name: formData.name.trim(),
                email: formData.email.trim(),
                password: formData.password
            });

            setSuccess("Registration successful! Redirecting to login...");

            setTimeout(() => {
                navigate("/login");
            }, 1200);

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Registration failed. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-slate-100 px-4 py-10">
            <div className="w-full max-w-5xl overflow-hidden rounded-2xl bg-white shadow-xl md:grid md:grid-cols-2">

                <div className="hidden flex-col justify-center bg-indigo-700 p-12 text-white md:flex">
                    <Headset size={45} className="mb-8" />
                    <h1 className="mb-5 text-4xl font-bold">
                        Join HelpDesk
                    </h1>
                    <p className="text-lg leading-8 text-indigo-100">
                        Create your account to submit IT support
                        requests, monitor progress and communicate
                        with the support team.
                    </p>
                </div>

                <div className="flex items-center justify-center p-7 sm:p-12">
                    <div className="w-full max-w-md">

                        <h2 className="text-3xl font-bold text-slate-800">
                            Create Account
                        </h2>

                        <p className="mb-7 mt-2 text-slate-500">
                            Register to access HelpDesk.
                        </p>

                        <form onSubmit={handleSubmit}>

                            <label className="mb-2 block text-sm font-semibold">
                                Full Name
                            </label>
                            <input
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                placeholder="Enter your name"
                                className="mb-5 w-full rounded-lg border border-slate-300 p-3 outline-none focus:border-indigo-600"
                            />

                            <label className="mb-2 block text-sm font-semibold">
                                Email Address
                            </label>
                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="Enter your email"
                                className="mb-5 w-full rounded-lg border border-slate-300 p-3 outline-none focus:border-indigo-600"
                            />

                            <label className="mb-2 block text-sm font-semibold">
                                Password
                            </label>
                            <div className="relative mb-5">
                                <input
                                    type={showPassword ? "text" : "password"}
                                    name="password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    placeholder="Create password"
                                    className="w-full rounded-lg border border-slate-300 p-3 pr-12 outline-none focus:border-indigo-600"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-4 top-3 text-slate-500"
                                >
                                    {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                                </button>
                            </div>

                            <label className="mb-2 block text-sm font-semibold">
                                Confirm Password
                            </label>
                            <input
                                type="password"
                                name="confirmPassword"
                                value={formData.confirmPassword}
                                onChange={handleChange}
                                placeholder="Confirm password"
                                className="mb-5 w-full rounded-lg border border-slate-300 p-3 outline-none focus:border-indigo-600"
                            />

                            {error && (
                                <p role="alert" className="mb-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">
                                    {error}
                                </p>
                            )}

                            {success && (
                                <p role="status" className="mb-4 rounded-lg bg-green-50 p-3 text-sm text-green-700">
                                    {success}
                                </p>
                            )}

                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full rounded-lg bg-indigo-600 py-3 font-semibold text-white hover:bg-indigo-700 disabled:opacity-60"
                            >
                                {loading ? "Creating account..." : "Create Account"}
                            </button>
                        </form>

                        <p className="mt-6 text-center text-sm text-slate-600">
                            Already have an account?{" "}
                            <Link to="/login" className="font-semibold text-indigo-600">
                                Sign in
                            </Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Register;

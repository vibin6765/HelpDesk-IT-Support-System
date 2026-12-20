
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff, Headset, LockKeyhole, Mail } from "lucide-react";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";

function Login() {
    const navigate = useNavigate();
    const { login } = useAuth();

    const [formData, setFormData] = useState({
        email: "",
        password: ""
    });

    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });

        setError("");
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        // Frontend validation
        if (!formData.email.trim() || !formData.password.trim()) {
            setError("Please enter both email and password.");
            return;
        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(formData.email.trim())) {
            setError("Please enter a valid email address.");
            return;
        }

        try {
            setLoading(true);

            // Connect to backend login API
            const response = await api.post("/auth/login", {
                email: formData.email.trim(),
                password: formData.password
            });

            const { token, user } = response.data;

            // Store authentication details
            login(token, user);

            // Navigate according to user role
            if (user.role === "admin") {
                navigate("/admin");
            } else {
                navigate("/dashboard");
            }

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Login failed. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-slate-100 px-4 py-10">

            <div className="w-full max-w-5xl overflow-hidden rounded-2xl bg-white shadow-xl md:grid md:grid-cols-2">

                {/* Left side - Branding */}
                <div className="hidden flex-col justify-between bg-indigo-700 p-12 text-white md:flex">

                    <div>
                        <div className="mb-12 flex items-center gap-3">
                            <div className="rounded-xl bg-white/15 p-3">
                                <Headset size={30} />
                            </div>

                            <h1 className="text-2xl font-bold">
                                HelpDesk
                            </h1>
                        </div>

                        <h2 className="mb-5 text-4xl font-bold leading-tight">
                            Support that keeps your work moving.
                        </h2>

                        <p className="text-lg leading-8 text-indigo-100">
                            Manage your IT support requests, track ticket
                            progress, and get the assistance you need
                            from one simple platform.
                        </p>
                    </div>

                    <div className="rounded-xl border border-white/20 bg-white/10 p-5">
                        <p className="text-sm text-indigo-100">
                            Your support. Your tickets. One place.
                        </p>
                    </div>

                </div>

                {/* Right side - Login form */}
                <div className="flex items-center justify-center p-7 sm:p-12">

                    <div className="w-full max-w-md">

                        <div className="mb-8 text-center md:text-left">

                            <div className="mb-5 inline-flex rounded-xl bg-indigo-100 p-3 text-indigo-700 md:hidden">
                                <Headset size={30} />
                            </div>

                            <h2 className="text-3xl font-bold text-slate-800">
                                Welcome Back!
                            </h2>

                            <p className="mt-2 text-slate-500">
                                Sign in to your HelpDesk account.
                            </p>

                        </div>

                        <form onSubmit={handleSubmit}>

                            {/* Email */}
                            <div className="mb-5">

                                <label
                                    htmlFor="email"
                                    className="mb-2 block text-sm font-semibold text-slate-700"
                                >
                                    Email Address
                                </label>

                                <div className="relative">

                                    <Mail
                                        size={19}
                                        className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                                    />

                                    <input
                                        id="email"
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        placeholder="Enter your email"
                                        autoComplete="email"
                                        className="w-full rounded-lg border border-slate-300 py-3 pl-12 pr-4 outline-none transition focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100"
                                    />

                                </div>

                            </div>

                            {/* Password */}
                            <div className="mb-5">

                                <label
                                    htmlFor="password"
                                    className="mb-2 block text-sm font-semibold text-slate-700"
                                >
                                    Password
                                </label>

                                <div className="relative">

                                    <LockKeyhole
                                        size={19}
                                        className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                                    />

                                    <input
                                        id="password"
                                        type={showPassword ? "text" : "password"}
                                        name="password"
                                        value={formData.password}
                                        onChange={handleChange}
                                        placeholder="Enter your password"
                                        autoComplete="current-password"
                                        className="w-full rounded-lg border border-slate-300 py-3 pl-12 pr-12 outline-none transition focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100"
                                    />

                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-indigo-700"
                                        aria-label={showPassword ? "Hide password" : "Show password"}
                                    >
                                        {showPassword ? (
                                            <EyeOff size={19} />
                                        ) : (
                                            <Eye size={19} />
                                        )}
                                    </button>

                                </div>

                            </div>

                            {/* Error message */}
                            {error && (
                                <div
                                    role="alert"
                                    className="mb-5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
                                >
                                    {error}
                                </div>
                            )}

                            {/* Login button */}
                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full rounded-lg bg-indigo-600 py-3 font-semibold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
                            >
                                {loading ? "Signing in..." : "Sign In"}
                            </button>

                        </form>

                        {/* Registration link */}
                        <p className="mt-7 text-center text-sm text-slate-600">
                            Don't have an account?{" "}
                            <Link
                                to="/register"
                                className="font-semibold text-indigo-600 hover:text-indigo-800"
                            >
                                Create an account
                            </Link>
                        </p>

                    </div>

                </div>

            </div>

        </div>
    );
}

export default Login;

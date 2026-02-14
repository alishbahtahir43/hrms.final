import axios from "axios";
import { useState } from "react";
import { useAuth } from "../context/authContext";
import { useNavigate } from "react-router-dom";

const Login = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState(null);
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await axios.post(
                "http://localhost:5000/api/auth/login",
                { email, password }
            );
            if (response.data.success) {
                login(response.data.user);
                localStorage.setItem("token", response.data.token);
                if (response.data.user.role === "admin") {
                    navigate("/admin-dashboard");
                } else if (response.data.user.role === "hr") {
                    navigate("/hr-dashboard");
                } else {
                    navigate("/employee-dashboard");
                }
            }
        } catch (error) {
            if (error.response && !error.response.data.success) {
                setError(error.response.data.error);
            } else {
                setError("Server Error");
            }
        }
    };

    return (
        <div className="flex flex-col items-center justify-center h-screen bg-gradient-to-br from-primary-900 via-secondary-900 to-black overflow-hidden relative">
            {/* Background Orbs */}
            <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-primary-600 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
            <div className="absolute bottom-[-10%] right-[-10%] w-96 h-96 bg-secondary-600 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>

            <h2 className="font-pacific text-4xl text-white mb-8 tracking-wider drop-shadow-lg z-10">
                Human Resource Management System
            </h2>
            <div className="border border-white/10 shadow-2xl p-8 w-96 bg-white/10 backdrop-blur-xl rounded-2xl z-10">
                <h2 className="text-3xl font-bold mb-6 text-center text-white font-display">Login</h2>
                {error && <p className="text-red-400 text-center mb-4 text-sm font-medium bg-red-500/10 py-2 rounded border border-red-500/20">{error}</p>}
                <form onSubmit={handleSubmit}>
                    <div className="mb-6">
                        <label
                            className="block text-primary-100 font-medium mb-2 text-sm"
                            htmlFor="email"
                        >
                            Email Address
                        </label>
                        <input
                            type="email"
                            className="w-full px-4 py-3 bg-secondary-900/50 border border-white/10 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent placeholder-gray-400 transition-all"
                            placeholder="Enter Email"
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>
                    <div className="mb-8">
                        <label
                            className="block text-primary-100 font-medium mb-2 text-sm"
                            htmlFor="password"
                        >
                            Password
                        </label>
                        <input
                            type="password"
                            className="w-full px-4 py-3 bg-secondary-900/50 border border-white/10 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent placeholder-gray-400 transition-all"
                            placeholder="*****"
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>
                    <div className="mb-6 flex items-center justify-between">
                        <label className="inline-flex items-center text-primary-100 cursor-pointer">
                            <input type="checkbox" className="form-checkbox text-primary-600 rounded bg-secondary-800 border-white/20 focus:ring-0" />
                            <span className="ml-2 text-sm">Remember me</span>
                        </label>
                        <a href="#" className="text-primary-300 text-sm hover:text-white transition-colors">
                            Forgot password?
                        </a>
                    </div>
                    <button
                        type="submit"
                        className="w-full bg-gradient-to-r from-primary-600 to-primary-500 text-white py-3 rounded-lg font-bold hover:shadow-lg hover:from-primary-500 hover:to-primary-400 transform hover:-translate-y-0.5 transition-all duration-300"
                    >
                        Login
                    </button>
                </form>
            </div>
        </div>
    );
};

export default Login;

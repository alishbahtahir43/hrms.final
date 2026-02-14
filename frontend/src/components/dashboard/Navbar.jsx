import { NavLink } from "react-router-dom";
import { FaBars } from "react-icons/fa";
import { useAuth } from "../../context/authContext";

const Navbar = ({ onMenuClick }) => {
    const { user, logout } = useAuth();

    return (
        <div className="flex items-center justify-between h-16 bg-white shadow-soft px-6 sticky top-0 z-40">
            <button className="text-xl text-secondary-600 hover:text-primary-600 transition-colors" onClick={onMenuClick}>
                <FaBars />
            </button>
            <div className="flex items-center gap-6">
                <p className="font-medium text-secondary-700">Welcome, <span className="font-bold text-primary-600">{user.name}</span></p>
                <button
                    className="px-5 py-2 bg-gradient-to-r from-primary-600 to-primary-500 text-white rounded-lg hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 font-medium text-sm"
                    onClick={logout}
                >
                    Logout
                </button>
            </div>
        </div>
    );
};

export default Navbar;

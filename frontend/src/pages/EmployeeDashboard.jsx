import { Outlet } from "react-router-dom";
import { useState } from "react";
import { useAuth } from "../context/authContext";
import EmployeeSidebar from "../components/EmployeeDashboard/EmployeeSidebar";
import Navbar from "../components/dashboard/Navbar";

const EmployeeDashboard = () => {
    const { user } = useAuth();
    const [sidebarOpen, setSidebarOpen] = useState(false);

    return (
        <div className="flex bg-secondary-50 min-h-screen">
            <EmployeeSidebar isOpen={sidebarOpen} />

            {/* Overlay for mobile */}
            {sidebarOpen && (
                <div
                    className="fixed inset-0 bg-black/50 z-40 md:hidden"
                    onClick={() => setSidebarOpen(false)}
                ></div>
            )}

            <div className="flex-1 md:ml-64 bg-secondary-50 min-h-screen flex flex-col transition-all duration-300">
                <Navbar onMenuClick={() => setSidebarOpen(!sidebarOpen)} />
                <Outlet />
            </div>
        </div>
    );
};

export default EmployeeDashboard;

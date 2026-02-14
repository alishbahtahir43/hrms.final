import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/authContext";

const DashboardHelper = () => {
    const { user, loading } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        if (!loading) {
            if (!user) {
                navigate("/login");
            } else if (user.role === "admin") {
                navigate("/admin-dashboard");
            } else if (user.role === "hr") {
                navigate("/hr-dashboard");
            } else {
                navigate("/employee-dashboard");
            }
        }
    }, [user, loading, navigate]);

    return null;
};

export default DashboardHelper;

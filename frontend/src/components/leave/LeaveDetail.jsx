import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import { useAuth } from "../../context/authContext";

const LeaveDetail = () => {
    const { id } = useParams();
    const [leave, setLeave] = useState(null);
    const navigate = useNavigate();
    const { user } = useAuth();

    // Determine the base path based on user role
    const basePath = user?.role === "hr" ? "/hr-dashboard" : "/admin-dashboard";

    useEffect(() => {
        const fetchLeave = async () => {
            try {
                const response = await axios.get(
                    `http://localhost:5000/api/leave/detail/${id}`,
                    {
                        headers: {
                            Authorization: `Bearer ${localStorage.getItem("token")}`,
                        },
                    }
                );
                if (response.data.success) {
                    setLeave(response.data.leave);
                }
            } catch (error) {
                if (error.response && !error.response.data.success) {
                    alert(error.response.data.error);
                }
            }
        };
        fetchLeave();
    }, [id]);

    const changeStatus = async (id, status) => {
        try {
            const response = await axios.put(
                `http://localhost:5000/api/leave/${id}`,
                { status },
                {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem("token")}`,
                    },
                }
            );
            if (response.data.success) {
                navigate(`${basePath}/leaves`);
            }
        } catch (error) {
            if (error.response && !error.response.data.success) {
                alert(error.response.data.error);
            }
        }
    };

    if (!leave) {
        return <div className="flex justify-center items-center h-full">Loading...</div>;
    }

    return (
        <div className="max-w-3xl mx-auto mt-10 bg-white p-8 rounded-2xl shadow-lg border border-secondary-100">
            <h2 className="text-3xl font-bold mb-8 text-center text-secondary-900 font-display">
                Leave Details
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                    <img src={`http://localhost:5000/${leave.employeeId?.userId?.profileImage}`} className="rounded-full border-4 border-primary-100 w-24 h-24 object-cover mb-4" alt="" />
                    <p className="text-sm font-bold text-secondary-500 uppercase tracking-wide">Name</p>
                    <p className="text-xl font-semibold text-secondary-900">
                        {leave.employeeId?.userId?.name}
                    </p>
                </div>
                <div>
                    <p className="text-sm font-bold text-secondary-500 uppercase tracking-wide">Employee ID</p>
                    <p className="text-xl font-semibold text-secondary-900">
                        {leave.employeeId?.employeeId}
                    </p>
                </div>
                <div>
                    <p className="text-sm font-bold text-secondary-500 uppercase tracking-wide">Leave Type</p>
                    <p className="text-lg font-medium text-secondary-800 bg-secondary-50 inline-block px-3 py-1 rounded mt-1">{leave.leaveType}</p>
                </div>
                <div>
                    <p className="text-sm font-bold text-secondary-500 uppercase tracking-wide">Reason</p>
                    <p className="text-lg font-medium text-secondary-800 mt-1">{leave.reason}</p>
                </div>
                <div>
                    <p className="text-sm font-bold text-secondary-500 uppercase tracking-wide">Department</p>
                    <p className="text-lg font-medium text-secondary-800">
                        {leave.employeeId?.department?.dep_name}
                    </p>
                </div>
                <div>
                    <p className="text-sm font-bold text-secondary-500 uppercase tracking-wide">Start Date</p>
                    <p className="text-lg font-medium text-secondary-800">
                        {new Date(leave.startDate).toLocaleDateString()}
                    </p>
                </div>
                <div>
                    <p className="text-sm font-bold text-secondary-500 uppercase tracking-wide">End Date</p>
                    <p className="text-lg font-medium text-secondary-800">
                        {new Date(leave.endDate).toLocaleDateString()}
                    </p>
                </div>
                <div>
                    <p className="text-sm font-bold text-secondary-500 uppercase tracking-wide mb-2">
                        {leave.status === "Pending" ? "Action" : "Status"}
                    </p>
                    {leave.status === "Pending" ? (
                        <div className="flex space-x-3">
                            <button
                                className="px-5 py-2 bg-emerald-500 text-white rounded-lg hover:bg-emerald-600 transition font-medium shadow hover:shadow-lg transform hover:-translate-y-0.5"
                                onClick={() => changeStatus(leave._id, "Approved")}
                            >
                                Approve
                            </button>
                            <button
                                className="px-5 py-2 bg-rose-500 text-white rounded-lg hover:bg-rose-600 transition font-medium shadow hover:shadow-lg transform hover:-translate-y-0.5"
                                onClick={() => changeStatus(leave._id, "Rejected")}
                            >
                                Reject
                            </button>
                        </div>
                    ) : (
                        <span className={`px-4 py-1.5 rounded-full text-sm font-semibold tracking-wide ${leave.status === 'Approved' ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'}`}>
                            {leave.status}
                        </span>
                    )}
                </div>
            </div>
        </div>
    );
};

export default LeaveDetail;

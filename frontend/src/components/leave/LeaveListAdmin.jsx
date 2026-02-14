import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import axios from "axios";
import DataTable from "react-data-table-component";
import { useAuth } from "../../context/authContext";

const LeaveListAdmin = () => {
    const [leaves, setLeaves] = useState([]);
    const [filteredLeaves, setFilteredLeaves] = useState([]);
    const { user } = useAuth();
    let sno = 1;

    // Determine the base path based on user role
    const basePath = user?.role === "hr" ? "/hr-dashboard" : "/admin-dashboard";

    const columns = [
        {
            name: "S No",
            selector: (row) => row.sno,
            width: "70px",
        },
        {
            name: "Employee ID",
            selector: (row) => row.employeeId,
            width: "120px",
        },
        {
            name: "Name",
            selector: (row) => row.name,
            width: "130px",
        },
        {
            name: "Leave Type",
            selector: (row) => row.leaveType,
            width: "130px",
        },
        {
            name: "Department",
            selector: (row) => row.department,
            width: "150px",
        },
        {
            name: "Days",
            selector: (row) => row.days,
            width: "80px",
        },
        {
            name: "Status",
            selector: (row) => row.status,
            width: "100px",
        },
        {
            name: "Action",
            selector: (row) => row.action,
            center: "true",
        },
    ];

    const fetchLeaves = async () => {
        try {
            const response = await axios.get(
                `http://localhost:5000/api/leave`,
                {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem("token")}`,
                    },
                }
            );
            if (response.data.success) {
                let sno = 1;
                const data = response.data.leaves.map((leave) => {
                    const startDate = new Date(leave.startDate);
                    const endDate = new Date(leave.endDate);
                    const diffTime = Math.abs(endDate - startDate);
                    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
                    return {
                        _id: leave._id,
                        sno: sno++,
                        employeeId: leave.employeeId?.employeeId,
                        name: leave.employeeId?.userId?.name,
                        leaveType: leave.leaveType,
                        department: leave.employeeId?.department?.dep_name,
                        days: diffDays,
                        status: leave.status,
                        action: (
                            <Link
                                to={`${basePath}/leaves/${leave._id}`}
                                className="px-4 py-1.5 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition text-sm font-medium shadow hover:shadow-md"
                            >
                                View
                            </Link>
                        ),
                    };
                });
                setLeaves(data);
                setFilteredLeaves(data);
            }
        } catch (error) {
            if (error.response && !error.response.data.success) {
                alert(error.message);
            }
        }
    };

    useEffect(() => {
        if (user) {
            fetchLeaves();
        }
    }, [user, basePath]);

    const filterByInput = (e) => {
        const data = leaves.filter((leave) =>
            leave.employeeId
                .toLowerCase()
                .includes(e.target.value.toLowerCase())
        );
        setFilteredLeaves(data);
    };

    const filterByButton = (status) => {
        const data = leaves.filter((leave) =>
            leave.status.toLowerCase().includes(status.toLowerCase())
        );
        setFilteredLeaves(data);
    };

    return (
        <div className="p-6">
            <div className="text-center mb-6">
                <h3 className="text-3xl font-bold font-display text-secondary-900 tracking-tight">Manage Leaves</h3>
            </div>
            <div className="flex justify-between items-center mb-6">
                <input
                    type="text"
                    placeholder="Search By Emp ID"
                    className="px-4 py-2 border border-secondary-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all placeholder-secondary-400 w-64 shadow-sm"
                    onChange={filterByInput}
                />
                <div className="space-x-3">
                    <button
                        className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition font-medium shadow-sm hover:shadow-md"
                        onClick={() => filterByButton("pending")}
                    >
                        Pending
                    </button>
                    <button
                        className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition font-medium shadow-sm hover:shadow-md"
                        onClick={() => filterByButton("approved")}
                    >
                        Approved
                    </button>
                    <button
                        className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition font-medium shadow-sm hover:shadow-md"
                        onClick={() => filterByButton("rejected")}
                    >
                        Rejected
                    </button>
                </div>
            </div>
            <div className="bg-white rounded-xl shadow-md overflow-hidden border border-secondary-100">
                <DataTable columns={columns} data={filteredLeaves} pagination customStyles={{
                    headCells: {
                        style: {
                            backgroundColor: '#f9fafb',
                            fontWeight: '700',
                            color: '#334155',
                            fontSize: '0.875rem',
                            textTransform: 'uppercase',
                            letterSpacing: '0.05em',
                        },
                    },
                    cells: {
                        style: {
                            fontSize: '0.90rem',
                            color: '#1e293b',
                            paddingLeft: '16px',
                            paddingRight: '16px',
                        },
                    },
                }} />
            </div>
        </div>
    );
};

export default LeaveListAdmin;

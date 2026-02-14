import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import axios from "axios";
import DataTable from "react-data-table-component";
import { useAuth } from "../../context/authContext";

const columns = [
    {
        name: "S No",
        selector: (row) => row.sno,
        width: "70px",
    },
    {
        name: "Leave Type",
        selector: (row) => row.leaveType,
    },
    {
        name: "From",
        selector: (row) => row.startDate,
    },
    {
        name: "To",
        selector: (row) => row.endDate,
    },
    {
        name: "Description",
        selector: (row) => row.reason,
    },
    {
        name: "Status",
        selector: (row) => row.status,
    },
];

const LeaveList = () => {
    const [leaves, setLeaves] = useState([]);
    const { user } = useAuth();
    let sno = 1;

    const fetchLeaves = async () => {
        try {
            const response = await axios.get(
                `http://localhost:5000/api/leave/${user._id}`,
                {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem("token")}`,
                    },
                }
            );
            if (response.data.success) {
                const data = response.data.leaves.map((leave) => ({
                    _id: leave._id,
                    sno: sno++,
                    leaveType: leave.leaveType,
                    startDate: new Date(leave.startDate).toLocaleDateString(),
                    endDate: new Date(leave.endDate).toLocaleDateString(),
                    reason: leave.reason,
                    status: leave.status,
                }));
                setLeaves(data);
            }
        } catch (error) {
            if (error.response && !error.response.data.success) {
                alert(error.message);
            }
        }
    };

    useEffect(() => {
        fetchLeaves();
    }, []);

    return (
        <div className="p-6">
            <div className="text-center mb-6">
                <h3 className="text-3xl font-bold font-display text-secondary-900 tracking-tight">Manage Leaves</h3>
            </div>
            <div className="flex justify-end mb-6">
                <Link
                    to="/employee-dashboard/add-leave"
                    className="px-5 py-2.5 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition font-medium text-sm shadow-md hover:shadow-lg transform hover:-translate-y-0.5 duration-300"
                >
                    Add New Leave
                </Link>
            </div>
            <div className="bg-white rounded-xl shadow-md overflow-hidden border border-secondary-100">
                <DataTable columns={columns} data={leaves} pagination customStyles={{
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

export default LeaveList;

import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import DataTable from "react-data-table-component";
import { useAuth } from "../../context/authContext";

const DepartmentList = () => {
    const [departments, setDepartments] = useState([]);
    const [depLoading, setDepLoading] = useState(false);
    const [filteredDepartments, setFilteredDepartments] = useState([]);
    const { user } = useAuth();

    const onDepartmentDelete = async (id) => {
        const confirm = window.confirm(
            "Are you sure you want to delete this department?"
        );
        if (confirm) {
            try {
                const response = await axios.delete(
                    `http://localhost:5000/api/department/${id}`,
                    {
                        headers: {
                            Authorization: `Bearer ${localStorage.getItem("token")}`,
                        },
                    }
                );
                if (response.data.success) {
                    setDepartments(departments.filter((dep) => dep._id !== id));
                    setFilteredDepartments(
                        filteredDepartments.filter((dep) => dep._id !== id)
                    );
                }
            } catch (error) {
                if (error.response && !error.response.data.success) {
                    alert(error.response.data.error);
                }
            }
        }
    };

    useEffect(() => {
        const fetchDepartments = async () => {
            setDepLoading(true);
            try {
                const response = await axios.get(
                    "http://localhost:5000/api/department",
                    {
                        headers: {
                            Authorization: `Bearer ${localStorage.getItem("token")}`,
                        },
                    }
                );
                if (response.data.success) {
                    let sno = 1;
                    const data = response.data.departments.map((dep) => ({
                        _id: dep._id,
                        sno: sno++,
                        dep_name: dep.dep_name,
                        action: (
                            <div className="flex space-x-3">
                                <Link
                                    to={`/admin-dashboard/department/${dep._id}`}
                                    className="px-3 py-1.5 bg-emerald-50 text-emerald-600 rounded-md hover:bg-emerald-100 transition font-medium border border-emerald-200"
                                >
                                    Edit
                                </Link>
                                <button
                                    className="px-3 py-1.5 bg-rose-50 text-rose-600 rounded-md hover:bg-rose-100 transition font-medium border border-rose-200"
                                    onClick={() => onDepartmentDelete(dep._id)}
                                >
                                    Delete
                                </button>
                            </div>
                        ),
                    }));
                    setDepartments(data);
                    setFilteredDepartments(data);
                }
            } catch (error) {
                if (error.response && !error.response.data.success) {
                    alert(error.response.data.error);
                }
            } finally {
                setDepLoading(false);
            }
        };
        fetchDepartments();
    }, []);

    const filterDepartments = (e) => {
        const records = departments.filter((dep) =>
            dep.dep_name.toLowerCase().includes(e.target.value.toLowerCase())
        );
        setFilteredDepartments(records);
    };

    const tableColumns = [
        {
            name: "S No",
            selector: (row) => row.sno,
            width: "70px",
        },
        {
            name: "Department Name",
            selector: (row) => row.dep_name,
            sortable: true,
        },
    ];

    // Only add action column if user is admin
    if (user?.role === "admin") {
        tableColumns.push({
            name: "Action",
            selector: (row) => row.action,
        });
    }

    return (
        <div className="p-6">
            <div className="text-center mb-6">
                <h3 className="text-3xl font-bold font-display text-secondary-900 tracking-tight">Manage Departments</h3>
            </div>
            <div className="flex justify-between items-center mb-6">
                <input
                    type="text"
                    placeholder="Search by Dep Name"
                    className="px-4 py-2 border border-secondary-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 w-64 shadow-sm transition-all"
                    onChange={filterDepartments}
                />
                {user?.role === "admin" && (
                    <Link
                        to="/admin-dashboard/add-department"
                        className="px-5 py-2.5 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition font-medium text-sm shadow-md hover:shadow-lg transform hover:-translate-y-0.5 duration-300"
                    >
                        Add New Department
                    </Link>
                )}
            </div>
            <div className="bg-white rounded-xl shadow-md overflow-hidden border border-secondary-100">
                <DataTable
                    columns={tableColumns}
                    data={filteredDepartments}
                    pagination
                    progressPending={depLoading}
                    customStyles={{
                        headCells: {
                            style: {
                                backgroundColor: '#f9fafb', // secondary-50
                                fontWeight: '700',
                                color: '#334155', // secondary-700
                                fontSize: '0.875rem',
                                textTransform: 'uppercase',
                                letterSpacing: '0.05em',
                            },
                        },
                        cells: {
                            style: {
                                fontSize: '0.90rem',
                                color: '#1e293b', // secondary-800
                                paddingLeft: '16px',
                                paddingRight: '16px',
                            },
                        },
                    }}
                />
            </div>
        </div>
    );
};

export default DepartmentList;

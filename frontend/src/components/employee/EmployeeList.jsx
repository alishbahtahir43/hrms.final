import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import DataTable from "react-data-table-component";
import { useAuth } from "../../context/authContext";

const EmployeeList = () => {
    const [employees, setEmployees] = useState([]);
    const [empLoading, setEmpLoading] = useState(false);
    const [filteredEmployees, setFilteredEmployees] = useState([]);
    const navigate = useNavigate();
    const { user } = useAuth();

    // Determine the base path based on user role
    const basePath = user?.role === "hr" ? "/hr-dashboard" : "/admin-dashboard";

    const handleDelete = async (id) => {
        const confirm = window.confirm("Are you sure you want to delete this employee?");
        if (confirm) {
            try {
                const response = await axios.delete(
                    `http://localhost:5000/api/employee/${id}`,
                    {
                        headers: {
                            Authorization: `Bearer ${localStorage.getItem("token")}`,
                        },
                    }
                );
                if (response.data.success) {
                    setEmployees(employees.filter((emp) => emp._id !== id));
                    setFilteredEmployees(filteredEmployees.filter((emp) => emp._id !== id));
                }
            } catch (error) {
                if (error.response && !error.response.data.success) {
                    alert(error.response.data.error);
                }
            }
        }
    };

    const columns = [
        {
            name: "S No",
            selector: (row) => row.sno,
            width: "70px",
        },
        {
            name: "Name",
            selector: (row) => row.name,
            sortable: true,
        },
        {
            name: "Department",
            selector: (row) => row.dep_name,
            sortable: true,
        },
        {
            name: "DOB",
            selector: (row) => row.dob,
            sortable: true,
        },
        {
            name: "Action",
            selector: (row) => row.action,
            width: "250px",
        },
    ];

    const fetchEmployees = async () => {
        setEmpLoading(true);
        try {
            const response = await axios.get(
                "http://localhost:5000/api/employee",
                {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem("token")}`,
                    },
                }
            );
            if (response.data.success) {
                let sno = 1;
                const data = response.data.employees.map((emp) => ({
                    _id: emp._id,
                    sno: sno++,
                    name: emp.userId.name,
                    dep_name: emp.department.dep_name,
                    dob: new Date(emp.dob).toLocaleDateString(),
                    action: (
                        <div className="flex space-x-2">
                            <Link
                                to={`${basePath}/employees/${emp._id}`}
                                className="px-3 py-1.5 bg-indigo-50 text-indigo-600 rounded-md hover:bg-indigo-100 transition font-medium border border-indigo-200"
                            >
                                View
                            </Link>
                            <Link
                                to={`${basePath}/employees/edit/${emp._id}`}
                                className="px-3 py-1.5 bg-blue-50 text-blue-600 rounded-md hover:bg-blue-100 transition font-medium border border-blue-200"
                            >
                                Edit
                            </Link>
                            <button
                                className="px-3 py-1.5 bg-rose-50 text-rose-600 rounded-md hover:bg-rose-100 transition font-medium border border-rose-200"
                                onClick={() => handleDelete(emp._id)}
                            >
                                Delete
                            </button>
                        </div>
                    ),
                }));
                setEmployees(data);
                setFilteredEmployees(data);
            }
        } catch (error) {
            if (error.response && !error.response.data.success) {
                alert(error.response.data.error);
            }
        } finally {
            setEmpLoading(false);
        }
    };

    useEffect(() => {
        if (user) {
            fetchEmployees();
        }
    }, [user, basePath]); // Added dependencies to re-run if needed

    const filterEmployees = (e) => {
        const records = employees.filter((emp) =>
            emp.name.toLowerCase().includes(e.target.value.toLowerCase())
        );
        setFilteredEmployees(records);
    };

    if (!user) return <div>Loading...</div>;

    return (
        <div className="p-6">
            <div className="text-center mb-6">
                <h3 className="text-3xl font-bold font-display text-secondary-900 tracking-tight">Manage Employees</h3>
            </div>
            <div className="flex justify-between items-center mb-6">
                <input
                    type="text"
                    placeholder="Search by Name"
                    className="px-4 py-2 border border-secondary-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 w-64 shadow-sm transition-all"
                    onChange={filterEmployees}
                />
                <Link
                    to={`${basePath}/add-employee`}
                    className="px-5 py-2.5 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition font-medium text-sm shadow-md hover:shadow-lg transform hover:-translate-y-0.5 duration-300"
                >
                    Add New Employee
                </Link>
            </div>
            <div className="bg-white rounded-xl shadow-md overflow-hidden border border-secondary-100">
                <DataTable
                    columns={columns}
                    data={filteredEmployees}
                    pagination
                    progressPending={empLoading}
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

export default EmployeeList;

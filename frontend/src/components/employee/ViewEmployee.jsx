import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

const ViewEmployee = () => {
    const { id } = useParams();
    const [employee, setEmployee] = useState(null);

    useEffect(() => {
        const fetchEmployee = async () => {
            try {
                const response = await axios.get(
                    `http://localhost:5000/api/employee/${id}`,
                    {
                        headers: {
                            Authorization: `Bearer ${localStorage.getItem("token")}`,
                        },
                    }
                );
                if (response.data.success) {
                    setEmployee(response.data.employee);
                }
            } catch (error) {
                if (error.response && !error.response.data.success) {
                    alert(error.response.data.error);
                }
            }
        };
        fetchEmployee();
    }, [id]);

    if (!employee) {
        return <div className="flex justify-center items-center h-full">Loading...</div>;
    }

    return (
        <div className="max-w-3xl mx-auto mt-10 bg-white p-8 rounded-2xl shadow-lg border border-secondary-100">
            <h2 className="text-3xl font-bold mb-8 text-center text-secondary-900 font-display">
                Employee Details
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                    <img src={`http://localhost:5000/${employee.userId.profileImage}`} className="rounded-full border-4 border-primary-100 w-24 h-24 object-cover mb-4" alt="" />
                    <p className="text-sm font-bold text-secondary-500 uppercase tracking-wide">Name</p>
                    <p className="text-xl font-semibold text-secondary-900">
                        {employee.userId.name}
                    </p>
                </div>
                <div>
                    <p className="text-sm font-bold text-secondary-500 uppercase tracking-wide">Email</p>
                    <p className="text-lg font-medium text-secondary-800">
                        {employee.userId.email}
                    </p>
                </div>
                <div>
                    <p className="text-sm font-bold text-secondary-500 uppercase tracking-wide">Employee ID</p>
                    <p className="text-lg font-medium text-secondary-800">
                        {employee.employeeId}
                    </p>
                </div>
                <div>
                    <p className="text-sm font-bold text-secondary-500 uppercase tracking-wide">Date of Birth</p>
                    <p className="text-lg font-medium text-secondary-800">
                        {new Date(employee.dob).toLocaleDateString()}
                    </p>
                </div>
                <div>
                    <p className="text-sm font-bold text-secondary-500 uppercase tracking-wide">Gender</p>
                    <p className="text-lg font-medium text-secondary-800 capitalize">{employee.gender}</p>
                </div>
                <div>
                    <p className="text-sm font-bold text-secondary-500 uppercase tracking-wide">Department</p>
                    <p className="text-lg font-medium text-secondary-800">
                        {employee.department.dep_name}
                    </p>
                </div>
                <div>
                    <p className="text-sm font-bold text-secondary-500 uppercase tracking-wide">Marital Status</p>
                    <p className="text-lg font-medium text-secondary-800 capitalize">
                        {employee.maritalStatus}
                    </p>
                </div>
                <div>
                    <p className="text-sm font-bold text-secondary-500 uppercase tracking-wide">Salary</p>
                    <p className="text-lg font-medium text-secondary-800 font-mono">${employee.salary}</p>
                </div>
            </div>
        </div>
    );
};

export default ViewEmployee;

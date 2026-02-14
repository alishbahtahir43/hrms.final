import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import axios from 'axios'
import { useAuth } from '../../context/authContext'

const EmployeeProfile = () => {
    const { user } = useAuth()
    const [employee, setEmployee] = useState(null)

    useEffect(() => {
        const fetchEmployee = async () => {
            try {
                // If user is logged in, fetch their employee details.
                // Assuming employee routes can handle fetching by userId if passed or we have a specific endpoint.
                // Since there isn't a dedicated "me" endpoint in the provided Plan, we'll try to fetch by ID or use a new logic.
                // The implementation plan suggested modifying employeeController to add "getEmployeeByUserId".
                // For now, let's assume we can fetch by ID if we know the employee ID, OR we need the backend change.
                // Wait, the ViewEmployee uses /api/employee/:id. If we don't have the Employee ID in the frontend User object, we need to find it first.
                // Or we can modify the backend to accept "me" or similar.

                // Let's try to fetch all employees and find the one matching user._id. This is inefficient but works without backend changes if the list isn't huge.
                // BETTER: Add a backend endpoint /api/employee/detail/:id where :id can be userId.
                const response = await axios.get(
                    `http://localhost:5000/api/employee/${user._id}`,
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

        if (user) {
            fetchEmployee();
        }
    }, [user]);

    if (!employee) {
        return <div className="flex justify-center items-center h-full">Loading...</div>;
    }

    return (
        <div className="max-w-3xl mx-auto mt-10 bg-white p-8 rounded-2xl shadow-lg border border-secondary-100">
            <h2 className="text-3xl font-bold mb-8 text-center text-secondary-900 font-display">
                My Profile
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
    )
}

export default EmployeeProfile

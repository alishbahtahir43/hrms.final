import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const AddDepartment = () => {
    const [department, setDepartment] = useState({
        dep_name: "",
        description: "",
    });
    const navigate = useNavigate();

    const handleChange = (e) => {
        const { name, value } = e.target;
        setDepartment({ ...department, [name]: value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await axios.post(
                "http://localhost:5000/api/department/add",
                department,
                {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem("token")}`,
                    },
                }
            );
            if (response.data.success) {
                navigate("/admin-dashboard/departments");
            }
        } catch (error) {
            if (error.response && !error.response.data.success) {
                alert(error.response.data.error);
            }
        }
    };

    return (
        <div className="max-w-3xl mx-auto mt-10 bg-white p-8 rounded-2xl shadow-lg border border-secondary-100">
            <h2 className="text-3xl font-bold mb-8 text-center text-secondary-900 font-display">Add New Department</h2>
            <form onSubmit={handleSubmit}>
                <div className="mb-6">
                    <label
                        htmlFor="dep_name"
                        className="block text-sm font-medium text-secondary-700 mb-2"
                    >
                        Department Name
                    </label>
                    <input
                        type="text"
                        name="dep_name"
                        placeholder="Enter Department Name"
                        className="w-full px-4 py-3 border border-secondary-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all placeholder-secondary-400"
                        onChange={handleChange}
                        required
                    />
                </div>
                <div className="mb-6">
                    <label
                        htmlFor="description"
                        className="block text-sm font-medium text-secondary-700 mb-2"
                    >
                        Description
                    </label>
                    <textarea
                        name="description"
                        placeholder="Enter Description"
                        className="w-full px-4 py-3 border border-secondary-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all placeholder-secondary-400 h-32 resize-none"
                        onChange={handleChange}
                    />
                </div>
                <button
                    type="submit"
                    className="w-full bg-primary-600 text-white font-bold py-3 rounded-lg hover:bg-primary-700 transition shadow-md hover:shadow-lg transform hover:-translate-y-0.5 duration-300"
                >
                    Add Department
                </button>
            </form>
        </div>
    );
};

export default AddDepartment;

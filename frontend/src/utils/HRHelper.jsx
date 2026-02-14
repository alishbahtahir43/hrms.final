import axios from "axios";
import { useNavigate } from "react-router-dom";

export const columns = [
    {
        name: "S No",
        selector: (row) => row.sno,
        width: "70px",
    },
    {
        name: "Name",
        selector: (row) => row.name,
        sortable: true,
        width: "150px",
    },
    {
        name: "Email",
        selector: (row) => row.email,
        width: "250px",
    },
    {
        name: "Action",
        selector: (row) => row.action,
        center: true,
    },
];

export const HRButtons = ({ Id }) => {
    const navigate = useNavigate();

    const handleEdit = (id) => {
        navigate(`/admin-dashboard/hr/${id}`);
    };

    const handleDelete = async (id) => {
        const confirm = window.confirm("Are you sure you want to delete this HR?");
        if (confirm) {
            try {
                const response = await axios.delete(
                    `http://localhost:5000/api/hr/${id}`,
                    {
                        headers: {
                            Authorization: `Bearer ${localStorage.getItem("token")}`,
                        },
                    }
                );
                if (response.data.success) {
                    window.location.reload();
                }
            } catch (error) {
                if (error.response && !error.response.data.success) {
                    alert(error.response.data.error);
                }
            }
        }
    };

    return (
        <div className="flex space-x-3">
            <button
                className="px-3 py-1 bg-teal-600 text-white"
                onClick={() => handleEdit(Id)}
            >
                Edit
            </button>
            <button
                className="px-3 py-1 bg-red-600 text-white"
                onClick={() => handleDelete(Id)}
            >
                Delete
            </button>
        </div>
    );
};

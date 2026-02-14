import React, { useEffect, useState } from 'react'
import { useAuth } from '../../context/authContext'
import axios from 'axios'

const HRProfile = () => {
    const { user } = useAuth();
    const [hr, setHr] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchHr = async () => {
            try {
                const response = await axios.get(
                    `http://localhost:5000/api/hr/${user._id}`,
                    {
                        headers: {
                            Authorization: `Bearer ${localStorage.getItem("token")}`,
                        },
                    }
                );
                if (response.data.success) {
                    setHr(response.data.user);
                }
            } catch (error) {
                console.error("Error fetching HR profile:", error);
            } finally {
                setLoading(false);
            }
        };

        if (user) {
            fetchHr();
        }
    }, [user]);

    if (loading) return <div>Loading...</div>

    if (!hr) return <div>No HR Profile Found</div>

    return (
        <div className="max-w-3xl mx-auto mt-10 bg-white p-8 rounded-2xl shadow-lg border border-secondary-100">
            <h2 className="text-3xl font-bold mb-8 text-center text-secondary-900 font-display">
                Profile Details
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className='flex justify-center md:justify-start'>
                    <img
                        src={`http://localhost:5000/${hr.profileImage}`}
                        alt=""
                        className="rounded-full border-4 border-primary-100 w-48 h-48 object-cover mb-4 shadow-sm"
                    />
                </div>
                <div className='content-center space-y-4'>
                    <div>
                        <p className="text-sm font-bold text-secondary-500 uppercase tracking-wide">Name</p>
                        <p className="text-xl font-semibold text-secondary-900">{hr.name}</p>
                    </div>
                    <div>
                        <p className="text-sm font-bold text-secondary-500 uppercase tracking-wide">Email</p>
                        <p className="text-lg font-medium text-secondary-800">{hr.email}</p>
                    </div>
                    <div>
                        <p className="text-sm font-bold text-secondary-500 uppercase tracking-wide">Role</p>
                        <p className="text-lg font-medium text-secondary-800 capitalize">{hr.role}</p>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default HRProfile

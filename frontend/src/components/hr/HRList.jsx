import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import axios from 'axios'
import DataTable from 'react-data-table-component'
import { columns, HRButtons } from '../../utils/HRHelper'

const HRList = () => {
    const [hrs, setHrs] = useState([])
    const [hrLoading, setHrLoading] = useState(false)
    const [filteredHrs, setFilteredHrs] = useState([])

    useEffect(() => {
        const fetchHRs = async () => {
            setHrLoading(true)
            try {
                const response = await axios.get('http://localhost:5000/api/hr', {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem('token')}`
                    }
                })
                if (response.data.success) {
                    let sno = 1;
                    const data = await response.data.hrs.map((hr) => (
                        {
                            _id: hr._id,
                            sno: sno++,
                            name: hr.name,
                            email: hr.email,
                            action: (<HRButtons Id={hr._id} />),
                        }
                    ));
                    setHrs(data);
                    setFilteredHrs(data);
                }
            } catch (error) {
                if (error.response && !error.response.data.success) {
                    alert(error.response.data.error)
                }
            } finally {
                setHrLoading(false)
            }
        };
        fetchHRs();
    }, []);

    const handleFilter = (e) => {
        const records = hrs.filter((hr) => (
            hr.name.toLowerCase().includes(e.target.value.toLowerCase())
        ))
        setFilteredHrs(records)
    }

    return (
        <div className='p-6'>
            <div className="text-center">
                <h3 className="text-2xl font-bold">Manage HR</h3>
            </div>
            <div className="flex justify-between items-center">
                <input
                    type="text"
                    placeholder="Search By Name"
                    className="px-4 py-0.5 border"
                    onChange={handleFilter}
                />
                <Link to="/admin-dashboard/add-hr" className="px-4 py-1 bg-teal-600 rounded text-white">Add New HR</Link>
            </div>
            <div className='mt-5'>
                <DataTable columns={columns} data={filteredHrs} pagination />
            </div>
        </div>
    )
}

export default HRList

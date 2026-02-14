import React from 'react'
import { NavLink } from 'react-router-dom'
import { FaBuilding, FaCalendarAlt, FaCogs, FaMoneyBillWave, FaTachometerAlt, FaUsers } from 'react-icons/fa'

const HRSidebar = ({ isOpen }) => {
    return (
        <div className={`fixed inset-y-0 left-0 bg-secondary-900 text-white w-64 transform ${isOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0 transition-transform duration-300 ease-in-out z-30 shadow-2xl`}>
            <div className='bg-primary-600 h-16 flex items-center justify-center shadow-md'>
                <h3 className='text-2xl text-center font-pacific tracking-wider'>HR Panel</h3>
            </div>
            <div className="px-4 py-6">
                <NavLink
                    to="/hr-dashboard"
                    className={({ isActive }) => `${isActive ? "bg-primary-600" : "hover:bg-primary-600/50"} flex items-center space-x-4 block py-3 px-4 rounded-xl transition-all duration-200`}
                    end
                >
                    <FaTachometerAlt className='text-xl' />
                    <span className="font-medium">Dashboard</span>
                </NavLink>
                <NavLink
                    to="/hr-dashboard/employees"
                    className={({ isActive }) => `${isActive ? "bg-primary-600" : "hover:bg-primary-600/50"} flex items-center space-x-4 block py-3 px-4 rounded-xl transition-all duration-200 mt-2`}
                >
                    <FaUsers className='text-xl' />
                    <span className="font-medium">Employees</span>
                </NavLink>
                <NavLink
                    to="/hr-dashboard/leaves"
                    className={({ isActive }) => `${isActive ? "bg-primary-600" : "hover:bg-primary-600/50"} flex items-center space-x-4 block py-3 px-4 rounded-xl transition-all duration-200 mt-2`}
                >
                    <FaCalendarAlt className='text-xl' />
                    <span className="font-medium">Leaves</span>
                </NavLink>
                <NavLink
                    to="/hr-dashboard/departments"
                    className={({ isActive }) => `${isActive ? "bg-primary-600" : "hover:bg-primary-600/50"} flex items-center space-x-4 block py-3 px-4 rounded-xl transition-all duration-200 mt-2`}
                >
                    <FaBuilding className='text-xl' />
                    <span className="font-medium">Departments</span>
                </NavLink>
            </div>
        </div>
    )
}

export default HRSidebar

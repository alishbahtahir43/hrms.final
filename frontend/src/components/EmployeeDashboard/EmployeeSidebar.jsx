import { NavLink } from "react-router-dom";
import { EmployeeSidebar as SidebarItems } from "../../utils/EmployeeSidebar";

const EmployeeSidebar = ({ isOpen }) => {
    return (
        <div className={`bg-secondary-900 text-white h-screen fixed left-0 top-0 bottom-0 w-64 shadow-2xl z-50 transition-transform duration-300 ${isOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0`}>
            <div className="bg-primary-600 h-20 flex items-center justify-center shadow-md mb-6">
                <h3 className="text-3xl font-pacific text-center text-white tracking-wide">Employee MS</h3>
            </div>
            <div className="px-3 space-y-2">
                {SidebarItems.map((item) => (
                    <NavLink
                        key={item.name}
                        to={item.path}
                        className={({ isActive }) =>
                            `${isActive ? "bg-gradient-to-r from-primary-600 to-primary-500 shadow-lg translate-x-1" : "hover:bg-secondary-800 hover:translate-x-1"
                            } flex items-center space-x-4 py-3.5 px-5 rounded-xl transition-all duration-300 font-medium`
                        }
                        end
                    >
                        <item.icon className="text-xl" />
                        <span className="text-base tracking-wide">{item.name}</span>
                    </NavLink>
                ))}
            </div>
        </div>
    );
};

export default EmployeeSidebar;

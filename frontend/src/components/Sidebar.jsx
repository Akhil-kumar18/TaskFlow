import { NavLink } from 'react-router-dom';
import { useState } from 'react';

const Sidebar = () => {
    const [isCollapsed, setIsCollapsed] = useState(false);

    const toggleSidebar = () => {
        setIsCollapsed(!isCollapsed);
    };

    return (
        <>
            <button
                className="btn btn-primary sidebar-toggle d-lg-none"
                onClick={toggleSidebar}
            >
                <i className="bi bi-list"></i>
            </button>

            <div className={`sidebar ${isCollapsed ? 'collapsed' : ''}`}>
                <div className="sidebar-header">
                    <button
                        className="btn btn-link text-white d-lg-none"
                        onClick={toggleSidebar}
                    >
                        <i className="bi bi-x-lg"></i>
                    </button>
                </div>

                <ul className="nav flex-column">
                    <li className="nav-item">
                        <NavLink
                            to="/dashboard"
                            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                            onClick={() => setIsCollapsed(true)}
                        >
                            <i className="bi bi-house-door me-2"></i>
                            <span>Dashboard</span>
                        </NavLink>
                    </li>
                    <li className="nav-item">
                        <NavLink
                            to="/tasks"
                            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                            onClick={() => setIsCollapsed(true)}
                        >
                            <i className="bi bi-list-task me-2"></i>
                            <span>Tasks</span>
                        </NavLink>
                    </li>
                    <li className="nav-item">
                        <NavLink
                            to="/profile"
                            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                            onClick={() => setIsCollapsed(true)}
                        >
                            <i className="bi bi-person me-2"></i>
                            <span>Profile</span>
                        </NavLink>
                    </li>
                </ul>
            </div>

            {!isCollapsed && <div className="sidebar-overlay d-lg-none" onClick={toggleSidebar}></div>}
        </>
    );
};

export default Sidebar;

import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Navbar = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    return (
        <nav className="navbar navbar-expand-lg navbar-dark bg-primary fixed-top shadow-sm">
            <div className="container-fluid">
                <a className="navbar-brand fw-bold" href="/dashboard">
                    <i className="bi bi-check2-square me-2"></i>
                    TaskFlow
                </a>

                <div className="d-flex align-items-center">
                    <div className="dropdown">
                        <button
                            className="btn btn-link text-white text-decoration-none dropdown-toggle d-flex align-items-center"
                            type="button"
                            id="userDropdown"
                            data-bs-toggle="dropdown"
                            aria-expanded="false"
                        >
                            <div className="avatar-circle me-2">
                                {user?.name?.charAt(0).toUpperCase()}
                            </div>
                            <span className="d-none d-md-inline">{user?.name}</span>
                        </button>
                        <ul className="dropdown-menu dropdown-menu-end" aria-labelledby="userDropdown">
                            <li>
                                <span className="dropdown-item-text">
                                    <small className="text-muted">{user?.email}</small>
                                </span>
                            </li>
                            <li><hr className="dropdown-divider" /></li>
                            <li>
                                <button className="dropdown-item" onClick={handleLogout}>
                                    <i className="bi bi-box-arrow-right me-2"></i>
                                    Logout
                                </button>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;

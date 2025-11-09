import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Navbar.css';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="container">
        <div className="navbar-content">
          <Link to="/dashboard" className="navbar-brand">
            Equipment Lending Portal
          </Link>
          <div className="navbar-links">
            {user ? (
              <>
                <Link to="/dashboard">Dashboard</Link>
                <Link to="/equipment">Equipment</Link>
                <Link to="/my-requests">My Requests</Link>
                {['staff', 'admin'].includes(user.role) && (
                  <Link to="/requests">Manage Requests</Link>
                )}
                {user.role === 'admin' && (
                  <Link to="/equipment/manage">Manage Equipment</Link>
                )}
                <span className="navbar-user">Welcome, {user.name}</span>
                <span className="navbar-role">({user.role})</span>
                <button onClick={handleLogout} className="btn btn-secondary">
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login">Login</Link>
                <Link to="/register">Register</Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;


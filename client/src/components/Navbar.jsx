import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Navbar.css';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  return (
    <nav className="navbar">
      <div className="brand">SkillForge</div>
      <div className="nav-links">
        <NavLink to="/dashboard">Dashboard</NavLink>
        <NavLink to="/assessment">Assessments</NavLink>
        <NavLink to="/leaderboard">Leaderboard</NavLink>
        <NavLink to="/profile">Profile</NavLink>
      </div>
      <div className="nav-actions">
        {user ? (
          <>
            <span className="user-chip">{user.username}</span>
            <button className="btn-secondary" onClick={handleLogout}>Logout</button>
          </>
        ) : (
          <NavLink to="/">Login</NavLink>
        )}
      </div>
    </nav>
  );
};

export default Navbar;

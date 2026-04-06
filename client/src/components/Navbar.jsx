import React, { useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import $ from 'jquery';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  // jQuery hover animation on nav links
  useEffect(() => {
    $('.nav-link-custom').on('mouseenter', function () {
      $(this).animate({ opacity: 0.7 }, 150);
    }).on('mouseleave', function () {
      $(this).animate({ opacity: 1 }, 150);
    });
    return () => $('.nav-link-custom').off('mouseenter mouseleave');
  }, []);

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="skillforge-nav d-flex align-items-center 
                    justify-content-between sticky-top">
      {/* Logo */}
      <Link to="/dashboard" className="skillforge-logo">
        Skill<span>Forge</span>
      </Link>

      {/* Nav Links */}
      {user && (
        <div className="d-flex align-items-center gap-2">
          <Link
            to="/dashboard"
            className={`nav-link-custom btn btn-sm ${
              isActive('/dashboard') 
                ? 'btn-success' 
                : 'btn-outline-secondary'
            }`}
          >
            <i className="bi bi-speedometer2 me-1"></i>
            Dashboard
          </Link>

          <Link
            to="/assessment"
            className={`nav-link-custom btn btn-sm ${
              isActive('/assessment') 
                ? 'btn-success' 
                : 'btn-outline-secondary'
            }`}
          >
            <i className="bi bi-clipboard-check me-1"></i>
            Assess
          </Link>

          <Link
            to="/leaderboard"
            className={`nav-link-custom btn btn-sm ${
              isActive('/leaderboard') 
                ? 'btn-success' 
                : 'btn-outline-secondary'
            }`}
          >
            <i className="bi bi-trophy me-1"></i>
            Board
          </Link>

          <Link
            to="/profile"
            className={`nav-link-custom btn btn-sm ${
              isActive('/profile') 
                ? 'btn-success' 
                : 'btn-outline-secondary'
            }`}
          >
            <i className="bi bi-person-circle me-1"></i>
            {user.username}
          </Link>

          <button
            className="btn btn-sm btn-outline-danger"
            onClick={handleLogout}
          >
            <i className="bi bi-box-arrow-right me-1"></i>
            Logout
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
import { NavLink } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => (
  <nav className="navbar">
    <NavLink to="/dashboard">Dashboard</NavLink>
    <NavLink to="/assessment">Assessment</NavLink>
    <NavLink to="/leaderboard">Leaderboard</NavLink>
    <NavLink to="/profile">Profile</NavLink>
  </nav>
);

export default Navbar;

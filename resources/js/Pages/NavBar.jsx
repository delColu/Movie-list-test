import { Link } from 'react-router-dom';
import React from 'react';
import './css/NavBar.css';


function NavBar() {
  return (
    <nav className="navbar">
        <div>
            <h1 className="navbar-brand">Movie List</h1>
        </div>
        <div className='navbar-links'>
            <Link to="/" className="nav-link">Home</Link>
            <Link to="/Favorites" className="nav-link">Favorites</Link>
      </div>
    </nav>
  );
}
export default NavBar;
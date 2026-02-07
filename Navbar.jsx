import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FiHome, FiUser, FiLogOut, FiLogIn, FiEdit } from 'react-icons/fi';

const Navbar = ({ isAuthenticated, onLogout }) => {
  const location = useLocation();
  
  return (
    <nav className="navbar">
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        <FiHome size={24} />
        <h1>My E-Portfolio</h1>
      </div>
      
      <div className="nav-links">
        <Link to="/" style={{ 
          display: 'flex', 
          alignItems: 'center', 
          gap: '5px',
          backgroundColor: location.pathname === '/' ? 'rgba(255,255,255,0.2)' : 'transparent'
        }}>
          <FiHome /> Home
        </Link>
        
        {isAuthenticated ? (
          <>
            <Link to="/admin" style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: '5px',
              backgroundColor: location.pathname === '/admin' ? 'rgba(255,255,255,0.2)' : 'transparent'
            }}>
              <FiEdit /> Admin Panel
            </Link>
            
            <button 
              onClick={onLogout} 
              className="btn btn-danger"
              style={{ display: 'flex', alignItems: 'center', gap: '5px' }}
            >
              <FiLogOut /> Logout
            </button>
          </>
        ) : (
          <Link to="/login" style={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: '5px',
            backgroundColor: location.pathname === '/login' ? 'rgba(255,255,255,0.2)' : 'transparent'
          }}>
            <FiLogIn /> Admin Login
          </Link>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
// src/components/Navbar.jsx
import React, { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { isLoggedIn, getCurrentUser, logout } from '../../utils/auth';

function Navbar() {
  const [userLoggedIn, setUserLoggedIn] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);

  // Check login status on component mount and when localStorage changes
  useEffect(() => {
    const checkLoginStatus = () => {
      const loggedIn = isLoggedIn();
      const user = getCurrentUser();
      setUserLoggedIn(loggedIn);
      setCurrentUser(user);
    };

    // Check initially
    checkLoginStatus();

    // Listen for localStorage changes (when user logs in/out in another tab)
    const handleStorageChange = () => {
      checkLoginStatus();
    };

    window.addEventListener('storage', handleStorageChange);
    
    // Also check on focus (when user comes back to the tab)
    window.addEventListener('focus', checkLoginStatus);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('focus', checkLoginStatus);
    };
  }, []);

  const handleLogout = () => {
    logout();
    setUserLoggedIn(false);
    setCurrentUser(null);
  };

  return (
    <nav className='bg-blue-950 py-4 px-8 flex justify-between items-center shadow-md'>
      <h1 className='font-bold text-2xl text-gray-200'>
        <NavLink to="/" className="hover:text-yellow-300 transition duration-200">
          Food Blog
        </NavLink>
      </h1>

      <ul className='flex gap-8 font-semibold text-lg items-center'>
        {/* Home link - always visible */}
        <li>
          <NavLink 
            to="/" 
            className={({ isActive }) => 
              isActive 
                ? "text-yellow-300" 
                : "text-gray-300 hover:text-white transition duration-200"
            }
          >
            Home
          </NavLink>
        </li>

        {/* Protected links - only show when logged in */}
        {userLoggedIn && (
          <>
            <li>
              <NavLink 
                to="/my-recipe" 
                className={({ isActive }) => 
                  isActive 
                    ? "text-yellow-300" 
                    : "text-gray-300 hover:text-white transition duration-200"
                }
              >
                My Recipes
              </NavLink>
            </li>
            <li>
              <NavLink 
                to="/favorites" 
                className={({ isActive }) => 
                  isActive 
                    ? "text-yellow-300" 
                    : "text-gray-300 hover:text-white transition duration-200"
                }
              >
                Favorites
              </NavLink>
            </li>
          </>
        )}
        
        {userLoggedIn ? (
          <li className="flex items-center gap-4">
            <span className="text-gray-300 text-sm">
              Welcome, {currentUser?.name || currentUser?.email || 'User'}
            </span>
            <button 
              onClick={handleLogout}
              className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded transition duration-200"
            >
              Logout
            </button>
          </li>
        ) : (
          <li>
            <NavLink 
              to="/login" 
              className={({ isActive }) => 
                isActive 
                  ? "text-yellow-300" 
                  : "bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded transition duration-200"
              }
            >
              Login
            </NavLink>
          </li>
        )}
      </ul>
    </nav>
  );
}

export default Navbar;
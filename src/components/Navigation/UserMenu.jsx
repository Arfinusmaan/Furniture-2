import React, { useState } from 'react';
import { User, LogIn, LogOut, Settings } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const UserMenu = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { user, login, logout, isAuthenticated } = useAuth();

  const handleLogin = () => {
    // Mock login
    login({
      id: '1',
      name: 'John Doe',
      email: 'john@example.com'
    });
    setIsOpen(false);
  };

  const handleAdminLogin = () => {
    // Mock admin login
    login({
      id: 'admin',
      name: 'Admin User',
      email: 'admin@furniture.com'
    });
    setIsOpen(false);
  };

  const handleLogout = () => {
    logout();
    setIsOpen(false);
  };

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="p-2 text-gray-700 hover:text-blue-600 transition-colors duration-200"
      >
        <User size={20} />
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-100 py-2 z-50">
          {isAuthenticated ? (
            <>
              <div className="px-4 py-2 border-b border-gray-100">
                <p className="text-sm font-medium text-gray-900">{user.name}</p>
                <p className="text-xs text-gray-500">{user.email}</p>
              </div>
              <button
                onClick={handleLogout}
                className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 flex items-center space-x-2"
              >
                <LogOut size={16} />
                <span>Sign Out</span>
              </button>
            </>
          ) : (
            <>
              <button
                onClick={handleLogin}
                className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 flex items-center space-x-2"
              >
                <LogIn size={16} />
                <span>Sign In as User</span>
              </button>
              <button
                onClick={handleAdminLogin}
                className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 flex items-center space-x-2"
              >
                <Settings size={16} />
                <span>Sign In as Admin</span>
              </button>
            </>
          )}
        </div>
      )}
    </div>
  );
};

export default UserMenu;
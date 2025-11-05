
import React from 'react';
import type { User } from '../types';
import { LogoutIcon } from './icons';

interface NavbarProps {
  user: User | null;
  onLogout: () => void;
  onNavigate: (view: 'login' | 'signup') => void;
}

const Navbar: React.FC<NavbarProps> = ({ user, onLogout, onNavigate }) => {
  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex-shrink-0">
            <a href="#" className="text-2xl font-bold text-blue-600">
              SocialConnect
            </a>
          </div>
          <div className="flex items-center space-x-4">
            {user ? (
              <>
                <span className="text-gray-700 hidden sm:block">Welcome, {user.name}!</span>
                <button
                  onClick={onLogout}
                  className="flex items-center text-gray-500 hover:text-blue-600 transition-colors duration-200"
                  aria-label="Logout"
                >
                  <LogoutIcon className="w-6 h-6" />
                   <span className="ml-2 hidden md:block">Logout</span>
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={() => onNavigate('login')}
                  className="text-gray-700 hover:text-blue-600 font-medium px-3 py-2 rounded-md transition-colors duration-200"
                >
                  Login
                </button>
                <button
                  onClick={() => onNavigate('signup')}
                  className="bg-blue-600 text-white font-medium px-4 py-2 rounded-md hover:bg-blue-700 transition-colors duration-200"
                >
                  Sign Up
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

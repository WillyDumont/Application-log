import React from 'react';
import { NavLink } from 'react-router-dom';
import { User } from '../types';

interface HeaderProps {
  user: User;
}

const Header: React.FC<HeaderProps> = ({ user }) => {
  const activeLinkClass = "text-white bg-primary-dark";
  const inactiveLinkClass = "text-gray-300 hover:bg-primary-light hover:text-white";

  return (
    <header className="bg-primary shadow-lg sticky top-0 z-50">
      <nav className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <NavLink to="/" className="text-white text-2xl font-bold">
              InnovateLogix
            </NavLink>
            <div className="hidden md:block ml-10">
              <div className="flex items-baseline space-x-4">
                <NavLink to="/" className={({ isActive }) => `${isActive ? activeLinkClass : inactiveLinkClass} px-3 py-2 rounded-md text-sm font-medium transition-colors`}>Accueil</NavLink>
                <NavLink to="/ideas" className={({ isActive }) => `${isActive ? activeLinkClass : inactiveLinkClass} px-3 py-2 rounded-md text-sm font-medium transition-colors`}>Idées & Interactions</NavLink>
                <NavLink to="/contacts" className={({ isActive }) => `${isActive ? activeLinkClass : inactiveLinkClass} px-3 py-2 rounded-md text-sm font-medium transition-colors`}>Contacts</NavLink>
              </div>
            </div>
          </div>
          <div className="hidden md:block">
            <div className="ml-4 flex items-center md:ml-6">
              <NavLink to="/profile" className="flex items-center text-white hover:text-gray-200">
                <span className="mr-3">{user.name}</span>
                <img className="h-8 w-8 rounded-full" src={user.avatar} alt="User avatar" />
              </NavLink>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;

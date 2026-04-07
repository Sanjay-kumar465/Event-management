import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { getRoleNavigationItems } from '../../utils/roleUtils';
import Icon from '../AppIcon';

const RoleBasedNavigation = ({ isMobile = false, onNavigate = null }) => {
  const { user } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const navigationItems = getRoleNavigationItems(user?.role);

  const handleNavigation = (path) => {
    navigate(path);
    if (onNavigate) {
      onNavigate();
    }
  };

  const isActivePath = (path) => {
    if (path === '/') {
      return location.pathname === '/';
    }
    return location.pathname.startsWith(path);
  };

  const baseClasses = isMobile 
    ? "flex items-center space-x-3 w-full px-3 py-3 rounded-md text-sm font-medium transition-colors duration-150" :"flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-colors duration-150";

  const activeClasses = isMobile
    ? "text-accent bg-primary/10" :"text-accent bg-primary/10";

  const inactiveClasses = isMobile
    ? "text-primary-foreground/80 hover:text-primary-foreground hover:bg-primary/10"
    : "text-primary-foreground/80 hover:text-primary-foreground hover:bg-primary/10";

  if (isMobile) {
    return (
      <div className="px-6 py-4 space-y-2">
        {navigationItems.map((item) => (
          <button
            key={item.path}
            onClick={() => handleNavigation(item.path)}
            className={`${baseClasses} ${
              isActivePath(item.path) ? activeClasses : inactiveClasses
            }`}
          >
            <Icon name={item.icon} size={18} />
            <span>{item.label}</span>
          </button>
        ))}
      </div>
    );
  }

  return (
    <nav className="hidden md:flex items-center space-x-8">
      {navigationItems.map((item) => (
        <button
          key={item.path}
          onClick={() => handleNavigation(item.path)}
          className={`${baseClasses} ${
            isActivePath(item.path) ? activeClasses : inactiveClasses
          }`}
        >
          <Icon name={item.icon} size={16} />
          <span>{item.label}</span>
        </button>
      ))}
    </nav>
  );
};

export default RoleBasedNavigation;
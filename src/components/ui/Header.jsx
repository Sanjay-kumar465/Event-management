import React, { useState, useRef, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { getRoleColor, getRoleDisplayName } from '../../utils/roleUtils';
import RoleBasedNavigation from './RoleBasedNavigation';
import Icon from '../AppIcon';
import ThemeToggle from './ThemeToggle';

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const { user, logout } = useAuth();
  const location = useLocation();
  const userMenuRef = useRef(null);

  const userMenuItems = [
    { label: 'Profile Settings', path: '/profile-settings', icon: 'Settings' },
    { label: 'Help & Support', path: '/help', icon: 'HelpCircle' },
    { label: 'Sign Out', action: 'logout', icon: 'LogOut' },
  ];

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (userMenuRef.current && !userMenuRef.current.contains(event.target)) {
        setIsUserMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleUserMenuAction = (item) => {
    if (item.action === 'logout') {
      logout();
    } else {
      // This would use navigate but we'll handle it in RoleBasedNavigation console.log('Navigate to:', item.path);
    }
    setIsUserMenuOpen(false);
  };

  const handleMobileNavigation = () => {
    setIsMobileMenuOpen(false);
  };

  const getUserInitials = (email) => {
    if (!email) return 'U';
    const parts = email.split('@')[0].split('.');
    if (parts.length >= 2) {
      return (parts[0][0] + parts[1][0]).toUpperCase();
    }
    return email[0].toUpperCase();
  };

  const getUserDisplayName = (email) => {
    if (!email) return 'User';
    const username = email.split('@')[0];
    return username.split('.').map(part => 
      part.charAt(0).toUpperCase() + part.slice(1)
    ).join(' ');
  };

  const roleColor = getRoleColor(user?.role);
  const roleDisplay = getRoleDisplayName(user?.role);

  return (
    <header className="fixed top-0 left-0 right-0 z-1000 bg-primary border-b border-border nav-shadow">
      <div className="px-6">
        <div className="flex items-center justify-between h-15">
          {/* Logo */}
          <div className="flex items-center">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center">
                <Icon name="Calendar" size={20} color="white" />
              </div>
              <span className="text-xl font-semibold text-primary-foreground">
                EventHub Pro
              </span>
            </div>
          </div>

          {/* Desktop Navigation - Role Based */}
          <RoleBasedNavigation />

          {/* User Menu & Mobile Toggle */}
          <div className="flex items-center space-x-4">
            {/* Theme Toggle */}
            <ThemeToggle />

            {/* User Menu */}
            <div className="relative" ref={userMenuRef}>
              <button
                onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                className="flex items-center space-x-2 p-2 rounded-md text-primary-foreground/80 hover:text-primary-foreground hover:bg-primary/10 transition-colors duration-150"
              >
                <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center">
                  <span className="text-sm font-medium text-white">
                    {getUserInitials(user?.email)}
                  </span>
                </div>
                <Icon name="ChevronDown" size={16} />
              </button>

              {/* User Dropdown */}
              {isUserMenuOpen && (
                <div className="absolute right-0 mt-2 w-56 bg-popover border border-border rounded-md dropdown-shadow">
                  <div className="px-4 py-3 border-b border-border">
                    <p className="text-sm font-medium text-popover-foreground">
                      {getUserDisplayName(user?.email)}
                    </p>
                    <p className="text-xs text-muted-foreground">{user?.email}</p>
                    <div className="flex items-center space-x-2 mt-2">
                      <span className={`px-2 py-1 bg-${roleColor}-100 text-${roleColor}-800 rounded-full text-xs font-medium`}>
                        {roleDisplay}
                      </span>
                    </div>
                  </div>
                  <div className="py-1">
                    {userMenuItems.map((item) => (
                      <button
                        key={item.label}
                        onClick={() => handleUserMenuAction(item)}
                        className="flex items-center space-x-2 w-full px-4 py-2 text-sm text-popover-foreground hover:bg-muted transition-colors duration-150"
                      >
                        <Icon name={item.icon} size={16} />
                        <span>{item.label}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 rounded-md text-primary-foreground/80 hover:text-primary-foreground hover:bg-primary/10 transition-colors duration-150"
            >
              <Icon name={isMobileMenuOpen ? 'X' : 'Menu'} size={20} />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation - Role Based */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-primary border-t border-primary/20">
          <RoleBasedNavigation isMobile={true} onNavigate={handleMobileNavigation} />
        </div>
      )}
    </header>
  );
};

export default Header;
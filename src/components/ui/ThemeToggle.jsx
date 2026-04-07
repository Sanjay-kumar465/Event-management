import React from 'react';
import { useTheme } from '../../contexts/ThemeContext';
import Icon from '../AppIcon';

const ThemeToggle = ({ className = '', showLabel = false }) => {
  const { theme, toggleTheme, isDark } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className={`flex items-center space-x-2 p-2 rounded-md text-primary-foreground/80 hover:text-primary-foreground hover:bg-primary/10 transition-all duration-150 ${className}`}
      title={`Switch to ${isDark ? 'light' : 'dark'} mode`}
      aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
    >
      <div className="relative w-5 h-5 flex items-center justify-center">
        <Icon 
          name={isDark ? 'Sun' : 'Moon'} 
          size={18} 
          className="transition-transform duration-150 hover:scale-110" 
        />
      </div>
      {showLabel && (
        <span className="text-sm font-medium">
          {isDark ? 'Light' : 'Dark'} Mode
        </span>
      )}
    </button>
  );
};

export default ThemeToggle;
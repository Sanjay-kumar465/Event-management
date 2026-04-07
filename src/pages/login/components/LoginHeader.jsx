import React from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const LoginHeader = () => {
  const navigate = useNavigate();

  const handleLogoClick = () => {
    navigate('/');
  };

  return (
    <header className="relative z-10 bg-transparent">
      <div className="px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <button
            onClick={handleLogoClick}
            className="flex items-center space-x-3 group"
          >
            <div className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center group-hover:bg-accent/90 transition-colors duration-150">
              <Icon name="Calendar" size={24} color="white" />
            </div>
            <span className="text-2xl font-bold text-white group-hover:text-white/90 transition-colors duration-150">
              EventHub Pro
            </span>
          </button>

          {/* Navigation Links */}
          <nav className="hidden md:flex items-center space-x-6">
            <a
              href="#features"
              className="text-white/80 hover:text-white text-sm font-medium transition-colors duration-150"
            >
              Features
            </a>
            <a
              href="#pricing"
              className="text-white/80 hover:text-white text-sm font-medium transition-colors duration-150"
            >
              Pricing
            </a>
            <a
              href="#support"
              className="text-white/80 hover:text-white text-sm font-medium transition-colors duration-150"
            >
              Support
            </a>
            
            <Button
              variant="outline"
              size="sm"
              onClick={() => alert('Demo functionality would show product demo')}
              className="border-white/20 text-white hover:bg-white/10"
            >
              View Demo
            </Button>
          </nav>

          {/* Mobile Menu Button */}
          <button className="md:hidden p-2 text-white/80 hover:text-white transition-colors duration-150">
            <Icon name="Menu" size={24} />
          </button>
        </div>
      </div>
    </header>
  );
};

export default LoginHeader;
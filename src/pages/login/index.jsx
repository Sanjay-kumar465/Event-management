import React from 'react';
import { Helmet } from 'react-helmet';
import LoginBackground from './components/LoginBackground';
import LoginHeader from './components/LoginHeader';
import LoginForm from './components/LoginForm';
import TestCredentials from './components/TestCredentials';

const LoginPage = () => {
  return (
    <>
      <Helmet>
        <title>Sign In - EventHub Pro | Professional Event Management Platform</title>
        <meta name="description" content="Sign in to EventHub Pro to access your event management dashboard. Secure login for event organizers, planners, and managers." />
        <meta name="keywords" content="event management login, EventHub Pro signin, event organizer login, professional event platform" />
      </Helmet>

      <div className="min-h-screen bg-background relative overflow-hidden">
        {/* Background */}
        <LoginBackground />
        
        {/* Header */}
        <LoginHeader />
        
        {/* Main Content */}
        <main className="relative z-10 flex items-center justify-center min-h-[calc(100vh-80px)] px-6 py-12">
          <div className="w-full max-w-md">
            <LoginForm />
          </div>
        </main>
        
        {/* Test Credentials Panel */}
        <TestCredentials />
        
        {/* Footer */}
        <footer className="relative z-10 text-center py-6">
          <div className="text-white/60 text-sm">
            <p>&copy; {new Date().getFullYear()} EventHub Pro. All rights reserved.</p>
            <div className="flex items-center justify-center space-x-4 mt-2">
              <a href="#privacy" className="hover:text-white/80 transition-colors duration-150">
                Privacy Policy
              </a>
              <span>•</span>
              <a href="#terms" className="hover:text-white/80 transition-colors duration-150">
                Terms of Service
              </a>
              <span>•</span>
              <a href="#contact" className="hover:text-white/80 transition-colors duration-150">
                Contact
              </a>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
};

export default LoginPage;
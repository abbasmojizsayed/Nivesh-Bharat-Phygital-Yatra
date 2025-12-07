import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Menu, X, TrendingUp } from 'lucide-react';

export const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleNav = (path: string) => {
    setIsMenuOpen(false);
    navigate(path);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-primary/20 bg-background-light/80 backdrop-blur-md dark:bg-background-dark/80 px-4 py-3 md:px-10 lg:px-20">
      <div className="mx-auto flex max-w-7xl items-center justify-between">
        <Link to="/" className="flex items-center gap-2 transition-opacity hover:opacity-80">
          <div className="flex h-8 w-8 items-center justify-center rounded bg-primary/10 text-primary">
            <TrendingUp size={24} strokeWidth={3} />
          </div>
          <h2 className="text-lg font-bold leading-tight tracking-[-0.015em]">Nivesh Bharat Phygital Yatra</h2>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          <Link to="/" className="text-sm font-medium hover:text-primary transition-colors">Home</Link>
          <Link to="/about" className="text-sm font-medium hover:text-primary transition-colors">About Us</Link>
          <Link to="/workshops" className="text-sm font-medium hover:text-primary transition-colors">Workshops</Link>
          <Link to="/learning" className="text-sm font-medium hover:text-primary transition-colors">Dashboard</Link>
          <button 
            onClick={() => navigate('/signup')}
            className="flex h-10 items-center justify-center rounded-lg bg-primary px-6 text-sm font-bold text-black transition-transform hover:scale-105 active:scale-95"
          >
            Sign Up
          </button>
        </nav>

        {/* Mobile Menu Button */}
        <button 
          className="md:hidden p-2 text-primary"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Nav */}
      {isMenuOpen && (
        <div className="absolute left-0 top-full w-full border-b border-primary/20 bg-background-light dark:bg-background-dark md:hidden shadow-lg animate-in slide-in-from-top-2">
          <div className="flex flex-col p-4 space-y-4">
            <button onClick={() => handleNav('/')} className="text-left text-sm font-medium hover:text-primary">Home</button>
            <button onClick={() => handleNav('/about')} className="text-left text-sm font-medium hover:text-primary">About Us</button>
            <button onClick={() => handleNav('/workshops')} className="text-left text-sm font-medium hover:text-primary">Workshops</button>
            <button onClick={() => handleNav('/learning')} className="text-left text-sm font-medium hover:text-primary">Dashboard</button>
            <button 
              onClick={() => handleNav('/signup')}
              className="flex h-10 w-full items-center justify-center rounded-lg bg-primary text-sm font-bold text-black"
            >
              Sign Up
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
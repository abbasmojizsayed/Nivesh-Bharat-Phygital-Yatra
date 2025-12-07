import React from 'react';
import { Link } from 'react-router-dom';
import { TrendingUp } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-primary/20 bg-background-light dark:bg-background-dark px-4 py-10 md:px-10 lg:px-20">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-8 md:flex-row md:justify-between">
          <div className="max-w-xs space-y-4">
            <div className="flex items-center gap-2">
               <div className="flex h-6 w-6 items-center justify-center rounded bg-primary/10 text-primary">
                <TrendingUp size={16} strokeWidth={3} />
              </div>
              <h3 className="font-bold">Nivesh Bharat Phygital Yatra</h3>
            </div>
            <p className="text-sm opacity-70">
              Empowering Tier 2 India with financial knowledge, one investor at a time.
            </p>
          </div>
          
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            <div>
              <h4 className="font-bold mb-4">Company</h4>
              <ul className="space-y-2">
                <li><Link to="/about" className="text-sm opacity-80 hover:text-primary hover:opacity-100 transition-colors">About Us</Link></li>
                <li><Link to="/workshops" className="text-sm opacity-80 hover:text-primary hover:opacity-100 transition-colors">Workshops</Link></li>
                <li><a href="#" className="text-sm opacity-80 hover:text-primary hover:opacity-100 transition-colors">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Legal</h4>
              <ul className="space-y-2">
                <li><a href="#" className="text-sm opacity-80 hover:text-primary hover:opacity-100 transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="text-sm opacity-80 hover:text-primary hover:opacity-100 transition-colors">Terms</a></li>
                <li><a href="#" className="text-sm opacity-80 hover:text-primary hover:opacity-100 transition-colors">FAQs</a></li>
              </ul>
            </div>
          </div>
        </div>
        
        <div className="mt-10 border-t border-primary/10 pt-5 text-center text-xs opacity-60">
          <p>© 2025 Nivesh Bharat Phygital Yatra. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};
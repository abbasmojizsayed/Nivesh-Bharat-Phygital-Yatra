import React, { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const SignupPage: React.FC = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    city: 'Tier 2 City',
    goal: 'Learn Basics'
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, submit data here
    navigate('/learning');
  };

  return (
    <div className="flex min-h-[calc(100vh-80px)] items-center justify-center p-4">
      <div className="w-full max-w-md space-y-8 rounded-2xl border border-primary/20 bg-white/50 p-8 shadow-2xl backdrop-blur-xl dark:bg-white/5">
        <div className="text-center">
          <h1 className="text-3xl font-black tracking-tight">Join The Local Investor</h1>
          <p className="mt-2 text-sm opacity-60">Start your journey to financial freedom today.</p>
        </div>

        <div className="flex items-center justify-center gap-2">
          {[1, 2].map((i) => (
            <div key={i} className={`h-2 w-16 rounded-full transition-colors ${step >= i ? 'bg-primary' : 'bg-gray-200 dark:bg-gray-700'}`} />
          ))}
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {step === 1 ? (
            <div className="space-y-4 animate-in slide-in-from-right fade-in">
              <div className="space-y-2">
                <label className="text-sm font-bold">Full Name</label>
                <input 
                  type="text" 
                  required
                  className="w-full rounded-lg border border-gray-300 bg-transparent px-4 py-2.5 outline-none focus:border-primary focus:ring-1 focus:ring-primary dark:border-gray-600"
                  placeholder="John Doe"
                  value={formData.name}
                  onChange={e => setFormData({...formData, name: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold">Email Address</label>
                <input 
                  type="email" 
                  required
                  className="w-full rounded-lg border border-gray-300 bg-transparent px-4 py-2.5 outline-none focus:border-primary focus:ring-1 focus:ring-primary dark:border-gray-600"
                  placeholder="john@example.com"
                  value={formData.email}
                  onChange={e => setFormData({...formData, email: e.target.value})}
                />
              </div>
              <button 
                type="button" 
                onClick={() => setStep(2)}
                className="group flex w-full items-center justify-center gap-2 rounded-lg bg-primary py-3 font-bold text-black transition-transform active:scale-95"
              >
                Next Step <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
              </button>
            </div>
          ) : (
             <div className="space-y-4 animate-in slide-in-from-right fade-in">
              <div className="space-y-2">
                <label className="text-sm font-bold">Your City</label>
                <select 
                  className="w-full rounded-lg border border-gray-300 bg-transparent px-4 py-2.5 outline-none focus:border-primary focus:ring-1 focus:ring-primary dark:border-gray-600 dark:bg-gray-800"
                  value={formData.city}
                  onChange={e => setFormData({...formData, city: e.target.value})}
                >
                  <option>Jaipur</option>
                  <option>Indore</option>
                  <option>Lucknow</option>
                  <option>Chandigarh</option>
                  <option>Bhopal</option>
                  <option>Other Tier 2 City</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold">Primary Goal</label>
                <div className="grid grid-cols-2 gap-3">
                  {['Learn Basics', 'Virtual Trading', 'Networking', 'Expert Advice'].map((g) => (
                    <div 
                      key={g}
                      onClick={() => setFormData({...formData, goal: g})}
                      className={`cursor-pointer rounded-lg border p-3 text-center text-sm transition-colors ${formData.goal === g ? 'border-primary bg-primary/10 text-primary font-bold' : 'border-gray-200 dark:border-gray-700 hover:border-primary/50'}`}
                    >
                      {g}
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex gap-3">
                 <button 
                  type="button" 
                  onClick={() => setStep(1)}
                  className="w-1/3 rounded-lg border border-gray-300 py-3 font-bold transition-colors hover:bg-gray-100 dark:border-gray-600 dark:hover:bg-gray-800"
                >
                  Back
                </button>
                <button 
                  type="submit" 
                  className="flex-1 rounded-lg bg-primary py-3 font-bold text-black transition-transform active:scale-95 flex items-center justify-center gap-2"
                >
                  Create Account <Check size={18} />
                </button>
              </div>
            </div>
          )}
        </form>
        
        <p className="text-center text-xs opacity-50">
          By joining, you agree to our Terms of Service and Privacy Policy.
        </p>
      </div>
    </div>
  );
};
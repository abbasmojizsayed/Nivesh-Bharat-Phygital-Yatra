import React, { useState } from 'react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer 
} from 'recharts';
import { 
  TrendingUp, TrendingDown, DollarSign, Activity, PieChart, Clock, Search, Bell
} from 'lucide-react';

const data = [
  { name: 'Mon', value: 4000 },
  { name: 'Tue', value: 3000 },
  { name: 'Wed', value: 5000 },
  { name: 'Thu', value: 2780 },
  { name: 'Fri', value: 1890 },
  { name: 'Sat', value: 2390 },
  { name: 'Sun', value: 3490 },
  { name: 'Mon', value: 4200 },
  { name: 'Tue', value: 4800 },
  { name: 'Wed', value: 5200 },
  { name: 'Thu', value: 5600 },
  { name: 'Fri', value: 6100 },
];

const watchlist = [
  { symbol: 'RELIANCE', price: '2,345.60', change: '+1.2%', up: true },
  { symbol: 'TCS', price: '3,456.90', change: '-0.5%', up: false },
  { symbol: 'HDFCBANK', price: '1,567.80', change: '+0.8%', up: true },
  { symbol: 'INFY', price: '1,234.50', change: '-1.1%', up: false },
];

export const PlatformPage: React.FC = () => {
  const [timeRange, setTimeRange] = useState('1W');

  return (
    <div className="min-h-screen bg-background-light dark:bg-background-dark p-4 md:p-8">
      <div className="mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-4 gap-6">
        
        {/* Sidebar / Navigation */}
        <aside className="lg:col-span-1 space-y-6">
          <div className="rounded-xl border border-primary/20 bg-white/50 dark:bg-white/5 p-6 shadow-sm">
            <div className="flex items-center gap-3 mb-6">
              <div className="h-12 w-12 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold text-xl">
                JD
              </div>
              <div>
                <h3 className="font-bold">John Doe</h3>
                <p className="text-xs opacity-60">Beginner Investor</p>
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between items-center p-3 rounded-lg bg-primary/10 text-primary font-medium">
                <div className="flex items-center gap-2"><Activity size={18}/> Dashboard</div>
              </div>
              <div className="flex justify-between items-center p-3 rounded-lg hover:bg-black/5 dark:hover:bg-white/5 cursor-pointer transition-colors">
                <div className="flex items-center gap-2"><PieChart size={18}/> Portfolio</div>
              </div>
              <div className="flex justify-between items-center p-3 rounded-lg hover:bg-black/5 dark:hover:bg-white/5 cursor-pointer transition-colors">
                <div className="flex items-center gap-2"><Clock size={18}/> History</div>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-primary/20 bg-white/50 dark:bg-white/5 p-6 shadow-sm">
            <h3 className="font-bold mb-4 flex items-center gap-2">
               <TrendingUp size={18} className="text-primary"/> Watchlist
            </h3>
            <div className="space-y-4">
              {watchlist.map((item, i) => (
                <div key={i} className="flex justify-between items-center pb-2 border-b border-gray-200 dark:border-gray-800 last:border-0 last:pb-0">
                  <div>
                    <div className="font-bold text-sm">{item.symbol}</div>
                    <div className="text-xs opacity-60">NSE</div>
                  </div>
                  <div className="text-right">
                    <div className="font-bold text-sm">₹{item.price}</div>
                    <div className={`text-xs ${item.up ? 'text-green-500' : 'text-red-500'}`}>
                      {item.change}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </aside>

        {/* Main Dashboard */}
        <div className="lg:col-span-3 space-y-6">
          {/* Header */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 rounded-xl border border-primary/20 bg-white/50 dark:bg-white/5 p-6 shadow-sm">
            <div>
              <h1 className="text-2xl font-bold">Portfolio Value</h1>
              <div className="flex items-baseline gap-2">
                <span className="text-4xl font-black text-primary">₹1,24,500.00</span>
                <span className="text-sm text-green-500 font-bold bg-green-500/10 px-2 py-0.5 rounded">+12.5%</span>
              </div>
            </div>
            <div className="flex gap-2">
              {['1D', '1W', '1M', '1Y', 'ALL'].map((t) => (
                <button 
                  key={t}
                  onClick={() => setTimeRange(t)}
                  className={`px-3 py-1 text-xs font-bold rounded ${timeRange === t ? 'bg-primary text-black' : 'bg-black/10 dark:bg-white/10 hover:bg-primary/50'}`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          {/* Chart */}
          <div className="h-[400px] rounded-xl border border-primary/20 bg-white/50 dark:bg-white/5 p-4 shadow-sm">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#37ec13" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#37ec13" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#333" opacity={0.1} />
                <XAxis dataKey="name" stroke="#888" tick={{fontSize: 12}} />
                <YAxis stroke="#888" tick={{fontSize: 12}} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#132210', borderColor: '#37ec13', borderRadius: '8px' }}
                  itemStyle={{ color: '#37ec13' }}
                />
                <Area type="monotone" dataKey="value" stroke="#37ec13" strokeWidth={3} fillOpacity={1} fill="url(#colorValue)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* Quick Actions */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="rounded-xl border border-primary/20 bg-primary/10 p-6 flex items-center justify-between cursor-pointer hover:bg-primary/20 transition-colors group">
              <div>
                <h3 className="font-bold text-lg">Add Funds</h3>
                <p className="text-xs opacity-70">Deposit via UPI/Bank</p>
              </div>
              <div className="h-10 w-10 rounded-full bg-primary flex items-center justify-center text-black group-hover:scale-110 transition-transform">
                <DollarSign size={20} />
              </div>
            </div>
            
             <div className="rounded-xl border border-primary/20 bg-white/5 p-6 flex items-center justify-between cursor-pointer hover:bg-white/10 transition-colors group">
              <div>
                <h3 className="font-bold text-lg">Market News</h3>
                <p className="text-xs opacity-70">Latest updates</p>
              </div>
              <div className="h-10 w-10 rounded-full bg-white/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Bell size={20} />
              </div>
            </div>

            <div className="rounded-xl border border-primary/20 bg-white/5 p-6 flex items-center justify-between cursor-pointer hover:bg-white/10 transition-colors group">
              <div>
                <h3 className="font-bold text-lg">Research</h3>
                <p className="text-xs opacity-70">Analyze stocks</p>
              </div>
              <div className="h-10 w-10 rounded-full bg-white/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Search size={20} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
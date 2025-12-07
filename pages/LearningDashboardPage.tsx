import React, { useState, useEffect, useRef } from 'react';
import { TrendingUp, Filter, ChevronDown, Search } from 'lucide-react';

const courses = [
  {
    title: 'Stock Market Basics',
    category: 'Stocks',
    progress: 75,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAnJxfebhAaK0GCU-0pfDOUf4kCrShk9m4pdQDFQhbwXoE_qJ09j4_kJDO7HJ7qsucl-0B9XmpAipYQEGsDpg9fBoXTyLQWqtLFgjhDHG78ax_awTSPExW5Ope6qK8ePoiNi3U1Yy8ewrKd4e9FcE6M3GLbd_c_A5ZY63vm5HQh8xFPj3kdZYWfB25wQ5VLs4ZxzNJbt4e9c4_iLVjNFgHLgruibm6Fd_v7zA8HoSg5rZ_YvUApLIE2fOeijYJ3aD9MccQXdNUnK_8'
  },
  {
    title: 'Advanced Technical Analysis',
    category: 'Technical Analysis',
    progress: 40,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDVE5UCXp-5OZvXfWcQXLYmrOfyn6uSnWm4U0zVZ13CN9dwgQzsPjgBsxXzhNRwREjP0Kaird8i4KIAxyhTAqcO-t0wBU_ohYNIptoC-aVHZ5aVgUq0Ae4Lww67FUz26gPTNm6lmOXdmfqBsLfQhpH4d5iAjzcFgWTc8SLBr22gtl2NOeJMKJc3tz41aiZ0fdll7ZpCm8mkaCivWfqMWmFukz7laR1R9Rh6uUAMy8olbsZybjAPYee04RVBOomBxGRYy-WboVE9520'
  },
  {
    title: 'Mutual Funds for Beginners',
    category: 'Mutual Funds',
    progress: 10,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAF0BqA1OJgk5_Dv0L6YFc8FY9QVwa76Hw6uC8GoD-ru21fwGMr0q8mFU00oGreuMoAOs58QXKE6GAr59u8Tgds5H6e61R1_wawnZ21vJMggDQmeOD_whT3f0wkSHl5HpxcrairSJMvcDM0pbP-SiO_b3HeBiPRrjJqW8psW_j6NmrR5Q9BHHsjdnuuPML7eGyusORYw8wxRsUy06_xrqwrjAX_xW2Ql2zAIcYbxP7mste2afkWKxh020U4g0o56mVQuhM5RQcA9XY'
  }
];

const categories = ['All', 'Stocks', 'Technical Analysis', 'Mutual Funds'];

export const LearningDashboardPage: React.FC = () => {
  const [currentView, setCurrentView] = useState<'dashboard' | 'community' | 'trading' | 'courses'>('dashboard');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredCourses = selectedCategory === 'All' 
    ? courses 
    : courses.filter(c => c.category === selectedCategory);

  return (
    <div className="relative flex h-full w-full bg-background-light dark:bg-background-dark font-display">
      {/* SideNavBar */}
      <aside className="hidden md:flex w-64 flex-col bg-white/80 dark:bg-background-dark/90 border-r border-primary/20 p-4 shadow-lg h-screen sticky top-0 backdrop-blur-md">
        <div className="flex items-center gap-2 mb-8 px-2">
          <div className="flex h-8 w-8 items-center justify-center rounded bg-primary/10 text-primary">
            <TrendingUp size={24} strokeWidth={3} />
          </div>
          <h1 className="text-lg font-bold text-[#101b0d] dark:text-white leading-tight">The Local Investor</h1>
        </div>
        <div className="flex h-full flex-col justify-between">
          <div className="flex flex-col gap-2">
            <button 
              onClick={() => setCurrentView('dashboard')}
              className={`flex items-center gap-3 rounded-lg px-3 py-2 w-full transition-colors ${currentView === 'dashboard' ? 'bg-primary/10 text-primary' : 'text-gray-600 dark:text-gray-400 hover:bg-primary/10 hover:text-primary'}`}
            >
              <span className="material-symbols-outlined" style={{fontVariationSettings: "'FILL' 1"}}>dashboard</span>
              <p className="text-sm font-bold">Dashboard</p>
            </button>
            <button 
              onClick={() => setCurrentView('courses')}
              className={`flex items-center gap-3 rounded-lg px-3 py-2 w-full transition-colors ${currentView === 'courses' ? 'bg-primary/10 text-primary' : 'text-gray-600 dark:text-gray-400 hover:bg-primary/10 hover:text-primary'}`}
            >
              <span className="material-symbols-outlined" style={{fontVariationSettings: "'FILL' 1"}}>school</span>
              <p className="text-sm font-medium">Courses</p>
            </button>
            <button 
              onClick={() => setCurrentView('trading')}
              className={`flex items-center gap-3 rounded-lg px-3 py-2 w-full transition-colors ${currentView === 'trading' ? 'bg-primary/10 text-primary' : 'text-gray-600 dark:text-gray-400 hover:bg-primary/10 hover:text-primary'}`}
            >
              <span className="material-symbols-outlined">monitoring</span>
              <p className="text-sm font-medium">Demo Trading</p>
            </button>
            <button 
              onClick={() => setCurrentView('community')}
              className={`flex items-center gap-3 rounded-lg px-3 py-2 w-full transition-colors ${currentView === 'community' ? 'bg-primary/10 text-primary' : 'text-gray-600 dark:text-gray-400 hover:bg-primary/10 hover:text-primary'}`}
            >
              <span className="material-symbols-outlined">forum</span>
              <p className="text-sm font-medium">Community</p>
            </button>
          </div>
          <div className="flex flex-col gap-2">
            <div className="border-t border-primary/20 my-2"></div>
            <button className="flex items-center gap-3 rounded-lg px-3 py-2 w-full text-gray-600 dark:text-gray-400 hover:bg-primary/10 hover:text-primary transition-colors">
              <span className="material-symbols-outlined">settings</span>
              <p className="text-sm font-medium">Settings</p>
            </button>
            <div className="flex gap-3 pt-2 items-center px-2">
              <div className="aspect-square size-10 rounded-full bg-cover bg-center border border-primary/20" aria-label="User profile picture" style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDMxrochWuVPdx1Is4_ZkkA8gox8xvWHQDGP54eehyE1HRRLYWQkeTBrqsyHUvowlKnPD2bXpJCFzoqr4GwxqaUTaYVGx8p1f03ohz5q0FVJTXGjq2o5Z460tSJHyp8F9O-eGpz4AhmAna8xrbUp04viideIiKN6euDc-vlzYK6nI8u4dS9eDSSrUs5GJvlcp9ytOpbcHkr69aq2py5CEy8L_7Ld7qk_9W38GpBlGGU7pvXf4cY5lRsMRc8-GTp0kUycpRXtH3DQ7Q")'}}></div>
              <div className="flex flex-col text-left">
                <h1 className="text-sm font-bold text-[#101b0d] dark:text-white">Rohan Sharma</h1>
                <p className="text-xs font-normal text-gray-500 dark:text-gray-400">rohan.s@email.com</p>
              </div>
            </div>
          </div>
        </div>
      </aside>
      
      {/* Main Content */}
      <main className="flex-1 overflow-y-auto h-screen">
        {currentView === 'dashboard' ? (
          <div className="p-4 md:p-8 mx-auto max-w-7xl">
            {/* PageHeading */}
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-col gap-1">
                <p className="text-3xl md:text-4xl font-black tracking-[-0.033em] text-[#101b0d] dark:text-white">Welcome back, Rohan!</p>
                <p className="text-base font-normal text-gray-600 dark:text-gray-400">Let's continue your learning journey and track your progress.</p>
              </div>
              <button className="flex h-12 cursor-pointer items-center justify-center overflow-hidden rounded-lg bg-primary px-6 text-sm font-bold text-black shadow-lg shadow-primary/20 hover:bg-primary-dark transition-all hover:scale-105 active:scale-95">
                <span className="truncate">Continue Last Lesson</span>
              </button>
            </div>
            
            {/* SectionHeader for Continue Learning with Filter */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 pt-10">
              <h2 className="text-[22px] font-bold leading-tight tracking-[-0.015em] text-[#101b0d] dark:text-white">Continue Learning</h2>
              
              <div className="relative min-w-[200px]">
                <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                  <Filter size={16} className="text-gray-500" />
                </div>
                <select 
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="pl-9 pr-8 py-2 bg-white dark:bg-white/5 border border-primary/20 text-[#101b0d] dark:text-white text-sm rounded-lg focus:ring-primary focus:border-primary block w-full appearance-none cursor-pointer hover:bg-primary/5 transition-colors outline-none"
                >
                  {categories.map((cat) => (
                    <option key={cat} value={cat} className="bg-background-light dark:bg-background-dark">{cat}</option>
                  ))}
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-500">
                  <ChevronDown size={16} />
                </div>
              </div>
            </div>
            
            {/* Carousel */}
            <div className="flex overflow-x-auto [-ms-scrollbar-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden pb-4 min-h-[340px]">
              <div className="flex items-stretch gap-6">
                {filteredCourses.length > 0 ? (
                  filteredCourses.map((course, index) => (
                    <div key={index} className="flex min-w-72 max-w-72 flex-1 flex-col gap-4 rounded-xl bg-white dark:bg-white/5 border border-primary/20 p-4 shadow-sm transition-all hover:shadow-md hover:border-primary/40">
                      <div className="aspect-video w-full rounded-lg bg-cover bg-center" aria-label={course.title} style={{backgroundImage: `url("${course.image}")`}}></div>
                      <div className="flex flex-1 flex-col justify-between gap-4">
                        <div>
                          <div className="flex justify-between items-start mb-1">
                            <p className="text-base font-bold text-[#101b0d] dark:text-white line-clamp-1" title={course.title}>{course.title}</p>
                          </div>
                          <span className="inline-block px-2 py-0.5 rounded text-[10px] font-bold bg-primary/10 text-primary mb-2 border border-primary/20">
                            {course.category}
                          </span>
                          <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 my-2"><div className="bg-primary h-2 rounded-full" style={{width: `${course.progress}%`}}></div></div>
                          <p className="text-xs font-medium text-gray-500 dark:text-gray-400">Progress: {course.progress}%</p>
                        </div>
                        <button className="flex h-10 w-full cursor-pointer items-center justify-center overflow-hidden rounded-lg bg-primary/10 text-sm font-bold text-primary hover:bg-primary hover:text-black transition-colors"><span className="truncate">Resume Course</span></button>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="flex items-center justify-center w-full min-w-[300px] rounded-xl border border-dashed border-gray-300 dark:border-gray-700 text-gray-500 p-8">
                      No courses found in the selected category.
                  </div>
                )}
              </div>
            </div>
            
            {/* SectionHeader for Stats */}
            <h2 className="text-[22px] font-bold leading-tight tracking-[-0.015em] text-[#101b0d] dark:text-white pb-4 pt-8">Your Stats</h2>
            
            {/* Stats and Community Section */}
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 pb-8">
              {/* Progress and Demo Trading Cards */}
              <div className="flex flex-col gap-6 lg:col-span-2">
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  {/* Overall Progress Card */}
                  <div className="flex flex-col rounded-xl bg-white dark:bg-white/5 border border-primary/20 p-6 shadow-sm">
                    <h3 className="font-bold text-[#101b0d] dark:text-white">Overall Progress</h3>
                    <div className="relative my-4 flex h-40 w-40 items-center justify-center self-center">
                      <svg className="h-full w-full" viewBox="0 0 36 36">
                        <path className="stroke-gray-200 dark:stroke-gray-700" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" strokeWidth="3"></path>
                        <path className="stroke-primary" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" strokeDasharray="60, 100" strokeWidth="3"></path>
                      </svg>
                      <div className="absolute flex flex-col items-center">
                        <span className="text-3xl font-black text-[#101b0d] dark:text-white">60%</span>
                        <span className="text-xs font-bold uppercase tracking-wide text-gray-500 dark:text-gray-400">Completed</span>
                      </div>
                    </div>
                    <div className="flex justify-around text-center pt-2">
                      <div>
                        <p className="font-bold text-[#101b0d] dark:text-white text-lg">12</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">Courses</p>
                      </div>
                      <div>
                        <p className="font-bold text-[#101b0d] dark:text-white text-lg">158</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">Lessons</p>
                      </div>
                      <div>
                        <p className="font-bold text-[#101b0d] dark:text-white text-lg">2,500</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">Points</p>
                      </div>
                    </div>
                  </div>
                  
                  {/* Demo Trading Card */}
                  <div className="flex flex-col rounded-xl bg-white dark:bg-white/5 border border-primary/20 p-6 shadow-sm">
                    <h3 className="font-bold text-[#101b0d] dark:text-white">Demo Trading</h3>
                    <div className="my-4 flex flex-1 flex-col justify-center gap-4">
                      <div>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Portfolio Value</p>
                        <p className="text-3xl font-black text-primary">₹1,12,540.50</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600 dark:text-gray-400">P&L</p>
                        <div className="inline-flex items-center gap-1 px-2 py-1 rounded bg-green-500/10 text-green-600 dark:text-green-400 font-bold text-sm">
                          +₹12,540.50 (+12.54%)
                        </div>
                      </div>
                    </div>
                    <button onClick={() => setCurrentView('trading')} className="mt-auto flex h-12 w-full cursor-pointer items-center justify-center overflow-hidden rounded-lg bg-primary text-sm font-bold text-black shadow-lg shadow-primary/20 hover:bg-primary-dark hover:scale-[1.02] transition-all"><span className="truncate">Open Simulator</span></button>
                  </div>
                </div>
                
                {/* Leaderboard Card */}
                <div className="rounded-xl bg-white dark:bg-white/5 border border-primary/20 p-6 shadow-sm">
                  <h3 className="font-bold text-[#101b0d] dark:text-white mb-4">Leaderboard</h3>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between rounded-lg bg-primary/10 p-3 border border-primary/20">
                      <div className="flex items-center gap-3">
                        <span className="font-black text-primary text-lg">#12</span>
                        <div className="size-10 rounded-full bg-cover bg-center border border-primary/30" aria-label="User" style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDDrtaJDCvXssNxQqpiVnAxuX7dakto2TUEOG4Tj1KW726rSFYGhfFJuu1rMSpSdoI5wNPo5PHd5qMda8_i8i3rKptNGKSZZGWU4-xHfJvN8iDhLPNZ6qmYDGGcUEIDnQM-QcCjfcyMdMzNqux5IfD4XlubHVBUDXd-oC3E2zxrxFtQQxf9TOvIHJ3MYviQ92X7aCESV-tj3nuTud7U644bFVzUYJy6p4MpLa8UmBtcEzD2R3vkZ-RI0wCTVEYrMbrrDdkFy5Tibp4")'}}></div>
                        <p className="font-bold text-[#101b0d] dark:text-white">You (Rohan Sharma)</p>
                      </div>
                      <p className="font-bold text-primary">2,500 pts</p>
                    </div>
                    {[
                        { rank: 1, name: "Priya Patel", score: "3,120", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBcqHK4--xqTqBlB-3OoSA-qL7Qd8nhV-fHPDmMqtuE2qsPU5MvuKfMwUAm6iOnpGBwd8D-c_BWLsTr1-Ui8V32gKXTfibmfMkmekRzEwpnp2zfS1zmpDyonzfPlrF4268iXpEyV_RLu6OHQTA6IUtgTwgbNtZhQpdvAIpWf2F24pS5m1KyuLxJYHoDpTVd_-pEAMqqR0TACKtwTXIOlAnoLTZ4tlcQkgIiWs9XAwvvsGA0Tp9_pi8NRVO1vjn2PrlVU3h1V4l-IJ4" },
                        { rank: 2, name: "Arjun Mehta", score: "2,980", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuD9_N980FQzIA3mdcR-yJ9WolhCGtfNO0yOfTO29SsVFgxjExosLZFMZO2L6P3regSUMRBoFU5hpT_cl3Q2DqTZjzQ9WEu1bQMokibfhPMeZ_x2TmrJYsMNfLGIeal9x9orDTnH55RSfYBmX47XWkvUuc0xggchRSCaLwHPuFzdQtupg5ZSbY_-8wshqM4swS2bAMiO_iQIVJhCPyhP4oPR-b3G0PoBaUoKA6ycLWgcFaygiE4BkXklBa7itAVCzuVze6eja1tx6l8" },
                        { rank: 3, name: "Sameera Khan", score: "2,750", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBSa3ZTZnG7ojcO1Ypekx8GengeZ0EQ2LWtrGNhD0rQf-X3yIqx8fvznCWPDRAURY0eK6CdRJv15B4rh2I9X8UeQ17Sa1JAAuoCbp5yS7sT9_GhS26ThjmK5f46oOv6EPG2BH2FEaDe7JSqsSgQ9G_D6bkOyamhgDs5lacplDflFmNBNOF90tvSHFybXCA6UtZ8ZFgUpWiOn7GlTdRaf_mZhfQM25_Y97dZwCyFjH6xeVvpdWAaB_6DyoxLHXR74RvbbVXcdUaq71A" }
                    ].map((user, i) => (
                      <div key={i} className="flex items-center justify-between p-3 border-b border-gray-100 dark:border-gray-800 last:border-0">
                          <div className="flex items-center gap-3">
                          <span className="font-bold text-gray-400 dark:text-gray-500 w-6 text-center">#{user.rank}</span>
                          <div className="size-10 rounded-full bg-cover bg-center bg-gray-200" style={{backgroundImage: `url("${user.img}")`}}></div>
                          <p className="font-medium text-[#101b0d] dark:text-white">{user.name}</p>
                          </div>
                          <p className="font-medium text-gray-500 dark:text-gray-400">{user.score} pts</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              
              {/* Community Hub Card */}
              <div className="lg:col-span-1">
                <div className="rounded-xl bg-white dark:bg-white/5 border border-primary/20 p-6 shadow-sm h-full">
                  <h3 className="font-bold text-[#101b0d] dark:text-white mb-4">Community Hub</h3>
                  <div className="flex flex-col space-y-4">
                    <a className="group block p-3 rounded-lg hover:bg-primary/5 transition-colors" href="#">
                      <p className="font-bold text-primary group-hover:underline">Upcoming Webinar: Market Outlook 2025</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">Join us this Friday for an expert session.</p>
                    </a>
                    <div className="border-t border-gray-100 dark:border-gray-800"></div>
                    <a 
                      onClick={() => setCurrentView('community')}
                      className="group block p-3 rounded-lg hover:bg-primary/5 transition-colors cursor-pointer"
                    >
                      <p className="font-bold text-[#101b0d] dark:text-white group-hover:text-primary transition-colors">Discussion: Best stocks for long term?</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">32 new replies</p>
                    </a>
                    <div className="border-t border-gray-100 dark:border-gray-800"></div>
                    <a className="group block p-3 rounded-lg hover:bg-primary/5 transition-colors" href="#">
                      <p className="font-bold text-[#101b0d] dark:text-white group-hover:text-primary transition-colors">Member Spotlight: Anjali's Success Story</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">Read how she achieved her financial goals.</p>
                    </a>
                    <div className="border-t border-gray-100 dark:border-gray-800"></div>
                    <a className="group block p-3 rounded-lg hover:bg-primary/5 transition-colors" href="#">
                      <p className="font-bold text-[#101b0d] dark:text-white group-hover:text-primary transition-colors">New Course Announcement: Crypto Basics</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">Coming next month!</p>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : currentView === 'community' ? (
          <CommunityView />
        ) : currentView === 'courses' ? (
          <CoursesView />
        ) : (
          <DemoTradingView />
        )}
      </main>
    </div>
  );
};

const CoursesView: React.FC = () => {
  return (
    <div className="p-4 md:p-8 mx-auto max-w-7xl">
        <div className="flex flex-col gap-1 mb-8">
            <p className="text-4xl font-black tracking-[-0.033em] text-[#101b0d] dark:text-white">All Courses &amp; Resources</p>
            <p className="text-base font-normal text-gray-600 dark:text-gray-400">Expand your knowledge and master new financial skills.</p>
        </div>
        <div className="flex flex-wrap items-center gap-4 mb-8">
            <div className="relative flex-grow min-w-[200px]">
                <Search size={20} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 dark:text-gray-400" />
                <input className="h-10 w-full rounded-lg border border-primary/20 bg-white dark:bg-white/5 pl-10 pr-4 text-[#101b0d] dark:text-white placeholder:text-gray-500 dark:placeholder:text-gray-400 focus:border-primary focus:ring-1 focus:ring-primary outline-none" placeholder="Search courses or resources..." type="text"/>
            </div>
            <select className="h-10 rounded-lg border border-primary/20 bg-white dark:bg-white/5 pl-3 pr-8 text-[#101b0d] dark:text-white focus:border-primary focus:ring-1 focus:ring-primary outline-none">
                <option>All Categories</option>
                <option>Beginner</option>
                <option>Advanced</option>
                <option>Investing Strategies</option>
                <option>Mutual Funds</option>
                <option>Crypto Basics</option>
            </select>
            <select className="h-10 rounded-lg border border-primary/20 bg-white dark:bg-white/5 pl-3 pr-8 text-[#101b0d] dark:text-white focus:border-primary focus:ring-1 focus:ring-primary outline-none">
                <option>All Types</option>
                <option>Courses</option>
                <option>Articles</option>
                <option>Webinars</option>
                <option>Guides</option>
            </select>
        </div>
        <h2 className="text-[22px] font-bold leading-tight tracking-[-0.015em] text-[#101b0d] dark:text-white pb-4">Courses</h2>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <div className="flex flex-col gap-4 rounded-xl bg-white dark:bg-white/5 border border-primary/20 p-4 shadow-sm hover:border-primary/50 transition-colors">
                <div className="aspect-video w-full rounded-lg bg-cover bg-center" aria-label="Stylized graphic of a bull and bear market chart" style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAnJxfebhAaK0GCU-0pfDOUf4kCrShk9m4pdQDFQhbwXoE_qJ09j4_kJDO7HJ7qsucl-0B9XmpAipYQEGsDpg9fBoXTyLQWqtLFgjhDHG78ax_awTSPExW5Ope6qK8ePoiNi3U1Yy8ewrKd4e9FcE6M3GLbd_c_A5ZY63vm5HQh8xFPj3kdZYWfB25wQ5VLs4ZxzNJbt4e9c4_iLVjNFgHLgruibm6Fd_v7zA8HoSg5rZ_YvUApLIE2fOeijYJ3aD9MccQXdNUnK_8")'}}></div>
                <div className="flex flex-1 flex-col justify-between gap-4">
                    <div>
                        <p className="text-xs font-bold uppercase text-secondary">Beginner</p>
                        <p className="text-base font-bold leading-normal text-[#101b0d] dark:text-white mt-1">Stock Market Basics</p>
                        <p className="text-sm font-normal text-gray-600 dark:text-gray-400 mt-1">Learn the fundamentals of stock market investing.</p>
                        <div className="w-full bg-gray-200 rounded-full h-2 my-2 dark:bg-gray-700">
                            <div className="bg-secondary h-2 rounded-full" style={{width: '75%'}}></div>
                        </div>
                        <p className="text-sm font-normal leading-normal text-gray-500 dark:text-gray-400">75% Complete</p>
                    </div>
                    <button className="flex h-10 w-full cursor-pointer items-center justify-center overflow-hidden rounded-lg bg-primary/10 dark:bg-secondary/20 text-sm font-bold leading-normal tracking-[0.015em] text-primary dark:text-secondary hover:bg-primary hover:text-black dark:hover:bg-secondary/30 transition-colors"><span className="truncate">Continue Course</span></button>
                </div>
            </div>
            <div className="flex flex-col gap-4 rounded-xl bg-white dark:bg-white/5 border border-primary/20 p-4 shadow-sm hover:border-primary/50 transition-colors">
                <div className="aspect-video w-full rounded-lg bg-cover bg-center" aria-label="Abstract visualization of financial data graphs" style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDVE5UCXp-5OZvXfWcQXLYmrOfyn6uSnWm4U0zVZ13CN9dwgQzsPjgBsxXzhNRwREjP0Kaird8i4KIAxyhTAqcO-t0wBU_ohYNIptoC-aVHZ5aVgUq0Ae4Lww67FUz26gPTNm6lmOXdmfqBsLfQhpH4d5iAjzcFgWTc8SLBr22gtl2NOeJMKJc3tz41aiZ0fdll7ZpCm8mkaCivWfqMWmFukz7laR1R9Rh6uUAMy8olbsZybjAPYee04RVBOomBxGRYy-WboVE9520")'}}></div>
                <div className="flex flex-1 flex-col justify-between gap-4">
                    <div>
                        <p className="text-xs font-bold uppercase text-secondary">Advanced</p>
                        <p className="text-base font-bold leading-normal text-[#101b0d] dark:text-white mt-1">Advanced Technical Analysis</p>
                        <p className="text-sm font-normal text-gray-600 dark:text-gray-400 mt-1">Master chart patterns and indicators.</p>
                        <div className="w-full bg-gray-200 rounded-full h-2 my-2 dark:bg-gray-700">
                            <div className="bg-secondary h-2 rounded-full" style={{width: '40%'}}></div>
                        </div>
                        <p className="text-sm font-normal leading-normal text-gray-500 dark:text-gray-400">40% Complete</p>
                    </div>
                    <button className="flex h-10 w-full cursor-pointer items-center justify-center overflow-hidden rounded-lg bg-primary/10 dark:bg-secondary/20 text-sm font-bold leading-normal tracking-[0.015em] text-primary dark:text-secondary hover:bg-primary hover:text-black dark:hover:bg-secondary/30 transition-colors"><span className="truncate">Continue Course</span></button>
                </div>
            </div>
            <div className="flex flex-col gap-4 rounded-xl bg-white dark:bg-white/5 border border-primary/20 p-4 shadow-sm hover:border-primary/50 transition-colors">
                <div className="aspect-video w-full rounded-lg bg-cover bg-center" aria-label="A diverse group of people collaborating on a project" style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAF0BqA1OJgk5_Dv0L6YFc8FY9QVwa76Hw6uC8GoD-ru21fwGMr0q8mFU00oGreuMoAOs58QXKE6GAr59u8Tgds5H6e61R1_wawnZ21vJMggDQmeOD_whT3f0wkSHl5HpxcrairSJMvcDM0pbP-SiO_b3HeBiPRrjJqW8psW_j6NmrR5Q9BHHsjdnuuPML7eGyusORYw8wxRsUy06_xrqwrjAX_xW2Ql2zAIcYbxP7mste2afkWKxh020U4g0o56mVQuhM5RQcA9XY")'}}></div>
                <div className="flex flex-1 flex-col justify-between gap-4">
                    <div>
                        <p className="text-xs font-bold uppercase text-secondary">Mutual Funds</p>
                        <p className="text-base font-bold leading-normal text-[#101b0d] dark:text-white mt-1">Mutual Funds for Beginners</p>
                        <p className="text-sm font-normal text-gray-600 dark:text-gray-400 mt-1">Understand how to build a portfolio with mutual funds.</p>
                    </div>
                    <button className="flex h-10 w-full cursor-pointer items-center justify-center overflow-hidden rounded-lg bg-secondary text-sm font-bold text-white shadow-md shadow-secondary/20 hover:bg-secondary/90 transition-colors mt-auto"><span className="truncate">Start Course</span></button>
                </div>
            </div>
            <div className="flex flex-col gap-4 rounded-xl bg-white dark:bg-white/5 border border-primary/20 p-4 shadow-sm hover:border-primary/50 transition-colors">
                <div className="aspect-video w-full rounded-lg bg-cover bg-center" aria-label="Futuristic glowing cryptocurrency coin graphic" style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuD9_N980FQzIA3mdcR-yJ9WolhCGtfNO0yOfTO29SsVFgxjExosLZFMZO2L6P3regSUMRBoFU5hpT_cl3Q2DqTZjzQ9WEu1bQMokibfhPMeZ_x2TmrJYsMNfLGIeal9x9orDTnH55RSfYBmX47XWkvUuc0xggchRSCaLwHPuFzdQtupg5ZSbY_-8wshqM4swS2bAMiO_iQIVJhCPyhP4oPR-b3G0PoBaUoKA6ycLWgcFaygiE4BkXklBa7itAVCzuVze6eja1tx6l8")'}}></div>
                <div className="flex flex-1 flex-col justify-between gap-4">
                    <div>
                        <p className="text-xs font-bold uppercase text-secondary">Crypto Basics</p>
                        <p className="text-base font-bold leading-normal text-[#101b0d] dark:text-white mt-1">Introduction to Cryptocurrency</p>
                        <p className="text-sm font-normal text-gray-600 dark:text-gray-400 mt-1">Your first step into the world of digital currencies.</p>
                    </div>
                    <button className="flex h-10 w-full cursor-pointer items-center justify-center overflow-hidden rounded-lg bg-secondary text-sm font-bold text-white shadow-md shadow-secondary/20 hover:bg-secondary/90 transition-colors mt-auto"><span className="truncate">Start Course</span></button>
                </div>
            </div>
            <div className="flex flex-col gap-4 rounded-xl bg-white dark:bg-white/5 border border-primary/20 p-4 shadow-sm hover:border-primary/50 transition-colors">
                <div className="aspect-video w-full rounded-lg bg-cover bg-center" aria-label="Abstract image of a growing investment portfolio" style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBcqHK4--xqTqBlB-3OoSA-qL7Qd8nhV-fHPDmMqtuE2qsPU5MvuKfMwUAm6iOnpGBwd8D-c_BWLsTr1-Ui8V32gKXTfibmfMkmekRzEwpnp2zfS1zmpDyonzfPlrF4268iXpEyV_RLu6OHQTA6IUtgTwgbNtZhQpdvAIpWf2F24pS5m1KyuLxJYHoDpTVd_-pEAMqqR0TACKtwTXIOlAnoLTZ4tlcQkgIiWs9XAwvvsGA0Tp9_pi8NRVO1vjn2PrlVU3h1V4l-IJ4")'}}></div>
                <div className="flex flex-1 flex-col justify-between gap-4">
                    <div>
                        <p className="text-xs font-bold uppercase text-secondary">Investing Strategies</p>
                        <p className="text-base font-bold leading-normal text-[#101b0d] dark:text-white mt-1">Long-Term Value Investing</p>
                        <p className="text-sm font-normal text-gray-600 dark:text-gray-400 mt-1">Learn strategies from the world's greatest investors.</p>
                    </div>
                    <button className="flex h-10 w-full cursor-pointer items-center justify-center overflow-hidden rounded-lg bg-secondary text-sm font-bold text-white shadow-md shadow-secondary/20 hover:bg-secondary/90 transition-colors mt-auto"><span className="truncate">Start Course</span></button>
                </div>
            </div>
            <div className="flex flex-col gap-4 rounded-xl bg-white dark:bg-white/5 border border-primary/20 p-4 shadow-sm hover:border-primary/50 transition-colors">
                <div className="aspect-video w-full rounded-lg bg-cover bg-center" aria-label="Stylized graphic representing financial planning" style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBSa3ZTZnG7ojcO1Ypekx8GengeZ0EQ2LWtrGNhD0rQf-X3yIqx8fvznCWPDRAURY0eK6CdRJv15B4rh2I9X8UeQ17Sa1JAAuoCbp5yS7sT9_GhS26ThjmK5f46oOv6EPG2BH2FEaDe7JSqsSgQ9G_D6bkOyamhgDs5lacplDflFmNBNOF90tvSHFybXCA6UtZ8ZFgUpWiOn7GlTdRaf_mZhfQM25_Y97dZwCyFjH6xeVvpdWAaB_6DyoxLHXR74RvbbVXcdUaq71A")'}}></div>
                <div className="flex flex-1 flex-col justify-between gap-4">
                    <div>
                        <p className="text-xs font-bold uppercase text-secondary">Beginner</p>
                        <p className="text-base font-bold leading-normal text-[#101b0d] dark:text-white mt-1">Personal Finance 101</p>
                        <p className="text-sm font-normal text-gray-600 dark:text-gray-400 mt-1">Master budgeting, saving, and financial planning.</p>
                    </div>
                    <button className="flex h-10 w-full cursor-pointer items-center justify-center overflow-hidden rounded-lg bg-secondary text-sm font-bold text-white shadow-md shadow-secondary/20 hover:bg-secondary/90 transition-colors mt-auto"><span className="truncate">Start Course</span></button>
                </div>
            </div>
        </div>
        <h2 className="text-[22px] font-bold leading-tight tracking-[-0.015em] text-[#101b0d] dark:text-white pb-4 pt-10">Supplementary Resources</h2>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <div className="flex items-start gap-4 rounded-xl bg-white dark:bg-white/5 border border-primary/20 p-4 shadow-sm hover:border-primary/50 transition-colors">
                <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <span className="material-symbols-outlined">article</span>
                </div>
                <div>
                    <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Article</p>
                    <p className="font-bold text-[#101b0d] dark:text-white mt-1">5 Common Mistakes Beginner Investors Make</p>
                    <a className="mt-2 inline-block text-sm font-bold text-primary hover:underline" href="#">Read Now →</a>
                </div>
            </div>
            <div className="flex items-start gap-4 rounded-xl bg-white dark:bg-white/5 border border-primary/20 p-4 shadow-sm hover:border-primary/50 transition-colors">
                <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <span className="material-symbols-outlined">videocam</span>
                </div>
                <div>
                    <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Webinar</p>
                    <p className="font-bold text-[#101b0d] dark:text-white mt-1">Live Q&amp;A: Market Outlook 2025</p>
                    <a className="mt-2 inline-block text-sm font-bold text-primary hover:underline" href="#">Watch Recording →</a>
                </div>
            </div>
            <div className="flex items-start gap-4 rounded-xl bg-white dark:bg-white/5 border border-primary/20 p-4 shadow-sm hover:border-primary/50 transition-colors">
                <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <span className="material-symbols-outlined">download</span>
                </div>
                <div>
                    <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Guide</p>
                    <p className="font-bold text-[#101b0d] dark:text-white mt-1">The Ultimate Guide to SIPs</p>
                    <a className="mt-2 inline-block text-sm font-bold text-primary hover:underline" href="#">Download PDF →</a>
                </div>
            </div>
        </div>
    </div>
  );
};

const CommunityView: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Top Bar */}
      <div className="sticky top-0 z-10 border-b border-[#e9f3e7] bg-white/80 dark:border-[#1e2d1c] dark:bg-background-dark/80 backdrop-blur-sm px-4 md:px-8 py-3 flex justify-between items-center">
        <h2 className="text-2xl font-bold text-[#101b0d] dark:text-white hidden md:block">Community Forum</h2>
         <div className="flex flex-1 justify-end gap-4">
            <label className="relative hidden sm:flex flex-col min-w-40 max-w-64">
                <div className="flex w-full flex-1 items-stretch rounded-lg h-10">
                    <div className="text-[#599a4c] dark:text-gray-400 flex bg-[#e9f3e7] dark:bg-[#1e2d1c] items-center justify-center pl-3 rounded-l-lg">
                        <span className="material-symbols-outlined text-xl">search</span>
                    </div>
                    <input className="flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-[#101b0d] dark:text-gray-200 focus:outline-none border-none bg-[#e9f3e7] dark:bg-[#1e2d1c] h-full placeholder:text-[#599a4c] dark:placeholder:text-gray-500 px-4 rounded-l-none pl-2 text-base font-normal" placeholder="Search..." />
                </div>
            </label>
            <button className="flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-primary text-[#101b0d] text-sm font-bold leading-normal tracking-[0.015em] hover:opacity-90">
                <span className="truncate">Ask a Question</span>
            </button>
        </div>
      </div>

      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-12 gap-8">
        {/* Main Content Area */}
        <div className="col-span-12 lg:col-span-9">
        <div className="flex flex-col gap-6">
        {/* Breadcrumbs & Heading */}
        <div className="flex flex-col gap-4">
        <div className="flex flex-wrap gap-2">
        <a className="text-[#599a4c] dark:text-gray-400 text-sm font-medium leading-normal" href="#">Community</a>
        <span className="text-[#599a4c] dark:text-gray-500 text-sm font-medium leading-normal">/</span>
        <span className="text-[#101b0d] dark:text-gray-200 text-sm font-medium leading-normal">Latest Discussions</span>
        </div>
        <div className="flex flex-wrap justify-between gap-3">
        <div className="flex flex-col gap-2">
        <p className="text-[#101b0d] dark:text-white text-4xl font-black leading-tight tracking-[-0.033em]">Community Forum</p>
        <p className="text-[#599a4c] dark:text-gray-400 text-base font-normal leading-normal">Engage with fellow investors, share knowledge, and get answers.</p>
        </div>
        </div>
        </div>
        {/* Category Chips */}
        <div className="flex gap-3 pb-2 overflow-x-auto">
        <button className="flex h-8 shrink-0 items-center justify-center gap-x-2 rounded-lg bg-primary/20 dark:bg-primary/30 pl-4 pr-4">
        <p className="text-[#101b0d] dark:text-white text-sm font-medium leading-normal">All Topics</p>
        </button>
        <button className="flex h-8 shrink-0 items-center justify-center gap-x-2 rounded-lg bg-[#e9f3e7] dark:bg-[#1e2d1c] hover:bg-primary/20 dark:hover:bg-primary/30 pl-4 pr-4">
        <p className="text-[#101b0d] dark:text-gray-300 text-sm font-medium leading-normal">Mutual Funds</p>
        </button>
        <button className="flex h-8 shrink-0 items-center justify-center gap-x-2 rounded-lg bg-[#e9f3e7] dark:bg-[#1e2d1c] hover:bg-primary/20 dark:hover:bg-primary/30 pl-4 pr-4">
        <p className="text-[#101b0d] dark:text-gray-300 text-sm font-medium leading-normal">Stock Market Basics</p>
        </button>
        <button className="flex h-8 shrink-0 items-center justify-center gap-x-2 rounded-lg bg-[#e9f3e7] dark:bg-[#1e2d1c] hover:bg-primary/20 dark:hover:bg-primary/30 pl-4 pr-4">
        <p className="text-[#101b0d] dark:text-gray-300 text-sm font-medium leading-normal">Saving &amp; Budgeting</p>
        </button>
        <button className="flex h-8 shrink-0 items-center justify-center gap-x-2 rounded-lg bg-[#e9f3e7] dark:bg-[#1e2d1c] hover:bg-primary/20 dark:hover:bg-primary/30 pl-4 pr-4">
        <p className="text-[#101b0d] dark:text-gray-300 text-sm font-medium leading-normal">Ask an Expert</p>
        </button>
        <button className="flex h-8 shrink-0 items-center justify-center gap-x-2 rounded-lg bg-[#e9f3e7] dark:bg-[#1e2d1c] hover:bg-primary/20 dark:hover:bg-primary/30 pl-4 pr-4">
        <p className="text-[#101b0d] dark:text-gray-300 text-sm font-medium leading-normal">Platform Feedback</p>
        </button>
        </div>
        {/* Discussion Table */}
        <div className="overflow-x-auto">
        <div className="flex overflow-hidden rounded-lg border border-[#d3e7cf] dark:border-[#2a3c26] bg-background-light dark:bg-background-dark">
        <table className="min-w-full text-left">
        <thead>
        <tr className="border-b border-b-[#d3e7cf] dark:border-b-[#2a3c26]">
        <th className="px-4 py-3 text-sm font-medium text-[#101b0d] dark:text-gray-300 w-2/4">Topic</th>
        <th className="px-4 py-3 text-sm font-medium text-[#101b0d] dark:text-gray-300 text-center hidden md:table-cell">Replies</th>
        <th className="px-4 py-3 text-sm font-medium text-[#101b0d] dark:text-gray-300 text-center hidden sm:table-cell">Views</th>
        <th className="px-4 py-3 text-sm font-medium text-[#101b0d] dark:text-gray-300">Activity</th>
        </tr>
        </thead>
        <tbody className="divide-y divide-[#d3e7cf] dark:divide-[#2a3c26]">
        <tr>
        <td className="px-4 py-4 w-2/4">
        <div className="flex items-center gap-3">
        <div className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-8 shrink-0" aria-label="Author avatar" style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAa2q7g7GSwb7tXQyCYKrduqt9qgRslgJIYA9cS8deS_2ALMSCpmI_B5Txo9em2SLhuGhdY57gHTsGV24PFkPEEvuuSWkJbjic1wMbuvBzCIgo4jU0OtjWM8Q1PGya8OADEJXzjZrwghCZq9tpWHo7dWvs5cT3-URCn-sFj9LCJsbqHUeG6CCFDaOeXmkQ1M4dza_7gmIOx36CSvj2MEoYMT_Xu5GXUrXEdrTGk0QybNLRsfN7sObE3iwXcJpEdyEbU16_i2apx0bM")'}}></div>
        <div className="flex flex-col">
        <a className="font-medium text-[#101b0d] dark:text-gray-100 hover:text-primary dark:hover:text-primary" href="#">How to start investing with a small amount?</a>
        <div className="text-xs text-[#599a4c] dark:text-gray-400">by a_sharma • <span className="px-1.5 py-0.5 rounded bg-primary/20 text-primary-dark">Stock Market Basics</span></div>
        </div>
        </div>
        </td>
        <td className="px-4 py-4 text-[#599a4c] dark:text-gray-400 text-sm text-center hidden md:table-cell">27</td>
        <td className="px-4 py-4 text-[#599a4c] dark:text-gray-400 text-sm text-center hidden sm:table-cell">1.2k</td>
        <td className="px-4 py-4 text-[#599a4c] dark:text-gray-400 text-sm">5m ago</td>
        </tr>
        <tr>
        <td className="px-4 py-4 w-2/4">
        <div className="flex items-center gap-3">
        <div className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-8 shrink-0" aria-label="Author avatar" style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuANiR_GG-e9SX8dHvLVsnqb-HlOoaTGy4vWS4v8ifExVN-p6K4A6zE_FSbyOX1Bu_n4VR4D4QSb8dWspN9jRwfUwd6AvttaIKQ0bVTHAUGoM5WeFPPCqqWrX0_f5r-5Uv8lWzkXHive9V_R0fYtDXE-T_ut0HH0JzHgpylxfpzp5njm0s9EUqQidkSeCWfrUy-RoiKvKsEcpENm_Otpi0Z-oHBVc2wBn2X6JIJIAmaT5uRMhxSnLVZJNi2uPIATaKZy4b2l_jTGa_g")'}}></div>
        <div className="flex flex-col">
        <a className="font-medium text-[#101b0d] dark:text-gray-100 hover:text-primary dark:hover:text-primary" href="#">Best SIPs for beginners in 2025?</a>
        <div className="text-xs text-[#599a4c] dark:text-gray-400">by priya_k • <span className="px-1.5 py-0.5 rounded bg-primary/20 text-primary-dark">Mutual Funds</span></div>
        </div>
        </div>
        </td>
        <td className="px-4 py-4 text-[#599a4c] dark:text-gray-400 text-sm text-center hidden md:table-cell">42</td>
        <td className="px-4 py-4 text-[#599a4c] dark:text-gray-400 text-sm text-center hidden sm:table-cell">2.8k</td>
        <td className="px-4 py-4 text-[#599a4c] dark:text-gray-400 text-sm">1h ago</td>
        </tr>
        <tr>
        <td className="px-4 py-4 w-2/4">
        <div className="flex items-center gap-3">
        <div className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-8 shrink-0" aria-label="Author avatar" style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuB1V_nFDULQNVMuTq4MMW2Iu3Xn7ixtsudUanaJEPbBIJnMuAB0HxakDIcug0Fqijxhn6LPCaajBCG5bgQFxnz_lAXjAu46NAwM0NliwcnsSwRdtzaHWqkjeM4A6ZiqzkmRMcRTU9JS4S42o-kAcADIUzaLPZxkPPxuNcmzDyZZivvK_LyloR9SyBBY95NSDtW8K9OWsghQTGma-ggU-Lff1vcfa02ap8_LdunDWfMuTLlAFzPd2C8a8R2i-ThORG_q6J44BFnMayQ")'}}></div>
        <div className="flex flex-col">
        <a className="font-medium text-[#101b0d] dark:text-gray-100 hover:text-primary dark:hover:text-primary" href="#">Understanding Tax Saving options (ELSS)</a>
        <div className="text-xs text-[#599a4c] dark:text-gray-400">by r_verma • <span className="px-1.5 py-0.5 rounded bg-primary/20 text-primary-dark">Saving &amp; Budgeting</span></div>
        </div>
        </div>
        </td>
        <td className="px-4 py-4 text-[#599a4c] dark:text-gray-400 text-sm text-center hidden md:table-cell">15</td>
        <td className="px-4 py-4 text-[#599a4c] dark:text-gray-400 text-sm text-center hidden sm:table-cell">980</td>
        <td className="px-4 py-4 text-[#599a4c] dark:text-gray-400 text-sm">3h ago</td>
        </tr>
        <tr>
        <td className="px-4 py-4 w-2/4">
        <div className="flex items-center gap-3">
        <div className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-8 shrink-0" aria-label="Author avatar" style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCHHx1lk8mVL2cClAWcroQLq5JIAdZTdZCi27yw_pg2V5J9v4E57DTD0vrOSz-olOjic2k4nkI4F_ttO7fB23NYyJFzigOnaZmgikq8JDCiBeekaVzg9OXBQhnpt7a-HxqND8Lk1LJoRGpZgyjNcgT8Ak7viKDFIqgoY4a2BPrLKNdBwIheDY02bawwwKhkuaS6PIKQ13X4zO6Ky1-5Qh5GVjKKZ_S67MCeBoSQeXL7vt3TIWn2xZ0peAQzhPXrz9B7ggGx3b5Y-LM")'}}></div>
        <div className="flex flex-col">
        <a className="font-medium text-[#101b0d] dark:text-gray-100 hover:text-primary dark:hover:text-primary" href="#">Review my first stock portfolio</a>
        <div className="text-xs text-[#599a4c] dark:text-gray-400">by sunita_g • <span className="px-1.5 py-0.5 rounded bg-primary/20 text-primary-dark">Ask an Expert</span></div>
        </div>
        </div>
        </td>
        <td className="px-4 py-4 text-[#599a4c] dark:text-gray-400 text-sm text-center hidden md:table-cell">88</td>
        <td className="px-4 py-4 text-[#599a4c] dark:text-gray-400 text-sm text-center hidden sm:table-cell">5.1k</td>
        <td className="px-4 py-4 text-[#599a4c] dark:text-gray-400 text-sm">8h ago</td>
        </tr>
        <tr>
        <td className="px-4 py-4 w-2/4">
        <div className="flex items-center gap-3">
        <div className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-8 shrink-0" aria-label="Author avatar" style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuA8P3uIMSE3H7EbUMCYtrnHvhOcBWVa2vs0VrbN142eq8o-oZ8QAHLN5VZMacdFLIeVDJQMPM_M3ewIPq63U4oQrqZKFIahsTDl-ces6wqFaKmPt520959zXdcoQZ4blbW9KSme0zuRtuY645AlJK9OlrQ7ZY1xRCb7LOdAONiZUydQJyw1d8sVZ_YkH5VMz1dWPZvIKMkqbkCwi4R7ij_YBC9hV038zolXCkyK6iRk5gqTcVyEH0Ex7X_Ji0ucGzh_--yJRZcWbcc")'}}></div>
        <div className="flex flex-col">
        <a className="font-medium text-[#101b0d] dark:text-gray-100 hover:text-primary dark:hover:text-primary" href="#">What are index funds?</a>
        <div className="text-xs text-[#599a4c] dark:text-gray-400">by v_patel • <span className="px-1.5 py-0.5 rounded bg-primary/20 text-primary-dark">Stock Market Basics</span></div>
        </div>
        </div>
        </td>
        <td className="px-4 py-4 text-[#599a4c] dark:text-gray-400 text-sm text-center hidden md:table-cell">31</td>
        <td className="px-4 py-4 text-[#599a4c] dark:text-gray-400 text-sm text-center hidden sm:table-cell">1.9k</td>
        <td className="px-4 py-4 text-[#599a4c] dark:text-gray-400 text-sm">12h ago</td>
        </tr>
        </tbody>
        </table>
        </div>
        </div>
        </div>
        </div>
        {/* Sidebar */}
        <aside className="col-span-12 lg:col-span-3">
        <div className="sticky top-6 flex flex-col gap-6">
        {/* Community Stats Card */}
        <div className="rounded-lg border border-[#d3e7cf] dark:border-[#2a3c26] bg-background-light dark:bg-background-dark p-4">
        <h3 className="text-base font-bold text-[#101b0d] dark:text-gray-100 mb-4">Community Stats</h3>
        <div className="flex justify-around text-center">
        <div>
        <p className="text-xl font-bold text-[#101b0d] dark:text-white">1,204</p>
        <p className="text-xs text-[#599a4c] dark:text-gray-400">Members</p>
        </div>
        <div>
        <p className="text-xl font-bold text-[#101b0d] dark:text-white">34</p>
        <p className="text-xs text-[#599a4c] dark:text-gray-400">Active</p>
        </div>
        <div>
        <p className="text-xl font-bold text-[#101b0d] dark:text-white">5,892</p>
        <p className="text-xs text-[#599a4c] dark:text-gray-400">Posts</p>
        </div>
        </div>
        </div>
        {/* Trending Topics Card */}
        <div className="rounded-lg border border-[#d3e7cf] dark:border-[#2a3c26] bg-background-light dark:bg-background-dark p-4">
        <h3 className="text-base font-bold text-[#101b0d] dark:text-gray-100 mb-4">Trending Tags</h3>
        <div className="flex flex-wrap gap-2">
        <a className="text-sm font-medium text-[#599a4c] dark:text-gray-400 bg-[#e9f3e7] dark:bg-[#1e2d1c] px-3 py-1 rounded-full hover:bg-primary/20 dark:hover:bg-primary/30 hover:text-[#101b0d] dark:hover:text-white" href="#">#BeginnerInvesting</a>
        <a className="text-sm font-medium text-[#599a4c] dark:text-gray-400 bg-[#e9f3e7] dark:bg-[#1e2d1c] px-3 py-1 rounded-full hover:bg-primary/20 dark:hover:bg-primary/30 hover:text-[#101b0d] dark:hover:text-white" href="#">#TaxSaving</a>
        <a className="text-sm font-medium text-[#599a4c] dark:text-gray-400 bg-[#e9f3e7] dark:bg-[#1e2d1c] px-3 py-1 rounded-full hover:bg-primary/20 dark:hover:bg-primary/30 hover:text-[#101b0d] dark:hover:text-white" href="#">#RetirementPlan</a>
        <a className="text-sm font-medium text-[#599a4c] dark:text-gray-400 bg-[#e9f3e7] dark:bg-[#1e2d1c] px-3 py-1 rounded-full hover:bg-primary/20 dark:hover:bg-primary/30 hover:text-[#101b0d] dark:hover:text-white" href="#">#PortfolioReview</a>
        </div>
        </div>
        {/* Featured Posts Card */}
        <div className="rounded-lg border border-[#d3e7cf] dark:border-[#2a3c26] bg-background-light dark:bg-background-dark p-4">
        <h3 className="text-base font-bold text-[#101b0d] dark:text-gray-100 mb-4">Featured Posts</h3>
        <ul className="space-y-3">
        <li>
        <a className="group flex items-start gap-2" href="#">
        <span className="material-symbols-outlined text-primary text-lg mt-0.5">star</span>
        <span className="text-sm font-medium text-[#101b0d] dark:text-gray-300 group-hover:text-primary dark:group-hover:text-primary">Community Guidelines &amp; Rules</span>
        </a>
        </li>
        <li>
        <a className="group flex items-start gap-2" href="#">
        <span className="material-symbols-outlined text-primary text-lg mt-0.5">star</span>
        <span className="text-sm font-medium text-[#101b0d] dark:text-gray-300 group-hover:text-primary dark:group-hover:text-primary">Welcome! Introduce Yourself Here</span>
        </a>
        </li>
        </ul>
        </div>
        </div>
        </aside>
        </div>
      </div>
    </div>
  );
};

const DemoTradingView: React.FC = () => {
  const chartRef = useRef<HTMLDivElement>(null);
  const [orderType, setOrderType] = useState('limit');

  useEffect(() => {
    // Generate Candlestick Data
    function generateCandlestickData(count: number) {
      let i = 0;
      let series = [];
      let date = new Date("2025-05-01T09:30:00.000Z").getTime();
      let price = 2800;
      while (i < count) {
        let open = price + (Math.random() * 20 - 10);
        let close = open + (Math.random() * 30 - 15);
        let high = Math.max(open, close) + (Math.random() * 10);
        let low = Math.min(open, close) - (Math.random() * 10);
        series.push({
          x: new Date(date),
          y: [open, high, low, close]
        });
        price = close;
        date += 300000; // 5 minute intervals
        i++;
      }
      return series;
    }

    // Check if ApexCharts is available
    if (typeof (window as any).ApexCharts !== 'undefined' && chartRef.current) {
      var options = {
        series: [{
          name: 'Price',
          data: generateCandlestickData(100)
        }],
        chart: {
          type: 'candlestick',
          height: 400,
          toolbar: {
            show: false
          },
          zoom: {
            enabled: true
          },
           background: 'transparent'
        },
        annotations: {
          yaxis: [
            {
              y: 2845.00,
              borderColor: '#37ec13',
              borderWidth: 2,
              strokeDashArray: 4,
              label: {
                borderColor: '#37ec13',
                style: {
                  color: '#132210',
                  background: '#37ec13',
                  fontSize: '12px',
                  fontWeight: 'bold',
                },
                text: 'Limit Price: ₹2845.00',
                position: 'left',
                offsetX: 70,
              }
            },
            {
              y: 2850.00,
              borderColor: '#ef4444',
              borderWidth: 2,
              strokeDashArray: 4,
              label: {
                borderColor: '#ef4444',
                style: {
                  color: '#fff',
                  background: '#ef4444',
                  fontSize: '12px',
                  fontWeight: 'bold',
                },
                text: 'Stop Loss: ₹2850.00',
                position: 'left',
                offsetX: 70,
              }
            }
          ]
        },
        xaxis: {
          type: 'datetime',
          labels: {
            style: {
              colors: document.documentElement.classList.contains('dark') ? '#9ca3af' : '#6b7280',
            },
          },
           axisBorder: {
             show: false
           },
           axisTicks: {
             show: false
           }
        },
        yaxis: {
          tooltip: {
            enabled: true
          },
          labels: {
            style: {
              colors: document.documentElement.classList.contains('dark') ? '#9ca3af' : '#6b7280',
            },
            formatter: (value: number) => { return `₹${value.toFixed(2)}` },
          },
          min: 2750,
          max: 2900,
        },
        grid: {
          borderColor: document.documentElement.classList.contains('dark') ? '#374151' : '#e5e7eb',
           strokeDashArray: 4,
        },
        plotOptions: {
          candlestick: {
            colors: {
              upward: '#22c55e',
              downward: '#ef4444'
            },
            wick: {
              useFillColor: true,
            }
          }
        },
        theme: {
          mode: document.documentElement.classList.contains('dark') ? 'dark' : 'light' 
        },
        tooltip: {
           theme: document.documentElement.classList.contains('dark') ? 'dark' : 'light'
        }
      };

      const chart = new (window as any).ApexCharts(chartRef.current, options);
      chart.render();

      return () => {
        chart.destroy();
      };
    }
  }, []);

  return (
    <div className="flex flex-col min-h-screen bg-background-light dark:bg-background-dark font-display">
      {/* Trading Header */}
      <header className="sticky top-0 z-30 flex w-full items-center justify-between border-b border-solid border-gray-200/80 dark:border-gray-800/80 bg-background-light/80 dark:bg-background-dark/80 px-6 py-3 backdrop-blur-sm">
        <div className="flex items-center gap-4 text-gray-900 dark:text-gray-100">
          <div className="text-primary size-7">
             <svg fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                <g clipPath="url(#clip0_6_319)">
                <path d="M8.57829 8.57829C5.52816 11.6284 3.451 15.5145 2.60947 19.7452C1.76794 23.9758 2.19984 28.361 3.85056 32.3462C5.50128 36.3314 8.29667 39.7376 11.8832 42.134C15.4698 44.5305 19.6865 45.8096 24 45.8096C28.3135 45.8096 32.5302 44.5305 36.1168 42.134C39.7375 39.7375 42.4987 36.3314 44.1494 32.3462C45.8002 28.361 46.2321 23.9758 45.3905 19.7452C44.549 15.5145 42.4718 11.6284 39.4217 8.57829L24 24L8.57829 8.57829Z" fill="currentColor"></path>
                </g>
                <defs>
                <clipPath id="clip0_6_319">
                <rect fill="white" height="48" width="48"></rect>
                </clipPath>
                </defs>
            </svg>
          </div>
          <h2 className="text-xl font-bold tracking-tight text-gray-900 dark:text-gray-100 hidden sm:block">Demo Trading</h2>
        </div>
        <div className="flex flex-1 items-center justify-end gap-6">
          <a className="text-sm font-medium text-gray-700 hover:text-gray-900 dark:text-gray-300 dark:hover:text-gray-100 hidden md:block" href="#">Education</a>
          <a className="text-sm font-medium text-gray-700 hover:text-gray-900 dark:text-gray-300 dark:hover:text-gray-100 hidden md:block" href="#">Help</a>
          <button className="flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-primary/20 text-gray-900 dark:text-gray-100 text-sm font-bold border border-primary/20">
            <span className="truncate">Virtual Balance: ₹1,00,000</span>
          </button>
           <div className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10" aria-label="User profile picture" style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDeieaX-iGqXY9oYxAL0sguEq12NHaskgtW3MLHDo6QTzn2pAK8YKU8vXNtPSiI-ivNC57Y3NFjLf_VXOdew73bjPIFyVmr3SgHqYa6QdZL7_JaUTm0Hy-ei7gjlRo26wlT2iCUSNzoZ3fVKH0Lw6h5VFBgXS5kJya9j3J45HJSSeujJ1qLkIcmcKHflu1DcR4drfmArYvbB_F1yWnX3df0RjLt9Naxnti2uQtgVx6ST-2q276V81-G6MdfE_lpIXNyKdvzQ4-kVr4")'}}></div>
        </div>
      </header>

      <main className="flex-1 w-full">
        {/* Marquee */}
        <div className="w-full overflow-hidden border-b border-gray-200/80 dark:border-gray-800/80 bg-white dark:bg-gray-900/50">
          <div className="relative flex animate-marquee whitespace-nowrap py-3">
             {[
               { sym: 'RELIANCE', price: '₹2,855.00', change: '+0.88%', up: true },
               { sym: 'TCS', price: '₹3,880.00', change: '-1.24%', up: false },
               { sym: 'HDFCBANK', price: '₹1,525.50', change: '+2.10%', up: true },
               { sym: 'INFY', price: '₹1,595.00', change: '-0.31%', up: false },
               { sym: 'ICICIBANK', price: '₹1,120.75', change: '+1.55%', up: true },
               { sym: 'SBIN', price: '₹765.30', change: '+0.45%', up: true },
               { sym: 'BHARTIARTL', price: '₹1,210.00', change: '-0.15%', up: false },
             ].map((item, i) => (
                <div key={i} className="mx-4 flex items-center">
                  <span className="text-sm font-bold text-gray-900 dark:text-gray-100">{item.sym}</span>
                  <span className="ml-2 text-sm text-gray-600 dark:text-gray-400">{item.price}</span>
                  <span className={`ml-1 text-sm font-semibold ${item.up ? 'text-green-500' : 'text-red-500'}`}>({item.change})</span>
                  <span className={`material-symbols-outlined text-base ml-1 ${item.up ? 'text-green-500' : 'text-red-500'}`}>{item.up ? 'arrow_upward' : 'arrow_downward'}</span>
                </div>
             ))}
              {[
               { sym: 'RELIANCE', price: '₹2,855.00', change: '+0.88%', up: true },
               { sym: 'TCS', price: '₹3,880.00', change: '-1.24%', up: false },
               { sym: 'HDFCBANK', price: '₹1,525.50', change: '+2.10%', up: true },
               { sym: 'INFY', price: '₹1,595.00', change: '-0.31%', up: false },
               { sym: 'ICICIBANK', price: '₹1,120.75', change: '+1.55%', up: true },
               { sym: 'SBIN', price: '₹765.30', change: '+0.45%', up: true },
               { sym: 'BHARTIARTL', price: '₹1,210.00', change: '-0.15%', up: false },
             ].map((item, i) => (
                <div key={`dup-${i}`} className="mx-4 flex items-center">
                  <span className="text-sm font-bold text-gray-900 dark:text-gray-100">{item.sym}</span>
                  <span className="ml-2 text-sm text-gray-600 dark:text-gray-400">{item.price}</span>
                  <span className={`ml-1 text-sm font-semibold ${item.up ? 'text-green-500' : 'text-red-500'}`}>({item.change})</span>
                  <span className={`material-symbols-outlined text-base ml-1 ${item.up ? 'text-green-500' : 'text-red-500'}`}>{item.up ? 'arrow_upward' : 'arrow_downward'}</span>
                </div>
             ))}
          </div>
        </div>

        <div className="container mx-auto px-4 md:px-6 py-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            
            {/* Left Column (Chart & Holdings) */}
            <div className="col-span-1 space-y-8 lg:col-span-2">
              {/* Chart Section */}
              <div className="rounded-xl border border-gray-200/80 dark:border-gray-800/80 bg-white dark:bg-gray-900/50">
                <div className="px-6 py-4 border-b border-gray-200/80 dark:border-gray-800/80">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">RELIANCE</h2>
                      <p className="text-sm text-gray-500 dark:text-gray-400">Reliance Industries Ltd</p>
                    </div>
                    <div className="text-right">
                      <p className="text-3xl font-bold text-green-500">₹2,855.00</p>
                      <p className="text-sm font-medium text-green-500">+25.00 (+0.88%) Today</p>
                    </div>
                    <div className="flex items-center gap-2 overflow-x-auto pb-1">
                      {['1D', '5D', '1M', '6M', '1Y', 'MAX'].map((t) => (
                          <button key={t} className={`rounded-md px-3 py-1.5 text-xs font-medium ${t === '1D' ? 'bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200' : 'text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800'}`}>
                              {t}
                          </button>
                      ))}
                    </div>
                    <div className="flex items-center gap-2 hidden sm:flex">
                      <button className="flex items-center gap-1 rounded-md px-3 py-1.5 text-xs font-medium text-gray-500 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700">
                        <span className="material-symbols-outlined text-sm">candlestick_chart</span>
                        <span>Candles</span>
                      </button>
                      <button className="flex items-center gap-1 rounded-md px-3 py-1.5 text-xs font-medium text-gray-500 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700">
                        <span className="material-symbols-outlined text-sm">analytics</span>
                        <span>Indicators</span>
                      </button>
                    </div>
                  </div>
                </div>
                <div className="p-2 h-[400px]">
                  <div ref={chartRef} id="chart" className="w-full h-full"></div>
                </div>
              </div>

              {/* Holdings Section */}
              <div className="rounded-xl border border-gray-200/80 dark:border-gray-800/80 bg-white dark:bg-gray-900/50 overflow-hidden">
                <div className="border-b border-gray-200/80 dark:border-gray-800/80 px-6 pt-5">
                  <div className="flex gap-8 overflow-x-auto">
                    <button className="flex flex-col items-center justify-center border-b-[3px] border-b-primary text-gray-900 dark:text-gray-100 pb-3 whitespace-nowrap">
                      <p className="text-sm font-bold">My Holdings</p>
                    </button>
                    <button className="flex flex-col items-center justify-center border-b-[3px] border-b-transparent text-gray-500 dark:text-gray-400 pb-3 hover:text-gray-700 dark:hover:text-gray-300 whitespace-nowrap">
                      <p className="text-sm font-bold">Transaction History</p>
                    </button>
                    <button className="flex flex-col items-center justify-center border-b-[3px] border-b-transparent text-gray-500 dark:text-gray-400 pb-3 hover:text-gray-700 dark:hover:text-gray-300 whitespace-nowrap">
                      <p className="text-sm font-bold">Orders</p>
                    </button>
                  </div>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left">
                    <thead className="bg-background-light dark:bg-background-dark">
                      <tr>
                        <th className="px-6 py-3 text-xs font-medium uppercase tracking-wider text-gray-500 dark:text-gray-400">Stock Symbol</th>
                        <th className="px-6 py-3 text-xs font-medium uppercase tracking-wider text-gray-500 dark:text-gray-400">Quantity</th>
                        <th className="px-6 py-3 text-xs font-medium uppercase tracking-wider text-gray-500 dark:text-gray-400">Avg. Cost</th>
                        <th className="px-6 py-3 text-xs font-medium uppercase tracking-wider text-gray-500 dark:text-gray-400">LTP</th>
                        <th className="px-6 py-3 text-xs font-medium uppercase tracking-wider text-gray-500 dark:text-gray-400">Current Value</th>
                        <th className="px-6 py-3 text-xs font-medium uppercase tracking-wider text-gray-500 dark:text-gray-400 text-right">Total P/L</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200/80 dark:divide-gray-800/80">
                      <tr>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-gray-100">RELIANCE</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600 dark:text-gray-300">10</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600 dark:text-gray-300">₹2,850.00</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600 dark:text-gray-300">₹2,855.00</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600 dark:text-gray-300">₹28,550.00</td>
                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium text-green-500">+₹50.00 (+0.18%)</td>
                      </tr>
                      <tr>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-gray-100">TCS</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600 dark:text-gray-300">5</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600 dark:text-gray-300">₹3,900.00</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600 dark:text-gray-300">₹3,880.00</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600 dark:text-gray-300">₹19,400.00</td>
                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium text-red-500">-₹100.00 (-0.51%)</td>
                      </tr>
                      <tr>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-gray-100">HDFCBANK</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600 dark:text-gray-300">15</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600 dark:text-gray-300">₹1,500.00</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600 dark:text-gray-300">₹1,525.50</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600 dark:text-gray-300">₹22,882.50</td>
                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium text-green-500">+₹382.50 (+1.70%)</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Market News Section */}
              <div className="rounded-xl border border-gray-200/80 dark:border-gray-800/80 bg-white dark:bg-gray-900/50">
                <div className="flex items-center justify-between p-6 border-b border-gray-200/80 dark:border-gray-800/80">
                  <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100">Market News</h3>
                  <a className="text-sm font-medium text-primary hover:underline" href="#">View All</a>
                </div>
                <ul className="divide-y divide-gray-200/80 dark:divide-gray-800/80">
                  <li className="p-4 hover:bg-gray-50 dark:hover:bg-gray-800/50">
                    <p className="text-sm font-medium text-gray-800 dark:text-gray-200">Reliance Industries announces partnership for green hydrogen projects.</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">2 hours ago - MoneyControl</p>
                  </li>
                  <li className="p-4 hover:bg-gray-50 dark:hover:bg-gray-800/50">
                    <p className="text-sm font-medium text-gray-800 dark:text-gray-200">IT sector faces headwinds; TCS & Infosys in focus ahead of quarterly results.</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">5 hours ago - Economic Times</p>
                  </li>
                  <li className="p-4 hover:bg-gray-50 dark:hover:bg-gray-800/50">
                    <p className="text-sm font-medium text-gray-800 dark:text-gray-200">HDFC Bank's digital push sees rise in user engagement for Q2.</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">1 day ago - Livemint</p>
                  </li>
                </ul>
              </div>
            </div>

            {/* Right Column (Order & Watchlist) */}
            <div className="col-span-1 space-y-8">
              {/* Place Order Card */}
              <div className="rounded-xl border border-gray-200/80 dark:border-gray-800/80 bg-white dark:bg-gray-900/50 p-6">
                <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-4">Place Order</h3>
                <div className="mb-4">
                  <div className="flex rounded-md shadow-sm">
                    <button className="relative inline-flex flex-1 items-center justify-center gap-x-1.5 rounded-l-md bg-green-600 px-3 py-2 text-sm font-semibold text-white ring-1 ring-inset ring-green-700 hover:bg-green-700">Buy</button>
                    <button className="relative -ml-px inline-flex flex-1 items-center justify-center gap-x-1.5 rounded-r-md bg-white dark:bg-gray-800 px-3 py-2 text-sm font-semibold text-gray-900 dark:text-gray-100 ring-1 ring-inset ring-gray-300 dark:ring-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700">Sell</button>
                  </div>
                </div>
                <form className="grid grid-cols-1 gap-4" onSubmit={(e) => e.preventDefault()}>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300" htmlFor="stock-symbol">Stock Symbol</label>
                    <input className="mt-1 block w-full rounded-md border-gray-300 bg-gray-50 dark:bg-gray-800 dark:border-gray-700 dark:text-gray-200 shadow-sm focus:border-primary focus:ring-primary sm:text-sm" id="stock-symbol" placeholder="e.g. RELIANCE" type="text" defaultValue="RELIANCE"/>
                  </div>
                  <div className="grid grid-cols-3 gap-2 rounded-md bg-gray-100 dark:bg-gray-800 p-1">
                    <button 
                      onClick={() => setOrderType('market')}
                      className={`w-full rounded-md px-3 py-1.5 text-center text-sm font-medium transition-colors ${orderType === 'market' ? 'bg-white dark:bg-gray-700 shadow-sm text-gray-900 dark:text-gray-100' : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'}`}
                      type="button"
                    >
                      Market
                    </button>
                    <button 
                      onClick={() => setOrderType('limit')}
                      className={`w-full rounded-md px-3 py-1.5 text-center text-sm font-medium transition-colors ${orderType === 'limit' ? 'bg-white dark:bg-gray-700 shadow-sm text-gray-900 dark:text-gray-100' : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'}`}
                      type="button"
                    >
                      Limit
                    </button>
                    <button 
                       onClick={() => setOrderType('stop-loss')}
                       className={`w-full rounded-md px-3 py-1.5 text-center text-sm font-medium transition-colors ${orderType === 'stop-loss' ? 'bg-white dark:bg-gray-700 shadow-sm text-gray-900 dark:text-gray-100' : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'}`}
                       type="button"
                    >
                      Stop-Loss
                    </button>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300" htmlFor="quantity">Quantity</label>
                      <input className="mt-1 block w-full rounded-md border-gray-300 bg-gray-50 dark:bg-gray-800 dark:border-gray-700 dark:text-gray-200 shadow-sm focus:border-primary focus:ring-primary sm:text-sm" id="quantity" placeholder="0" type="number" defaultValue="10"/>
                    </div>
                    {orderType !== 'market' && (
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300" htmlFor="price">
                          {orderType === 'limit' ? 'Limit Price' : 'Stop-Loss Price'}
                        </label>
                        <input defaultValue={orderType === 'limit' ? '2845.00' : '2850.00'} className="mt-1 block w-full rounded-md border-gray-300 bg-gray-50 dark:bg-gray-800 dark:border-gray-700 dark:text-gray-200 shadow-sm focus:border-primary focus:ring-primary sm:text-sm" id="price" placeholder="₹0.00" type="number"/>
                      </div>
                    )}
                    {orderType === 'stop-loss' && (
                       <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300" htmlFor="trigger-price">Trigger Price</label>
                        <input className="mt-1 block w-full rounded-md border-gray-300 bg-gray-50 dark:bg-gray-800 dark:border-gray-700 dark:text-gray-200 shadow-sm focus:border-primary focus:ring-primary sm:text-sm" id="trigger-price" placeholder="₹0.00" type="number" defaultValue="2851.00"/>
                      </div>
                    )}
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Estimated Cost: <span className="font-bold text-gray-800 dark:text-gray-200">₹28,450.00</span></p>
                  </div>
                  <div>
                    <button className="w-full rounded-lg bg-primary/80 px-4 py-3 text-sm font-bold text-gray-900 shadow-sm hover:bg-primary focus:outline-none focus:ring-2 focus:ring-primary/50 focus:ring-offset-2 dark:focus:ring-offset-background-dark" type="button">Place Buy Order</button>
                  </div>
                </form>
              </div>

              {/* Watchlist Section */}
              <div className="rounded-xl border border-gray-200/80 dark:border-gray-800/80 bg-white dark:bg-gray-900/50">
                <div className="flex items-center justify-between p-6 border-b border-gray-200/80 dark:border-gray-800/80">
                  <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100">Watchlist</h3>
                  <button className="text-primary hover:text-primary-dark"><span className="material-symbols-outlined">add_circle</span></button>
                </div>
                <ul className="divide-y divide-gray-200/80 dark:divide-gray-800/80">
                  <li className="flex items-center justify-between p-4 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800/50">
                    <div>
                      <p className="text-sm font-bold text-gray-900 dark:text-gray-100">RELIANCE</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">Reliance Industries Ltd</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-semibold text-gray-900 dark:text-gray-100">₹2,855.00</p>
                      <p className="text-xs font-medium text-green-500">+25.00 (+0.88%)</p>
                    </div>
                  </li>
                  <li className="flex items-center justify-between p-4 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800/50">
                    <div>
                      <p className="text-sm font-bold text-gray-900 dark:text-gray-100">TCS</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">Tata Consultancy Services</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-semibold text-gray-900 dark:text-gray-100">₹3,880.00</p>
                      <p className="text-xs font-medium text-red-500">-48.50 (-1.24%)</p>
                    </div>
                  </li>
                  <li className="flex items-center justify-between p-4 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800/50">
                    <div>
                      <p className="text-sm font-bold text-gray-900 dark:text-gray-100">HDFCBANK</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">HDFC Bank Ltd</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-semibold text-gray-900 dark:text-gray-100">₹1,525.50</p>
                      <p className="text-xs font-medium text-green-500">+31.25 (+2.10%)</p>
                    </div>
                  </li>
                </ul>
              </div>

              {/* Top Traders Section */}
              <div className="rounded-xl border border-gray-200/80 dark:border-gray-800/80 bg-white dark:bg-gray-900/50">
                <div className="flex items-center justify-between p-6 border-b border-gray-200/80 dark:border-gray-800/80">
                  <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100">Top Traders</h3>
                  <a className="text-sm font-medium text-primary hover:underline" href="#">View All</a>
                </div>
                <ul className="divide-y divide-gray-200/80 dark:divide-gray-800/80">
                  <li className="flex items-center justify-between p-4">
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-bold text-gray-500 dark:text-gray-400">1</span>
                      <div className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-8" style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAmAipFFG2NWaj2OGthvVEpKyPPankMam9CPVx5Q98FRFs1dWcw5QgP4JBw0iJ_rWrbMO9LL-v4EdUPl40dcu1MZhfEvSh2Tvh3KrPdksllVe-XLLiXqSFmHwlrK6jDOapL4HP2TCNmUEJWuUz3166SeqRGQffono0ZLwK-OLt0MD8vO5VsJAKscae7hNrkKLGgeCA3cjKaFYlLBRxPJQ7Jr-TMD1h6XrXgDD166beUwG7k6xAon1QPmuVKOVpqsoJMedMkV-bAk4I")'}}></div>
                      <p className="text-sm font-medium text-gray-800 dark:text-gray-200">RahulVerma</p>
                    </div>
                    <p className="text-sm font-semibold text-gray-900 dark:text-gray-100">₹1,52,430.50</p>
                  </li>
                  <li className="flex items-center justify-between p-4">
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-bold text-gray-500 dark:text-gray-400">2</span>
                      <div className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-8" style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAmAipFFG2NWaj2OGthvVEpKyPPankMam9CPVx5Q98FRFs1dWcw5QgP4JBw0iJ_rWrbMO9LL-v4EdUPl40dcu1MZhfEvSh2Tvh3KrPdksllVe-XLLiXqSFmHwlrK6jDOapL4HP2TCNmUEJWuUz3166SeqRGQffono0ZLwK-OLt0MD8vO5VsJAKscae7hNrkKLGgeCA3cjKaFYlLBRxPJQ7Jr-TMD1h6XrXgDD166beUwG7k6xAon1QPmuVKOVpqsoJMedMkV-bAk4I")'}}></div>
                      <p className="text-sm font-medium text-gray-800 dark:text-gray-200">PriyaSharma</p>
                    </div>
                    <p className="text-sm font-semibold text-gray-900 dark:text-gray-100">₹1,48,910.20</p>
                  </li>
                  <li className="flex items-center justify-between p-4">
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-bold text-gray-500 dark:text-gray-400">3</span>
                      <div className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-8" style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAmAipFFG2NWaj2OGthvVEpKyPPankMam9CPVx5Q98FRFs1dWcw5QgP4JBw0iJ_rWrbMO9LL-v4EdUPl40dcu1MZhfEvSh2Tvh3KrPdksllVe-XLLiXqSFmHwlrK6jDOapL4HP2TCNmUEJWuUz3166SeqRGQffono0ZLwK-OLt0MD8vO5VsJAKscae7hNrkKLGgeCA3cjKaFYlLBRxPJQ7Jr-TMD1h6XrXgDD166beUwG7k6xAon1QPmuVKOVpqsoJMedMkV-bAk4I")'}}></div>
                      <p className="text-sm font-medium text-gray-800 dark:text-gray-200">SanjayK</p>
                    </div>
                    <p className="text-sm font-semibold text-gray-900 dark:text-gray-100">₹1,35,112.75</p>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </main>

       <footer className="mt-auto border-t border-gray-200/80 dark:border-gray-800/80 bg-background-light dark:bg-background-dark">
        <div className="container mx-auto px-6 py-6 text-center text-gray-500 dark:text-gray-400">
          <div className="flex justify-center gap-6 text-sm">
            <a className="hover:underline" href="#">Disclaimer</a>
            <a className="hover:underline" href="#">Terms of Use</a>
            <a className="hover:underline" href="#">Feedback</a>
          </div>
          <p className="mt-4 text-xs">© 2025 Demo Trading. All rights reserved. This is a simulation and does not involve real money.</p>
        </div>
      </footer>
    </div>
  );
};
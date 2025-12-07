import React from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { LandingPage } from './pages/LandingPage';
import { SignupPage } from './pages/SignupPage';
import { AboutUsPage } from './pages/AboutUsPage';
import { WorkshopsPage } from './pages/WorkshopsPage';
import { LearningDashboardPage } from './pages/LearningDashboardPage';

const ScrollToTop = () => {
  const { pathname } = useLocation();
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const App: React.FC = () => {
  const location = useLocation();
  const isDashboard = location.pathname === '/learning';

  return (
    <div className={`flex min-h-screen w-full flex-col font-display overflow-x-hidden bg-background-light dark:bg-background-dark text-[#101b0d] dark:text-background-light ${isDashboard ? 'h-screen overflow-hidden' : ''}`}>
      <ScrollToTop />
      {!isDashboard && <Header />}
      <main className={isDashboard ? "h-full w-full" : "flex-grow"}>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/about" element={<AboutUsPage />} />
          <Route path="/workshops" element={<WorkshopsPage />} />
          <Route path="/signup" element={<SignupPage />} />
          <Route path="/learning" element={<LearningDashboardPage />} />
        </Routes>
      </main>
      {!isDashboard && <Footer />}
    </div>
  );
};

export default App;
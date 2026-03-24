import React, { Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { Navbar } from './components/ui/Navbar';

// Lazy load pages for performance
const Home = React.lazy(() => import('./pages/Home'));
const Dashboard = React.lazy(() => import('./pages/Dashboard'));
const Forecast = React.lazy(() => import('./pages/Forecast'));
const SourceAnalysis = React.lazy(() => import('./pages/SourceAnalysis'));
const Policy = React.lazy(() => import('./pages/Policy'));

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route
          path="/"
          element={
            <PageWrapper>
              <Home />
            </PageWrapper>
          }
        />
        <Route
          path="/dashboard"
          element={
            <PageWrapper>
              <Dashboard />
            </PageWrapper>
          }
        />
        <Route
          path="/forecast"
          element={
            <PageWrapper>
              <Forecast />
            </PageWrapper>
          }
        />
        <Route
          path="/analysis"
          element={
            <PageWrapper>
              <SourceAnalysis />
            </PageWrapper>
          }
        />
        <Route
          path="/policy"
          element={
            <PageWrapper>
              <Policy />
            </PageWrapper>
          }
        />
      </Routes>
    </AnimatePresence>
  );
}

function PageWrapper({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.3 }}
    >
      {children}
    </motion.div>
  );
}

export default function App() {
  return (
    <Router>
      <div className="min-h-screen relative">
        <Navbar />
        <Suspense fallback={<LoadingScreen />}>
          <AnimatedRoutes />
        </Suspense>
        
        {/* Global UI Elements */}
        <footer className="py-10 text-center text-white/20 text-xs tracking-widest uppercase">
          © 2026 ECOVISION AI • ATMOSPHERIC INTELLIGENCE SYSTEM
        </footer>
      </div>
    </Router>
  );
}

function LoadingScreen() {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-dark z-[100]">
      <div className="flex flex-col items-center gap-4">
        <div className="w-16 h-16 border-4 border-primary/20 border-t-primary rounded-full animate-spin" />
        <span className="text-primary font-bold tracking-widest animate-pulse">INITIALIZING SYSTEM...</span>
      </div>
    </div>
  );
}

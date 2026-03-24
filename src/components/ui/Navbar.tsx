import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'motion/react';
import { Wind, LayoutDashboard, TrendingUp, PieChart, ShieldCheck } from 'lucide-react';
import { cn } from '@/lib/utils';

const navItems = [
  { name: 'Home', path: '/', icon: Wind },
  { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
  { name: 'Forecast', path: '/forecast', icon: TrendingUp },
  { name: 'Analysis', path: '/analysis', icon: PieChart },
  { name: 'Policy', path: '/policy', icon: ShieldCheck },
];

export function Navbar() {
  const location = useLocation();

  return (
    <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-4xl">
      <div className="glass px-6 py-3 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center neo-button">
            <Wind className="text-white w-6 h-6" />
          </div>
          <span className="font-bold text-xl tracking-tighter glow-text hidden sm:block">
            ECO<span className="text-primary">VISION</span>
          </span>
        </Link>

        <div className="flex items-center gap-1 sm:gap-4">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            
            return (
              <Link
                key={item.path}
                to={item.path}
                className={cn(
                  "relative px-3 py-2 rounded-lg transition-all duration-300 flex items-center gap-2 group",
                  isActive ? "text-primary" : "text-white/60 hover:text-white"
                )}
              >
                <Icon className="w-5 h-5" />
                <span className="text-sm font-medium hidden md:block">{item.name}</span>
                {isActive && (
                  <motion.div
                    layoutId="nav-active"
                    className="absolute inset-0 bg-primary/10 rounded-lg -z-10 border border-primary/20"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}

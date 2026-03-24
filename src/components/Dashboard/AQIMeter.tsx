import React from 'react';
import { motion } from 'motion/react';

interface AQIMeterProps {
  value: number;
}

export function AQIMeter({ value }: AQIMeterProps) {
  const getStatus = (val: number) => {
    if (val <= 50) return { label: 'Good', color: '#00ff88' };
    if (val <= 100) return { label: 'Moderate', color: '#ffcc00' };
    if (val <= 150) return { label: 'Unhealthy', color: '#ff6600' };
    return { label: 'Hazardous', color: '#ff0000' };
  };

  const status = getStatus(value);
  const percentage = Math.min((value / 300) * 100, 100);

  return (
    <div className="relative flex flex-col items-center justify-center py-10">
      <svg className="w-64 h-64 transform -rotate-90">
        {/* Background track */}
        <circle
          cx="128"
          cy="128"
          r="110"
          fill="none"
          stroke="rgba(255,255,255,0.05)"
          strokeWidth="12"
          strokeDasharray="691"
        />
        {/* Progress bar */}
        <motion.circle
          cx="128"
          cy="128"
          r="110"
          fill="none"
          stroke={status.color}
          strokeWidth="12"
          strokeDasharray="691"
          initial={{ strokeDashoffset: 691 }}
          animate={{ strokeDashoffset: 691 - (691 * percentage) / 100 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          strokeLinecap="round"
          className="glow-border"
        />
      </svg>
      
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <motion.span 
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="text-6xl font-black glow-text"
        >
          {value}
        </motion.span>
        <span className="text-sm font-medium uppercase tracking-widest text-white/60">AQI Index</span>
        <motion.div 
          initial={{ y: 10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="mt-2 px-4 py-1 rounded-full text-xs font-bold uppercase"
          style={{ backgroundColor: `${status.color}20`, color: status.color, border: `1px solid ${status.color}40` }}
        >
          {status.label}
        </motion.div>
      </div>
    </div>
  );
}

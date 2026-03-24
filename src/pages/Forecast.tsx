import React from 'react';
import { motion } from 'motion/react';
import { GlassCard } from '@/components/ui/GlassCard';
import { PollutionChart } from '@/components/Dashboard/PollutionChart';
import { Calendar, TrendingUp, CloudRain, Sun, Wind } from 'lucide-react';

export default function Forecast() {
  const forecastData = [
    { day: 'Mon', temp: 24, aqi: 85, icon: Sun },
    { day: 'Tue', temp: 22, aqi: 110, icon: CloudRain },
    { day: 'Wed', temp: 25, aqi: 95, icon: Wind },
    { day: 'Thu', temp: 26, aqi: 70, icon: Sun },
    { day: 'Fri', temp: 23, aqi: 65, icon: Sun },
  ];

  return (
    <div className="container mx-auto px-6 pt-32 pb-20">
      <div className="flex items-center justify-between mb-10">
        <div>
          <h1 className="text-4xl font-black glow-text mb-2">AIR QUALITY FORECAST</h1>
          <p className="text-white/40">Predictive analysis for the next 5 days.</p>
        </div>
        <div className="hidden md:flex items-center gap-2 glass px-4 py-2">
          <Calendar className="w-4 h-4 text-primary" />
          <span className="text-sm font-bold">March 24 - March 29</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8">
          <GlassCard className="mb-8">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-xl font-bold">Predicted AQI Levels</h3>
              <div className="flex items-center gap-2 text-accent">
                <TrendingUp className="w-5 h-5" />
                <span className="text-sm font-bold">8% Improvement Expected</span>
              </div>
            </div>
            <PollutionChart />
          </GlassCard>

          <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
            {forecastData.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                <GlassCard className="text-center p-4">
                  <span className="text-xs font-bold text-white/40 block mb-2">{item.day}</span>
                  <item.icon className="w-8 h-8 mx-auto mb-3 text-primary" />
                  <span className="text-xl font-black block">{item.aqi}</span>
                  <span className="text-[10px] text-white/40 uppercase tracking-tighter">AQI Index</span>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-4 space-y-6">
          <GlassCard className="border-secondary/20">
            <h3 className="text-lg font-bold mb-4">AI Forecast Model</h3>
            <p className="text-sm text-white/60 leading-relaxed mb-6">
              Our model uses historical data, weather patterns, and satellite imagery to predict local air quality 
              with 94% confidence.
            </p>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-white/40">Confidence Level</span>
                <span className="text-sm font-bold text-accent">94%</span>
              </div>
              <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                <div className="h-full w-[94%] bg-accent" />
              </div>
            </div>
          </GlassCard>

          <GlassCard>
            <h3 className="text-lg font-bold mb-4">Upcoming Events</h3>
            <div className="space-y-4">
              <div className="p-3 glass border-white/5">
                <p className="text-xs text-primary font-bold mb-1">MAR 26 • 14:00</p>
                <p className="text-sm font-medium">Dust Storm Warning</p>
                <p className="text-[10px] text-white/40 mt-1">High probability of PM10 spike.</p>
              </div>
              <div className="p-3 glass border-white/5">
                <p className="text-xs text-secondary font-bold mb-1">MAR 28 • 09:00</p>
                <p className="text-sm font-medium">Rain Cleansing</p>
                <p className="text-[10px] text-white/40 mt-1">Expected drop in particulate matter.</p>
              </div>
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}

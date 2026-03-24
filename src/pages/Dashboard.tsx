import React from 'react';
import { motion } from 'motion/react';
import { GlassCard } from '@/components/ui/GlassCard';
import { AQIMeter } from '@/components/Dashboard/AQIMeter';
import { PollutionChart } from '@/components/Dashboard/PollutionChart';
import { Wind, MapPin, AlertTriangle, Droplets, Thermometer, Cloud } from 'lucide-react';

export default function Dashboard() {
  return (
    <div className="container mx-auto px-6 pt-32 pb-20">
      <div className="flex flex-col md:flex-row items-end justify-between gap-6 mb-10">
        <div>
          <h1 className="text-4xl font-black glow-text mb-2">LIVE DASHBOARD</h1>
          <p className="text-white/40 flex items-center gap-2">
            <MapPin className="w-4 h-4 text-primary" />
            San Francisco, CA • Last updated: 2 mins ago
          </p>
        </div>
        
        <div className="flex gap-2">
          <button className="glass px-4 py-2 text-sm font-bold hover:bg-primary/10 transition-colors">24H</button>
          <button className="glass px-4 py-2 text-sm font-bold bg-primary/20 border-primary/30">LIVE</button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column - Main AQI */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          <GlassCard className="flex flex-col items-center">
            <h3 className="text-sm font-bold uppercase tracking-widest text-white/40 self-start">Current AQI</h3>
            <AQIMeter value={85} />
            <div className="grid grid-cols-2 gap-4 w-full mt-4">
              <div className="glass p-3 text-center">
                <span className="text-xs text-white/40 block">PM2.5</span>
                <span className="font-bold text-primary">28.4 µg/m³</span>
              </div>
              <div className="glass p-3 text-center">
                <span className="text-xs text-white/40 block">NO2</span>
                <span className="font-bold text-secondary">15.2 ppb</span>
              </div>
            </div>
          </GlassCard>

          <GlassCard>
            <h3 className="text-sm font-bold uppercase tracking-widest text-white/40 mb-4">Weather Conditions</h3>
            <div className="grid grid-cols-2 gap-6">
              <div className="flex items-center gap-3">
                <Thermometer className="text-orange-400" />
                <div>
                  <span className="text-xs text-white/40 block">Temp</span>
                  <span className="font-bold">24°C</span>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Droplets className="text-blue-400" />
                <div>
                  <span className="text-xs text-white/40 block">Humidity</span>
                  <span className="font-bold">62%</span>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Wind className="text-primary" />
                <div>
                  <span className="text-xs text-white/40 block">Wind</span>
                  <span className="font-bold">12 km/h</span>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Cloud className="text-white/60" />
                <div>
                  <span className="text-xs text-white/40 block">Cloud</span>
                  <span className="font-bold">15%</span>
                </div>
              </div>
            </div>
          </GlassCard>
        </div>

        {/* Right Column - Charts & Map */}
        <div className="lg:col-span-8 flex flex-col gap-6">
          <GlassCard className="h-full">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-sm font-bold uppercase tracking-widest text-white/40">Pollution Trends (24H)</h3>
              <div className="flex gap-4">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-primary" />
                  <span className="text-xs text-white/60">AQI</span>
                </div>
              </div>
            </div>
            <PollutionChart />
          </GlassCard>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <GlassCard>
              <h3 className="text-sm font-bold uppercase tracking-widest text-white/40 mb-4">Health Advisory</h3>
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-xl bg-orange-500/10 flex items-center justify-center shrink-0">
                  <AlertTriangle className="text-orange-500" />
                </div>
                <div>
                  <p className="text-sm font-bold mb-1">Moderate Risk</p>
                  <p className="text-xs text-white/40">Sensitive groups should reduce prolonged outdoor exertion.</p>
                </div>
              </div>
            </GlassCard>
            
            <GlassCard className="border-accent/20">
              <h3 className="text-sm font-bold uppercase tracking-widest text-white/40 mb-4">AI Prediction</h3>
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center shrink-0">
                  <Wind className="text-accent" />
                </div>
                <div>
                  <p className="text-sm font-bold mb-1">Improving</p>
                  <p className="text-xs text-white/40">AQI expected to drop to 65 in the next 4 hours due to wind shift.</p>
                </div>
              </div>
            </GlassCard>
          </div>
        </div>
      </div>
    </div>
  );
}

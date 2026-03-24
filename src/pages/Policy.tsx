import React from 'react';
import { motion } from 'motion/react';
import { GlassCard } from '@/components/ui/GlassCard';
import { Shield, BookOpen, Scale, Lightbulb, CheckCircle2 } from 'lucide-react';

export default function Policy() {
  const recommendations = [
    {
      title: "Green Transport Corridor",
      type: "Infrastructure",
      desc: "Implement EV-only lanes in high-pollution zones to reduce NO2 levels by 25%.",
      impact: "High"
    },
    {
      title: "Industrial Emission Cap",
      type: "Regulation",
      desc: "Dynamic emission limits based on real-time atmospheric dispersion models.",
      impact: "Critical"
    },
    {
      title: "Urban Forestation",
      type: "Environment",
      desc: "Strategic planting of air-purifying species in identified pollution hotspots.",
      impact: "Medium"
    }
  ];

  return (
    <div className="container mx-auto px-6 pt-32 pb-20">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-4 mb-10">
          <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center">
            <Shield className="w-8 h-8 text-primary" />
          </div>
          <div>
            <h1 className="text-4xl font-black glow-text">POLICY & SUGGESTIONS</h1>
            <p className="text-white/40">AI-generated strategic recommendations for local authorities.</p>
          </div>
        </div>

        <div className="grid gap-6">
          {recommendations.map((item, i) => (
            <GlassCard key={i} className="flex flex-col md:flex-row gap-6 items-start">
              <div className="w-full md:w-2/3">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded bg-primary/10 text-primary border border-primary/20">
                    {item.type}
                  </span>
                  <span className="text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded bg-accent/10 text-accent border border-accent/20">
                    Impact: {item.impact}
                  </span>
                </div>
                <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                <p className="text-white/60 text-sm leading-relaxed">{item.desc}</p>
              </div>
              <div className="w-full md:w-1/3 flex flex-col gap-3">
                <button className="neo-button py-3 rounded-xl text-sm font-bold">Implement Strategy</button>
                <button className="glass py-3 rounded-xl text-sm font-bold hover:bg-white/5">View Simulation</button>
              </div>
            </GlassCard>
          ))}
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
          <GlassCard>
            <div className="flex items-center gap-3 mb-4">
              <BookOpen className="text-secondary" />
              <h3 className="font-bold">Compliance Status</h3>
            </div>
            <div className="space-y-4">
              {[
                { label: "Emission Standards", status: true },
                { label: "Waste Management", status: true },
                { label: "Public Transport Usage", status: false },
              ].map((item, i) => (
                <div key={i} className="flex items-center justify-between">
                  <span className="text-sm text-white/60">{item.label}</span>
                  {item.status ? (
                    <CheckCircle2 className="w-5 h-5 text-accent" />
                  ) : (
                    <div className="w-5 h-5 rounded-full border-2 border-orange-500/50" />
                  )}
                </div>
              ))}
            </div>
          </GlassCard>

          <GlassCard>
            <div className="flex items-center gap-3 mb-4">
              <Lightbulb className="text-yellow-400" />
              <h3 className="font-bold">AI Prediction</h3>
            </div>
            <p className="text-sm text-white/60 leading-relaxed">
              If the "Green Transport Corridor" is implemented by Q3 2026, we predict a 12% overall improvement 
              in air quality index within the first 6 months.
            </p>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}

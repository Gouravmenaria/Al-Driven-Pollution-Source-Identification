import React from 'react';
import { motion } from 'motion/react';
import { GlassCard } from '@/components/ui/GlassCard';
import { SourceDistribution } from '@/components/Dashboard/PollutionChart';
import { Factory, Car, Construction, TreeDeciduous, Info } from 'lucide-react';

export default function SourceAnalysis() {
  const sources = [
    { name: 'Vehicular Emissions', value: '45%', icon: Car, color: 'text-primary' },
    { name: 'Industrial Smoke', value: '30%', icon: Factory, color: 'text-secondary' },
    { name: 'Construction Dust', value: '15%', icon: Construction, color: 'text-accent' },
    { name: 'Natural Sources', value: '10%', icon: TreeDeciduous, color: 'text-yellow-400' },
  ];

  return (
    <div className="container mx-auto px-6 pt-32 pb-20">
      <h1 className="text-4xl font-black glow-text mb-10">SOURCE IDENTIFICATION</h1>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7">
          <GlassCard className="mb-8">
            <h3 className="text-xl font-bold mb-6">Pollution Source Distribution</h3>
            <div className="flex flex-col md:flex-row items-center gap-8">
              <div className="w-full md:w-1/2">
                <SourceDistribution />
              </div>
              <div className="w-full md:w-1/2 space-y-4">
                {sources.map((source, i) => (
                  <div key={i} className="flex items-center justify-between p-3 glass border-white/5">
                    <div className="flex items-center gap-3">
                      <source.icon className={source.color} />
                      <span className="text-sm font-medium">{source.name}</span>
                    </div>
                    <span className="font-bold">{source.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </GlassCard>

          <GlassCard>
            <h3 className="text-xl font-bold mb-4">AI Insight</h3>
            <p className="text-white/60 leading-relaxed">
              Our neural network has identified a 15% increase in industrial emissions from the North-East sector. 
              This correlates with the recent expansion of the industrial zone. Vehicular emissions remain the 
              primary contributor during peak hours (08:00 - 10:00).
            </p>
          </GlassCard>
        </div>

        <div className="lg:col-span-5 space-y-6">
          <h3 className="text-sm font-bold uppercase tracking-widest text-white/40">Detailed Breakdown</h3>
          {sources.map((source, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <GlassCard className="flex items-start gap-4">
                <div className={`w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center shrink-0`}>
                  <source.icon className={source.color} />
                </div>
                <div>
                  <h4 className="font-bold mb-1">{source.name}</h4>
                  <p className="text-xs text-white/40 mb-3">
                    Primary pollutants: {i === 0 ? 'NO2, CO, PM2.5' : i === 1 ? 'SO2, PM10' : 'Dust, Silica'}
                  </p>
                  <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: source.value }}
                      transition={{ duration: 1, delay: 0.5 + i * 0.1 }}
                      className={`h-full bg-gradient-to-r from-primary to-secondary`}
                    />
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

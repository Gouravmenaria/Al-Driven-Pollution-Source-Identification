import React from 'react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  BarChart, Bar, Cell, PieChart, Pie
} from 'recharts';

const data = [
  { name: '00:00', aqi: 45, pm25: 12 },
  { name: '04:00', aqi: 52, pm25: 15 },
  { name: '08:00', aqi: 85, pm25: 28 },
  { name: '12:00', aqi: 110, pm25: 42 },
  { name: '16:00', aqi: 95, pm25: 35 },
  { name: '20:00', aqi: 70, pm25: 22 },
  { name: '23:59', aqi: 55, pm25: 18 },
];

const sourceData = [
  { name: 'Traffic', value: 45, color: '#00f2ff' },
  { name: 'Industrial', value: 30, color: '#7000ff' },
  { name: 'Construction', value: 15, color: '#00ff88' },
  { name: 'Others', value: 10, color: '#ffcc00' },
];

export function PollutionChart() {
  return (
    <div className="h-[300px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data}>
          <defs>
            <linearGradient id="colorAqi" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#00f2ff" stopOpacity={0.3}/>
              <stop offset="95%" stopColor="#00f2ff" stopOpacity={0}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
          <XAxis 
            dataKey="name" 
            stroke="rgba(255,255,255,0.3)" 
            fontSize={12} 
            tickLine={false} 
            axisLine={false}
          />
          <YAxis 
            stroke="rgba(255,255,255,0.3)" 
            fontSize={12} 
            tickLine={false} 
            axisLine={false}
          />
          <Tooltip 
            contentStyle={{ 
              backgroundColor: 'rgba(5, 5, 5, 0.8)', 
              border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: '12px',
              backdropFilter: 'blur(10px)'
            }}
          />
          <Area 
            type="monotone" 
            dataKey="aqi" 
            stroke="#00f2ff" 
            strokeWidth={3}
            fillOpacity={1} 
            fill="url(#colorAqi)" 
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

export function SourceDistribution() {
  return (
    <div className="h-[300px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={sourceData}
            cx="50%"
            cy="50%"
            innerRadius={60}
            outerRadius={80}
            paddingAngle={5}
            dataKey="value"
          >
            {sourceData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip 
            contentStyle={{ 
              backgroundColor: 'rgba(5, 5, 5, 0.8)', 
              border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: '12px',
              backdropFilter: 'blur(10px)'
            }}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}

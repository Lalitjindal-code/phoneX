import React from 'react';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from 'recharts';

const data = [
  { subject: 'Capacity', A: 95, fullMark: 100 },
  { subject: 'Temperature', A: 82, fullMark: 100 },
  { subject: 'Voltage', A: 98, fullMark: 100 },
  { subject: 'Cycles', A: 75, fullMark: 100 },
  { subject: 'Speed', A: 90, fullMark: 100 },
  { subject: 'Health', A: 88, fullMark: 100 },
];

export function BatteryRadar() {
  return (
    <div className="w-full h-[250px] relative">
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart cx="50%" cy="50%" outerRadius="70%" data={data}>
          <PolarGrid stroke="rgba(255,255,255,0.1)" />
          <PolarAngleAxis dataKey="subject" tick={{ fill: 'rgba(255,255,255,0.5)', fontSize: 12 }} />
          <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
          <Radar
            name="Battery"
            dataKey="A"
            stroke="#00f2fe"
            strokeWidth={2}
            fill="#00f2fe"
            fillOpacity={0.3}
          />
        </RadarChart>
      </ResponsiveContainer>
      
      {/* Central glowing orb */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-accent-cyan shadow-[0_0_20px_#00f2fe] animate-pulse" />
    </div>
  );
}

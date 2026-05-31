import React from 'react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';

interface BlockerBarChartProps {
  data: Record<string, number>;
}

export function BlockerBarChart({ data }: BlockerBarChartProps) {
  const chartData = Object.entries(data)
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count);

  return (
    <div className="h-[300px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={chartData}
          layout="vertical"
          margin={{ top: 0, right: 20, left: 20, bottom: 0 }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#1e1e2e" horizontal={false} />
          <XAxis type="number" stroke="#7b7da8" tick={{ fill: '#7b7da8', fontSize: 12, fontFamily: 'DM Sans' }} axisLine={false} tickLine={false} />
          <YAxis dataKey="name" type="category" stroke="#7b7da8" tick={{ fill: '#7b7da8', fontSize: 12, fontFamily: 'DM Sans' }} axisLine={false} tickLine={false} />
          <Tooltip 
            cursor={{ fill: '#16161f' }}
            contentStyle={{ backgroundColor: '#111118', borderColor: '#1e1e2e', borderRadius: '12px', color: '#F6F7FF', fontFamily: 'DM Sans' }}
          />
          <Bar dataKey="count" fill="#BA7517" radius={[0, 4, 4, 0]} activeBar={{ fill: '#d9891c' }} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

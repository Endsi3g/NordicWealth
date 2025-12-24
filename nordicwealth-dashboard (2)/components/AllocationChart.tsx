import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { Position } from '../types';

interface AllocationChartProps {
  positions: Position[];
}

const COLORS = ['#6366f1', '#10b981', '#f59e0b', '#ec4899', '#3b82f6'];

const AllocationChart: React.FC<AllocationChartProps> = ({ positions }) => {
  // Aggregate data by Asset Class
  const dataMap = positions.reduce((acc, pos) => {
    const value = pos.currentPrice * pos.quantity;
    // Simple currency conversion assumption for demo (USD to CAD 1.35)
    const finalValue = pos.currency === 'USD' ? value * 1.35 : value;

    if (acc[pos.assetClass]) {
      acc[pos.assetClass] += finalValue;
    } else {
      acc[pos.assetClass] = finalValue;
    }
    return acc;
  }, {} as Record<string, number>);

  const data = Object.keys(dataMap).map((key) => ({
    name: key,
    value: dataMap[key],
  }));

  return (
    <div className="h-full w-full">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={60}
            outerRadius={80}
            paddingAngle={5}
            dataKey="value"
            stroke="none"
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip
             contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', color: '#f8fafc', borderRadius: '8px' }}
             itemStyle={{ color: '#f8fafc' }}
             formatter={(val: number) => `$${val.toLocaleString(undefined, { maximumFractionDigits: 0 })}`}
          />
          <Legend
            verticalAlign="bottom"
            height={36}
            iconType="circle"
            formatter={(value) => <span className="text-slate-400 text-xs ml-1">{value}</span>}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

export default AllocationChart;

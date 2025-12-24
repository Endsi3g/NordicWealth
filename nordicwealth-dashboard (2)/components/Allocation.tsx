import React, { useState, useMemo } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { MOCK_POSITIONS, MOCK_ACCOUNTS } from '../constants';
import { DashboardFilters, Position } from '../types';
import { PieChart as PieIcon, Layers, Globe, Briefcase } from 'lucide-react';

interface AllocationProps {
  filters: DashboardFilters;
}

type GroupingMode = 'ASSET_CLASS' | 'SECTOR' | 'CURRENCY' | 'ACCOUNT';

const COLORS = [
  '#6366f1', // Indigo
  '#10b981', // Emerald
  '#3b82f6', // Blue
  '#f59e0b', // Amber
  '#ec4899', // Pink
  '#8b5cf6', // Violet
  '#06b6d4', // Cyan
  '#f43f5e', // Rose
];

const Allocation: React.FC<AllocationProps> = ({ filters }) => {
  const [groupingMode, setGroupingMode] = useState<GroupingMode>('ASSET_CLASS');

  // 1. Filter Positions based on global filters
  const filteredPositions = useMemo(() => {
    let positions = MOCK_POSITIONS;
    if (filters.selectedAccount !== 'ALL') {
      positions = positions.filter(p => p.accountId === filters.selectedAccount);
    }
    return positions;
  }, [filters.selectedAccount]);

  // 2. Aggregate Data based on selected mode
  const { data, totalValue } = useMemo(() => {
    let total = 0;
    const groups: Record<string, number> = {};

    filteredPositions.forEach(pos => {
      // Calculate value in CAD (Approximate)
      const val = pos.currency === 'USD' ? (pos.currentPrice * pos.quantity) * 1.35 : (pos.currentPrice * pos.quantity);
      total += val;

      let key = 'Other';
      switch (groupingMode) {
        case 'ASSET_CLASS':
          key = pos.assetClass;
          break;
        case 'SECTOR':
          key = pos.sector || 'Unspecified';
          break;
        case 'CURRENCY':
          key = pos.currency;
          break;
        case 'ACCOUNT':
          const account = MOCK_ACCOUNTS.find(a => a.id === pos.accountId);
          key = account ? account.name : 'Unknown Account';
          break;
      }

      groups[key] = (groups[key] || 0) + val;
    });

    // Convert to array and sort by value desc
    const sortedData = Object.keys(groups)
      .map(key => ({
        name: key,
        value: groups[key],
        percent: (groups[key] / total) * 100
      }))
      .sort((a, b) => b.value - a.value);

    return { data: sortedData, totalValue: total };
  }, [filteredPositions, groupingMode]);

  return (
    <div className="space-y-6">
      
      {/* Header & Controls */}
      <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white">Portfolio Allocation</h2>
          <p className="text-sm text-slate-400">Analyze your exposure across different categories.</p>
        </div>

        {/* Tab Switcher */}
        <div className="flex overflow-x-auto rounded-lg bg-slate-900 p-1 border border-slate-800">
          {[
            { id: 'ASSET_CLASS', label: 'Asset Class', icon: PieIcon },
            { id: 'SECTOR', label: 'Sector', icon: Briefcase },
            { id: 'CURRENCY', label: 'Currency', icon: Globe },
            { id: 'ACCOUNT', label: 'Account', icon: Layers },
          ].map((mode) => {
            const Icon = mode.icon;
            const isActive = groupingMode === mode.id;
            return (
              <button
                key={mode.id}
                onClick={() => setGroupingMode(mode.id as GroupingMode)}
                className={`flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-md transition-all whitespace-nowrap ${
                  isActive 
                    ? 'bg-indigo-600 text-white shadow-lg' 
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
                }`}
              >
                <Icon size={16} />
                {mode.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Chart Section */}
        <div className="lg:col-span-1 rounded-xl border border-slate-800 bg-slate-900/50 p-6 flex flex-col items-center justify-center min-h-[400px]">
           <div className="w-full h-[300px] relative">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={data}
                    cx="50%"
                    cy="50%"
                    innerRadius={80}
                    outerRadius={110}
                    paddingAngle={4}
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
                    formatter={(val: number) => [`$${val.toLocaleString(undefined, { maximumFractionDigits: 0 })}`, 'Value']}
                  />
                </PieChart>
              </ResponsiveContainer>
              {/* Center Text */}
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center pointer-events-none">
                 <p className="text-slate-400 text-xs uppercase tracking-wider">Total Value</p>
                 <p className="text-xl font-bold text-white">${(totalValue / 1000).toFixed(1)}k</p>
              </div>
           </div>
        </div>

        {/* Detailed List Section */}
        <div className="lg:col-span-2 rounded-xl border border-slate-800 bg-slate-900/50 p-6">
          <h3 className="text-lg font-bold text-white mb-6">Allocation Details</h3>
          <div className="space-y-4">
            {data.map((item, index) => (
              <div key={item.name} className="group">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <div 
                      className="w-3 h-3 rounded-full" 
                      style={{ backgroundColor: COLORS[index % COLORS.length] }} 
                    />
                    <span className="font-medium text-slate-200">{item.name}</span>
                  </div>
                  <div className="text-right">
                    <span className="font-bold text-white mr-3">${item.value.toLocaleString(undefined, { maximumFractionDigits: 0 })}</span>
                    <span className="text-sm text-slate-400 w-12 inline-block text-right">{item.percent.toFixed(1)}%</span>
                  </div>
                </div>
                {/* Progress Bar */}
                <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
                  <div 
                    className="h-full rounded-full transition-all duration-500 ease-out"
                    style={{ 
                      width: `${item.percent}%`,
                      backgroundColor: COLORS[index % COLORS.length]
                    }}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Empty State if no data */}
          {data.length === 0 && (
            <div className="text-center py-12 text-slate-500">
              No data available for the selected filters.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Allocation;

import React from 'react';
import { MOCK_POSITIONS, MOCK_HISTORY_DATA } from '../constants';
import { DashboardFilters, Position } from '../types';
import KPICard from './KPICard';
import PortfolioChart from './PortfolioChart';
import AllocationChart from './AllocationChart';
import PositionsTable from './PositionsTable';
import { DollarSign, TrendingUp, AlertTriangle, Activity } from 'lucide-react';

interface DashboardProps {
    filters: DashboardFilters;
}

const Dashboard: React.FC<DashboardProps> = ({ filters }) => {
    // Filter logic
    let filteredPositions = MOCK_POSITIONS;
    if (filters.selectedAccount !== 'ALL') {
        filteredPositions = MOCK_POSITIONS.filter(p => p.accountId === filters.selectedAccount);
    }

    // Calculate Summary Metrics (Simulated)
    // In a real app, this would come from a backend aggregator
    const totalValue = filteredPositions.reduce((sum, pos) => {
         // simplified currency conversion for display total
         const val = pos.currency === 'USD' ? (pos.currentPrice * pos.quantity) * 1.35 : (pos.currentPrice * pos.quantity);
         return sum + val;
    }, 0);

    const prevValue = filteredPositions.reduce((sum, pos) => {
        const prevPrice = pos.currentPrice / (1 + pos.dayChangePercent / 100);
        const val = pos.currency === 'USD' ? (prevPrice * pos.quantity) * 1.35 : (prevPrice * pos.quantity);
        return sum + val;
    }, 0);

    const dayChangeCAD = totalValue - prevValue;
    const dayChangePct = (dayChangeCAD / prevValue) * 100;

    return (
        <div className="space-y-6">
            {/* KPI Row */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <KPICard
                    title="Total Balance (CAD)"
                    value={totalValue.toLocaleString('en-CA', { style: 'currency', currency: 'CAD' })}
                    changeValue={`${dayChangeCAD >= 0 ? '+' : ''}${Math.abs(dayChangeCAD).toFixed(2)}`}
                    changePercent={Number(dayChangePct.toFixed(2))}
                    isPositive={dayChangeCAD >= 0}
                    icon={DollarSign}
                />
                <KPICard
                    title="YTD Return"
                    value="+12.4%"
                    changeValue="vs S&P500"
                    changePercent={2.1}
                    isPositive={true}
                    icon={TrendingUp}
                />
                 <KPICard
                    title="Annual Income (Est.)"
                    value="$4,250.00"
                    neutral
                    icon={Activity}
                />
                 <KPICard
                    title="Portfolio Risk (Beta)"
                    value="1.12"
                    neutral
                    icon={AlertTriangle}
                />
            </div>

            {/* Main Content Grid */}
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                {/* Main Chart */}
                <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-6 lg:col-span-2 shadow-sm">
                    <div className="mb-6 flex items-center justify-between">
                        <h3 className="text-lg font-bold text-white">Portfolio Performance</h3>
                        <div className="flex gap-2">
                             <div className="flex items-center gap-2">
                                <span className="h-3 w-3 rounded-full bg-indigo-500"></span>
                                <span className="text-xs text-slate-400">Portfolio</span>
                             </div>
                             <div className="flex items-center gap-2">
                                <span className="h-3 w-3 rounded-full bg-slate-400/50"></span>
                                <span className="text-xs text-slate-400">Benchmark</span>
                             </div>
                        </div>
                    </div>
                    <div className="h-[300px]">
                        <PortfolioChart data={MOCK_HISTORY_DATA} />
                    </div>
                </div>

                {/* Allocation Chart */}
                <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-6 shadow-sm">
                    <h3 className="mb-6 text-lg font-bold text-white">Asset Allocation</h3>
                    <div className="h-[300px]">
                        <AllocationChart positions={filteredPositions} />
                    </div>
                </div>
            </div>

            {/* Positions Table */}
            <div className="rounded-xl border border-slate-800 bg-slate-900/50 shadow-sm">
                 <div className="flex items-center justify-between border-b border-slate-800 px-6 py-4">
                    <h3 className="text-lg font-bold text-white">Active Positions</h3>
                    <button className="text-xs font-medium text-indigo-400 hover:text-indigo-300">View All</button>
                </div>
                <PositionsTable positions={filteredPositions} />
            </div>
        </div>
    );
};

export default Dashboard;

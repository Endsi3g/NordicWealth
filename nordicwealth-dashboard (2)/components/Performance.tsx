import React from 'react';
import { MOCK_HISTORY_DATA, MOCK_POSITIONS, MOCK_MONTHLY_RETURNS } from '../constants';
import { DashboardFilters } from '../types';
import KPICard from './KPICard';
import PortfolioChart from './PortfolioChart';
import MonthlyReturnsChart from './MonthlyReturnsChart';
import { TrendingUp, TrendingDown, Percent, CalendarCheck, Activity, Download } from 'lucide-react';

interface PerformanceProps {
  filters: DashboardFilters;
}

const Performance: React.FC<PerformanceProps> = ({ filters }) => {
  // Filter logic (Simplified for demo)
  let filteredPositions = MOCK_POSITIONS;
  if (filters.selectedAccount !== 'ALL') {
    filteredPositions = filteredPositions.filter(p => p.accountId === filters.selectedAccount);
  }

  // Calculate Real-time Stats from Positions
  const totalInvestment = filteredPositions.reduce((acc, pos) => {
    const cost = pos.avgBuyPrice * pos.quantity;
    return acc + (pos.currency === 'USD' ? cost * 1.35 : cost);
  }, 0);

  const currentValue = filteredPositions.reduce((acc, pos) => {
    const val = pos.currentPrice * pos.quantity;
    return acc + (pos.currency === 'USD' ? val * 1.35 : val);
  }, 0);

  const totalGainLoss = currentValue - totalInvestment;
  const totalGainLossPercent = totalInvestment > 0 ? (totalGainLoss / totalInvestment) * 100 : 0;

  // Calculate CAGR (Compound Annual Growth Rate)
  // Formula: (Ending Value / Beginning Value) ^ (1 / n) - 1
  // We assume a default duration because mock data doesn't have exact account open dates.
  const DEFAULT_DURATION_YEARS = 3;
  const cagr = totalInvestment > 0 ? (Math.pow(currentValue / totalInvestment, 1 / DEFAULT_DURATION_YEARS) - 1) * 100 : 0;

  // Derive Top Gainers/Losers based on Total Return %
  const sortedByReturn = [...filteredPositions].sort((a, b) => {
    const returnA = ((a.currentPrice - a.avgBuyPrice) / a.avgBuyPrice);
    const returnB = ((b.currentPrice - b.avgBuyPrice) / b.avgBuyPrice);
    return returnB - returnA;
  });

  const topGainers = sortedByReturn.slice(0, 3);
  const topLosers = sortedByReturn.slice(-3).reverse();

  // Find Best/Worst Month from Mock Data
  const sortedMonths = [...MOCK_MONTHLY_RETURNS].sort((a, b) => b.value - a.value);
  const bestMonth = sortedMonths[0];
  const worstMonth = sortedMonths[sortedMonths.length - 1];

  // Export to CSV Function
  const handleExportCSV = () => {
    let csvContent = "data:text/csv;charset=utf-8,";
    
    // Add Portfolio History Section
    csvContent += "--- PORTFOLIO GROWTH HISTORY ---\n";
    csvContent += "Date,Portfolio Value,Benchmark Value\n";
    MOCK_HISTORY_DATA.forEach(row => {
        csvContent += `${row.date},${row.value},${row.benchmark || 0}\n`;
    });

    // Add Monthly Returns Section
    csvContent += "\n--- MONTHLY RETURNS (2024) ---\n";
    csvContent += "Month,Return %\n";
    MOCK_MONTHLY_RETURNS.forEach(row => {
        csvContent += `${row.month},${row.value}%\n`;
    });

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "nordicwealth_performance.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
            <h2 className="text-2xl font-bold text-white">Performance Analysis</h2>
            <p className="text-sm text-slate-400">Track your portfolio returns compared to benchmarks.</p>
        </div>
        <button 
            onClick={handleExportCSV}
            className="flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg transition-colors text-sm font-medium shadow-lg shadow-indigo-900/20"
        >
            <Download size={16} />
            Export CSV
        </button>
      </div>

      {/* KPI Row */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        <KPICard
            title="CAGR"
            value={`${cagr.toFixed(2)}%`}
            changeValue={`${DEFAULT_DURATION_YEARS}yr Annualized`}
            isPositive={cagr >= 0}
            icon={Activity}
            neutral={false}
        />
        <KPICard
            title="Total Return"
            value={`${totalGainLossPercent >= 0 ? '+' : ''}${totalGainLossPercent.toFixed(2)}%`}
            changeValue="All Time"
            isPositive={totalGainLossPercent >= 0}
            icon={Percent}
            neutral={false}
        />
        <KPICard
            title="Net Profit / Loss"
            value={totalGainLoss.toLocaleString('en-CA', { style: 'currency', currency: 'CAD' })}
            isPositive={totalGainLoss >= 0}
            icon={TrendingUp}
            changePercent={undefined}
            changeValue={undefined}
            neutral={true}
        />
        <KPICard
            title="Best Month (2024)"
            value={`${bestMonth.value > 0 ? '+' : ''}${bestMonth.value}%`}
            changeValue={bestMonth.month}
            isPositive={true}
            icon={CalendarCheck}
        />
         <KPICard
            title="Worst Month (2024)"
            value={`${worstMonth.value > 0 ? '+' : ''}${worstMonth.value}%`}
            changeValue={worstMonth.month}
            isPositive={false}
            icon={CalendarCheck}
        />
      </div>

      {/* Main Chart Area */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Cumulative Growth */}
          <div className="lg:col-span-2 rounded-xl border border-slate-800 bg-slate-900/50 p-6 shadow-sm">
             <div className="mb-6 flex items-center justify-between">
                <h3 className="text-lg font-bold text-white">Cumulative Growth</h3>
                <div className="flex gap-2">
                    <span className="text-xs text-slate-400 bg-slate-800 px-2 py-1 rounded">YTD</span>
                </div>
            </div>
            <div className="h-[320px]">
                <PortfolioChart data={MOCK_HISTORY_DATA} />
            </div>
          </div>

          {/* Monthly Returns */}
          <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-6 shadow-sm">
            <h3 className="mb-6 text-lg font-bold text-white">Monthly Returns</h3>
            <div className="h-[320px]">
                <MonthlyReturnsChart data={MOCK_MONTHLY_RETURNS} />
            </div>
          </div>
      </div>

      {/* Attribution (Top Gainers/Losers) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* Top Gainers */}
          <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-6 shadow-sm">
             <div className="flex items-center gap-2 mb-4">
                 <div className="p-1.5 bg-emerald-500/10 rounded-lg">
                    <TrendingUp className="text-emerald-400" size={20} />
                 </div>
                 <h3 className="text-lg font-bold text-white">Top Gainers</h3>
             </div>
             <div className="space-y-3">
                 {topGainers.map(pos => {
                     const ret = ((pos.currentPrice - pos.avgBuyPrice) / pos.avgBuyPrice) * 100;
                     return (
                         <div key={pos.id} className="flex items-center justify-between p-3 bg-slate-800/40 rounded-lg border border-slate-800/50">
                             <div className="flex items-center gap-3">
                                 <div className="h-8 w-8 rounded bg-slate-700 flex items-center justify-center text-xs font-bold text-slate-300">
                                     {pos.symbol.substring(0,2)}
                                 </div>
                                 <div>
                                     <p className="text-sm font-bold text-slate-200">{pos.symbol}</p>
                                     <p className="text-xs text-slate-500">{pos.name}</p>
                                 </div>
                             </div>
                             <div className="text-right">
                                 <p className="text-sm font-bold text-emerald-400">+{ret.toFixed(2)}%</p>
                                 <p className="text-xs text-slate-500">{pos.currentPrice.toLocaleString(undefined, { style: 'currency', currency: pos.currency })}</p>
                             </div>
                         </div>
                     )
                 })}
                 {topGainers.length === 0 && <p className="text-slate-500 text-sm">No positions found.</p>}
             </div>
          </div>

          {/* Top Losers */}
          <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-6 shadow-sm">
             <div className="flex items-center gap-2 mb-4">
                 <div className="p-1.5 bg-rose-500/10 rounded-lg">
                    <TrendingDown className="text-rose-400" size={20} />
                 </div>
                 <h3 className="text-lg font-bold text-white">Top Losers</h3>
             </div>
             <div className="space-y-3">
                 {topLosers.map(pos => {
                     const ret = ((pos.currentPrice - pos.avgBuyPrice) / pos.avgBuyPrice) * 100;
                     return (
                         <div key={pos.id} className="flex items-center justify-between p-3 bg-slate-800/40 rounded-lg border border-slate-800/50">
                             <div className="flex items-center gap-3">
                                 <div className="h-8 w-8 rounded bg-slate-700 flex items-center justify-center text-xs font-bold text-slate-300">
                                     {pos.symbol.substring(0,2)}
                                 </div>
                                 <div>
                                     <p className="text-sm font-bold text-slate-200">{pos.symbol}</p>
                                     <p className="text-xs text-slate-500">{pos.name}</p>
                                 </div>
                             </div>
                             <div className="text-right">
                                 <p className={`text-sm font-bold ${ret >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                                     {ret > 0 ? '+' : ''}{ret.toFixed(2)}%
                                 </p>
                                 <p className="text-xs text-slate-500">{pos.currentPrice.toLocaleString(undefined, { style: 'currency', currency: pos.currency })}</p>
                             </div>
                         </div>
                     )
                 })}
                 {topLosers.length === 0 && <p className="text-slate-500 text-sm">No positions found.</p>}
             </div>
          </div>

      </div>
    </div>
  );
};

export default Performance;
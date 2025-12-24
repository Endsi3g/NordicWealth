import React, { useState } from 'react';
import { MOCK_POSITIONS } from '../constants';
import { AssetClass, DashboardFilters } from '../types';
import PositionsTable from './PositionsTable';
import { Search, Filter, ArrowUpRight, ArrowDownRight, Layers, DollarSign } from 'lucide-react';

interface HoldingsProps {
  filters: DashboardFilters;
}

const Holdings: React.FC<HoldingsProps> = ({ filters }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedAssetClass, setSelectedAssetClass] = useState<AssetClass | 'ALL'>('ALL');

  // 1. Filter by Global Filters (Account)
  let displayedPositions = MOCK_POSITIONS;
  if (filters.selectedAccount !== 'ALL') {
    displayedPositions = displayedPositions.filter(p => p.accountId === filters.selectedAccount);
  }

  // 2. Filter by Local Filters (Search & Asset Class)
  if (selectedAssetClass !== 'ALL') {
    displayedPositions = displayedPositions.filter(p => p.assetClass === selectedAssetClass);
  }

  if (searchQuery) {
    const q = searchQuery.toLowerCase();
    displayedPositions = displayedPositions.filter(
      p => p.symbol.toLowerCase().includes(q) || p.name.toLowerCase().includes(q) || p.sector?.toLowerCase().includes(q)
    );
  }

  // 3. Calculate Summary KPIs for the filtered view
  const totalHoldingsCount = displayedPositions.length;
  
  // Estimate total value in CAD for summary (Simplified conversion)
  const totalValueCAD = displayedPositions.reduce((acc, pos) => {
    const val = pos.currentPrice * pos.quantity;
    return acc + (pos.currency === 'USD' ? val * 1.35 : val);
  }, 0);

  const totalPL = displayedPositions.reduce((acc, pos) => {
      const pl = (pos.currentPrice - pos.avgBuyPrice) * pos.quantity;
      return acc + (pos.currency === 'USD' ? pl * 1.35 : pl);
  }, 0);

  // Find top mover
  const topMover = [...displayedPositions].sort((a, b) => b.dayChangePercent - a.dayChangePercent)[0];

  return (
    <div className="space-y-6">
      
      {/* Page Header & Key Metrics */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
         <div>
             <h2 className="text-2xl font-bold text-white">Holdings</h2>
             <p className="text-sm text-slate-400">Manage and track your detailed investment positions.</p>
         </div>
         
         <div className="flex gap-3">
             <div className="px-4 py-2 bg-slate-800/50 border border-slate-700 rounded-lg backdrop-blur flex flex-col items-end min-w-[120px]">
                 <span className="text-xs text-slate-400 flex items-center gap-1"><Layers size={12}/> Positions</span>
                 <span className="text-lg font-bold text-white">{totalHoldingsCount}</span>
             </div>
             <div className="px-4 py-2 bg-slate-800/50 border border-slate-700 rounded-lg backdrop-blur flex flex-col items-end min-w-[140px]">
                 <span className="text-xs text-slate-400 flex items-center gap-1"><DollarSign size={12}/> Net Value (Est.)</span>
                 <span className="text-lg font-bold text-white">${(totalValueCAD / 1000).toFixed(1)}k <span className="text-xs font-normal text-slate-500">CAD</span></span>
             </div>
             {topMover && (
                <div className="hidden lg:flex px-4 py-2 bg-slate-800/50 border border-slate-700 rounded-lg backdrop-blur flex-col items-end min-w-[140px]">
                    <span className="text-xs text-slate-400">Top Mover</span>
                    <div className="flex items-center gap-1">
                        <span className="text-sm font-bold text-white">{topMover.symbol}</span>
                        <span className={`text-sm font-medium ${topMover.dayChangePercent >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                            {topMover.dayChangePercent > 0 ? '+' : ''}{topMover.dayChangePercent.toFixed(1)}%
                        </span>
                    </div>
                </div>
             )}
         </div>
      </div>

      {/* Toolbar */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between bg-slate-900/50 p-4 rounded-xl border border-slate-800">
          
          {/* Asset Class Tabs */}
          <div className="flex flex-wrap gap-2">
              <button 
                onClick={() => setSelectedAssetClass('ALL')}
                className={`px-3 py-1.5 text-xs font-medium rounded-full transition-all ${selectedAssetClass === 'ALL' ? 'bg-indigo-600 text-white' : 'bg-slate-800 text-slate-400 hover:text-slate-200'}`}
              >
                  All Assets
              </button>
              {Object.values(AssetClass).map((ac) => (
                  <button
                    key={ac}
                    onClick={() => setSelectedAssetClass(ac)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-full transition-all ${selectedAssetClass === ac ? 'bg-indigo-600 text-white' : 'bg-slate-800 text-slate-400 hover:text-slate-200'}`}
                  >
                      {ac}
                  </button>
              ))}
          </div>

          {/* Search */}
          <div className="relative group">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-indigo-400 transition-colors" size={16} />
              <input 
                type="text" 
                placeholder="Filter symbol or sector..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9 pr-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-sm text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 w-full sm:w-64 transition-all"
              />
          </div>
      </div>

      {/* Main Table */}
      <div className="rounded-xl border border-slate-800 bg-slate-900/50 shadow-sm overflow-hidden">
        <PositionsTable positions={displayedPositions} detailed={true} />
      </div>
    </div>
  );
};

export default Holdings;

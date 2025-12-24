import React from 'react';
import { Bell, Menu, Search, Calendar } from 'lucide-react';
import { DashboardFilters, Account } from '../types';

interface HeaderProps {
  onMenuClick: () => void;
  filters: DashboardFilters;
  setFilters: React.Dispatch<React.SetStateAction<DashboardFilters>>;
  accounts: Account[];
}

const Header: React.FC<HeaderProps> = ({ onMenuClick, filters, setFilters, accounts }) => {
  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-slate-800 bg-slate-900/80 px-6 backdrop-blur">
      <div className="flex items-center gap-4">
        <button
          onClick={onMenuClick}
          className="mr-2 rounded p-1 text-slate-400 hover:bg-slate-800 lg:hidden"
        >
          <Menu size={24} />
        </button>
        <div className="hidden md:flex items-center gap-2 text-slate-400 bg-slate-800/50 rounded-lg px-3 py-1.5 border border-slate-700/50">
           <Search size={16} />
           <input type="text" placeholder="Search ticker..." className="bg-transparent border-none outline-none text-sm text-slate-200 w-48 placeholder-slate-500" />
        </div>
      </div>

      <div className="flex items-center gap-3 md:gap-6">
        {/* Global Filters */}
        <div className="hidden md:flex items-center gap-2">
            <select
                value={filters.selectedAccount}
                onChange={(e) => setFilters(prev => ({ ...prev, selectedAccount: e.target.value }))}
                className="bg-slate-800 border border-slate-700 text-slate-200 text-xs rounded-md px-2 py-1.5 outline-none focus:border-indigo-500"
            >
                <option value="ALL">All Accounts</option>
                {accounts.map(acc => (
                    <option key={acc.id} value={acc.id}>{acc.name} ({acc.type})</option>
                ))}
            </select>

            <div className="flex bg-slate-800 rounded-md p-1 border border-slate-700">
                {['1M', 'YTD', '1Y', 'ALL'].map((range) => (
                    <button
                        key={range}
                        onClick={() => setFilters(prev => ({ ...prev, timeRange: range as any }))}
                        className={`text-xs px-3 py-1 rounded transition-colors ${
                            filters.timeRange === range
                            ? 'bg-slate-600 text-white'
                            : 'text-slate-400 hover:text-slate-200'
                        }`}
                    >
                        {range}
                    </button>
                ))}
            </div>
        </div>

        <button className="relative text-slate-400 hover:text-slate-200">
          <Bell size={20} />
          <span className="absolute right-0 top-0 h-2 w-2 rounded-full bg-red-500 ring-2 ring-slate-900"></span>
        </button>

        <div className="flex items-center gap-3 border-l border-slate-800 pl-6">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-medium text-slate-200">Alex G.</p>
            <p className="text-xs text-slate-500">Premium Member</p>
          </div>
          <div className="h-9 w-9 overflow-hidden rounded-full bg-slate-700 border border-slate-600">
            <img src="https://picsum.photos/100/100" alt="Avatar" className="h-full w-full object-cover" />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;

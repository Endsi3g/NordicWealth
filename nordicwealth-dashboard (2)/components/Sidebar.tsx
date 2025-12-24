import React from 'react';
import { LayoutDashboard, PieChart, Activity, Wallet, Settings, LogOut, Newspaper } from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  isOpen: boolean;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab, isOpen }) => {
  const menuItems = [
    { id: 'dashboard', icon: LayoutDashboard, label: 'Overview' },
    { id: 'holdings', icon: Wallet, label: 'Holdings / Positions' },
    { id: 'performance', icon: Activity, label: 'Performance' },
    { id: 'allocation', icon: PieChart, label: 'Allocation' },
    { id: 'news', icon: Newspaper, label: 'News & Insights' },
    { id: 'settings', icon: Settings, label: 'Settings' },
  ];

  return (
    <aside
      className={`fixed left-0 top-0 z-40 h-screen w-64 transform bg-slate-900 border-r border-slate-800 transition-transform duration-300 ease-in-out ${
        isOpen ? 'translate-x-0' : '-translate-x-full'
      } lg:static lg:translate-x-0`}
    >
      <div className="flex h-16 items-center justify-center border-b border-slate-800 px-6">
        <div className="flex items-center gap-2 font-bold text-white text-xl">
          <div className="h-8 w-8 rounded-lg bg-indigo-500 flex items-center justify-center">
            <span className="text-white">N</span>
          </div>
          NordicWealth
        </div>
      </div>

      <div className="p-4 space-y-1">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex w-full items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition-colors ${
                isActive
                  ? 'bg-indigo-600/10 text-indigo-400'
                  : 'text-slate-400 hover:bg-slate-800 hover:text-slate-100'
              }`}
            >
              <Icon size={20} />
              {item.label}
            </button>
          );
        })}
      </div>

      <div className="absolute bottom-4 w-full px-4">
        <button className="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium text-slate-400 hover:bg-slate-800 hover:text-red-400 transition-colors">
          <LogOut size={20} />
          Sign Out
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
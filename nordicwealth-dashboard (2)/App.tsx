import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import Holdings from './components/Holdings';
import Performance from './components/Performance';
import Allocation from './components/Allocation';
import Settings from './components/Settings';
import News from './components/News'; // Import News
import { DashboardFilters } from './types';
import { MOCK_ACCOUNTS } from './constants';

const App: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [filters, setFilters] = useState<DashboardFilters>({
      timeRange: 'YTD',
      selectedAccount: 'ALL'
  });

  return (
    <div className="flex h-screen overflow-hidden bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-sans transition-colors duration-300">
      {/* Sidebar */}
      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        isOpen={sidebarOpen}
      />

      {/* Overlay for mobile sidebar */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/50 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main Layout */}
      <div className="flex flex-1 flex-col overflow-hidden">
        <Header
            onMenuClick={() => setSidebarOpen(true)}
            filters={filters}
            setFilters={setFilters}
            accounts={MOCK_ACCOUNTS}
        />

        {/* Content Area */}
        <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8 scrollbar-thin scrollbar-track-slate-200 dark:scrollbar-track-slate-900 scrollbar-thumb-slate-400 dark:scrollbar-thumb-slate-700">
           <div className="mx-auto max-w-7xl">
              {activeTab === 'dashboard' && <Dashboard filters={filters} />}
              {activeTab === 'holdings' && <Holdings filters={filters} />}
              {activeTab === 'performance' && <Performance filters={filters} />}
              {activeTab === 'allocation' && <Allocation filters={filters} />}
              {activeTab === 'news' && <News />}
              {activeTab === 'settings' && <Settings />}
              
              {activeTab !== 'dashboard' && activeTab !== 'holdings' && activeTab !== 'performance' && activeTab !== 'allocation' && activeTab !== 'settings' && activeTab !== 'news' && (
                  <div className="flex h-96 flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 dark:border-slate-800 bg-slate-100/50 dark:bg-slate-900/30">
                      <h2 className="text-xl font-semibold text-slate-500 dark:text-slate-400">Section Under Construction</h2>
                      <p className="mt-2 text-slate-500">The "{activeTab}" module is currently being built.</p>
                  </div>
              )}
           </div>
        </main>
      </div>
    </div>
  );
};

export default App;
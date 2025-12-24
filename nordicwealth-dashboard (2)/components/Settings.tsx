import React, { useState, useEffect } from 'react';
import { User, Bell, Moon, Sun, Globe, Shield, Download, Trash2, LogOut, CreditCard } from 'lucide-react';

const Settings: React.FC = () => {
  // Theme State
  const [isDark, setIsDark] = useState(true);

  // Notification States
  const [notifications, setNotifications] = useState({
    market: true,
    portfolio: true,
    news: false,
  });

  // Check initial theme on mount
  useEffect(() => {
    if (document.documentElement.classList.contains('dark')) {
      setIsDark(true);
    } else {
      setIsDark(false);
    }
  }, []);

  const toggleTheme = () => {
    if (isDark) {
      document.documentElement.classList.remove('dark');
      setIsDark(false);
    } else {
      document.documentElement.classList.add('dark');
      setIsDark(true);
    }
  };

  const Toggle = ({ enabled, onChange }: { enabled: boolean; onChange: () => void }) => (
    <button
      onClick={onChange}
      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:ring-offset-slate-900 ${
        enabled ? 'bg-indigo-600' : 'bg-slate-700'
      }`}
    >
      <span
        className={`${
          enabled ? 'translate-x-6' : 'translate-x-1'
        } inline-block h-4 w-4 transform rounded-full bg-white transition-transform`}
      />
    </button>
  );

  return (
    <div className="mx-auto max-w-4xl space-y-8 pb-12">
      <div>
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Settings</h2>
        <p className="text-sm text-slate-500 dark:text-slate-400">Manage your account preferences and application settings.</p>
      </div>

      {/* Profile Section */}
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 p-6 shadow-sm">
        <h3 className="mb-4 text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <User size={20} className="text-indigo-500 dark:text-indigo-400" /> Profile
        </h3>
        <div className="flex flex-col md:flex-row items-center gap-6">
            <div className="relative">
                <div className="h-24 w-24 overflow-hidden rounded-full border-4 border-slate-100 dark:border-slate-800 bg-slate-200 dark:bg-slate-700">
                    <img src="https://picsum.photos/200/200" alt="Avatar" className="h-full w-full object-cover" />
                </div>
                <button className="absolute bottom-0 right-0 rounded-full bg-indigo-600 p-2 text-white hover:bg-indigo-500 shadow-lg">
                    <User size={14} />
                </button>
            </div>
            <div className="flex-1 space-y-4 w-full">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">Full Name</label>
                        <input type="text" value="Alex G." readOnly className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-4 py-2 text-sm text-slate-900 dark:text-white focus:border-indigo-500 focus:outline-none" />
                    </div>
                    <div>
                         <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">Email Address</label>
                        <input type="email" value="alex.g@nordicwealth.ca" readOnly className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-4 py-2 text-sm text-slate-900 dark:text-white focus:border-indigo-500 focus:outline-none" />
                    </div>
                </div>
                <div>
                     <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">Subscription Tier</label>
                     <div className="flex items-center justify-between rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-4 py-2">
                         <span className="text-sm text-slate-900 dark:text-white font-medium flex items-center gap-2">
                             <CreditCard size={16} className="text-emerald-500 dark:text-emerald-400"/> Premium Plan
                         </span>
                         <span className="text-xs text-indigo-500 dark:text-indigo-400 cursor-pointer hover:text-indigo-600 dark:hover:text-indigo-300">Manage Subscription</span>
                     </div>
                </div>
            </div>
        </div>
      </div>

      {/* App Preferences */}
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 p-6 shadow-sm">
         <h3 className="mb-4 text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Shield size={20} className="text-indigo-500 dark:text-indigo-400" /> Preferences
        </h3>
        <div className="space-y-6 divide-y divide-slate-100 dark:divide-slate-800">
            
            {/* Appearance */}
            <div className="flex items-center justify-between py-2">
                <div className="flex items-center gap-3">
                    <div className="rounded-lg bg-slate-100 dark:bg-slate-800 p-2 text-slate-500 dark:text-slate-400">
                        {isDark ? <Moon size={20} /> : <Sun size={20} />}
                    </div>
                    <div>
                        <p className="font-medium text-slate-900 dark:text-white">Appearance</p>
                        <p className="text-xs text-slate-500 dark:text-slate-400">{isDark ? 'Dark Mode' : 'Light Mode'}</p>
                    </div>
                </div>
                <Toggle enabled={isDark} onChange={toggleTheme} />
            </div>

            {/* Currency */}
            <div className="flex items-center justify-between pt-6 py-2">
                <div className="flex items-center gap-3">
                     <div className="rounded-lg bg-slate-100 dark:bg-slate-800 p-2 text-slate-500 dark:text-slate-400">
                        <Globe size={20} />
                    </div>
                    <div>
                        <p className="font-medium text-slate-900 dark:text-white">Base Currency</p>
                        <p className="text-xs text-slate-500 dark:text-slate-400">Display all values in CAD</p>
                    </div>
                </div>
                <div className="flex bg-slate-100 dark:bg-slate-800 rounded-lg p-1 border border-slate-200 dark:border-slate-700">
                     <button className="px-3 py-1 text-xs font-medium bg-indigo-600 text-white rounded">CAD</button>
                     <button className="px-3 py-1 text-xs font-medium text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white">USD</button>
                </div>
            </div>

             {/* Notifications */}
             <div className="pt-6">
                 <div className="mb-4 flex items-center gap-3">
                    <div className="rounded-lg bg-slate-100 dark:bg-slate-800 p-2 text-slate-500 dark:text-slate-400">
                        <Bell size={20} />
                    </div>
                     <p className="font-medium text-slate-900 dark:text-white">Notifications</p>
                 </div>
                 
                 <div className="space-y-4 pl-12">
                     <div className="flex items-center justify-between">
                         <span className="text-sm text-slate-600 dark:text-slate-300">Market Alerts</span>
                         <Toggle enabled={notifications.market} onChange={() => setNotifications(prev => ({...prev, market: !prev.market}))} />
                     </div>
                      <div className="flex items-center justify-between">
                         <span className="text-sm text-slate-600 dark:text-slate-300">Portfolio Summaries</span>
                         <Toggle enabled={notifications.portfolio} onChange={() => setNotifications(prev => ({...prev, portfolio: !prev.portfolio}))} />
                     </div>
                      <div className="flex items-center justify-between">
                         <span className="text-sm text-slate-600 dark:text-slate-300">News & Updates</span>
                         <Toggle enabled={notifications.news} onChange={() => setNotifications(prev => ({...prev, news: !prev.news}))} />
                     </div>
                 </div>
             </div>
        </div>
      </div>

      {/* Data & Privacy */}
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 p-6 shadow-sm">
        <h3 className="mb-4 text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Download size={20} className="text-indigo-500 dark:text-indigo-400" /> Data & Privacy
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <button className="flex items-center justify-center gap-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 p-3 text-sm font-medium text-slate-700 dark:text-slate-200 transition-colors hover:bg-slate-100 dark:hover:bg-slate-700 dark:hover:text-white">
                <Download size={16} /> Export Transaction History (CSV)
            </button>
             <button className="flex items-center justify-center gap-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 p-3 text-sm font-medium text-slate-700 dark:text-slate-200 transition-colors hover:bg-slate-100 dark:hover:bg-slate-700 dark:hover:text-white">
                <Download size={16} /> Download Tax Documents (PDF)
            </button>
            <button className="flex items-center justify-center gap-2 rounded-lg border border-red-200 dark:border-red-900/30 bg-red-50 dark:bg-red-900/10 p-3 text-sm font-medium text-red-600 dark:text-red-400 transition-colors hover:bg-red-100 dark:hover:bg-red-900/20">
                <Trash2 size={16} /> Clear Local Cache
            </button>
        </div>
      </div>
      
      <div className="flex justify-end pt-4">
           <button className="flex items-center gap-2 rounded-lg bg-red-600 px-6 py-2.5 text-sm font-bold text-white transition-all hover:bg-red-700 shadow-lg shadow-red-900/20">
              <LogOut size={18} /> Sign Out
          </button>
      </div>
    </div>
  );
};

export default Settings;

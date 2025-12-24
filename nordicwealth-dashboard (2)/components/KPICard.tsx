import React from 'react';
import { ArrowUpRight, ArrowDownRight, Info } from 'lucide-react';

interface KPICardProps {
  title: string;
  value: string;
  changeValue?: string;
  changePercent?: number;
  isPositive?: boolean;
  neutral?: boolean;
  icon?: React.ElementType;
}

const KPICard: React.FC<KPICardProps> = ({ title, value, changeValue, changePercent, isPositive, neutral, icon: Icon }) => {
  return (
    <div className="group relative overflow-hidden rounded-xl border border-slate-800 bg-slate-800/40 p-5 transition-all hover:border-slate-700 hover:bg-slate-800/60">
      <div className="flex items-start justify-between">
        <p className="text-sm font-medium text-slate-400">{title}</p>
        {Icon && <Icon className="text-indigo-500 opacity-50" size={18} />}
      </div>

      <div className="mt-4 flex items-baseline gap-2">
        <h3 className="text-2xl font-bold text-white tracking-tight">{value}</h3>
      </div>

      {!neutral && changePercent !== undefined && (
        <div className="mt-2 flex items-center gap-2">
            <span
                className={`flex items-center gap-0.5 text-xs font-medium px-1.5 py-0.5 rounded ${
                isPositive
                    ? 'text-emerald-400 bg-emerald-400/10'
                    : 'text-rose-400 bg-rose-400/10'
                }`}
            >
                {isPositive ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                {Math.abs(changePercent)}%
            </span>
            <span className="text-xs text-slate-500">{changeValue} (Today)</span>
        </div>
      )}
    </div>
  );
};

export default KPICard;

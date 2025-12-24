import React, { useState, useMemo } from 'react';
import { Position } from '../types';
import { MOCK_ACCOUNTS } from '../constants';
import { ArrowUpDown, ChevronDown, ChevronUp } from 'lucide-react';

interface PositionsTableProps {
  positions: Position[];
  detailed?: boolean; // If true, show more columns like Asset Class, Account, Sector
}

type SortField = 'symbol' | 'price' | 'quantity' | 'marketValue' | 'dayChange' | 'totalReturn';
type SortDirection = 'asc' | 'desc';

const PositionsTable: React.FC<PositionsTableProps> = ({ positions, detailed = false }) => {
  const [sortField, setSortField] = useState<SortField>('marketValue');
  const [sortDirection, setSortDirection] = useState<SortDirection>('desc');

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('desc');
    }
  };

  const sortedPositions = useMemo(() => {
    return [...positions].sort((a, b) => {
      let aValue: number | string = 0;
      let bValue: number | string = 0;

      switch (sortField) {
        case 'symbol':
          aValue = a.symbol;
          bValue = b.symbol;
          break;
        case 'price':
          aValue = a.currentPrice;
          bValue = b.currentPrice;
          break;
        case 'quantity':
          aValue = a.quantity;
          bValue = b.quantity;
          break;
        case 'marketValue':
          aValue = a.quantity * a.currentPrice * (a.currency === 'USD' ? 1.35 : 1); // Normalize for sort
          bValue = b.quantity * b.currentPrice * (b.currency === 'USD' ? 1.35 : 1);
          break;
        case 'dayChange':
          aValue = a.dayChangePercent;
          bValue = b.dayChangePercent;
          break;
        case 'totalReturn':
          aValue = (a.currentPrice - a.avgBuyPrice) * a.quantity * (a.currency === 'USD' ? 1.35 : 1);
          bValue = (b.currentPrice - b.avgBuyPrice) * b.quantity * (b.currency === 'USD' ? 1.35 : 1);
          break;
      }

      if (aValue < bValue) return sortDirection === 'asc' ? -1 : 1;
      if (aValue > bValue) return sortDirection === 'asc' ? 1 : -1;
      return 0;
    });
  }, [positions, sortField, sortDirection]);

  const SortIcon = ({ field }: { field: SortField }) => {
    if (sortField !== field) return <ArrowUpDown size={14} className="ml-1 opacity-40" />;
    return sortDirection === 'asc' ? <ChevronUp size={14} className="ml-1 text-indigo-400" /> : <ChevronDown size={14} className="ml-1 text-indigo-400" />;
  };

  const HeaderCell = ({ field, label, align = 'left' }: { field: SortField; label: string; align?: string }) => (
    <th 
      className={`px-6 py-4 font-medium cursor-pointer hover:text-slate-200 transition-colors select-none ${align === 'right' ? 'text-right' : 'text-left'}`}
      onClick={() => handleSort(field)}
    >
      <div className={`flex items-center ${align === 'right' ? 'justify-end' : 'justify-start'}`}>
        {label}
        <SortIcon field={field} />
      </div>
    </th>
  );

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-sm">
        <thead className="bg-slate-800/50 text-xs uppercase text-slate-400">
          <tr>
            <HeaderCell field="symbol" label="Symbol / Name" />
            {detailed && <th className="px-6 py-4 font-medium hidden lg:table-cell">Account</th>}
            {detailed && <th className="px-6 py-4 font-medium hidden md:table-cell">Sector</th>}
            <HeaderCell field="price" label="Price" align="right" />
            <HeaderCell field="quantity" label="Qty" align="right" />
            <HeaderCell field="marketValue" label="Mkt Value" align="right" />
            <HeaderCell field="dayChange" label="Day Change" align="right" />
            <HeaderCell field="totalReturn" label="Total Return" align="right" />
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-800 border-t border-slate-800">
          {sortedPositions.map((pos) => {
            const marketValue = pos.quantity * pos.currentPrice;
            const totalReturn = (pos.currentPrice - pos.avgBuyPrice) * pos.quantity;
            const totalReturnPercent = ((pos.currentPrice - pos.avgBuyPrice) / pos.avgBuyPrice) * 100;
            
            // Just for display, we don't do complex ID lookup from MOCK_ACCOUNTS here for simplicity,
            // but in a real app we'd map accountId to account Name.
            // Assuming MOCK_ACCOUNTS is available or we just use ID for now if simple.
            // Let's rely on accountId being descriptive enough or format it.
            const accountDisplay = pos.accountId.replace('acc_', 'Account ');

            return (
              <tr key={pos.id} className="group hover:bg-slate-800/30 transition-colors">
                <td className="px-6 py-4">
                  <div className="flex flex-col">
                    <span className="font-bold text-slate-200">{pos.symbol}</span>
                    <span className="text-xs text-slate-500">{pos.name}</span>
                    {detailed && <span className="text-[10px] text-indigo-400/80 mt-1 lg:hidden">{pos.assetClass}</span>}
                  </div>
                </td>
                
                {detailed && (
                    <td className="px-6 py-4 text-slate-400 hidden lg:table-cell">
                         <span className="bg-slate-800 border border-slate-700 rounded px-2 py-1 text-xs">
                             {accountDisplay}
                         </span>
                    </td>
                )}
                
                {detailed && (
                    <td className="px-6 py-4 text-slate-400 hidden md:table-cell">
                        {pos.sector || '-'}
                    </td>
                )}

                <td className="px-6 py-4 text-right text-slate-300">
                   <div className="flex flex-col items-end">
                       <span>{pos.currentPrice.toLocaleString(undefined, { style: 'currency', currency: pos.currency })}</span>
                       {detailed && <span className="text-xs text-slate-500">Avg: {pos.avgBuyPrice.toFixed(2)}</span>}
                   </div>
                </td>
                
                <td className="px-6 py-4 text-right text-slate-300">{pos.quantity.toLocaleString()}</td>
                
                <td className="px-6 py-4 text-right font-medium text-slate-200">
                    {marketValue.toLocaleString(undefined, { style: 'currency', currency: pos.currency })}
                </td>
                
                <td className={`px-6 py-4 text-right font-medium ${pos.dayChangePercent >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                  {pos.dayChangePercent >= 0 ? '+' : ''}{pos.dayChangePercent.toFixed(2)}%
                </td>
                
                <td className="px-6 py-4 text-right">
                    <div className="flex flex-col items-end">
                        <span className={`font-medium ${totalReturn >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                            {totalReturn.toLocaleString(undefined, { style: 'currency', currency: pos.currency })}
                        </span>
                        <span className="text-xs text-slate-500">
                            {totalReturnPercent >= 0 ? '+' : ''}{totalReturnPercent.toFixed(2)}%
                        </span>
                    </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
      
      {positions.length === 0 && (
          <div className="p-8 text-center text-slate-500">
              No positions found matching your criteria.
          </div>
      )}
    </div>
  );
};

export default PositionsTable;
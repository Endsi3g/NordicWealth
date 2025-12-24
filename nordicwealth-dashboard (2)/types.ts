// Data Models matching the architectural specs

export enum Currency {
  CAD = 'CAD',
  USD = 'USD',
  BTC = 'BTC'
}

export enum AccountType {
  TFSA = 'TFSA / CELI',
  RRSP = 'RRSP / REER',
  NON_REG = 'Non-Registered',
  CRYPTO = 'Crypto Wallet'
}

export enum AssetClass {
  EQUITY = 'Equity',
  ETF = 'ETF',
  CASH = 'Cash',
  CRYPTO = 'Crypto',
  FIXED_INCOME = 'Fixed Income'
}

export interface Position {
  id: string;
  symbol: string;
  name: string;
  quantity: number;
  avgBuyPrice: number; // Cost basis
  currentPrice: number;
  currency: Currency;
  assetClass: AssetClass;
  sector?: string;
  dayChangePercent: number;
  accountId: string;
}

export interface Account {
  id: string;
  name: string;
  type: AccountType;
  currency: Currency;
  cashBalance: number;
}

export interface PortfolioSummary {
  totalValueCAD: number;
  totalDayChangeCAD: number;
  totalDayChangePercent: number;
  totalGainLossCAD: number; // All time
  totalGainLossPercent: number;
  ytdReturnPercent: number;
  cagr: number;
}

export interface ChartDataPoint {
  date: string;
  value: number;
  benchmark?: number; // e.g., TSX or S&P500
}

// Filter State Interface
export interface DashboardFilters {
  timeRange: '1D' | '1W' | '1M' | 'YTD' | '1Y' | 'ALL';
  selectedAccount: string | 'ALL';
}

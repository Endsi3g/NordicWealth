import { Account, AccountType, AssetClass, ChartDataPoint, Currency, Position } from './types';

// Mock Accounts
export const MOCK_ACCOUNTS: Account[] = [
  { id: 'acc_1', name: 'Questrade TFSA', type: AccountType.TFSA, currency: Currency.CAD, cashBalance: 1250.00 },
  { id: 'acc_2', name: 'Wealthsimple RRSP', type: AccountType.RRSP, currency: Currency.CAD, cashBalance: 500.00 },
  { id: 'acc_3', name: 'Cold Storage', type: AccountType.CRYPTO, currency: Currency.USD, cashBalance: 0 },
  { id: 'acc_4', name: 'IBKR Margin', type: AccountType.NON_REG, currency: Currency.CAD, cashBalance: 4200.50 },
];

// Mock Positions (Canadian & US Context)
export const MOCK_POSITIONS: Position[] = [
  {
    id: 'pos_1',
    symbol: 'SHOP.TO',
    name: 'Shopify Inc.',
    quantity: 150,
    avgBuyPrice: 85.00,
    currentPrice: 102.50,
    currency: Currency.CAD,
    assetClass: AssetClass.EQUITY,
    sector: 'Technology',
    dayChangePercent: 2.4,
    accountId: 'acc_1'
  },
  {
    id: 'pos_2',
    symbol: 'RY.TO',
    name: 'Royal Bank of Canada',
    quantity: 200,
    avgBuyPrice: 110.00,
    currentPrice: 135.20,
    currency: Currency.CAD,
    assetClass: AssetClass.EQUITY,
    sector: 'Financials',
    dayChangePercent: -0.5,
    accountId: 'acc_1'
  },
  {
    id: 'pos_3',
    symbol: 'VFV.TO',
    name: 'Vanguard S&P 500 ETF',
    quantity: 300,
    avgBuyPrice: 98.00,
    currentPrice: 128.40,
    currency: Currency.CAD,
    assetClass: AssetClass.ETF,
    sector: 'Broad Market',
    dayChangePercent: 0.8,
    accountId: 'acc_2'
  },
  {
    id: 'pos_4',
    symbol: 'BTC',
    name: 'Bitcoin',
    quantity: 0.45,
    avgBuyPrice: 45000,
    currentPrice: 62000,
    currency: Currency.USD,
    assetClass: AssetClass.CRYPTO,
    sector: 'Crypto',
    dayChangePercent: 4.2,
    accountId: 'acc_3'
  },
  {
    id: 'pos_5',
    symbol: 'BAM.TO',
    name: 'Brookfield Asset Mgmt',
    quantity: 400,
    avgBuyPrice: 40.00,
    currentPrice: 52.10,
    currency: Currency.CAD,
    assetClass: AssetClass.EQUITY,
    sector: 'Financials',
    dayChangePercent: 1.1,
    accountId: 'acc_1'
  },
  {
    id: 'pos_6',
    symbol: 'ETH',
    name: 'Ethereum',
    quantity: 4.5,
    avgBuyPrice: 2800,
    currentPrice: 3100,
    currency: Currency.USD,
    assetClass: AssetClass.CRYPTO,
    sector: 'Crypto',
    dayChangePercent: 1.5,
    accountId: 'acc_3'
  },
  {
    id: 'pos_7',
    symbol: 'CNR.TO',
    name: 'Canadian National Railway',
    quantity: 120,
    avgBuyPrice: 145.00,
    currentPrice: 168.20,
    currency: Currency.CAD,
    assetClass: AssetClass.EQUITY,
    sector: 'Industrial',
    dayChangePercent: -0.2,
    accountId: 'acc_2'
  },
  {
    id: 'pos_8',
    symbol: 'CASH.TO',
    name: 'Horizons High Interest Savings',
    quantity: 500,
    avgBuyPrice: 50.00,
    currentPrice: 50.15,
    currency: Currency.CAD,
    assetClass: AssetClass.CASH,
    sector: 'Cash',
    dayChangePercent: 0.01,
    accountId: 'acc_4'
  },
  {
    id: 'pos_9',
    symbol: 'NVDA',
    name: 'NVIDIA Corp',
    quantity: 15,
    avgBuyPrice: 450.00,
    currentPrice: 850.00,
    currency: Currency.USD,
    assetClass: AssetClass.EQUITY,
    sector: 'Technology',
    dayChangePercent: 3.5,
    accountId: 'acc_4'
  }
];

// Mock History for Charts (YTD)
export const MOCK_HISTORY_DATA: ChartDataPoint[] = [
  { date: 'Jan', value: 145000, benchmark: 145000 },
  { date: 'Feb', value: 148000, benchmark: 146500 },
  { date: 'Mar', value: 152000, benchmark: 149000 },
  { date: 'Apr', value: 149000, benchmark: 148500 },
  { date: 'May', value: 155000, benchmark: 151000 },
  { date: 'Jun', value: 158000, benchmark: 153000 },
  { date: 'Jul', value: 162000, benchmark: 156000 },
  { date: 'Aug', value: 160000, benchmark: 158000 },
  { date: 'Sep', value: 165000, benchmark: 160000 },
  { date: 'Oct', value: 172000, benchmark: 162000 },
];

export const MOCK_MONTHLY_RETURNS = [
    { month: 'Jan', value: 2.5 },
    { month: 'Feb', value: -1.2 },
    { month: 'Mar', value: 3.4 },
    { month: 'Apr', value: -0.8 },
    { month: 'May', value: 1.5 },
    { month: 'Jun', value: 4.1 },
    { month: 'Jul', value: 2.2 },
    { month: 'Aug', value: -0.5 },
    { month: 'Sep', value: -2.1 },
    { month: 'Oct', value: 3.8 },
];

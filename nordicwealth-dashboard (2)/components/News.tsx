import React, { useState } from 'react';
import { Clock, ExternalLink, TrendingUp, TrendingDown, Minus, Tag, Search, Filter, ArrowLeft, Share2, Bookmark } from 'lucide-react';

// Interfaces for News
interface NewsArticle {
  id: string;
  title: string;
  summary: string;
  source: string;
  time: string;
  category: 'Markets' | 'Tech' | 'Crypto' | 'Macro' | 'Economy';
  sentiment: 'Bullish' | 'Bearish' | 'Neutral';
  imageUrl: string;
  url: string;
  content: string; // HTML string for article content
}

// Mock Data
const MOCK_NEWS: NewsArticle[] = [
  {
    id: '1',
    title: "Bank of Canada Holds Rates Steady as Inflation Cools",
    summary: "The central bank maintains its key interest rate at 5.0%, signaling that quantitative tightening is continuing as planned despite softer GDP numbers.",
    source: "Financial Post",
    time: "2h ago",
    category: "Macro",
    sentiment: "Neutral",
    imageUrl: "https://picsum.photos/seed/bank/800/400",
    url: "#",
    content: `
      <p class="mb-4">OTTAWA — The Bank of Canada held its key interest rate steady at 5.0 per cent today, keeping borrowing costs high as it waits for more evidence that inflation is sustainably heading back to its two per cent target.</p>
      <p class="mb-4">Governor Tiff Macklem acknowledged that inflation has cooled significantly in recent months but stressed that the job is not yet done. "We are seeing what we need to see, but we need to see it for longer to be confident that progress toward price stability will be sustained," Macklem said in a press conference.</p>
      <h4 class="text-xl font-bold text-white mb-2 mt-6">Underlying Pressures Persist</h4>
      <p class="mb-4">The central bank noted that while economic growth stalled in the second half of last year, underlying inflationary pressures persist. Shelter costs remain the biggest contributor to above-target inflation, driven by mortgage interest costs and high rent.</p>
      <p class="mb-4">Markets had widely expected the hold, with most economists predicting the first rate cut could come as early as June if data continues to soften. However, the Bank gave no explicit timeline for cuts, maintaining a data-dependent stance.</p>
    `
  },
  {
    id: '2',
    title: "Shopify Earnings Beat Expectations, Stock Soars 12%",
    summary: "The e-commerce giant reported strong GMV growth and improved free cash flow margins, sending shares rallying in pre-market trading.",
    source: "Bloomberg",
    time: "4h ago",
    category: "Tech",
    sentiment: "Bullish",
    imageUrl: "https://picsum.photos/seed/shop/800/400",
    url: "#",
    content: `
      <p class="mb-4">Shopify Inc. shares surged more than 12% after the Canadian e-commerce company reported fourth-quarter revenue and profit that beat analysts' estimates, driven by resilient consumer spending and successful price hikes.</p>
      <p class="mb-4">Revenue rose 24% to $2.14 billion, topping the average analyst estimate of $2.08 billion. Gross Merchandise Volume (GMV) — the total value of goods sold on its platform — increased 23% to $75.1 billion, marking the highest quarterly GMV in the company's history.</p>
      <h4 class="text-xl font-bold text-white mb-2 mt-6">Enterprise Growth Strategy</h4>
      <p class="mb-4">"2024 is set to be another strong year of revenue growth and profitability," said CFO Jeff Hoffmeister. The company's focus on enterprise clients and its point-of-sale hardware is paying off, helping it diversify beyond small online merchants.</p>
      <p class="mb-4">Analysts praised the company's discipline in controlling costs after selling its logistics arm last year, a move that has significantly improved free cash flow margins.</p>
    `
  },
  {
    id: '3',
    title: "Bitcoin Tests $65k Resistance Level Ahead of Halving",
    summary: "Crypto markets are seeing increased volatility as institutional inflows into spot ETFs continue to break records.",
    source: "CoinDesk",
    time: "5h ago",
    category: "Crypto",
    sentiment: "Bullish",
    imageUrl: "https://picsum.photos/seed/btc/800/400",
    url: "#",
    content: `
        <p class="mb-4">Bitcoin (BTC) is trading just shy of the $65,000 mark as momentum from spot ETF inflows continues to drive the market. The world's largest cryptocurrency is up 15% this week alone.</p>
        <p class="mb-4">Data from Farside Investors shows that the new US spot Bitcoin ETFs saw a net inflow of over $500 million yesterday, absorbing more than 10 times the daily supply of new Bitcoin mined.</p>
        <h4 class="text-xl font-bold text-white mb-2 mt-6">Halving Supply Shock</h4>
        <p class="mb-4">With the Bitcoin Halving event estimated to occur in April 2024, which will cut the issuance of new coins in half, analysts are pointing to a potential supply shock. "The demand dynamics have completely shifted with the ETFs," noted one crypto strategist.</p>
    `
  },
  {
    id: '4',
    title: "Oil Prices Dip on Concerns of Global Manufacturing Slowdown",
    summary: "WTI Crude futures fell below $78 per barrel as data from China and Europe suggests weaker industrial demand.",
    source: "Reuters",
    time: "6h ago",
    category: "Markets",
    sentiment: "Bearish",
    imageUrl: "https://picsum.photos/seed/oil/800/400",
    url: "#",
    content: `
        <p class="mb-4">Oil prices slipped on Tuesday as weak manufacturing data from major economies offset geopolitical concerns in the Middle East.</p>
        <p class="mb-4">West Texas Intermediate (WTI) crude futures dropped 1.2% to trade at $77.85 a barrel. Brent crude also fell below $82.</p>
        <p class="mb-4">China's factory activity contracted for the fifth straight month in February, raising concerns about demand from the world's largest oil importer. Similarly, manufacturing data from the Eurozone remains in contraction territory.</p>
    `
  },
  {
    id: '5',
    title: "Royal Bank of Canada Announces New Dividend Hike",
    summary: "RBC declares a quarterly dividend increase of $0.04 per share, reinforcing its commitment to returning capital to shareholders.",
    source: "Globe and Mail",
    time: "8h ago",
    category: "Markets",
    sentiment: "Bullish",
    imageUrl: "https://picsum.photos/seed/rbc/800/400",
    url: "#",
    content: `
        <p class="mb-4">Royal Bank of Canada (RY) announced today it is raising its quarterly dividend by 3 cents to $1.38 per share, payable on and after May 24, 2024, to common shareholders of record at the close of business on April 25, 2024.</p>
        <p class="mb-4">The hike comes as the bank reported a profit of $3.6 billion for its first quarter, down slightly from a year ago due to higher provisions for credit losses, but better than analyst expectations.</p>
        <p class="mb-4">"We remain well-capitalized and positioned to create long-term value for our shareholders," CEO Dave McKay said in a statement.</p>
    `
  },
  {
    id: '6',
    title: "Housing Market Inventory Hits 5-Year Low in Toronto",
    summary: "New listings remain scarce while demand stays resilient, putting upward pressure on real estate prices in the GTA.",
    source: "Real Estate News",
    time: "12h ago",
    category: "Economy",
    sentiment: "Neutral",
    imageUrl: "https://picsum.photos/seed/house/800/400",
    url: "#",
    content: `
        <p class="mb-4">The housing supply crunch in the Greater Toronto Area (GTA) is deepening. According to the latest data from the Toronto Regional Real Estate Board (TRREB), active listings have fallen to their lowest level for this time of year since 2019.</p>
        <p class="mb-4">Despite high interest rates, buyers are returning to the market, but they are finding few options. This imbalance is starting to push prices higher again after a period of stagnation.</p>
        <p class="mb-4">Experts warn that without a significant increase in new listings this spring, the market could see aggressive bidding wars return, further eroding affordability.</p>
    `
  }
];

const News: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedArticle, setSelectedArticle] = useState<NewsArticle | null>(null);

  // Categories derived from data
  const categories = ['All', 'Markets', 'Tech', 'Crypto', 'Macro', 'Economy'];

  // Filter Logic
  const filteredNews = MOCK_NEWS.filter(article => {
    const matchesCategory = activeCategory === 'All' || article.category === activeCategory;
    const matchesSearch = article.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          article.summary.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const featuredArticle = filteredNews.length > 0 ? filteredNews[0] : null;
  const listArticles = filteredNews.length > 0 ? filteredNews.slice(1) : [];

  const SentimentBadge = ({ sentiment }: { sentiment: string }) => {
    let colorClass = "bg-slate-700 text-slate-300";
    let Icon = Minus;

    if (sentiment === 'Bullish') {
      colorClass = "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20";
      Icon = TrendingUp;
    } else if (sentiment === 'Bearish') {
      colorClass = "bg-rose-500/10 text-rose-400 border border-rose-500/20";
      Icon = TrendingDown;
    } else {
        colorClass = "bg-slate-500/10 text-slate-400 border border-slate-500/20";
    }

    return (
      <span className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${colorClass}`}>
        <Icon size={12} />
        {sentiment}
      </span>
    );
  };

  // Article Detail View
  if (selectedArticle) {
    return (
        <div className="space-y-6">
            <button 
                onClick={() => setSelectedArticle(null)}
                className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors text-sm font-medium"
            >
                <ArrowLeft size={16} /> Back to News
            </button>

            <div className="rounded-xl border border-slate-800 bg-slate-900/50 overflow-hidden shadow-lg">
                <div className="h-64 md:h-96 w-full relative">
                     <img 
                        src={selectedArticle.imageUrl} 
                        alt={selectedArticle.title} 
                        className="h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent"></div>
                    <div className="absolute bottom-0 left-0 p-6 md:p-8 w-full">
                        <div className="flex items-center gap-3 mb-3">
                             <span className="px-2 py-1 bg-indigo-600 rounded text-xs font-bold text-white shadow-sm">
                                {selectedArticle.category}
                            </span>
                            <SentimentBadge sentiment={selectedArticle.sentiment} />
                        </div>
                        <h1 className="text-2xl md:text-4xl font-bold text-white mb-2 leading-tight">
                            {selectedArticle.title}
                        </h1>
                        <div className="flex items-center gap-4 text-sm text-slate-300">
                             <span className="font-semibold">{selectedArticle.source}</span>
                             <span className="w-1 h-1 rounded-full bg-slate-500"></span>
                             <span className="flex items-center gap-1"><Clock size={14} /> {selectedArticle.time}</span>
                        </div>
                    </div>
                </div>

                <div className="p-6 md:p-8 max-w-4xl mx-auto">
                    {/* Action Bar */}
                    <div className="flex items-center justify-between border-b border-slate-800 pb-6 mb-6">
                        <div className="text-slate-400 text-sm">
                            Author: <span className="text-slate-200">Financial Desk</span>
                        </div>
                        <div className="flex gap-2">
                             <button className="p-2 rounded-full hover:bg-slate-800 text-slate-400 hover:text-indigo-400 transition-colors">
                                 <Share2 size={20} />
                             </button>
                             <button className="p-2 rounded-full hover:bg-slate-800 text-slate-400 hover:text-indigo-400 transition-colors">
                                 <Bookmark size={20} />
                             </button>
                        </div>
                    </div>

                    {/* Content */}
                    <div className="prose prose-invert prose-lg max-w-none text-slate-300">
                         <div dangerouslySetInnerHTML={{ __html: selectedArticle.content }} />
                    </div>

                    {/* Footer Actions */}
                    <div className="mt-12 pt-8 border-t border-slate-800 flex justify-center">
                        <button className="px-6 py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-medium rounded-lg transition-colors flex items-center gap-2">
                            Read Original Source <ExternalLink size={16} />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
  }

  // Article List View
  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white">Market News</h2>
          <p className="text-sm text-slate-400">Curated financial insights and global market updates.</p>
        </div>
        
        <div className="flex gap-2 bg-slate-800/50 p-1 rounded-lg border border-slate-700">
            <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={16} />
                <input 
                    type="text" 
                    placeholder="Search news..." 
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-9 pr-4 py-1.5 bg-transparent border-none text-sm text-white placeholder-slate-500 focus:outline-none w-48"
                />
            </div>
        </div>
      </div>

      {/* Categories */}
      <div className="flex overflow-x-auto pb-2 gap-2 scrollbar-hide">
        {categories.map((cat) => (
            <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all whitespace-nowrap ${
                    activeCategory === cat 
                    ? 'bg-indigo-600 text-white' 
                    : 'bg-slate-800 text-slate-400 hover:bg-slate-700 hover:text-slate-200'
                }`}
            >
                {cat}
            </button>
        ))}
      </div>

      {filteredNews.length === 0 && (
          <div className="text-center py-20 text-slate-500">
              No articles found matching your criteria.
          </div>
      )}

      {/* Featured Article (Hero) */}
      {featuredArticle && (
        <div className="group relative overflow-hidden rounded-xl border border-slate-800 bg-slate-900 shadow-sm transition-all hover:border-slate-700">
            <div className="grid md:grid-cols-2">
                <div className="h-64 md:h-auto overflow-hidden cursor-pointer" onClick={() => setSelectedArticle(featuredArticle)}>
                    <img 
                        src={featuredArticle.imageUrl} 
                        alt={featuredArticle.title} 
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                </div>
                <div className="p-6 md:p-8 flex flex-col justify-center">
                    <div className="flex items-center gap-3 mb-3">
                        <span className="text-xs font-bold text-indigo-400 uppercase tracking-wider">{featuredArticle.category}</span>
                        <SentimentBadge sentiment={featuredArticle.sentiment} />
                        <span className="text-xs text-slate-500 flex items-center gap-1 ml-auto">
                            <Clock size={12} /> {featuredArticle.time}
                        </span>
                    </div>
                    
                    <h3 
                        onClick={() => setSelectedArticle(featuredArticle)}
                        className="text-2xl font-bold text-white mb-3 group-hover:text-indigo-400 transition-colors cursor-pointer"
                    >
                        {featuredArticle.title}
                    </h3>
                    <p className="text-slate-400 mb-6 line-clamp-3">
                        {featuredArticle.summary}
                    </p>
                    
                    <div className="flex items-center justify-between mt-auto">
                        <span className="text-xs font-bold text-slate-300">{featuredArticle.source}</span>
                        <button 
                            onClick={() => setSelectedArticle(featuredArticle)}
                            className="flex items-center gap-2 text-sm font-medium text-indigo-400 hover:text-indigo-300"
                        >
                            Read Story <ExternalLink size={14} />
                        </button>
                    </div>
                </div>
            </div>
        </div>
      )}

      {/* Recent News Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {listArticles.map((article) => (
              <div key={article.id} className="group flex flex-col rounded-xl border border-slate-800 bg-slate-900/50 shadow-sm transition-all hover:border-slate-700 hover:bg-slate-800/50">
                  <div className="h-48 overflow-hidden rounded-t-xl relative cursor-pointer" onClick={() => setSelectedArticle(article)}>
                      <div className="absolute top-3 left-3 z-10">
                        <span className="px-2 py-1 bg-slate-900/80 backdrop-blur rounded text-xs font-bold text-white border border-slate-700/50">
                            {article.category}
                        </span>
                      </div>
                      <img 
                        src={article.imageUrl} 
                        alt={article.title} 
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 opacity-80 group-hover:opacity-100"
                      />
                  </div>
                  
                  <div className="p-5 flex flex-col flex-1">
                      <div className="flex items-center justify-between mb-3">
                          <span className="text-xs text-slate-500 flex items-center gap-1">
                              {article.source} • {article.time}
                          </span>
                          <SentimentBadge sentiment={article.sentiment} />
                      </div>
                      
                      <h4 
                        onClick={() => setSelectedArticle(article)}
                        className="text-lg font-bold text-slate-100 mb-2 group-hover:text-indigo-400 transition-colors line-clamp-2 cursor-pointer"
                      >
                          {article.title}
                      </h4>
                      <p className="text-sm text-slate-400 line-clamp-2 mb-4">
                          {article.summary}
                      </p>
                      
                      <div className="mt-auto pt-4 border-t border-slate-800">
                          <button 
                            onClick={() => setSelectedArticle(article)}
                            className="w-full flex items-center justify-center gap-2 text-sm font-medium text-slate-300 hover:text-white transition-colors"
                          >
                              Read Full Article <ExternalLink size={14} />
                          </button>
                      </div>
                  </div>
              </div>
          ))}
      </div>
    </div>
  );
};

export default News;
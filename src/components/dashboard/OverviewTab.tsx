import React from 'react';
import { 
  DollarSign, 
  TrendingUp, 
  Sparkles, 
  ShoppingBag, 
  Percent, 
  ArrowUpRight, 
  Bot, 
  Clock, 
  CheckCircle2, 
  Tag, 
  FileText, 
  MessageSquareText, 
  Flame
} from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { StoreMetrics, DashboardTab, GrowthRecommendation } from '../../types';
import { SALES_CHART_DATA } from '../../data/mockData';

interface OverviewTabProps {
  metrics: StoreMetrics;
  onNavigateTab: (tab: DashboardTab) => void;
  recommendations: GrowthRecommendation[];
  onTriggerDiagnosis: () => void;
  onDeployRecommendation: (rec: GrowthRecommendation) => void;
  isDiagnosing: boolean;
}

export const OverviewTab: React.FC<OverviewTabProps> = ({
  metrics,
  onNavigateTab,
  recommendations,
  onTriggerDiagnosis,
  onDeployRecommendation,
  isDiagnosing,
}) => {
  return (
    <div id="merchant-overview-dashboard" className="space-y-6">
      {/* Welcome Hero / Growth Summary Banner */}
      <div className="relative overflow-hidden rounded-2xl border border-[#262626] bg-[#121212] p-6 sm:p-8 backdrop-blur-xl shadow-2xl">
        <div className="absolute top-0 right-0 -mr-16 -mt-16 w-80 h-80 rounded-full bg-indigo-500/10 blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md text-[11px] font-black uppercase tracking-widest bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              Autonomous Agentic Engine: Active
            </div>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-white">
              Merchant Growth & Intelligence Cockpit
            </h1>
            <p className="text-sm text-zinc-300 max-w-2xl leading-relaxed font-normal">
              Your AI Customer Agent is actively engaging storefront shoppers, unlocking dynamic bundles, and driving{' '}
              <span className="text-emerald-400 font-extrabold">+30.8% incremental GMV</span> with zero manual intervention.
            </p>
          </div>

          {/* Quick Trigger Actions */}
          <div className="flex flex-wrap items-center gap-3">
            <button
              id="overview-btn-run-diagnosis"
              onClick={onTriggerDiagnosis}
              disabled={isDiagnosing}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl font-black text-xs sm:text-sm text-white bg-indigo-600 hover:bg-indigo-500 shadow-lg shadow-indigo-600/30 active:scale-95 transition-all"
            >
              <Sparkles className={`w-4 h-4 text-cyan-300 ${isDiagnosing ? 'animate-spin' : ''}`} />
              <span>{isDiagnosing ? 'Analyzing Storefront...' : 'Run Growth Diagnosis'}</span>
            </button>

            <button
              id="overview-btn-gen-offer"
              onClick={() => onNavigateTab('offer-generator')}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl font-black text-xs sm:text-sm text-zinc-200 bg-[#1C1C1E] hover:bg-[#2C2C2E] border border-[#262626] active:scale-95 transition-all"
            >
              <Tag className="w-4 h-4 text-amber-400" />
              <span>Auto-Generate Offers</span>
            </button>
          </div>
        </div>
      </div>

      {/* KPI Metric Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4" id="kpi-cards-grid">
        {/* Total GMV */}
        <div className="rounded-xl border border-[#262626] bg-[#121212] p-5 hover:border-zinc-700 transition-all">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-black uppercase tracking-wider text-zinc-400">Total Store GMV</span>
            <div className="w-8 h-8 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center">
              <DollarSign className="w-4 h-4 text-blue-400" />
            </div>
          </div>
          <div className="mt-3">
            <div className="text-3xl font-black tracking-tight text-white">
              ₹{(((metrics?.totalGmv ?? 2480500) / 100000)).toFixed(2)}L
            </div>
            <div className="mt-1 flex items-center gap-1.5 text-xs text-emerald-400">
              <TrendingUp className="w-3.5 h-3.5" />
              <span className="font-extrabold">+28.4%</span>
              <span className="text-zinc-500">vs last month</span>
            </div>
          </div>
        </div>

        {/* AI-Attributed Revenue */}
        <div className="rounded-xl border border-indigo-500/30 bg-[#14141E] p-5 hover:border-indigo-500/50 transition-all">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-black uppercase tracking-wider text-indigo-300 flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
              AI-Attributed GMV
            </span>
            <div className="w-8 h-8 rounded-lg bg-indigo-500/20 border border-indigo-500/30 flex items-center justify-center">
              <Bot className="w-4 h-4 text-indigo-300" />
            </div>
          </div>
          <div className="mt-3">
            <div className="text-3xl font-black tracking-tight text-white">
              ₹{(((metrics?.aiAttributedGmv ?? 765400) / 100000)).toFixed(2)}L
            </div>
            <div className="mt-1 flex items-center gap-1.5 text-xs text-indigo-300">
              <span className="font-extrabold text-emerald-400">30.8% of total</span>
              <span className="text-zinc-500">• 24.6% conv.</span>
            </div>
          </div>
        </div>

        {/* Average Order Value */}
        <div className="rounded-xl border border-[#262626] bg-[#121212] p-5 hover:border-zinc-700 transition-all">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-black uppercase tracking-wider text-zinc-400">Average Order Value</span>
            <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
              <ShoppingBag className="w-4 h-4 text-emerald-400" />
            </div>
          </div>
          <div className="mt-3">
            <div className="text-3xl font-black tracking-tight text-white">
              ₹{(metrics?.averageOrderValue ?? 2838).toLocaleString('en-IN')}
            </div>
            <div className="mt-1 flex items-center gap-1.5 text-xs text-emerald-400">
              <TrendingUp className="w-3.5 h-3.5" />
              <span className="font-extrabold">+₹738 (+35.1%)</span>
              <span className="text-zinc-500">via Smart Bundles</span>
            </div>
          </div>
        </div>

        {/* Active AI Shopper Concierge Sessions */}
        <div className="rounded-xl border border-[#262626] bg-[#121212] p-5 hover:border-zinc-700 transition-all">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-black uppercase tracking-wider text-zinc-400">Shopper Agent Sessions</span>
            <div className="w-8 h-8 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center">
              <Percent className="w-4 h-4 text-amber-400" />
            </div>
          </div>
          <div className="mt-3">
            <div className="text-3xl font-black tracking-tight text-white">
              {metrics?.totalOrders ?? 874} Orders
            </div>
            <div className="mt-1 flex items-center gap-1.5 text-xs text-zinc-400">
              <span className="text-emerald-400 font-extrabold">94.2%</span>
              <span>Inquiry resolution</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Grid: Revenue Velocity Chart & Real-Time Agent Stream */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Revenue Analytics Chart (2 Cols) */}
        <div className="lg:col-span-2 rounded-2xl border border-[#262626] bg-[#121212] p-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h2 className="text-base font-black text-white flex items-center gap-2">
                <span>Revenue Velocity: Organic vs. AI-Attributed</span>
                <span className="px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-wider bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  Live Sync
                </span>
              </h2>
              <p className="text-xs text-zinc-400">
                Daily sales performance showing autonomous agent revenue uplift
              </p>
            </div>
            <div className="flex items-center gap-4 text-xs font-medium">
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-sm bg-indigo-500" />
                <span className="text-zinc-300 font-bold">AI Concierge GMV</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-sm bg-zinc-600" />
                <span className="text-zinc-400">Organic Sales</span>
              </div>
            </div>
          </div>

          <div className="h-64 sm:h-72 w-full pt-4">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={SALES_CHART_DATA} margin={{ top: 10, right: 10, left: -15, bottom: 0 }}>
                <defs>
                  <linearGradient id="aiGmvGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0.0} />
                  </linearGradient>
                  <linearGradient id="organicGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#52525b" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#52525b" stopOpacity={0.0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#262626" vertical={false} />
                <XAxis dataKey="day" stroke="#71717a" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis
                  stroke="#71717a"
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                  tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}k`}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#121212',
                    borderColor: '#262626',
                    borderRadius: '0.75rem',
                    color: '#EDEDED',
                    fontSize: '12px',
                    fontWeight: 'bold',
                  }}
                  formatter={(val: any, name: any) => [
                    `₹${Number(val).toLocaleString('en-IN')}`,
                    name === 'aiAttributedSales' ? 'AI Concierge Sales' : 'Organic Sales',
                  ]}
                />
                <Area
                  type="monotone"
                  dataKey="aiAttributedSales"
                  stroke="#6366f1"
                  strokeWidth={2.5}
                  fillOpacity={1}
                  fill="url(#aiGmvGradient)"
                />
                <Area
                  type="monotone"
                  dataKey="organicSales"
                  stroke="#71717a"
                  strokeWidth={2}
                  fillOpacity={1}
                  fill="url(#organicGradient)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Real-time Agent Stream / Live Feed (1 Col) */}
        <div className="rounded-2xl border border-[#262626] bg-[#121212] p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-[#262626]">
              <div className="flex items-center gap-2">
                <Flame className="w-4 h-4 text-orange-400" />
                <h3 className="text-sm font-black text-white uppercase tracking-wider">Live Agentic Stream</h3>
              </div>
              <span className="text-[10px] font-black font-mono text-emerald-400 tracking-wider flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                REAL-TIME
              </span>
            </div>

            <div className="mt-4 space-y-3">
              {/* Event 1 */}
              <div className="p-3 rounded-xl bg-[#18181B] border border-[#262626] text-xs space-y-1">
                <div className="flex items-center justify-between text-zinc-400">
                  <span className="font-bold text-white">Meera K. (Mumbai)</span>
                  <span className="text-[10px] text-zinc-500">2m ago</span>
                </div>
                <p className="text-zinc-300">
                  Accepted AI bundle recommendation: <span className="text-indigo-300 font-bold">Radiance + Mist Duo</span>
                </p>
                <div className="flex items-center justify-between pt-1 text-[11px]">
                  <span className="text-emerald-400 font-extrabold">Order: ₹2,398</span>
                  <span className="px-1.5 py-0.5 rounded bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 font-bold font-mono text-[10px]">
                    DUOBOOST
                  </span>
                </div>
              </div>

              {/* Event 2 */}
              <div className="p-3 rounded-xl bg-[#18181B] border border-[#262626] text-xs space-y-1">
                <div className="flex items-center justify-between text-zinc-400">
                  <span className="font-bold text-white">Siddharth N. (Bengaluru)</span>
                  <span className="text-[10px] text-zinc-500">8m ago</span>
                </div>
                <p className="text-zinc-300">
                  Inquired about sunscreen white cast. Agent recommended <span className="text-indigo-300 font-bold">SunShield SPF 50</span>.
                </p>
                <div className="flex items-center justify-between pt-1 text-[11px]">
                  <span className="text-amber-400 font-bold">Checkout: In Progress</span>
                  <span className="text-zinc-400 font-mono text-[10px]">Razorpay 1-Click</span>
                </div>
              </div>

              {/* Event 3 */}
              <div className="p-3 rounded-xl bg-[#18181B] border border-[#262626] text-xs space-y-1">
                <div className="flex items-center justify-between text-zinc-400">
                  <span className="font-bold text-white">Autonomous Restock Agent</span>
                  <span className="text-[10px] text-zinc-500">22m ago</span>
                </div>
                <p className="text-zinc-300">
                  High velocity on SKU-106. Prepared supplier PO draft to prevent stockout.
                </p>
              </div>
            </div>
          </div>

          <button
            onClick={() => onNavigateTab('conversations')}
            className="w-full mt-4 py-2.5 px-3 rounded-xl bg-[#1C1C1E] hover:bg-[#2C2C2E] border border-[#262626] text-xs font-black text-zinc-200 flex items-center justify-center gap-1.5 transition-colors"
          >
            <MessageSquareText className="w-3.5 h-3.5" />
            <span>View All Customer Transcripts</span>
          </button>
        </div>
      </div>

      {/* Autonomous Growth Recommendations Section */}
      <div className="rounded-2xl border border-[#262626] bg-[#121212] p-6 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-indigo-500/20 border border-indigo-500/30 flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-indigo-400" />
            </div>
            <div>
              <h2 className="text-base font-black text-white">
                Merchant Growth Agent: Strategic Revenue Opportunities
              </h2>
              <p className="text-xs text-zinc-400">
                Autonomous data-driven actions ready for 1-click execution
              </p>
            </div>
          </div>

          <button
            onClick={() => onNavigateTab('growth-agent')}
            className="text-xs font-black text-indigo-400 hover:text-indigo-300 flex items-center gap-1 uppercase tracking-wider"
          >
            <span>Open Copilot Studio</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
          {(recommendations || []).slice(0, 3).map((rec, index) => (
            <div
              key={index}
              className={`p-4 rounded-xl border flex flex-col justify-between transition-all ${
                rec.applied
                  ? 'border-emerald-500/30 bg-emerald-950/20'
                  : 'border-[#262626] bg-[#18181B] hover:border-indigo-500/40'
              }`}
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span
                    className={`px-2 py-0.5 rounded text-[10px] font-black tracking-widest uppercase ${
                      rec.priority === 'CRITICAL'
                        ? 'bg-rose-500/20 text-rose-400 border border-rose-500/30'
                        : 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/30'
                    }`}
                  >
                    {rec.priority} PRIORITY
                  </span>
                  <span className="text-[11px] font-mono font-black text-emerald-400">
                    {rec.expectedLift}
                  </span>
                </div>
                <h4 className="text-sm font-black text-white leading-snug">{rec.title}</h4>
                <p className="text-xs text-zinc-300 leading-relaxed font-normal">{rec.details}</p>
              </div>

              <div className="mt-4 pt-3 border-t border-[#262626] flex items-center justify-between">
                <span className="text-[11px] text-zinc-400">
                  Confidence: <strong className="text-zinc-200 font-bold">{rec.confidence}%</strong>
                </span>
                {rec.applied ? (
                  <span className="inline-flex items-center gap-1 text-xs font-black text-emerald-400">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Deployed
                  </span>
                ) : (
                  <button
                    onClick={() => onDeployRecommendation(rec)}
                    className="px-3 py-1.5 rounded-lg bg-white text-black hover:bg-zinc-200 text-xs font-black shadow-md active:scale-95 transition-all"
                  >
                    Deploy Action
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

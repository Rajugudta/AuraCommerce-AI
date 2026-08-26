import React, { useState } from 'react';
import { 
  FileText, 
  Sparkles, 
  Download, 
  Copy, 
  Check, 
  TrendingUp, 
  AlertTriangle, 
  Bot, 
  Calendar, 
  Printer,
  ChevronRight
} from 'lucide-react';
import { Product, StoreMetrics, SalesReportData } from '../../types';
import { apiService } from '../../services/api';

interface ReportGeneratorProps {
  metrics: StoreMetrics;
  products: Product[];
}

export const ReportGenerator: React.FC<ReportGeneratorProps> = ({
  metrics,
  products,
}) => {
  const [timeRange, setTimeRange] = useState('Last 30 Days (August 2026)');
  const [isGenerating, setIsGenerating] = useState(false);
  const [copied, setCopied] = useState(false);
  const [report, setReport] = useState<SalesReportData>({
    reportTitle: 'AuraCommerce Executive AI Growth & Agentic Commerce Briefing',
    executiveSummary: 'Gross merchandise value reached ₹24,80,500 (+28.4% MoM). Autonomous Agentic Commerce accounted for ₹7,65,400 (30.8% of total revenue), expanding baseline AOV from ₹2,100 to ₹2,838 through AI bundle suggestions and real-time personalized offers.',
    kpiHighlights: [
      { metric: 'Total Gross Merchandise Value', value: '₹24,80,500', change: '+28.4%', status: 'POSITIVE' },
      { metric: 'AI Concierge Attributed Sales', value: '₹7,65,400', change: '+42.1%', status: 'POSITIVE' },
      { metric: 'Average Order Value (AOV)', value: '₹2,838', change: '+16.8%', status: 'POSITIVE' },
      { metric: 'Autonomous Cart Recovery', value: '34.2%', change: '+8.4%', status: 'POSITIVE' },
    ],
    agentPerformanceAnalysis: 'The Autonomous Customer Concierge engaged in 874 shopper sessions, achieving a 24.6% conversion rate vs the 3.2% store baseline. The highest converting bundle was "Radiance Duo" triggered by in-chat skin-type diagnosis and coupon DUOBOOST.',
    riskFactors: [
      'Inventory stockout risk on SunShield SPF 50 within 5 days based on current weekend sales velocity.',
      'Spray nozzle on Rose Mist reported sticky in 2.8% of feedback.',
    ],
    strategicForecastNext30Days: 'By launching the automated festive tiered campaigns and 1-click WhatsApp cart recovery, projected next month GMV is ₹33.5 Lakhs (+35% increase) with net contribution margins preserved at 44.5%.',
  });

  const handleGenerateReport = async () => {
    setIsGenerating(true);
    try {
      const res = await apiService.generateSalesReport({
        timeRange,
        metrics,
        topProducts: products,
      });
      setReport(res);
    } catch (err) {
      console.error(err);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleCopyMarkdown = () => {
    const md = `
# ${report.reportTitle}
**Timeframe:** ${timeRange}

## Executive Summary
${report.executiveSummary}

## KPI Highlights
${report.kpiHighlights.map((k) => `- **${k.metric}:** ${k.value} (${k.change})`).join('\n')}

## Agentic Commerce Impact Analysis
${report.agentPerformanceAnalysis}

## Key Operational Risks
${report.riskFactors.map((r) => `- ⚠️ ${r}`).join('\n')}

## Strategic 30-Day Growth Forecast
${report.strategicForecastNext30Days}
    `.trim();

    navigator.clipboard.writeText(md);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div id="sales-report-generator-view" className="space-y-6">
      {/* Header */}
      <div className="rounded-2xl border border-[#262626] bg-[#121212] p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-[10px] font-black uppercase tracking-widest bg-indigo-500/10 text-indigo-300 border border-indigo-500/30 mb-2">
            <FileText className="w-3.5 h-3.5 text-indigo-400" />
            Executive Intelligence & Board Reporting
          </div>
          <h1 className="text-xl sm:text-2xl font-black text-white tracking-tight">
            AI Sales & Business Impact Reports
          </h1>
          <p className="text-xs sm:text-sm text-zinc-400 max-w-2xl mt-1 font-normal">
            Generate executive briefings synthesizing store GMV, AI concierge ROI, inventory velocity, and predictive forecasts with Gemini 3.7.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <select
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className="bg-[#18181B] border border-[#262626] rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-white font-bold"
          >
            <option value="Last 7 Days">Last 7 Days</option>
            <option value="Last 30 Days (August 2026)">Last 30 Days (August 2026)</option>
            <option value="Q3 2026 Growth Sprint">Q3 2026 Growth Sprint</option>
            <option value="Year-to-Date (YTD)">Year-to-Date (YTD)</option>
          </select>

          <button
            onClick={handleGenerateReport}
            disabled={isGenerating}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white text-black hover:bg-zinc-200 font-black text-xs sm:text-sm shadow-md active:scale-95 transition-all"
          >
            <Sparkles className={`w-4 h-4 text-indigo-600 ${isGenerating ? 'animate-spin' : ''}`} />
            <span>{isGenerating ? 'Synthesizing Report...' : 'Compile Briefing'}</span>
          </button>
        </div>
      </div>

      {/* Main Report Document Sheet */}
      <div className="rounded-2xl border border-[#262626] bg-[#121212] p-6 sm:p-8 shadow-2xl space-y-6">
        {/* Document Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-[#262626] gap-4">
          <div>
            <div className="flex items-center gap-2 text-[10px] text-indigo-400 font-mono font-black uppercase tracking-widest">
              <span>Razorpay Agentic Commerce Intelligence</span>
              <span>•</span>
              <span>Confidential Executive Brief</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-white mt-1">
              {report.reportTitle}
            </h2>
            <div className="flex items-center gap-3 text-xs text-zinc-400 mt-1">
              <span className="flex items-center gap-1 font-bold">
                <Calendar className="w-3.5 h-3.5 text-zinc-400" /> {timeRange}
              </span>
              <span>•</span>
              <span className="font-medium">Generated for Aura Botanics Leadership</span>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              onClick={handleCopyMarkdown}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#18181B] hover:bg-[#262626] border border-[#262626] text-xs font-bold text-zinc-200 transition-colors"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied Markdown' : 'Copy Markdown'}</span>
            </button>

            <button
              onClick={handlePrint}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#18181B] hover:bg-[#262626] border border-[#262626] text-xs font-bold text-zinc-200 transition-colors"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print / PDF</span>
            </button>
          </div>
        </div>

        {/* Executive Summary */}
        <div className="space-y-2">
          <h3 className="text-xs font-black text-white uppercase tracking-wider">
            1. Executive Summary
          </h3>
          <p className="text-sm text-zinc-200 leading-relaxed bg-[#18181B] p-4 rounded-xl border border-[#262626] font-normal">
            {report.executiveSummary}
          </p>
        </div>

        {/* KPI Grid */}
        <div className="space-y-3">
          <h3 className="text-xs font-black text-white uppercase tracking-wider">
            2. Core Financial & Agent Performance KPIs
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {report.kpiHighlights.map((kpi, idx) => (
              <div key={idx} className="p-4 rounded-xl border border-[#262626] bg-[#18181B] space-y-1">
                <span className="text-[10px] text-zinc-400 font-black uppercase tracking-wider block">{kpi.metric}</span>
                <div className="text-xl font-black text-white tracking-tight">{kpi.value}</div>
                <div className="text-xs font-black text-emerald-400 flex items-center gap-1">
                  <TrendingUp className="w-3.5 h-3.5" />
                  <span>{kpi.change}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Agentic Commerce Deep Dive */}
        <div className="space-y-2">
          <h3 className="text-xs font-black text-indigo-300 uppercase tracking-wider flex items-center gap-2">
            <Bot className="w-4 h-4 text-cyan-400" />
            <span>3. Autonomous Agent Impact & Conversion Lift</span>
          </h3>
          <div className="p-4 rounded-xl bg-[#12121E] border border-indigo-500/20 text-sm text-zinc-300 leading-relaxed font-normal">
            {report.agentPerformanceAnalysis}
          </div>
        </div>

        {/* Operational Risks & 30-Day Forecast */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
          {/* Risks */}
          <div className="space-y-2">
            <h3 className="text-xs font-black text-rose-300 uppercase tracking-wider flex items-center gap-1.5">
              <AlertTriangle className="w-4 h-4 text-rose-400" />
              <span>4. Operational Risk Matrix</span>
            </h3>
            <ul className="space-y-2 text-xs text-zinc-300">
              {report.riskFactors.map((risk, idx) => (
                <li key={idx} className="p-3 rounded-lg bg-[#1F1113] border border-rose-500/20 flex items-start gap-2">
                  <span className="text-rose-400 font-black">•</span>
                  <span className="font-normal">{risk}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Strategic Forecast */}
          <div className="space-y-2">
            <h3 className="text-xs font-black text-emerald-300 uppercase tracking-wider flex items-center gap-1.5">
              <TrendingUp className="w-4 h-4 text-emerald-400" />
              <span>5. Strategic Forecast & Revenue Levers</span>
            </h3>
            <div className="p-3.5 rounded-lg bg-[#0E1A14] border border-emerald-500/20 text-xs text-zinc-300 leading-relaxed font-normal">
              {report.strategicForecastNext30Days}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

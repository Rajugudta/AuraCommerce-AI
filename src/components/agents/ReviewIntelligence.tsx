import React, { useState } from 'react';
import { 
  Sparkles, 
  Star, 
  MessageSquare, 
  ThumbsUp, 
  AlertCircle, 
  CheckCircle, 
  Plus, 
  Bot, 
  Send, 
  RefreshCw,
  Tag
} from 'lucide-react';
import { ReviewItem, ReviewAnalysisResult } from '../../types';
import { apiService } from '../../services/api';

interface ReviewIntelligenceProps {
  reviews: ReviewItem[];
  onAddReview: (review: ReviewItem) => void;
}

export const ReviewIntelligence: React.FC<ReviewIntelligenceProps> = ({
  reviews,
  onAddReview,
}) => {
  const [analysis, setAnalysis] = useState<ReviewAnalysisResult | null>({
    overallSentimentScore: 91,
    sentimentBreakdown: { positive: 80, neutral: 14, negative: 6 },
    topStrengths: [
      "High clinical efficacy on hyperpigmentation & skin radiance",
      "SunShield SPF 50 leaves zero white cast and feels like water",
      "Seamless 1-click Razorpay payment experience",
    ],
    criticalIssues: [
      "Spray nozzle on Damask Rose Mist starts clogging after 3-4 weeks",
      "Request for travel-friendly 50ml body soufflé mini format",
    ],
    actionableFixes: [
      {
        department: "Packaging & QA",
        suggestion: "Upgrade mist nozzle to 0.12mm anti-clogging micro-atomiser.",
        priority: "HIGH",
      },
      {
        department: "Merchandising",
        suggestion: "Launch a 3-piece 'Travel Glow Minis' gift set for festive season.",
        priority: "MEDIUM",
      },
    ],
  });

  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [newReviewText, setNewReviewText] = useState('');
  const [newCustomerName, setNewCustomerName] = useState('');
  const [newRating, setNewRating] = useState(5);
  const [newProductName, setNewProductName] = useState('Radiance 15% Vitamin C Glow Elixir');

  const handleRunFullAnalysis = async () => {
    setIsAnalyzing(true);
    try {
      const result = await apiService.analyzeReviews(reviews);
      setAnalysis(result);
    } catch (err) {
      console.error(err);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleAddNewReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReviewText.trim()) return;

    const newRev: ReviewItem = {
      id: `rev-${Date.now()}`,
      customerName: newCustomerName.trim() || 'Anonymous Shopper',
      productName: newProductName,
      productId: 'prod-1',
      rating: newRating,
      date: 'Just now',
      title: newReviewText.slice(0, 30) + '...',
      comment: newReviewText.trim(),
      sentiment: newRating >= 4 ? 'POSITIVE' : newRating === 3 ? 'NEUTRAL' : 'NEGATIVE',
      tags: ['Customer Feedback', newRating >= 4 ? 'High Satisfaction' : 'Improvement Needed'],
      verifiedPurchase: true,
      aiReply: newRating >= 4
        ? `Thank you ${newCustomerName || 'so much'} for sharing your glowing review! We are delighted you love the results.`
        : `Thank you for your valuable feedback, ${newCustomerName || 'valued customer'}. We have passed this directly to our product and packaging team for swift action.`,
    };

    onAddReview(newRev);
    setNewReviewText('');
    setNewCustomerName('');

    // Trigger updated analysis
    handleRunFullAnalysis();
  };

  return (
    <div id="review-intelligence-view" className="space-y-6">
      {/* Banner */}
      <div className="rounded-2xl border border-[#262626] bg-[#121212] p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-[10px] font-black uppercase tracking-widest bg-emerald-500/10 text-emerald-300 border border-emerald-500/30 mb-2">
            <Star className="w-3.5 h-3.5 text-amber-400" />
            Autonomous Customer Sentiment & Voice Intelligence
          </div>
          <h1 className="text-xl sm:text-2xl font-black text-white tracking-tight">
            Review Intelligence & Friction Diagnostic Engine
          </h1>
          <p className="text-xs sm:text-sm text-zinc-400 max-w-2xl mt-1 font-normal">
            Aggregate feedback across reviews, detect emerging sentiment trends, extract recurrent pain points, and generate empathetic brand responses.
          </p>
        </div>

        <button
          onClick={handleRunFullAnalysis}
          disabled={isAnalyzing}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs sm:text-sm font-black shadow-lg shadow-indigo-600/30 active:scale-95 transition-all self-start md:self-auto"
        >
          <RefreshCw className={`w-4 h-4 ${isAnalyzing ? 'animate-spin' : ''}`} />
          <span>{isAnalyzing ? 'Analyzing Reviews...' : 'Re-Run Sentiment Engine'}</span>
        </button>
      </div>

      {/* Top Sentiment Summary Cards */}
      {analysis && (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="p-5 rounded-2xl border border-[#262626] bg-[#121212]">
            <span className="text-[10px] text-zinc-400 font-black uppercase tracking-wider block">Overall Sentiment</span>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-3xl font-black text-emerald-400">
                {analysis.overallSentimentScore}/100
              </span>
              <span className="text-xs text-emerald-300 font-bold">Excellent</span>
            </div>
            <div className="mt-3 w-full bg-[#18181B] rounded-full h-2 overflow-hidden border border-[#262626]">
              <div
                className="bg-emerald-500 h-2 rounded-full"
                style={{ width: `${analysis.overallSentimentScore}%` }}
              />
            </div>
          </div>

          <div className="p-5 rounded-2xl border border-[#262626] bg-[#121212]">
            <span className="text-[10px] text-zinc-400 font-black uppercase tracking-wider block">Sentiment Breakdown</span>
            <div className="mt-2 flex items-center justify-between text-xs font-bold">
              <span className="text-emerald-400">{analysis.sentimentBreakdown.positive}% Pos</span>
              <span className="text-amber-400">{analysis.sentimentBreakdown.neutral}% Neu</span>
              <span className="text-rose-400">{analysis.sentimentBreakdown.negative}% Issues</span>
            </div>
            <div className="mt-3 flex h-2 rounded-full overflow-hidden gap-1 bg-[#18181B] border border-[#262626]">
              <div className="bg-emerald-500" style={{ width: `${analysis.sentimentBreakdown.positive}%` }} />
              <div className="bg-amber-500" style={{ width: `${analysis.sentimentBreakdown.neutral}%` }} />
              <div className="bg-rose-500" style={{ width: `${analysis.sentimentBreakdown.negative}%` }} />
            </div>
          </div>

          <div className="p-5 rounded-2xl border border-[#262626] bg-[#121212] md:col-span-2 flex flex-col justify-between">
            <div>
              <span className="text-[10px] text-zinc-400 font-black uppercase tracking-wider block">Top Product Strengths Praised</span>
              <ul className="mt-2 space-y-1.5 text-xs text-zinc-200">
                {analysis.topStrengths.map((str, idx) => (
                  <li key={idx} className="flex items-center gap-2">
                    <ThumbsUp className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span className="truncate font-medium">{str}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* Main Grid: Add Review / Live Tester & Review Feed with AI Replies */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Add / Test New Review (1 Col) */}
        <div className="rounded-2xl border border-[#262626] bg-[#121212] p-5 space-y-4">
          <div className="flex items-center gap-2 pb-3 border-b border-[#262626]">
            <Plus className="w-4 h-4 text-indigo-400" />
            <h3 className="text-sm font-black text-white uppercase tracking-wider">Feedback Diagnostic Tester</h3>
          </div>
          <p className="text-xs text-zinc-400 leading-relaxed font-normal">
            Test how the AI sentiment engine parses a customer review and autonomously generates empathetic brand resolutions.
          </p>

          <form onSubmit={handleAddNewReview} className="space-y-3.5 text-xs">
            <div className="space-y-1">
              <label className="font-black text-[10px] uppercase tracking-wider text-zinc-300">Customer Name</label>
              <input
                type="text"
                placeholder="e.g. Diya Sharma"
                value={newCustomerName}
                onChange={(e) => setNewCustomerName(e.target.value)}
                className="w-full bg-[#18181B] border border-[#262626] rounded-xl p-2.5 text-white placeholder-zinc-500 focus:outline-none focus:border-white font-medium"
              />
            </div>

            <div className="space-y-1">
              <label className="font-black text-[10px] uppercase tracking-wider text-zinc-300">Product</label>
              <select
                value={newProductName}
                onChange={(e) => setNewProductName(e.target.value)}
                className="w-full bg-[#18181B] border border-[#262626] rounded-xl p-2.5 text-white focus:outline-none focus:border-white font-medium"
              >
                <option value="Radiance 15% Vitamin C Glow Elixir">Radiance 15% Vitamin C Glow Elixir</option>
                <option value="Hydro-Dew Damask Rose Mist & Toner">Hydro-Dew Damask Rose Mist & Toner</option>
                <option value="Midnight Recovery Ceramide Barrier Cream">Midnight Recovery Ceramide Barrier Cream</option>
                <option value="Velvet Silk Body Soufflé with Shea Butter">Velvet Silk Body Soufflé with Shea Butter</option>
                <option value="SunShield Invisible Daily Water Fluid SPF 50+">SunShield Invisible Daily Water Fluid SPF 50+</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="font-black text-[10px] uppercase tracking-wider text-zinc-300">Rating (1 to 5 Stars)</label>
              <div className="flex items-center gap-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setNewRating(star)}
                    className={`p-2 rounded-lg border transition-all ${
                      star <= newRating
                        ? 'border-amber-500/50 bg-amber-500/20 text-amber-300'
                        : 'border-[#262626] bg-[#18181B] text-zinc-500'
                    }`}
                  >
                    <Star className="w-4 h-4 fill-current" />
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-1">
              <label className="font-black text-[10px] uppercase tracking-wider text-zinc-300">Customer Feedback Text</label>
              <textarea
                rows={3}
                placeholder="Write or paste a customer review..."
                value={newReviewText}
                onChange={(e) => setNewReviewText(e.target.value)}
                className="w-full bg-[#18181B] border border-[#262626] rounded-xl p-2.5 text-white placeholder-zinc-500 focus:outline-none focus:border-white font-medium"
              />
            </div>

            <button
              type="submit"
              disabled={!newReviewText.trim()}
              className="w-full py-2.5 rounded-xl bg-white text-black hover:bg-zinc-200 font-black text-xs shadow-md transition-all active:scale-95 disabled:opacity-50"
            >
              Analyze & Ingest Review
            </button>
          </form>

          {/* Actionable Fixes from Analysis */}
          {analysis && analysis.actionableFixes.length > 0 && (
            <div className="pt-3 border-t border-[#262626] space-y-2">
              <span className="text-xs font-black uppercase tracking-wider text-indigo-300 flex items-center gap-1.5">
                <AlertCircle className="w-3.5 h-3.5 text-amber-400" />
                Department Action Items:
              </span>
              {analysis.actionableFixes.map((fix, idx) => (
                <div key={idx} className="p-2.5 rounded-lg bg-[#18181B] border border-[#262626] text-[11px] space-y-1">
                  <div className="flex items-center justify-between text-zinc-400">
                    <span className="font-bold text-zinc-200">{fix.department}</span>
                    <span className="text-[10px] text-amber-400 font-black uppercase">{fix.priority}</span>
                  </div>
                  <p className="text-zinc-300 font-normal">{fix.suggestion}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Customer Review Stream with AI Responses (2 Cols) */}
        <div className="lg:col-span-2 rounded-2xl border border-[#262626] bg-[#121212] p-5 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-[#262626]">
            <div>
              <h3 className="text-sm font-black text-white uppercase tracking-wider">Verified Customer Feedback Log</h3>
              <p className="text-xs text-zinc-400">
                AI automatically drafts brand replies and flags packaging/product alerts
              </p>
            </div>
            <span className="text-xs text-zinc-400 font-mono font-bold">
              {reviews.length} Verified Reviews
            </span>
          </div>

          <div className="space-y-4 max-h-[580px] overflow-y-auto pr-1 custom-scrollbar">
            {reviews.map((rev) => (
              <div
                key={rev.id}
                className="p-4 rounded-xl border border-[#262626] bg-[#18181B] space-y-2.5 hover:border-zinc-700 transition-all"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="font-black text-white text-xs">{rev.customerName}</span>
                    <span className="text-[10px] text-zinc-500 font-mono">• {rev.date}</span>
                    {rev.verifiedPurchase && (
                      <span className="text-[10px] text-emerald-400 flex items-center gap-0.5 font-bold">
                        <CheckCircle className="w-3 h-3" /> Verified
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-1 text-amber-400">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`w-3.5 h-3.5 ${
                          i < rev.rating ? 'fill-amber-400 text-amber-400' : 'text-zinc-700'
                        }`}
                      />
                    ))}
                  </div>
                </div>

                <div className="text-xs font-bold text-indigo-300">{rev.productName}</div>
                <p className="text-xs text-zinc-300 leading-relaxed italic font-normal">"{rev.comment}"</p>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {rev.tags.map((tag, tIdx) => (
                    <span
                      key={tIdx}
                      className="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-[#262626] text-zinc-300 border border-zinc-700/50"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* AI-Generated Brand Reply */}
                {rev.aiReply && (
                  <div className="mt-2 p-3 rounded-lg bg-[#12121E] border border-indigo-500/20 text-xs space-y-1">
                    <div className="flex items-center gap-1.5 text-indigo-300 font-bold text-[11px] uppercase tracking-wider">
                      <Bot className="w-3.5 h-3.5 text-cyan-400" />
                      <span>AI Brand Response:</span>
                    </div>
                    <p className="text-zinc-300 text-[11px] leading-relaxed font-normal">{rev.aiReply}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

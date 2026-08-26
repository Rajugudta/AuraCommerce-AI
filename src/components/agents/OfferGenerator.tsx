import React, { useState } from 'react';
import { 
  Sparkles, 
  Tag, 
  Percent, 
  Gift, 
  Layers, 
  CheckCircle2, 
  Plus, 
  Copy, 
  Check, 
  Flame,
  ArrowRight,
  ShieldCheck,
  TrendingUp
} from 'lucide-react';
import { Product, PromoCampaignOffer } from '../../types';
import { apiService } from '../../services/api';

interface OfferGeneratorProps {
  products: Product[];
  offers: PromoCampaignOffer[];
  onToggleOfferStatus: (offerId: string) => void;
  onAddOffers: (newOffers: PromoCampaignOffer[]) => void;
}

export const OfferGenerator: React.FC<OfferGeneratorProps> = ({
  products,
  offers,
  onToggleOfferStatus,
  onAddOffers,
}) => {
  const [goal, setGoal] = useState('Boost AOV above ₹2,500 and clear slow-moving body care SKUs');
  const [targetSegment, setTargetSegment] = useState('High-intent cart abandoners and repeat VIP customers');
  const [marginLimit, setMarginLimit] = useState('Max 25% discount, preserve min 40% margin');
  const [isGenerating, setIsGenerating] = useState(false);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [strategyNote, setStrategyNote] = useState<string | null>(null);

  const handleGenerateOffers = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isGenerating) return;

    setIsGenerating(true);
    try {
      const res = await apiService.generateDynamicOffers({
        campaignGoal: goal,
        targetSegment,
        budgetConstraint: marginLimit,
        catalog: products,
      });

      if (res.offers && res.offers.length > 0) {
        onAddOffers(res.offers);
        setStrategyNote(res.strategySummary);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsGenerating(false);
    }
  };

  const copyCoupon = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  const activeOffersCount = offers.filter((o) => o.status === 'ACTIVE').length;

  return (
    <div id="offer-generator-view" className="space-y-6">
      {/* Header Banner */}
      <div className="rounded-2xl border border-[#262626] bg-[#121212] p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-[10px] font-black uppercase tracking-widest bg-amber-500/10 text-amber-300 border border-amber-500/30 mb-2">
            <Tag className="w-3.5 h-3.5 text-amber-400" />
            Autonomous Promotion & Dynamic Bundle Engine
          </div>
          <h1 className="text-xl sm:text-2xl font-black text-white tracking-tight">
            AI Offer Generator & Campaign Optimizer
          </h1>
          <p className="text-xs sm:text-sm text-zinc-400 max-w-2xl mt-1">
            Generate margin-safe discount codes, intelligent bundle incentives, and seasonal flash campaigns that dynamically push into the live customer storefront.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="px-3.5 py-2 rounded-xl bg-[#18181B] border border-[#262626] text-xs">
            <span className="text-zinc-400 font-bold uppercase text-[10px] tracking-wider block">Live Active Offers:</span>
            <strong className="text-emerald-400 font-mono text-base font-black">{activeOffersCount} Offers</strong>
          </div>
        </div>
      </div>

      {/* Generator Controls and Active Campaigns Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Form Controls (1 Col) */}
        <div className="rounded-2xl border border-[#262626] bg-[#121212] p-5 space-y-4">
          <div className="flex items-center gap-2 pb-3 border-b border-[#262626]">
            <Sparkles className="w-4 h-4 text-indigo-400" />
            <h3 className="text-sm font-black text-white uppercase tracking-wider">Campaign Criteria</h3>
          </div>

          <form onSubmit={handleGenerateOffers} className="space-y-4 text-xs">
            <div className="space-y-1.5">
              <label className="font-black text-[11px] uppercase tracking-wider text-zinc-300">Campaign Strategic Goal</label>
              <textarea
                rows={2}
                value={goal}
                onChange={(e) => setGoal(e.target.value)}
                className="w-full bg-[#18181B] border border-[#262626] rounded-xl p-3 text-white placeholder-zinc-500 focus:outline-none focus:border-white font-medium"
                placeholder="e.g. Boost AOV by 25% for weekend sale"
              />
            </div>

            <div className="space-y-1.5">
              <label className="font-black text-[11px] uppercase tracking-wider text-zinc-300">Target Customer Segment</label>
              <input
                type="text"
                value={targetSegment}
                onChange={(e) => setTargetSegment(e.target.value)}
                className="w-full bg-[#18181B] border border-[#262626] rounded-xl p-3 text-white placeholder-zinc-500 focus:outline-none focus:border-white font-medium"
              />
            </div>

            <div className="space-y-1.5">
              <label className="font-black text-[11px] uppercase tracking-wider text-zinc-300">Margin & Discount Guardrails</label>
              <input
                type="text"
                value={marginLimit}
                onChange={(e) => setMarginLimit(e.target.value)}
                className="w-full bg-[#18181B] border border-[#262626] rounded-xl p-3 text-white placeholder-zinc-500 focus:outline-none focus:border-white font-medium"
              />
            </div>

            <div className="p-3 rounded-xl bg-[#18181B] border border-[#262626] text-[11px] text-zinc-300 flex items-start gap-2">
              <ShieldCheck className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
              <span>
                Gemini automatically checks catalog cost prices to guarantee positive contribution margins.
              </span>
            </div>

            <button
              type="submit"
              disabled={isGenerating}
              className="w-full py-3 rounded-xl bg-white text-black hover:bg-zinc-200 font-black text-xs sm:text-sm shadow-md flex items-center justify-center gap-2 transition-all active:scale-95"
            >
              <Sparkles className={`w-4 h-4 text-indigo-600 ${isGenerating ? 'animate-spin' : ''}`} />
              <span>{isGenerating ? 'Synthesizing Optimal Offers...' : 'Generate High-Converting Offers'}</span>
            </button>
          </form>

          {strategyNote && (
            <div className="mt-4 p-3.5 rounded-xl bg-[#18181B] border border-[#262626] text-xs space-y-1.5">
              <span className="font-black uppercase tracking-wider text-indigo-300 flex items-center gap-1">
                <TrendingUp className="w-3.5 h-3.5 text-emerald-400" /> AI Strategy Rationale:
              </span>
              <p className="text-zinc-300 leading-relaxed font-normal">{strategyNote}</p>
            </div>
          )}
        </div>

        {/* Generated & Active Offers List (2 Cols) */}
        <div className="lg:col-span-2 rounded-2xl border border-[#262626] bg-[#121212] p-5 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-[#262626]">
            <div>
              <h3 className="text-sm font-black text-white uppercase tracking-wider">Active Promotional Matrix</h3>
              <p className="text-xs text-zinc-400">
                These dynamic codes are recognized and applied by the live AI Shopping Concierge
              </p>
            </div>
            <span className="text-xs text-zinc-400 font-mono font-bold">
              Total Offers: {offers.length}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {offers.map((offer) => (
              <div
                key={offer.id}
                className={`p-4 rounded-xl border flex flex-col justify-between transition-all ${
                  offer.status === 'ACTIVE'
                    ? 'border-[#262626] bg-[#18181B] shadow-md'
                    : 'border-[#262626]/50 bg-[#121212] opacity-60'
                }`}
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-widest ${
                        offer.type === 'BUNDLE_PERK'
                          ? 'bg-purple-500/20 text-purple-300 border border-purple-500/30'
                          : offer.type === 'FREE_GIFT'
                          ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                          : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                      }`}
                    >
                      {offer.type.replace('_', ' ')}
                    </span>
                    <span
                      className={`text-[10px] font-black tracking-wider uppercase px-2 py-0.5 rounded-full ${
                        offer.status === 'ACTIVE'
                          ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                          : 'bg-zinc-800 text-zinc-500'
                      }`}
                    >
                      {offer.status}
                    </span>
                  </div>

                  <div>
                    <h4 className="text-sm font-black text-white leading-snug">{offer.title}</h4>
                    <p className="text-xs text-emerald-400 font-bold mt-0.5">{offer.discountValue}</p>
                  </div>

                  {/* Coupon Code Pill */}
                  <div className="p-2 rounded-lg bg-[#0A0A0A] border border-[#262626] flex items-center justify-between">
                    <span className="font-mono font-black text-indigo-300 text-xs tracking-wider">
                      {offer.code}
                    </span>
                    <button
                      onClick={() => copyCoupon(offer.code)}
                      className="p-1 text-zinc-400 hover:text-white transition-colors"
                      title="Copy Coupon Code"
                    >
                      {copiedCode === offer.code ? (
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                    </button>
                  </div>

                  <div className="text-[11px] text-zinc-300 space-y-1">
                    <div>
                      Min Order: <strong className="text-white font-bold">₹{offer.minOrderValue.toLocaleString('en-IN')}</strong>
                    </div>
                    <div className="truncate text-zinc-400">
                      Eligible: {offer.suggestedProducts.join(', ')}
                    </div>
                  </div>
                </div>

                {/* Card Footer: Projections & Toggle */}
                <div className="mt-4 pt-3 border-t border-[#262626] flex items-center justify-between text-[11px]">
                  <div>
                    <span className="text-zinc-400">Est. Lift: </span>
                    <strong className="text-emerald-400 font-bold">{offer.estimatedRevenueLift}</strong>
                  </div>

                  <button
                    onClick={() => onToggleOfferStatus(offer.id)}
                    className={`px-2.5 py-1.5 rounded-lg text-xs font-black transition-all ${
                      offer.status === 'ACTIVE'
                        ? 'bg-rose-500/10 text-rose-300 border border-rose-500/30 hover:bg-rose-500/20'
                        : 'bg-emerald-600 text-white hover:bg-emerald-500 shadow-sm'
                    }`}
                  >
                    {offer.status === 'ACTIVE' ? 'Pause Offer' : 'Activate to Store'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

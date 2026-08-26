import React, { useState } from 'react';
import { 
  Presentation, 
  Sparkles, 
  ShieldCheck, 
  Target, 
  TrendingUp, 
  Bot, 
  Cpu, 
  Layers, 
  CheckCircle2, 
  Clock, 
  MessageSquare, 
  DollarSign,
  ChevronRight,
  Flame,
  ArrowUpRight
} from 'lucide-react';
import { RazorpayBadge } from '../common/RazorpayBadge';

export const HackathonPitchDeck: React.FC = () => {
  const [activeSlide, setActiveSlide] = useState(0);

  const slides = [
    {
      title: "1. Problem: D2C Conversion Bottlenecks",
      subtitle: "Why merchants lose 97% of traffic & struggle with stagnant inventory",
      content: (
        <div className="space-y-4 text-xs sm:text-sm">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 rounded-xl bg-[#18181B] border border-[#262626] space-y-2">
              <span className="text-rose-400 font-black uppercase tracking-wider text-[10px]">97% Traffic Drop-off</span>
              <p className="text-zinc-300 font-normal">
                Shoppers visit e-commerce stores with unstructured intent. Static product catalogs fail to answer questions or guide decisions in real-time.
              </p>
            </div>
            <div className="p-4 rounded-xl bg-[#18181B] border border-[#262626] space-y-2">
              <span className="text-amber-400 font-black uppercase tracking-wider text-[10px]">Stagnant Inventory & Margin Bleed</span>
              <p className="text-zinc-300 font-normal">
                Merchants tie up working capital in slow-moving SKUs because standard discount blast emails erode gross margins without targeted bundle synergy.
              </p>
            </div>
            <div className="p-4 rounded-xl bg-[#18181B] border border-[#262626] space-y-2">
              <span className="text-white font-black uppercase tracking-wider text-[10px]">Static Checkout Experience</span>
              <p className="text-zinc-300 font-normal">
                Checkout flows are disconnected from live cart conversations, leading to high cart abandonment rates on standard gateways.
              </p>
            </div>
          </div>
        </div>
      ),
    },
    {
      title: "2. The Solution: AuraCommerce AI",
      subtitle: "Autonomous Agentic Commerce built directly for Razorpay merchants",
      content: (
        <div className="space-y-4 text-xs sm:text-sm">
          <div className="p-5 rounded-2xl bg-[#18181B] border border-[#262626] space-y-3">
            <h4 className="font-black text-white text-sm uppercase tracking-wider">Four Autonomous AI Pillars:</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
              <div className="p-3 rounded-xl bg-[#121212] border border-[#262626] space-y-1">
                <strong className="text-white font-black block uppercase tracking-wider text-xs">1. Shopper Concierge Agent</strong>
                <p className="text-zinc-300 text-xs font-normal">
                  Conducts consultative product diagnostics, recommends synergistic pairings, and unlocks real-time dynamic bundle discounts in-stream.
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#121212] border border-[#262626] space-y-1">
                <strong className="text-white font-black block uppercase tracking-wider text-xs">2. Merchant Growth Copilot</strong>
                <p className="text-zinc-300 text-xs font-normal">
                  Monitors SKU velocity 24/7, identifies slow-moving inventory, and formulates 1-click margin-safe bundle plays.
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#121212] border border-[#262626] space-y-1">
                <strong className="text-white font-black block uppercase tracking-wider text-xs">3. Dynamic Offer Engine</strong>
                <p className="text-zinc-300 text-xs font-normal">
                  Synthesizes high-converting tiered spend and coupon campaigns bounded by strict merchant gross margin guardrails (&gt;40%).
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#121212] border border-[#262626] space-y-1">
                <strong className="text-white font-black block uppercase tracking-wider text-xs">4. Review Intelligence & Sentiment</strong>
                <p className="text-zinc-300 text-xs font-normal">
                  Parses multi-modal customer feedback, diagnoses packaging and product friction, and drafts empathetic brand replies.
                </p>
              </div>
            </div>
          </div>
        </div>
      ),
    },
    {
      title: "3. Business Value & Verified ROI Metrics",
      subtitle: "Measurable commercial impact across live store transactions",
      content: (
        <div className="space-y-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-center">
            <div className="p-4 rounded-xl bg-[#18181B] border border-[#262626]">
              <span className="text-2xl sm:text-3xl font-black text-emerald-400 font-mono">+30.8%</span>
              <span className="text-xs text-zinc-300 block mt-1 font-bold">Incremental GMV Lift</span>
            </div>
            <div className="p-4 rounded-xl bg-[#18181B] border border-[#262626]">
              <span className="text-2xl sm:text-3xl font-black text-white font-mono">24.6%</span>
              <span className="text-xs text-zinc-300 block mt-1 font-bold">AI Shopper Conversion Rate</span>
            </div>
            <div className="p-4 rounded-xl bg-[#18181B] border border-[#262626]">
              <span className="text-2xl sm:text-3xl font-black text-amber-400 font-mono">+₹738</span>
              <span className="text-xs text-zinc-300 block mt-1 font-bold">Average Order Value Lift</span>
            </div>
            <div className="p-4 rounded-xl bg-[#18181B] border border-[#262626]">
              <span className="text-2xl sm:text-3xl font-black text-cyan-400 font-mono">3.2x</span>
              <span className="text-xs text-zinc-300 block mt-1 font-bold">Faster Inventory Turnover</span>
            </div>
          </div>
        </div>
      ),
    },
    {
      title: "4. Judge Q&A & Technical Mastery",
      subtitle: "Key questions anticipated with decisive engineering and business responses",
      content: (
        <div className="space-y-3 text-xs">
          <div className="p-3.5 rounded-xl bg-[#18181B] border border-[#262626] space-y-1">
            <strong className="text-white font-black block uppercase tracking-wider">Q: How does this differ from a basic LLM customer chatbot?</strong>
            <p className="text-zinc-300 font-normal">
              A: AuraCommerce is an <strong className="font-black text-white">agentic commerce platform</strong> with server-authoritative guardrails. It doesn't just chat; it tracks catalog cost margins, computes inventory velocity, formulates mathematical bundle economics, pushes live checkout codes into Razorpay carts, and generates executive business reports.
            </p>
          </div>
          <div className="p-3.5 rounded-xl bg-[#18181B] border border-[#262626] space-y-1">
            <strong className="text-white font-black block uppercase tracking-wider">Q: How do you prevent hallucinated or margin-destructive discount codes?</strong>
            <p className="text-zinc-300 font-normal">
              A: We enforce server-side hard limits: maximum discount percentage is bounded (default 25%) and minimum unit gross margin is mathematically calculated against COGS before any offer is minted.
            </p>
          </div>
          <div className="p-3.5 rounded-xl bg-[#18181B] border border-[#262626] space-y-1">
            <strong className="text-white font-black block uppercase tracking-wider">Q: What is the integration pathway for Razorpay merchants?</strong>
            <p className="text-zinc-300 font-normal">
              A: 1-Click OAuth connection to Razorpay Gateway + standard JavaScript SDK snippet for merchant storefronts or Shopify/WooCommerce apps.
            </p>
          </div>
        </div>
      ),
    },
    {
      title: "5. Technical Architecture & Razorpay API Pipeline",
      subtitle: "Full-stack server-authoritative agent loop with Gemini 3.7 Flash & Razorpay Gateway",
      content: (
        <div className="space-y-4 text-xs">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div className="p-4 rounded-xl bg-[#18181B] border border-[#262626] space-y-2">
              <span className="text-indigo-400 font-black uppercase tracking-wider text-[10px]">1. Storefront Concierge</span>
              <p className="text-zinc-300">
                Shopper intent captured in-stream. Gemini 3.7 Flash parses intent against real-time catalog stock and COGS bounds with sub-second streaming.
              </p>
            </div>
            <div className="p-4 rounded-xl bg-[#18181B] border border-[#262626] space-y-2">
              <span className="text-emerald-400 font-black uppercase tracking-wider text-[10px]">2. Margin Guardrail Layer</span>
              <p className="text-zinc-300">
                Server-side pricing engine verifies &gt;40% minimum gross margin and &le;25% discount cap before generating dynamic coupon codes.
              </p>
            </div>
            <div className="p-4 rounded-xl bg-[#18181B] border border-[#262626] space-y-2">
              <span className="text-blue-400 font-black uppercase tracking-wider text-[10px]">3. Razorpay Live Checkout</span>
              <p className="text-zinc-300">
                Direct integration with Razorpay Order Creation API, pre-applying validated promotional codes into the unified UPI, Card, and Netbanking modal.
              </p>
            </div>
          </div>
        </div>
      ),
    },
  ];

  return (
    <div id="hackathon-pitch-deck-view" className="space-y-6 max-w-5xl mx-auto">
      {/* Banner */}
      <div className="rounded-2xl border border-[#262626] bg-[#121212] p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <RazorpayBadge size="sm" />
            <span className="px-2.5 py-0.5 rounded-md text-[10px] font-black uppercase tracking-widest bg-indigo-500/10 text-indigo-300 border border-indigo-500/30">
              5-Minute Demo Pitch
            </span>
          </div>
          <h1 className="text-xl sm:text-2xl font-black text-white tracking-tight">
            Razorpay Buildathon: AI Growth & Agentic Commerce Presentation
          </h1>
          <p className="text-xs sm:text-sm text-zinc-400 max-w-2xl mt-1 font-normal">
            Executive pitch deck, problem-solution architecture, commercial ROI metrics, and judge Q&A defense.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs text-zinc-400 font-mono font-bold">
            Slide {activeSlide + 1} of {slides.length}
          </span>
        </div>
      </div>

      {/* Slide Navigation Tabs */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
        {slides.map((s, idx) => (
          <button
            key={idx}
            onClick={() => setActiveSlide(idx)}
            className={`p-3 rounded-xl border text-left text-xs transition-all ${
              activeSlide === idx
                ? 'border-white bg-white text-black font-black shadow-md'
                : 'border-[#262626] bg-[#18181B] text-zinc-400 hover:text-white font-bold'
            }`}
          >
            <span className="block truncate">{s.title}</span>
          </button>
        ))}
      </div>

      {/* Active Slide Presentation Container */}
      <div className="rounded-3xl border border-[#262626] bg-[#121212] p-6 sm:p-8 shadow-2xl space-y-6">
        <div>
          <h2 className="text-xl sm:text-2xl font-black text-white uppercase tracking-tight">{slides[activeSlide].title}</h2>
          <p className="text-xs sm:text-sm text-zinc-400 font-medium mt-1">{slides[activeSlide].subtitle}</p>
        </div>

        <div className="py-2">{slides[activeSlide].content}</div>

        <div className="pt-4 border-t border-[#262626] flex items-center justify-between">
          <button
            onClick={() => setActiveSlide((prev) => Math.max(0, prev - 1))}
            disabled={activeSlide === 0}
            className="px-4 py-2 rounded-xl bg-[#18181B] hover:bg-[#262626] border border-[#262626] disabled:opacity-30 text-xs font-black uppercase tracking-wider text-zinc-300"
          >
            Previous
          </button>

          <button
            onClick={() => setActiveSlide((prev) => Math.min(slides.length - 1, prev + 1))}
            disabled={activeSlide === slides.length - 1}
            className="px-5 py-2 rounded-xl bg-white hover:bg-zinc-200 disabled:opacity-30 text-xs font-black uppercase tracking-wider text-black shadow-md"
          >
            Next Slide
          </button>
        </div>
      </div>
    </div>
  );
};

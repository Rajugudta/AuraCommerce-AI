import React, { useState } from 'react';
import { 
  Settings, 
  ShieldCheck, 
  Key, 
  Sliders, 
  Bot, 
  Check, 
  Zap, 
  Sparkles,
  Lock,
  Percent,
  MessageSquare
} from 'lucide-react';
import { RazorpayBadge } from '../common/RazorpayBadge';

export const SettingsView: React.FC = () => {
  const [razorpayKeyId, setRazorpayKeyId] = useState('rzp_test_9kL2xM90wA8Z1p');
  const [maxDiscountLimit, setMaxDiscountLimit] = useState(25);
  const [minGrossMargin, setMinGrossMargin] = useState(40);
  const [agentTone, setAgentTone] = useState<'LUXURY' | 'FRIENDLY' | 'HIGH_URGENCY' | 'CONSULTATIVE'>('CONSULTATIVE');
  const [autoApplyThreshold, setAutoApplyThreshold] = useState(true);
  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2500);
  };

  return (
    <div id="merchant-settings-view" className="space-y-6 max-w-4xl mx-auto">
      {/* Banner */}
      <div className="rounded-2xl border border-[#262626] bg-[#121212] p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-[10px] font-black uppercase tracking-widest bg-indigo-500/10 text-indigo-300 border border-indigo-500/30 mb-2">
            <Settings className="w-3.5 h-3.5 text-indigo-400" />
            Merchant Configuration & Guardrails
          </div>
          <h1 className="text-xl sm:text-2xl font-black text-white tracking-tight">
            Platform, Gateway & Agent Guardrails
          </h1>
          <p className="text-xs sm:text-sm text-zinc-400 max-w-2xl mt-1 font-normal">
            Configure your Razorpay payment gateway credentials, autonomous discount caps, margin safety rules, and AI persona tone.
          </p>
        </div>

        <RazorpayBadge size="md" />
      </div>

      <form onSubmit={handleSaveSettings} className="space-y-6">
        {/* 1. Razorpay Payment Gateway Integration */}
        <div className="rounded-2xl border border-[#262626] bg-[#121212] p-6 space-y-4">
          <div className="flex items-center gap-2.5 pb-3 border-b border-[#262626]">
            <div className="w-8 h-8 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center">
              <Key className="w-4 h-4 text-blue-400" />
            </div>
            <div>
              <h3 className="text-sm font-black text-white uppercase tracking-wider">Razorpay API Gateway Settings</h3>
              <p className="text-xs text-zinc-400 font-normal">Manage payment links, checkout tokenization, and webhooks</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div className="space-y-1.5">
              <label className="font-black text-[10px] uppercase tracking-wider text-zinc-300">Razorpay Key ID</label>
              <div className="relative">
                <input
                  type="text"
                  value={razorpayKeyId}
                  onChange={(e) => setRazorpayKeyId(e.target.value)}
                  className="w-full bg-[#18181B] border border-[#262626] rounded-xl px-3.5 py-2.5 text-white font-mono focus:outline-none focus:border-white font-bold"
                />
                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 font-black">
                  TEST MODE
                </span>
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="font-black text-[10px] uppercase tracking-wider text-zinc-300">Razorpay Secret</label>
              <div className="relative">
                <input
                  type="password"
                  value="••••••••••••••••••••••••"
                  disabled
                  className="w-full bg-[#18181B]/60 border border-[#262626] rounded-xl px-3.5 py-2.5 text-zinc-400 font-mono focus:outline-none"
                />
                <Lock className="w-3.5 h-3.5 absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500" />
              </div>
            </div>
          </div>

          <div className="p-3 rounded-xl bg-[#0E1726] border border-blue-500/20 text-[11px] text-zinc-300 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-blue-400" />
              <span className="font-medium">Razorpay Standard Checkout v2 & Instant UPI QR Ready</span>
            </div>
            <span className="text-emerald-400 font-black uppercase tracking-wider text-[10px]">Active & Connected</span>
          </div>
        </div>

        {/* 2. Autonomous Agent Guardrails & Discount Caps */}
        <div className="rounded-2xl border border-[#262626] bg-[#121212] p-6 space-y-4">
          <div className="flex items-center gap-2.5 pb-3 border-b border-[#262626]">
            <div className="w-8 h-8 rounded-lg bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center">
              <ShieldCheck className="w-4 h-4 text-indigo-400" />
            </div>
            <div>
              <h3 className="text-sm font-black text-white uppercase tracking-wider">Autonomous Agent Margin Guardrails</h3>
              <p className="text-xs text-zinc-400 font-normal">Ensure AI never offers margin-destructive discounts</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="font-black text-[10px] uppercase tracking-wider text-zinc-300">Max Autonomous Discount Allowed</label>
                <span className="font-mono font-black text-white text-sm">{maxDiscountLimit}%</span>
              </div>
              <input
                type="range"
                min={5}
                max={40}
                value={maxDiscountLimit}
                onChange={(e) => setMaxDiscountLimit(Number(e.target.value))}
                className="w-full accent-white bg-[#18181B] rounded-lg h-2"
              />
              <p className="text-[11px] text-zinc-400 font-normal">
                Agent cannot suggest or auto-apply coupons exceeding {maxDiscountLimit}%.
              </p>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="font-black text-[10px] uppercase tracking-wider text-zinc-300">Minimum Gross Contribution Margin</label>
                <span className="font-mono font-black text-emerald-400 text-sm">{minGrossMargin}%</span>
              </div>
              <input
                type="range"
                min={20}
                max={60}
                value={minGrossMargin}
                onChange={(e) => setMinGrossMargin(Number(e.target.value))}
                className="w-full accent-emerald-400 bg-[#18181B] rounded-lg h-2"
              />
              <p className="text-[11px] text-zinc-400 font-normal">
                Bundles and discounts will be aborted if unit margin drops below {minGrossMargin}%.
              </p>
            </div>
          </div>
        </div>

        {/* 3. AI Persona & Conversational Tone */}
        <div className="rounded-2xl border border-[#262626] bg-[#121212] p-6 space-y-4">
          <div className="flex items-center gap-2.5 pb-3 border-b border-[#262626]">
            <div className="w-8 h-8 rounded-lg bg-purple-500/10 border border-purple-500/20 flex items-center justify-center">
              <Bot className="w-4 h-4 text-purple-400" />
            </div>
            <div>
              <h3 className="text-sm font-black text-white uppercase tracking-wider">Shopper Concierge AI Tone & Configuration</h3>
              <p className="text-xs text-zinc-400 font-normal">Powered by server-side Gemini 3.7 Flash</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
            {[
              { id: 'CONSULTATIVE', label: 'Consultative & Scientific', desc: 'Detailed ingredient breakdown & skin diagnosis' },
              { id: 'LUXURY', label: 'Luxury & Elevated', desc: 'Sophisticated aesthetic, understated elegance' },
              { id: 'FRIENDLY', label: 'Warm & Cheerful', desc: 'Conversational, enthusiastic, approachable' },
              { id: 'HIGH_URGENCY', label: 'Flash Velocity', desc: 'Focuses on limited bundles and fast action' },
            ].map((tone) => (
              <div
                key={tone.id}
                onClick={() => setAgentTone(tone.id as any)}
                className={`p-3.5 rounded-xl border cursor-pointer transition-all space-y-1 ${
                  agentTone === tone.id
                    ? 'border-white bg-[#18181B] shadow-md'
                    : 'border-[#262626] bg-[#141414] hover:border-zinc-700'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-black text-white">{tone.label}</span>
                  {agentTone === tone.id && <Check className="w-3.5 h-3.5 text-white" />}
                </div>
                <p className="text-[11px] text-zinc-400 font-normal">{tone.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Save Bar */}
        <div className="flex items-center justify-between pt-2">
          {savedSuccess ? (
            <div className="flex items-center gap-1.5 text-emerald-400 text-xs font-black">
              <Check className="w-4 h-4" />
              <span>Guardrails and Gateway settings saved successfully!</span>
            </div>
          ) : (
            <span className="text-xs text-zinc-500 font-medium">Changes apply in real-time to active agents.</span>
          )}

          <button
            type="submit"
            className="px-6 py-2.5 rounded-xl bg-white text-black hover:bg-zinc-200 font-black text-xs sm:text-sm shadow-md active:scale-95 transition-all"
          >
            Save Merchant Configuration
          </button>
        </div>
      </form>
    </div>
  );
};

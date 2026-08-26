import React from 'react';
import { Sparkles, ShieldCheck } from 'lucide-react';

export const RazorpayBadge: React.FC<{ size?: 'sm' | 'md' }> = ({ size = 'sm' }) => {
  return (
    <div
      id="razorpay-track-badge"
      className={`inline-flex items-center gap-1.5 rounded-full font-medium border border-blue-500/20 bg-blue-500/10 text-blue-400 ${
        size === 'sm' ? 'px-2.5 py-0.5 text-xs' : 'px-3 py-1 text-sm'
      }`}
    >
      <ShieldCheck className="w-3.5 h-3.5 text-blue-400" />
      <span className="font-semibold tracking-wide">Razorpay Buildathon</span>
      <span className="opacity-40">•</span>
      <span className="inline-flex items-center gap-1 text-blue-300">
        <Sparkles className="w-3 h-3 text-cyan-400" />
        AI Growth & Agentic Commerce
      </span>
    </div>
  );
};

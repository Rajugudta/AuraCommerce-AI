import React, { useEffect, useState } from 'react';
import { 
  Sparkles, 
  AlertTriangle, 
  CheckCircle2, 
  Info, 
  X, 
  ArrowRight, 
  Zap, 
  Star,
  TrendingUp
} from 'lucide-react';
import { ToastNotification } from '../../types';

interface ToastContainerProps {
  toasts: ToastNotification[];
  onDismiss: (id: string) => void;
}

interface ToastItemProps {
  toast: ToastNotification;
  onDismiss: (id: string) => void;
}

const ToastItem: React.FC<ToastItemProps> = ({ toast, onDismiss }) => {
  const [progress, setProgress] = useState(100);
  const [isPaused, setIsPaused] = useState(false);
  const duration = toast.priority === 'CRITICAL' ? 9000 : 7000;

  // Auto-dismiss timer
  useEffect(() => {
    if (isPaused) return;

    const timer = setTimeout(() => {
      onDismiss(toast.id);
    }, duration);

    return () => clearTimeout(timer);
  }, [isPaused, duration, onDismiss, toast.id]);

  // Smooth progress bar decrement
  useEffect(() => {
    if (isPaused) return;

    const startTime = Date.now();
    const interval = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const remaining = Math.max(0, 100 - (elapsed / duration) * 100);
      setProgress(remaining);
    }, 50);

    return () => clearInterval(interval);
  }, [isPaused, duration]);

  // Styles and icons based on type
  const isCriticalReview = toast.type === 'critical_review';
  const isRecommendation = toast.type === 'recommendation';
  const isSuccess = toast.type === 'success';

  return (
    <div
      id={`toast-${toast.id}`}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className={`relative w-full max-w-md overflow-hidden rounded-2xl border shadow-2xl backdrop-blur-xl transition-all duration-300 transform translate-y-0 opacity-100 ${
        isCriticalReview
          ? 'bg-[#18181B] border-rose-500/40 shadow-rose-950/30'
          : isRecommendation
          ? 'bg-[#18181B] border-indigo-500/40 shadow-indigo-950/30'
          : isSuccess
          ? 'bg-[#18181B] border-emerald-500/40 shadow-emerald-950/30'
          : 'bg-[#18181B] border-[#262626] shadow-black/40'
      }`}
    >
      {/* Top Accent Strip */}
      <div
        className={`h-1 w-full ${
          isCriticalReview
            ? 'bg-gradient-to-r from-rose-500 via-amber-500 to-rose-600 animate-pulse'
            : isRecommendation
            ? 'bg-gradient-to-r from-indigo-500 via-sky-400 to-emerald-400'
            : isSuccess
            ? 'bg-gradient-to-r from-emerald-500 to-teal-400'
            : 'bg-zinc-600'
        }`}
      />

      <div className="p-4 space-y-3">
        {/* Header Row */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2.5">
            {isCriticalReview ? (
              <div className="w-8 h-8 rounded-xl bg-rose-500/20 text-rose-400 border border-rose-500/30 flex items-center justify-center flex-shrink-0 animate-bounce">
                <AlertTriangle className="w-4 h-4" />
              </div>
            ) : isRecommendation ? (
              <div className="w-8 h-8 rounded-xl bg-indigo-500/20 text-indigo-400 border border-indigo-500/30 flex items-center justify-center flex-shrink-0">
                <Sparkles className="w-4 h-4" />
              </div>
            ) : isSuccess ? (
              <div className="w-8 h-8 rounded-xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 flex items-center justify-center flex-shrink-0">
                <CheckCircle2 className="w-4 h-4" />
              </div>
            ) : (
              <div className="w-8 h-8 rounded-xl bg-zinc-800 text-zinc-300 border border-zinc-700 flex items-center justify-center flex-shrink-0">
                <Info className="w-4 h-4" />
              </div>
            )}

            <div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-sm text-white tracking-tight">
                  {toast.title}
                </span>
                {toast.priority && (
                  <span
                    className={`px-1.5 py-0.5 rounded text-[9px] font-black uppercase tracking-wider ${
                      toast.priority === 'CRITICAL'
                        ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
                        : toast.priority === 'HIGH'
                        ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                        : 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/40'
                    }`}
                  >
                    {toast.priority}
                  </span>
                )}
              </div>
              <span className="text-[10px] text-zinc-400 font-mono">
                {toast.timestamp}
              </span>
            </div>
          </div>

          <button
            onClick={() => onDismiss(toast.id)}
            className="p-1 rounded-lg text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800 transition-colors"
            title="Dismiss alert"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Message Body */}
        <p className="text-xs text-zinc-300 leading-relaxed font-normal">
          {toast.message}
        </p>

        {/* Rich Metadata Badges if present */}
        {isCriticalReview && toast.meta?.rating && (
          <div className="flex items-center gap-2 text-xs py-1 px-2.5 rounded-lg bg-rose-500/10 border border-rose-500/20 text-rose-300">
            <div className="flex items-center gap-0.5 text-amber-400">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-3 h-3 ${
                    i < (toast.meta?.rating || 1) ? 'fill-amber-400 text-amber-400' : 'text-zinc-600'
                  }`}
                />
              ))}
            </div>
            <span className="font-bold text-[11px]">Negative Review Sentiment</span>
          </div>
        )}

        {isRecommendation && toast.meta?.lift && (
          <div className="flex items-center gap-1.5 text-xs py-1 px-2.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-300">
            <TrendingUp className="w-3.5 h-3.5" />
            <span className="font-mono font-bold text-[11px]">
              Expected Lift: {toast.meta.lift}
            </span>
          </div>
        )}

        {/* Action Button */}
        {toast.onAction && toast.actionLabel && (
          <div className="pt-1 flex items-center justify-end">
            <button
              onClick={() => {
                toast.onAction?.();
                onDismiss(toast.id);
              }}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all shadow-md ${
                isCriticalReview
                  ? 'bg-rose-600 text-white hover:bg-rose-500 shadow-rose-600/20'
                  : isRecommendation
                  ? 'bg-indigo-600 text-white hover:bg-indigo-500 shadow-indigo-600/20'
                  : 'bg-white text-black hover:bg-zinc-200'
              }`}
            >
              {isRecommendation && <Zap className="w-3.5 h-3.5" />}
              <span>{toast.actionLabel}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>

      {/* Auto-dismiss progress bar */}
      <div className="h-1 w-full bg-zinc-800">
        <div
          className={`h-full transition-all duration-75 ease-linear ${
            isCriticalReview
              ? 'bg-rose-500'
              : isRecommendation
              ? 'bg-indigo-500'
              : isSuccess
              ? 'bg-emerald-500'
              : 'bg-zinc-400'
          }`}
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
};

export const ToastContainer: React.FC<ToastContainerProps> = ({ toasts, onDismiss }) => {
  if (!toasts || toasts.length === 0) return null;

  return (
    <div
      id="global-toast-container"
      className="fixed bottom-5 right-5 z-50 flex flex-col gap-3 max-w-sm sm:max-w-md w-full pointer-events-none px-4 sm:px-0"
    >
      {toasts.map((toast) => (
        <div key={toast.id} className="pointer-events-auto">
          <ToastItem toast={toast} onDismiss={onDismiss} />
        </div>
      ))}
    </div>
  );
};

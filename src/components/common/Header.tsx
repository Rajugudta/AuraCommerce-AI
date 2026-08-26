import React from 'react';
import { 
  ShoppingBag, 
  Sparkles, 
  Presentation, 
  Layers, 
  Sun, 
  Moon, 
  ArrowUpRight, 
  Activity, 
  CircleDot
} from 'lucide-react';
import { AppMode, DashboardTab, StoreMetrics, ToastNotification } from '../../types';
import { RazorpayBadge } from './RazorpayBadge';
import { NotificationBell } from './NotificationBell';

interface HeaderProps {
  currentMode: AppMode;
  onModeChange: (mode: AppMode) => void;
  metrics: StoreMetrics;
  isDarkMode: boolean;
  onToggleDarkMode: () => void;
  cartCount: number;
  notifications?: ToastNotification[];
  onDismissNotification?: (id: string) => void;
  onClearAllNotifications?: () => void;
  onNavigateTab?: (tab: DashboardTab) => void;
  onTriggerTestRecommendation?: () => void;
  onTriggerTestCriticalReview?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentMode,
  onModeChange,
  metrics,
  isDarkMode,
  onToggleDarkMode,
  cartCount,
  notifications = [],
  onDismissNotification = () => {},
  onClearAllNotifications = () => {},
  onNavigateTab = () => {},
  onTriggerTestRecommendation = () => {},
  onTriggerTestCriticalReview = () => {},
}) => {
  return (
    <header
      id="main-app-header"
      className="sticky top-0 z-40 w-full border-b backdrop-blur-xl transition-colors duration-200 border-[#262626] bg-[#0A0A0A]/90"
    >
      {/* Top Banner / Ticker */}
      <div className="hidden md:flex items-center justify-between px-6 py-2 text-xs border-b border-[#262626]/80 bg-[#121212] text-zinc-400">
        <div className="flex items-center gap-4">
          <RazorpayBadge size="sm" />
          <div className="flex items-center gap-1.5 text-emerald-400">
            <CircleDot className="w-2.5 h-2.5 animate-pulse text-emerald-400" />
            <span className="font-mono text-[11px] uppercase tracking-wider font-bold">Autonomous Agent: Active</span>
          </div>
          <span className="hidden lg:inline text-zinc-600">|</span>
          <span className="hidden lg:inline text-zinc-300 font-mono text-xs">
            GMV Lift: <strong className="text-emerald-400 font-black">+30.8%</strong> (₹{(((metrics?.aiAttributedGmv ?? 765400) / 100000)).toFixed(2)}L AI-Attributed)
          </span>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-zinc-400">
            Store: <span className="text-[#EDEDED] font-bold">Aura Botanics D2C</span>
          </span>
          <span className="text-zinc-600">•</span>
          <span className="text-zinc-400 font-mono text-xs">Gateway: Razorpay Live v2</span>
        </div>
      </div>

      {/* Main Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => onModeChange('merchant')}
            className="flex items-center gap-2.5 text-left group focus:outline-none"
            id="brand-logo-btn"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-blue-600 to-sky-400 flex items-center justify-center shadow-lg shadow-indigo-500/20 group-hover:scale-105 transition-transform duration-200 border border-white/10">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-black text-lg tracking-tight text-white">
                  AuraCommerce<span className="text-indigo-400">.ai</span>
                </span>
                <span className="px-1.5 py-0.5 rounded text-[10px] font-extrabold tracking-wider bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 uppercase">
                  PRO
                </span>
              </div>
              <p className="text-[11px] font-medium text-zinc-400 hidden sm:block tracking-tight">
                AI Growth & Agentic Commerce Engine
              </p>
            </div>
          </button>
        </div>

        {/* Mode Navigation Tabs */}
        <nav className="flex items-center p-1 rounded-xl bg-[#121212] border border-[#262626]" id="app-mode-navigation">
          <button
            id="nav-merchant-mode"
            onClick={() => onModeChange('merchant')}
            className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-bold tracking-tight transition-all duration-200 ${
              currentMode === 'merchant'
                ? 'bg-white text-black shadow-md shadow-white/10'
                : 'text-zinc-400 hover:text-zinc-100 hover:bg-[#1C1C1E]'
            }`}
          >
            <Activity className="w-4 h-4" />
            <span>Merchant Control</span>
          </button>

          <button
            id="nav-storefront-mode"
            onClick={() => onModeChange('storefront')}
            className={`relative flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-bold tracking-tight transition-all duration-200 ${
              currentMode === 'storefront'
                ? 'bg-white text-black shadow-md shadow-white/10'
                : 'text-zinc-400 hover:text-zinc-100 hover:bg-[#1C1C1E]'
            }`}
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Live Storefront</span>
            {cartCount > 0 && (
              <span className="w-5 h-5 rounded-full bg-emerald-500 text-zinc-950 text-[11px] font-black flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>

          <button
            id="nav-pitch-mode"
            onClick={() => onModeChange('pitch')}
            className={`hidden md:flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-bold tracking-tight transition-all duration-200 ${
              currentMode === 'pitch'
                ? 'bg-white text-black shadow-md shadow-white/10'
                : 'text-zinc-400 hover:text-zinc-100 hover:bg-[#1C1C1E]'
            }`}
          >
            <Presentation className="w-4 h-4 text-amber-400" />
            <span>Pitch & Demo</span>
          </button>

          <button
            id="nav-architecture-mode"
            onClick={() => onModeChange('architecture')}
            className={`hidden lg:flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-bold tracking-tight transition-all duration-200 ${
              currentMode === 'architecture'
                ? 'bg-white text-black shadow-md shadow-white/10'
                : 'text-zinc-400 hover:text-zinc-100 hover:bg-[#1C1C1E]'
            }`}
          >
            <Layers className="w-4 h-4 text-cyan-400" />
            <span>Architecture & API</span>
          </button>
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2.5">
          <NotificationBell
            notifications={notifications}
            onDismissNotification={onDismissNotification}
            onClearAll={onClearAllNotifications}
            onNavigateTab={onNavigateTab}
            onSwitchMode={onModeChange}
            onTriggerTestRecommendation={onTriggerTestRecommendation}
            onTriggerTestCriticalReview={onTriggerTestCriticalReview}
          />

          <button
            id="toggle-dark-mode-btn"
            onClick={onToggleDarkMode}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-[#262626] bg-[#121212] text-zinc-300 hover:text-white hover:bg-[#1C1C1E] transition-all text-xs font-semibold"
            title={isDarkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
            aria-label={isDarkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
          >
            {isDarkMode ? (
              <>
                <Sun className="w-4 h-4 text-amber-400" />
                <span className="hidden sm:inline">Light</span>
              </>
            ) : (
              <>
                <Moon className="w-4 h-4 text-indigo-500" />
                <span className="hidden sm:inline">Dark</span>
              </>
            )}
          </button>

          {currentMode !== 'storefront' ? (
            <button
              id="header-try-shopper-btn"
              onClick={() => onModeChange('storefront')}
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold tracking-tight bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 hover:bg-emerald-500/20 transition-all"
            >
              <span>Test Shopper AI</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          ) : (
            <button
              id="header-back-merchant-btn"
              onClick={() => onModeChange('merchant')}
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold tracking-tight bg-indigo-500/10 text-indigo-400 border border-indigo-500/30 hover:bg-indigo-500/20 transition-all"
            >
              <span>Back to Merchant</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>
    </header>
  );
};

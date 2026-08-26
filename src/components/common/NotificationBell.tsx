import React, { useState, useRef, useEffect } from 'react';
import { 
  Bell, 
  Sparkles, 
  AlertTriangle, 
  CheckCircle2, 
  Info, 
  Trash2, 
  ExternalLink,
  ChevronRight,
  ShieldAlert,
  Zap,
  Star
} from 'lucide-react';
import { ToastNotification, DashboardTab, AppMode } from '../../types';

interface NotificationBellProps {
  notifications: ToastNotification[];
  onDismissNotification: (id: string) => void;
  onClearAll: () => void;
  onNavigateTab: (tab: DashboardTab) => void;
  onSwitchMode: (mode: AppMode) => void;
  onTriggerTestRecommendation: () => void;
  onTriggerTestCriticalReview: () => void;
}

export const NotificationBell: React.FC<NotificationBellProps> = ({
  notifications,
  onDismissNotification,
  onClearAll,
  onNavigateTab,
  onSwitchMode,
  onTriggerTestRecommendation,
  onTriggerTestCriticalReview,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [filter, setFilter] = useState<'ALL' | 'RECOMMENDATION' | 'REVIEW'>('ALL');
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const filteredNotifications = notifications.filter((n) => {
    if (filter === 'RECOMMENDATION') return n.type === 'recommendation';
    if (filter === 'REVIEW') return n.type === 'critical_review';
    return true;
  });

  return (
    <div className="relative" ref={dropdownRef}>
      {/* Bell Trigger Button */}
      <button
        id="notification-bell-btn"
        onClick={() => setIsOpen(!isOpen)}
        className="relative p-2 rounded-xl border border-[#262626] bg-[#121212] text-zinc-300 hover:text-white hover:bg-[#1C1C1E] transition-all flex items-center justify-center"
        title="View Notifications & Live AI Alerts"
        aria-label="View Notifications"
      >
        <Bell className="w-4 h-4" />
        {unreadCount > 0 && (
          <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-rose-500 text-white text-[10px] font-black flex items-center justify-center animate-pulse border-2 border-[#0A0A0A]">
            {unreadCount > 9 ? '9+' : unreadCount}
          </span>
        )}
      </button>

      {/* Dropdown Panel */}
      {isOpen && (
        <div
          id="notification-dropdown-panel"
          className="absolute right-0 mt-2 w-80 sm:w-96 rounded-2xl border border-[#262626] bg-[#121212] shadow-2xl backdrop-blur-2xl z-50 overflow-hidden flex flex-col max-h-[520px] animate-in fade-in slide-in-from-top-2 duration-200"
        >
          {/* Header */}
          <div className="p-3.5 border-b border-[#262626] flex items-center justify-between bg-[#18181B]">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-indigo-500/20 text-indigo-400 flex items-center justify-center">
                <Bell className="w-3.5 h-3.5" />
              </div>
              <div>
                <h4 className="text-xs font-black text-white uppercase tracking-wider">
                  Live Merchant Alerts
                </h4>
                <p className="text-[10px] text-zinc-400">
                  {notifications.length} active system event{notifications.length === 1 ? '' : 's'}
                </p>
              </div>
            </div>

            {notifications.length > 0 && (
              <button
                onClick={onClearAll}
                className="text-[11px] font-medium text-zinc-400 hover:text-rose-400 flex items-center gap-1 transition-colors"
                title="Clear all alerts"
              >
                <Trash2 className="w-3 h-3" />
                <span>Clear All</span>
              </button>
            )}
          </div>

          {/* Quick Filter Tabs */}
          <div className="flex items-center gap-1 p-2 border-b border-[#262626] bg-[#141414] text-[11px]">
            <button
              onClick={() => setFilter('ALL')}
              className={`px-2.5 py-1 rounded-lg font-bold transition-all ${
                filter === 'ALL'
                  ? 'bg-zinc-800 text-white'
                  : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              All ({notifications.length})
            </button>
            <button
              onClick={() => setFilter('RECOMMENDATION')}
              className={`px-2.5 py-1 rounded-lg font-bold flex items-center gap-1 transition-all ${
                filter === 'RECOMMENDATION'
                  ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/40'
                  : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              <Sparkles className="w-2.5 h-2.5 text-indigo-400" />
              <span>Growth AI ({notifications.filter(n => n.type === 'recommendation').length})</span>
            </button>
            <button
              onClick={() => setFilter('REVIEW')}
              className={`px-2.5 py-1 rounded-lg font-bold flex items-center gap-1 transition-all ${
                filter === 'REVIEW'
                  ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
                  : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              <AlertTriangle className="w-2.5 h-2.5 text-rose-400" />
              <span>Reviews ({notifications.filter(n => n.type === 'critical_review').length})</span>
            </button>
          </div>

          {/* Notification List Body */}
          <div className="flex-1 overflow-y-auto divide-y divide-[#262626]/50">
            {filteredNotifications.length === 0 ? (
              <div className="p-8 text-center space-y-2">
                <div className="w-10 h-10 rounded-full bg-zinc-800/80 text-zinc-400 mx-auto flex items-center justify-center">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                </div>
                <p className="text-xs font-bold text-zinc-300">All caught up!</p>
                <p className="text-[11px] text-zinc-400">
                  New recommendations and critical review alerts will appear here in real-time.
                </p>
              </div>
            ) : (
              filteredNotifications.map((n) => {
                const isCrit = n.type === 'critical_review';
                const isRec = n.type === 'recommendation';

                return (
                  <div
                    key={n.id}
                    className={`p-3.5 transition-colors flex flex-col gap-2 hover:bg-[#18181B] ${
                      isCrit ? 'bg-rose-950/10' : isRec ? 'bg-indigo-950/10' : ''
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-start gap-2">
                        {isCrit ? (
                          <div className="w-6 h-6 rounded-lg bg-rose-500/20 text-rose-400 flex items-center justify-center flex-shrink-0 mt-0.5">
                            <AlertTriangle className="w-3.5 h-3.5" />
                          </div>
                        ) : isRec ? (
                          <div className="w-6 h-6 rounded-lg bg-indigo-500/20 text-indigo-400 flex items-center justify-center flex-shrink-0 mt-0.5">
                            <Sparkles className="w-3.5 h-3.5" />
                          </div>
                        ) : (
                          <div className="w-6 h-6 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center flex-shrink-0 mt-0.5">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                          </div>
                        )}
                        <div>
                          <div className="flex items-center gap-1.5">
                            <span className="font-extrabold text-xs text-white">
                              {n.title}
                            </span>
                            {n.priority && (
                              <span
                                className={`px-1 py-0.2 rounded text-[8px] font-black uppercase ${
                                  n.priority === 'CRITICAL'
                                    ? 'bg-rose-500/20 text-rose-300'
                                    : 'bg-indigo-500/20 text-indigo-300'
                                }`}
                              >
                                {n.priority}
                              </span>
                            )}
                          </div>
                          <p className="text-[11px] text-zinc-300 line-clamp-2 mt-0.5">
                            {n.message}
                          </p>
                        </div>
                      </div>

                      <button
                        onClick={() => onDismissNotification(n.id)}
                        className="text-zinc-400 hover:text-zinc-200 text-xs p-1"
                        title="Remove"
                      >
                        ×
                      </button>
                    </div>

                    {/* Metadata & Actions */}
                    <div className="flex items-center justify-between text-[10px] pt-1">
                      <span className="text-zinc-400 font-mono">{n.timestamp}</span>

                      {n.onAction && (
                        <button
                          onClick={() => {
                            n.onAction?.();
                            setIsOpen(false);
                          }}
                          className={`flex items-center gap-1 px-2.5 py-1 rounded-lg font-bold transition-all ${
                            isCrit
                              ? 'bg-rose-600/20 text-rose-300 hover:bg-rose-600/30'
                              : 'bg-indigo-600/20 text-indigo-300 hover:bg-indigo-600/30'
                          }`}
                        >
                          <span>{n.actionLabel || 'Inspect'}</span>
                          <ChevronRight className="w-3 h-3" />
                        </button>
                      )}
                    </div>
                  </div>
                );
              })
            )}
          </div>

          {/* Quick Interactive Simulator Trigger Bar */}
          <div className="p-2.5 bg-[#18181B] border-t border-[#262626] flex flex-col gap-1.5">
            <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider">
              Test Live Alerts:
            </span>
            <div className="grid grid-cols-2 gap-1.5">
              <button
                onClick={() => {
                  onTriggerTestRecommendation();
                  setIsOpen(false);
                }}
                className="flex items-center justify-center gap-1 px-2 py-1.5 rounded-lg bg-indigo-500/10 text-indigo-300 border border-indigo-500/30 hover:bg-indigo-500/20 text-[10px] font-bold transition-all"
              >
                <Sparkles className="w-3 h-3" />
                <span>+ Recommendation</span>
              </button>
              <button
                onClick={() => {
                  onTriggerTestCriticalReview();
                  setIsOpen(false);
                }}
                className="flex items-center justify-center gap-1 px-2 py-1.5 rounded-lg bg-rose-500/10 text-rose-300 border border-rose-500/30 hover:bg-rose-500/20 text-[10px] font-bold transition-all"
              >
                <AlertTriangle className="w-3 h-3" />
                <span>+ 1★ Review Alert</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

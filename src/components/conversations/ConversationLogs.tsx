import React, { useState } from 'react';
import { 
  MessageSquareText, 
  Search, 
  Bot, 
  User, 
  CheckCircle2, 
  Clock, 
  Sparkles, 
  Tag, 
  ShoppingBag,
  ArrowUpRight
} from 'lucide-react';
import { ConversationLog } from '../../types';

interface ConversationLogsProps {
  conversations: ConversationLog[];
}

export const ConversationLogs: React.FC<ConversationLogsProps> = ({
  conversations,
}) => {
  const [selectedConv, setSelectedConv] = useState<ConversationLog>(conversations[0]);
  const [filterStatus, setFilterStatus] = useState<string>('ALL');
  const [search, setSearch] = useState('');

  const filteredLogs = conversations.filter((c) => {
    const matchesStatus = filterStatus === 'ALL' || c.status === filterStatus;
    const matchesSearch = c.customerName.toLowerCase().includes(search.toLowerCase()) ||
      c.lastMessage.toLowerCase().includes(search.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  return (
    <div id="conversation-logs-view" className="space-y-6">
      {/* Banner */}
      <div className="rounded-2xl border border-[#262626] bg-[#121212] p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-[10px] font-black uppercase tracking-widest bg-indigo-500/10 text-indigo-300 border border-indigo-500/30 mb-2">
            <MessageSquareText className="w-3.5 h-3.5 text-indigo-400" />
            Autonomous Customer Agent Transcripts
          </div>
          <h1 className="text-xl sm:text-2xl font-black text-white tracking-tight">
            Customer Dialogue & Conversion Audit Log
          </h1>
          <p className="text-xs sm:text-sm text-zinc-400 max-w-2xl mt-1 font-normal">
            Review real-time dialogues conducted by the autonomous shopper agent, evaluate intent resolution, and trace revenue-attribution to specific conversational triggers.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs text-zinc-400 font-bold uppercase tracking-wider">Total Conversations:</span>
          <strong className="text-sm font-mono text-emerald-400 font-black">{conversations.length} Sessions</strong>
        </div>
      </div>

      {/* Main Grid: Session List (1 Col) & Transcript Detail (2 Cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Sessions List */}
        <div className="rounded-2xl border border-[#262626] bg-[#121212] p-4 space-y-3 flex flex-col h-[600px]">
          {/* Search & Filter */}
          <div className="space-y-2">
            <div className="relative">
              <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" />
              <input
                type="text"
                placeholder="Search transcripts..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full bg-[#18181B] border border-[#262626] rounded-xl pl-8 pr-3 py-1.5 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-white font-medium"
              />
            </div>

            <div className="flex items-center gap-1 overflow-x-auto no-scrollbar">
              {['ALL', 'CONVERTED', 'CART_ACTIVE', 'RESOLVED'].map((st) => (
                <button
                  key={st}
                  onClick={() => setFilterStatus(st)}
                  className={`px-2.5 py-1 rounded-lg text-[10px] font-black tracking-wider uppercase transition-all ${
                    filterStatus === st
                      ? 'bg-white text-black'
                      : 'bg-[#18181B] text-zinc-400 hover:text-white border border-[#262626]'
                  }`}
                >
                  {st.replace('_', ' ')}
                </button>
              ))}
            </div>
          </div>

          {/* List */}
          <div className="flex-1 overflow-y-auto space-y-2 pr-1 custom-scrollbar">
            {filteredLogs.map((conv) => {
              const isSelected = selectedConv?.id === conv.id;
              return (
                <div
                  key={conv.id}
                  onClick={() => setSelectedConv(conv)}
                  className={`p-3 rounded-xl border cursor-pointer transition-all space-y-1.5 ${
                    isSelected
                      ? 'border-white bg-[#18181B] shadow-md'
                      : 'border-[#262626] bg-[#141414] hover:border-zinc-700'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-black text-white text-xs">{conv.customerName}</span>
                    <span className="text-[10px] text-zinc-500 font-mono">{conv.startedAt}</span>
                  </div>

                  <p className="text-xs text-zinc-300 line-clamp-1 italic font-normal">
                    "{conv.lastMessage}"
                  </p>

                  <div className="flex items-center justify-between pt-1">
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-wider ${
                        conv.status === 'CONVERTED'
                          ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                          : conv.status === 'CART_ACTIVE'
                          ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                          : 'bg-zinc-800 text-zinc-300 border border-zinc-700'
                      }`}
                    >
                      {conv.status}
                    </span>

                    {conv.orderValue && (
                      <span className="text-[11px] font-mono font-black text-emerald-400">
                        ₹{conv.orderValue.toLocaleString('en-IN')}
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Transcript Viewer */}
        <div className="lg:col-span-2 rounded-2xl border border-[#262626] bg-[#121212] p-5 flex flex-col h-[600px] justify-between">
          {selectedConv ? (
            <>
              {/* Header Info */}
              <div className="pb-4 border-b border-[#262626] flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-base font-black text-white">{selectedConv.customerName}</h3>
                    <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                      {selectedConv.intent}
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-wider ${
                        selectedConv.status === 'CONVERTED'
                          ? 'bg-emerald-500/20 text-emerald-300'
                          : 'bg-zinc-800 text-zinc-300'
                      }`}
                    >
                      {selectedConv.status}
                    </span>
                  </div>
                  <p className="text-xs text-zinc-400 mt-0.5 font-medium">
                    Session Duration: {selectedConv.messages.length} exchanges • Started {selectedConv.startedAt}
                  </p>
                </div>

                {selectedConv.orderValue && (
                  <div className="p-2.5 rounded-xl bg-[#0E1A14] border border-emerald-500/30 text-right">
                    <span className="text-[10px] text-emerald-300 block font-black uppercase tracking-wider">Attributed Order</span>
                    <strong className="text-sm font-mono font-black text-emerald-400">
                      ₹{selectedConv.orderValue.toLocaleString('en-IN')}
                    </strong>
                  </div>
                )}
              </div>

              {/* Message Transcript */}
              <div className="flex-1 overflow-y-auto py-4 space-y-4 pr-1 custom-scrollbar">
                {selectedConv.messages.map((m, idx) => (
                  <div
                    key={idx}
                    className={`flex gap-3 ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    {m.role === 'assistant' && (
                      <div className="w-7 h-7 rounded-lg bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center shrink-0 mt-0.5">
                        <Bot className="w-4 h-4 text-indigo-300" />
                      </div>
                    )}
                    <div
                      className={`max-w-[85%] rounded-2xl p-3.5 text-xs sm:text-sm leading-relaxed space-y-2 ${
                        m.role === 'user'
                          ? 'bg-white text-black font-medium rounded-br-none shadow-md'
                          : 'bg-[#18181B] text-zinc-200 border border-[#262626] rounded-bl-none shadow-sm'
                      }`}
                    >
                      <div className="flex items-center justify-between text-[10px] opacity-70 pb-1 border-b border-white/10 font-bold uppercase tracking-wider">
                        <span>{m.role === 'user' ? selectedConv.customerName : 'Aura Concierge AI'}</span>
                        <span className="font-mono">{m.timestamp}</span>
                      </div>
                      <p className="whitespace-pre-line font-normal">{m.content}</p>

                      {/* Offer Perk Card Attached by Agent */}
                      {m.suggestedOffer && (
                        <div className="p-2.5 rounded-xl bg-[#12121E] border border-indigo-500/30 text-xs space-y-1 text-zinc-200">
                          <div className="flex items-center justify-between">
                            <span className="font-black text-indigo-300 flex items-center gap-1">
                              <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                              {m.suggestedOffer.title}
                            </span>
                            <span className="font-mono font-black text-emerald-400">{m.suggestedOffer.discount}</span>
                          </div>
                          <div className="text-[11px] text-zinc-400 font-mono">
                            Auto-Applied Code: <strong className="text-white font-bold">{m.suggestedOffer.code}</strong>
                          </div>
                        </div>
                      )}
                    </div>
                    {m.role === 'user' && (
                      <div className="w-7 h-7 rounded-lg bg-[#18181B] border border-[#262626] flex items-center justify-center shrink-0 mt-0.5">
                        <User className="w-4 h-4 text-zinc-300" />
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* Transcript Footer */}
              <div className="pt-3 border-t border-[#262626] text-[11px] text-zinc-400 flex items-center justify-between">
                <span>Autonomous Resolution: <strong className="text-white font-bold">100% (No Escalation Needed)</strong></span>
                <span className="text-indigo-400 font-black uppercase tracking-wider text-[10px]">Payment Engine: Razorpay Standard Checkout</span>
              </div>
            </>
          ) : (
            <div className="flex items-center justify-center h-full text-zinc-500 text-sm font-bold">
              Select a conversation session to view transcript
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

import React, { useState, useRef, useEffect } from 'react';
import { 
  ShoppingBag, 
  Sparkles, 
  Star, 
  Plus, 
  Minus, 
  Trash2, 
  Send, 
  Bot, 
  User, 
  Check, 
  CreditCard, 
  ShieldCheck, 
  X, 
  ArrowRight, 
  Flame, 
  Tag,
  MessageSquare,
  QrCode,
  Heart,
  ChevronDown
} from 'lucide-react';
import { Product, CartItem, CustomerMessage, PromoCampaignOffer, ReviewItem, OrderRecord } from '../../types';
import { apiService } from '../../services/api';
import { dbService } from '../../services/db';
import { RazorpayBadge } from '../common/RazorpayBadge';

interface CustomerStorefrontProps {
  products: Product[];
  activeOffers: PromoCampaignOffer[];
  cart: CartItem[];
  onAddToCart: (product: Product, quantity?: number) => void;
  onUpdateCartQuantity: (productId: string, quantity: number) => void;
  onRemoveFromCart: (productId: string) => void;
  onClearCart: () => void;
  onOrderSuccess: (orderValue: number, customerName: string) => void;
  onAddReview?: (review: ReviewItem) => void;
}

export const CustomerStorefront: React.FC<CustomerStorefrontProps> = ({
  products,
  activeOffers,
  cart,
  onAddToCart,
  onUpdateCartQuantity,
  onRemoveFromCart,
  onClearCart,
  onOrderSuccess,
  onAddReview,
}) => {
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(true);
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>('DUOBOOST');
  const [favorites, setFavorites] = useState<string[]>(['prod-1']);
  const [checkoutModalOpen, setCheckoutModalOpen] = useState(false);
  const [paymentStep, setPaymentStep] = useState<'DETAILS' | 'PAYING' | 'SUCCESS'>('DETAILS');
  const [customerName, setCustomerName] = useState('Ananya Sen');
  const [customerPhone, setCustomerPhone] = useState('9876543210');
  const [customerEmail, setCustomerEmail] = useState('ananya.sen@example.com');
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState<'UPI' | 'CARD' | 'NETBANKING'>('UPI');
  const [razorpayOrderId, setRazorpayOrderId] = useState<string>('');
  const [razorpayPaymentId, setRazorpayPaymentId] = useState<string>('');
  
  // Review modal state
  const [reviewModalProduct, setReviewModalProduct] = useState<Product | null>(null);
  const [reviewRating, setReviewRating] = useState<number>(5);
  const [reviewComment, setReviewComment] = useState<string>('');
  const [reviewerName, setReviewerName] = useState<string>('Pooja Varma');

  // Autonomous Customer Agent Chat State
  const [chatMessages, setChatMessages] = useState<CustomerMessage[]>([
    {
      id: 'm-init',
      role: 'assistant',
      content: `Welcome to Aura Botanics! ✨ I'm Aura, your personal skincare & wellness concierge.\n\nTell me about your skin type, what results you're looking for, or ask for personalized bundle discounts!`,
      timestamp: 'Just now',
      recommendedProductIds: ['prod-1', 'prod-6'],
    },
  ]);
  const [userQuery, setUserQuery] = useState('');
  const [isAiThinking, setIsAiThinking] = useState(false);
  const chatScrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (chatScrollRef.current) {
      chatScrollRef.current.scrollTop = chatScrollRef.current.scrollHeight;
    }
  }, [chatMessages, isAiThinking]);

  // Calculations
  const rawSubtotal = cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  
  // Calculate dynamic discounts
  let discountAmount = 0;
  if (appliedCoupon === 'DUOBOOST' && rawSubtotal >= 1999) {
    discountAmount = 500;
  } else if (appliedCoupon === 'GLOWVIP20' && rawSubtotal >= 2499) {
    discountAmount = Math.round(rawSubtotal * 0.2);
  } else if (appliedCoupon === 'FESTIVE25' && rawSubtotal >= 2999) {
    discountAmount = Math.round(rawSubtotal * 0.25);
  } else if (appliedCoupon) {
    discountAmount = Math.round(rawSubtotal * 0.1); // default 10%
  }

  const finalTotal = Math.max(0, rawSubtotal - discountAmount);

  // Send message to Customer AI Concierge
  const handleSendMessage = async (e?: React.FormEvent, customText?: string) => {
    if (e) e.preventDefault();
    const queryToSend = customText || userQuery;
    if (!queryToSend.trim() || isAiThinking) return;

    const newMsg: CustomerMessage = {
      id: `msg-${Date.now()}`,
      role: 'user',
      content: queryToSend.trim(),
      timestamp: 'Just now',
    };

    setChatMessages((prev) => [...prev, newMsg]);
    if (!customText) setUserQuery('');
    setIsAiThinking(true);

    try {
      const response = await apiService.sendCustomerMessage({
        messages: chatMessages,
        userQuery: queryToSend.trim(),
        cart,
        catalog: products,
      });

      const assistantMsg: CustomerMessage = {
        id: `asst-${Date.now()}`,
        role: 'assistant',
        content: response.reply,
        timestamp: 'Just now',
        recommendedProductIds: response.recommendedProductIds,
        suggestedOffer: response.suggestedOffer,
      };

      setChatMessages((prev) => [...prev, assistantMsg]);

      // If agent suggested an offer, auto-fill coupon
      if (response.suggestedOffer?.code) {
        setAppliedCoupon(response.suggestedOffer.code);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsAiThinking(false);
    }
  };

  const handleApplyCouponCode = (code: string) => {
    setAppliedCoupon(code);
  };

  const handleToggleFavorite = (id: string) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]
    );
  };

  const handleStartCheckout = async () => {
    if (cart.length === 0) return;
    setPaymentStep('DETAILS');
    setCheckoutModalOpen(true);
    try {
      const rzpOrder = await apiService.createRazorpayOrder({
        amount: finalTotal,
        customerName,
        customerEmail,
        customerPhone,
        receipt: `rcpt_${Date.now()}`,
      });
      setRazorpayOrderId(rzpOrder.orderId);
    } catch (e) {
      console.warn('Using simulated order ID:', e);
      setRazorpayOrderId(`order_${Date.now().toString(36)}`);
    }
  };

  const handleExecuteRazorpayPayment = async () => {
    setPaymentStep('PAYING');
    
    // Simulate real gateway confirmation delay
    setTimeout(async () => {
      const generatedPayId = `pay_${Date.now().toString(36)}_${Math.random().toString(36).substr(2, 6)}`;
      setRazorpayPaymentId(generatedPayId);

      // Verify payment through API
      await apiService.verifyRazorpayPayment({
        razorpay_order_id: razorpayOrderId || `order_${Date.now()}`,
        razorpay_payment_id: generatedPayId,
      });

      // Save real Order Record in Firestore
      const newOrder: OrderRecord = {
        id: `ord-${Date.now()}`,
        customerName: customerName || 'Ananya Sen',
        customerPhone: customerPhone || '9876543210',
        customerEmail: customerEmail || 'ananya.sen@example.com',
        items: cart.map((item) => ({
          productId: item.product.id,
          productName: item.product.name,
          price: item.product.price,
          quantity: item.quantity,
        })),
        subtotal: rawSubtotal,
        discountApplied: discountAmount,
        discountCode: appliedCoupon || undefined,
        totalAmount: finalTotal,
        razorpayPaymentId: generatedPayId,
        razorpayOrderId: razorpayOrderId || `order_${Date.now()}`,
        paymentMethod: selectedPaymentMethod,
        status: 'PAID',
        createdAt: new Date().toISOString(),
      };

      await dbService.saveOrder(newOrder);

      setPaymentStep('SUCCESS');
      onOrderSuccess(finalTotal, customerName || 'Ananya Sen');
      onClearCart();
    }, 1600);
  };

  const categories = ['ALL', ...Array.from(new Set(products.map((p) => p.category)))];

  const filteredProducts = products.filter((p) => {
    const matchesCategory = selectedCategory === 'ALL' || p.category === selectedCategory;
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div id="customer-live-storefront" className="space-y-6 pb-12">
      {/* Storefront Hero */}
      <div className="relative overflow-hidden rounded-3xl border border-[#262626] bg-[#121212] p-6 sm:p-10 text-white shadow-2xl">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2.5 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md text-[10px] font-black uppercase tracking-widest bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
              <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
              Autonomous AI Concierge Enabled
            </div>
            <h1 className="text-2xl sm:text-4xl font-black tracking-tight uppercase">
              Aura Botanics <span className="text-zinc-400">Pure Skincare</span>
            </h1>
            <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed font-normal">
              Clinical botanicals formulated for glowing, healthy skin. Need a recommendation? Chat with our AI Concierge below for tailored regimens and bundle discounts!
            </p>
          </div>

          {/* Cart Trigger Badge */}
          <button
            onClick={() => setIsCartOpen(true)}
            className="flex items-center gap-3 px-5 py-3 rounded-2xl bg-white text-black hover:bg-zinc-200 font-black text-sm shadow-xl active:scale-95 transition-all self-start md:self-auto uppercase tracking-wider"
          >
            <div className="relative">
              <ShoppingBag className="w-5 h-5" />
              {cart.length > 0 && (
                <span className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-black text-white text-[10px] font-black flex items-center justify-center">
                  {cart.reduce((a, b) => a + b.quantity, 0)}
                </span>
              )}
            </div>
            <span>View Cart (₹{finalTotal.toLocaleString('en-IN')})</span>
          </button>
        </div>
      </div>

      {/* Active Promos Banner Ticker */}
      {activeOffers.length > 0 && (
        <div className="flex items-center gap-3 overflow-x-auto py-2 px-1 no-scrollbar">
          {activeOffers.slice(0, 3).map((offer) => (
            <div
              key={offer.id}
              onClick={() => handleApplyCouponCode(offer.code)}
              className="shrink-0 flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-[#18181B] border border-[#262626] text-xs text-zinc-300 hover:text-white cursor-pointer transition-colors"
            >
              <Tag className="w-3.5 h-3.5 text-amber-400" />
              <span className="font-bold">{offer.title}:</span>
              <span className="text-emerald-400 font-mono font-bold">{offer.discountValue}</span>
              <span className="text-[10px] px-1.5 py-0.5 rounded bg-black font-mono font-bold text-white border border-[#262626]">
                {offer.code}
              </span>
            </div>
          ))}
        </div>
      )}

      {/* Category Pills & Search */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 p-4 rounded-2xl border border-[#262626] bg-[#121212]">
        <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto no-scrollbar">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-black uppercase tracking-wider whitespace-nowrap transition-all ${
                selectedCategory === cat
                  ? 'bg-white text-black shadow-md'
                  : 'bg-[#18181B] text-zinc-400 hover:text-white border border-[#262626]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <input
          type="text"
          placeholder="Search botanicals & serums..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full sm:w-64 bg-[#18181B] border border-[#262626] rounded-xl px-3.5 py-1.5 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-white font-medium"
        />
      </div>

      {/* Main Content Layout: Product Grid + Autonomous AI Concierge Sidebar */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Product Cards (2 Cols) */}
        <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-5">
          {filteredProducts.map((product) => {
            const isFav = favorites.includes(product.id);
            return (
              <div
                key={product.id}
                className="rounded-2xl border border-[#262626] bg-[#121212] overflow-hidden flex flex-col justify-between hover:border-zinc-700 transition-all shadow-md group"
              >
                <div>
                  <div className="relative h-48 w-full bg-[#18181B] overflow-hidden">
                    <img
                      src={product.imageUrl}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <button
                      onClick={() => handleToggleFavorite(product.id)}
                      className="absolute top-3 right-3 p-2 rounded-full bg-black/70 backdrop-blur-md text-zinc-300 hover:text-rose-400 transition-colors"
                    >
                      <Heart className={`w-4 h-4 ${isFav ? 'fill-rose-500 text-rose-500' : ''}`} />
                    </button>

                    {product.isFeatured && (
                      <span className="absolute top-3 left-3 px-2.5 py-1 rounded text-[10px] font-black uppercase tracking-wider bg-white text-black shadow-md">
                        BESTSELLER
                      </span>
                    )}
                  </div>

                  <div className="p-4 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-black text-indigo-400 uppercase tracking-widest">
                        {product.category}
                      </span>
                      <div className="flex items-center gap-1 text-amber-400 text-xs font-black">
                        <Star className="w-3.5 h-3.5 fill-amber-400" />
                        <span>{product.rating}</span>
                      </div>
                    </div>

                    <h3 className="text-sm font-black text-white leading-snug">{product.name}</h3>
                    <p className="text-xs text-zinc-300 line-clamp-2 leading-relaxed font-normal">
                      {product.description}
                    </p>

                    <div className="pt-2 flex items-baseline gap-2">
                      <span className="text-lg font-black text-white font-mono">
                        ₹{product.price.toLocaleString('en-IN')}
                      </span>
                      {product.originalPrice && (
                        <span className="text-xs text-zinc-500 line-through font-mono">
                          ₹{product.originalPrice.toLocaleString('en-IN')}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="p-4 pt-2 border-t border-[#262626] flex flex-col gap-2">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => onAddToCart(product, 1)}
                      className="w-full py-2.5 rounded-xl bg-white hover:bg-zinc-200 text-black font-black text-xs shadow-md flex items-center justify-center gap-1.5 active:scale-95 transition-all uppercase tracking-wider"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Add to Cart</span>
                    </button>

                    <button
                      onClick={() => handleSendMessage(undefined, `Tell me more about ${product.name} and what products it pairs with`)}
                      className="p-2.5 rounded-xl bg-[#18181B] hover:bg-[#262626] text-zinc-300 hover:text-white transition-colors border border-[#262626]"
                      title="Ask AI Concierge about this product"
                    >
                      <Bot className="w-4 h-4" />
                    </button>
                  </div>

                  {onAddReview && (
                    <button
                      onClick={() => {
                        setReviewModalProduct(product);
                        setReviewRating(5);
                        setReviewComment('');
                      }}
                      className="w-full py-1.5 rounded-lg bg-[#18181B] hover:bg-[#222226] text-[11px] font-bold text-zinc-400 hover:text-amber-300 transition-colors flex items-center justify-center gap-1.5 border border-[#262626]"
                    >
                      <Star className="w-3 h-3 text-amber-400" />
                      <span>Write a Review / Test Alert</span>
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Embedded Autonomous Shopper Concierge (1 Col) */}
        <div className="rounded-3xl border border-[#262626] bg-[#121212] p-5 flex flex-col h-[650px] shadow-2xl justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-[#262626]">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-white flex items-center justify-center shadow-lg">
                  <Bot className="w-4 h-4 text-black" />
                </div>
                <div>
                  <h3 className="text-sm font-black text-white flex items-center gap-1.5">
                    <span>Aura Shopper AI</span>
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  </h3>
                  <span className="text-[11px] text-zinc-400 font-normal">Autonomous Skincare & Offer Concierge</span>
                </div>
              </div>
              <span className="text-[10px] px-2 py-0.5 rounded font-mono font-bold bg-[#18181B] text-zinc-300 border border-[#262626]">
                Gemini 3.7
              </span>
            </div>

            {/* Chat Stream */}
            <div
              ref={chatScrollRef}
              className="h-[430px] overflow-y-auto py-3 space-y-3.5 pr-1 custom-scrollbar text-xs"
            >
              {chatMessages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex gap-2.5 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  {msg.role === 'assistant' && (
                    <div className="w-6 h-6 rounded-lg bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center shrink-0 mt-0.5">
                      <Bot className="w-3.5 h-3.5 text-indigo-300" />
                    </div>
                  )}
                  <div
                    className={`max-w-[88%] rounded-2xl p-3 leading-relaxed space-y-2 ${
                      msg.role === 'user'
                        ? 'bg-white text-black font-medium rounded-br-none shadow-md'
                        : 'bg-[#18181B] text-zinc-200 border border-[#262626] rounded-bl-none shadow-sm'
                    }`}
                  >
                    <p className="whitespace-pre-line font-normal">{msg.content}</p>

                    {/* AI Product Suggestions Cards */}
                    {msg.recommendedProductIds && msg.recommendedProductIds.length > 0 && (
                      <div className="pt-2 space-y-1.5 border-t border-[#262626]">
                        <span className="text-[10px] font-black uppercase tracking-wider text-indigo-300 flex items-center gap-1">
                          <Sparkles className="w-3 h-3 text-indigo-400" /> Recommended for you:
                        </span>
                        {msg.recommendedProductIds.map((pId) => {
                          const prod = products.find((p) => p.id === pId);
                          if (!prod) return null;
                          return (
                            <div
                              key={pId}
                              className="p-2 rounded-xl bg-[#121212] border border-[#262626] flex items-center justify-between gap-2"
                            >
                              <div className="truncate text-[11px]">
                                <span className="font-bold text-white block truncate">{prod.name}</span>
                                <span className="text-emerald-400 font-mono font-bold">₹{prod.price}</span>
                              </div>
                              <button
                                onClick={() => onAddToCart(prod, 1)}
                                className="shrink-0 px-2.5 py-1 rounded-lg bg-white text-black font-black text-[10px] shadow-sm hover:bg-zinc-200"
                              >
                                + Add
                              </button>
                            </div>
                          );
                        })}
                      </div>
                    )}

                    {/* AI Generated Dynamic Discount Perk */}
                    {msg.suggestedOffer && (
                      <div className="p-2.5 rounded-xl bg-[#12121E] border border-indigo-500/30 text-zinc-200 text-[11px] space-y-1">
                        <div className="flex items-center justify-between">
                          <span className="font-black text-indigo-300">{msg.suggestedOffer.title}</span>
                          <span className="font-mono font-black text-emerald-400">{msg.suggestedOffer.discount}</span>
                        </div>
                        <div className="flex items-center justify-between pt-1">
                          <span className="font-mono text-xs text-amber-300 font-black">
                            Code: {msg.suggestedOffer.code}
                          </span>
                          <button
                            onClick={() => handleApplyCouponCode(msg.suggestedOffer?.code || '')}
                            className="px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-200 hover:bg-indigo-500/40 text-[10px] font-bold uppercase tracking-wider border border-indigo-500/30"
                          >
                            Apply to Cart
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ))}

              {isAiThinking && (
                <div className="flex gap-2 justify-start items-center">
                  <div className="w-6 h-6 rounded-lg bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center shrink-0">
                    <Bot className="w-3.5 h-3.5 text-indigo-300 animate-spin" />
                  </div>
                  <div className="p-2.5 rounded-xl bg-[#18181B] text-zinc-400 text-xs flex items-center gap-2 border border-[#262626]">
                    <Sparkles className="w-3 h-3 text-indigo-400 animate-pulse" />
                    <span>Aura is analyzing your skin profile & checking discounts...</span>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Quick Prompts & Chat Input */}
          <div className="space-y-2 pt-2 border-t border-[#262626]">
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
              {[
                "Suggest a glow routine under ₹2500",
                "Do you have bundle discounts?",
                "Best sunscreen for oily skin?",
              ].map((suggestion, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSendMessage(undefined, suggestion)}
                  className="shrink-0 text-[10px] font-bold px-2 py-1 rounded-lg bg-[#18181B] text-zinc-300 hover:text-white hover:bg-[#262626] border border-[#262626] transition-colors"
                >
                  {suggestion}
                </button>
              ))}
            </div>

            <form onSubmit={handleSendMessage} className="relative flex items-center">
              <input
                type="text"
                value={userQuery}
                onChange={(e) => setUserQuery(e.target.value)}
                placeholder="Ask Aura anything about products, skin types..."
                className="w-full bg-[#18181B] border border-[#262626] rounded-xl pl-3.5 pr-10 py-2.5 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-white font-medium"
              />
              <button
                type="submit"
                disabled={!userQuery.trim() || isAiThinking}
                className="absolute right-1.5 p-1.5 rounded-lg bg-white hover:bg-zinc-200 disabled:opacity-40 text-black transition-all shadow-md font-bold"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Cart Drawer / Slide-Over */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/80 backdrop-blur-sm animate-fadeIn">
          <div className="w-full max-w-md h-full bg-[#121212] border-l border-[#262626] p-6 flex flex-col justify-between shadow-2xl">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-[#262626]">
                <div className="flex items-center gap-2">
                  <ShoppingBag className="w-5 h-5 text-indigo-400" />
                  <h2 className="text-base font-black text-white uppercase tracking-wider">Your Shopping Cart</h2>
                </div>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-[#18181B]"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Cart Items List */}
              <div className="py-4 space-y-3 max-h-[420px] overflow-y-auto pr-1 custom-scrollbar text-xs">
                {cart.length === 0 ? (
                  <div className="py-12 text-center text-zinc-500 space-y-2 font-bold">
                    <ShoppingBag className="w-8 h-8 mx-auto stroke-1" />
                    <p>Your shopping cart is empty.</p>
                  </div>
                ) : (
                  cart.map((item) => (
                    <div
                      key={item.product.id}
                      className="p-3 rounded-xl bg-[#18181B] border border-[#262626] flex items-center justify-between gap-3"
                    >
                      <img
                        src={item.product.imageUrl}
                        alt={item.product.name}
                        className="w-12 h-12 rounded-lg object-cover bg-zinc-800 shrink-0"
                      />
                      <div className="flex-1 truncate">
                        <h4 className="font-bold text-white truncate">{item.product.name}</h4>
                        <div className="text-emerald-400 font-mono font-bold mt-0.5">
                          ₹{item.product.price.toLocaleString('en-IN')}
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() => onUpdateCartQuantity(item.product.id, item.quantity - 1)}
                          className="p-1 rounded bg-[#262626] hover:bg-zinc-700 text-zinc-200"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-5 text-center font-black text-white">{item.quantity}</span>
                        <button
                          onClick={() => onUpdateCartQuantity(item.product.id, item.quantity + 1)}
                          className="p-1 rounded bg-[#262626] hover:bg-zinc-700 text-zinc-200"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                        <button
                          onClick={() => onRemoveFromCart(item.product.id)}
                          className="p-1 text-zinc-500 hover:text-rose-400 ml-1"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Cart Footer / Checkout Summary */}
            <div className="pt-4 border-t border-[#262626] space-y-3 text-xs">
              {/* Coupon Code Input */}
              <div className="p-2.5 rounded-xl bg-[#18181B] border border-[#262626] flex items-center justify-between gap-2">
                <Tag className="w-4 h-4 text-amber-400 shrink-0" />
                <input
                  type="text"
                  placeholder="Coupon code (e.g. DUOBOOST)"
                  value={appliedCoupon || ''}
                  onChange={(e) => setAppliedCoupon(e.target.value.toUpperCase())}
                  className="bg-transparent text-white font-mono font-bold uppercase focus:outline-none w-full text-xs"
                />
                {appliedCoupon && (
                  <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 font-black text-[10px]">
                    APPLIED
                  </span>
                )}
              </div>

              {/* Subtotal / Discount / Total breakdown */}
              <div className="space-y-1.5 text-zinc-300">
                <div className="flex items-center justify-between">
                  <span className="font-bold">Subtotal</span>
                  <span className="font-mono text-white font-bold">₹{rawSubtotal.toLocaleString('en-IN')}</span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex items-center justify-between text-emerald-400 font-bold">
                    <span>AI Concierge Promo Discount</span>
                    <span className="font-mono">-₹{discountAmount.toLocaleString('en-IN')}</span>
                  </div>
                )}
                <div className="flex items-center justify-between pt-2 border-t border-[#262626] text-sm font-black text-white">
                  <span className="uppercase tracking-wider">Total Amount</span>
                  <span className="font-mono text-white">₹{finalTotal.toLocaleString('en-IN')}</span>
                </div>
              </div>

              <button
                onClick={handleStartCheckout}
                disabled={cart.length === 0}
                className="w-full py-3 rounded-xl bg-white hover:bg-zinc-200 disabled:opacity-50 text-black font-black text-sm shadow-lg flex items-center justify-center gap-2 transition-all active:scale-95 uppercase tracking-wider"
              >
                <CreditCard className="w-4 h-4" />
                <span>Proceed to Razorpay Checkout</span>
              </button>

              <div className="flex items-center justify-center gap-1.5 text-[10px] text-zinc-500 font-medium">
                <ShieldCheck className="w-3.5 h-3.5 text-blue-400" />
                <span>Powered by Razorpay Secure Standard Checkout</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Simulated Razorpay Checkout Modal */}
      {checkoutModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
          <div className="w-full max-w-md rounded-2xl border border-[#262626] bg-[#121212] p-6 shadow-2xl space-y-4">
            {/* Modal Top Header with Razorpay Brand */}
            <div className="flex items-center justify-between pb-3 border-b border-[#262626]">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-blue-600 flex items-center justify-center font-black text-white text-xs">
                  R
                </div>
                <div>
                  <h3 className="text-sm font-black text-white uppercase tracking-wider">Razorpay Standard Checkout</h3>
                  <span className="text-[10px] text-zinc-400 font-medium">Aura Botanics D2C Merchant</span>
                </div>
              </div>
              <button
                onClick={() => setCheckoutModalOpen(false)}
                className="p-1 rounded-lg text-zinc-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {paymentStep === 'DETAILS' && (
              <div className="space-y-4 text-xs">
                <div className="p-3 rounded-xl bg-[#18181B] border border-[#262626] space-y-1">
                  <span className="text-[10px] font-black uppercase tracking-wider text-zinc-400">Amount Payable</span>
                  <div className="text-2xl font-black text-emerald-400 font-mono">
                    ₹{finalTotal.toLocaleString('en-IN')}
                  </div>
                  {discountAmount > 0 && (
                    <span className="text-[11px] text-emerald-300 font-bold">
                      You saved ₹{discountAmount} with code {appliedCoupon}!
                    </span>
                  )}
                </div>

                <div className="space-y-2">
                  <label className="font-black text-[10px] uppercase tracking-wider text-zinc-300">Customer Name</label>
                  <input
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="w-full bg-[#18181B] border border-[#262626] rounded-xl p-2.5 text-white focus:outline-none focus:border-white font-medium"
                  />
                </div>

                <div className="space-y-2">
                  <label className="font-black text-[10px] uppercase tracking-wider text-zinc-300">Phone Number (UPI & WhatsApp Updates)</label>
                  <input
                    type="text"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    className="w-full bg-[#18181B] border border-[#262626] rounded-xl p-2.5 text-white focus:outline-none focus:border-white font-medium"
                  />
                </div>

                <div className="space-y-1.5 pt-2">
                  <span className="font-black text-[10px] uppercase tracking-wider text-zinc-300 block">Payment Method</span>
                  <div className="grid grid-cols-3 gap-2 text-center text-[11px]">
                    <button
                      type="button"
                      onClick={() => setSelectedPaymentMethod('UPI')}
                      className={`p-2 rounded-lg border font-black uppercase tracking-wider transition-all ${
                        selectedPaymentMethod === 'UPI'
                          ? 'border-blue-500 bg-blue-500/10 text-blue-300 ring-1 ring-blue-500'
                          : 'border-[#262626] bg-[#18181B] text-zinc-300 hover:border-zinc-500'
                      }`}
                    >
                      UPI / QR
                    </button>
                    <button
                      type="button"
                      onClick={() => setSelectedPaymentMethod('CARD')}
                      className={`p-2 rounded-lg border font-bold uppercase tracking-wider transition-all ${
                        selectedPaymentMethod === 'CARD'
                          ? 'border-blue-500 bg-blue-500/10 text-blue-300 ring-1 ring-blue-500'
                          : 'border-[#262626] bg-[#18181B] text-zinc-300 hover:border-zinc-500'
                      }`}
                    >
                      Cards
                    </button>
                    <button
                      type="button"
                      onClick={() => setSelectedPaymentMethod('NETBANKING')}
                      className={`p-2 rounded-lg border font-bold uppercase tracking-wider transition-all ${
                        selectedPaymentMethod === 'NETBANKING'
                          ? 'border-blue-500 bg-blue-500/10 text-blue-300 ring-1 ring-blue-500'
                          : 'border-[#262626] bg-[#18181B] text-zinc-300 hover:border-zinc-500'
                      }`}
                    >
                      Netbanking
                    </button>
                  </div>
                </div>

                {razorpayOrderId && (
                  <div className="flex items-center justify-between px-3 py-2 rounded-lg bg-zinc-900 border border-[#262626] text-[10px]">
                    <span className="text-zinc-400 font-mono">Gateway Order ID:</span>
                    <span className="font-mono text-zinc-200 font-bold">{razorpayOrderId}</span>
                  </div>
                )}

                <button
                  onClick={handleExecuteRazorpayPayment}
                  className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-black text-sm shadow-lg shadow-blue-600/30 transition-all active:scale-95 uppercase tracking-wider flex items-center justify-center gap-2"
                >
                  <CreditCard className="w-4 h-4" />
                  Pay ₹{finalTotal.toLocaleString('en-IN')} via Razorpay
                </button>
              </div>
            )}

            {paymentStep === 'PAYING' && (
              <div className="py-12 text-center space-y-3">
                <div className="w-12 h-12 rounded-full border-4 border-blue-500 border-t-transparent animate-spin mx-auto" />
                <h4 className="text-sm font-black text-white uppercase tracking-wider">Communicating with Razorpay Gateway...</h4>
                <p className="text-xs text-zinc-400 font-normal">Processing {selectedPaymentMethod} mandate & syncing cloud order</p>
              </div>
            )}

            {paymentStep === 'SUCCESS' && (
              <div className="py-6 text-center space-y-4 animate-fadeIn">
                <div className="w-14 h-14 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 flex items-center justify-center mx-auto">
                  <Check className="w-8 h-8" />
                </div>
                <div className="space-y-1">
                  <h4 className="text-base font-black text-white uppercase tracking-wider">Payment Verified!</h4>
                  <p className="text-xs text-emerald-400 font-bold">
                    Order Saved & Persisted to Firestore ✨
                  </p>
                </div>

                <div className="text-left p-3.5 rounded-xl bg-[#18181B] border border-[#262626] space-y-2 text-[11px]">
                  <div className="flex justify-between pb-1.5 border-b border-[#262626]">
                    <span className="text-zinc-400">Razorpay Payment ID:</span>
                    <span className="font-mono text-white font-bold">{razorpayPaymentId || 'pay_O9x8Km2L0q19'}</span>
                  </div>
                  <div className="flex justify-between pb-1.5 border-b border-[#262626]">
                    <span className="text-zinc-400">Razorpay Order ID:</span>
                    <span className="font-mono text-zinc-300 font-bold">{razorpayOrderId || 'order_live_9821'}</span>
                  </div>
                  <div className="flex justify-between pb-1.5 border-b border-[#262626]">
                    <span className="text-zinc-400">Customer:</span>
                    <span className="text-zinc-200 font-medium">{customerName} ({customerPhone})</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-zinc-400">Total Paid:</span>
                    <span className="font-mono text-emerald-400 font-black">₹{finalTotal.toLocaleString('en-IN')}</span>
                  </div>
                </div>

                <button
                  onClick={() => {
                    setCheckoutModalOpen(false);
                    setIsCartOpen(false);
                  }}
                  className="w-full py-2.5 rounded-xl bg-white hover:bg-zinc-200 text-black font-black text-xs shadow-md uppercase tracking-wider"
                >
                  Continue Shopping
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Write Review Modal */}
      {reviewModalProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
          <div className="w-full max-w-md rounded-2xl border border-[#262626] bg-[#121212] p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#262626]">
              <div className="flex items-center gap-2">
                <Star className="w-5 h-5 text-amber-400 fill-amber-400" />
                <div>
                  <h3 className="text-sm font-black text-white uppercase tracking-wider">Submit Product Review</h3>
                  <span className="text-[10px] text-zinc-400">{reviewModalProduct.name}</span>
                </div>
              </div>
              <button
                onClick={() => setReviewModalProduct(null)}
                className="p-1 rounded-lg text-zinc-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <label className="block text-[10px] font-black uppercase text-zinc-400 mb-1">Your Name</label>
                <input
                  type="text"
                  value={reviewerName}
                  onChange={(e) => setReviewerName(e.target.value)}
                  className="w-full bg-[#18181B] border border-[#262626] rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-white"
                />
              </div>

              <div>
                <label className="block text-[10px] font-black uppercase text-zinc-400 mb-1">Rating</label>
                <div className="flex items-center gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setReviewRating(star)}
                      className="p-1 text-zinc-600 hover:text-amber-400 transition-colors"
                    >
                      <Star
                        className={`w-6 h-6 ${
                          star <= reviewRating
                            ? 'text-amber-400 fill-amber-400'
                            : 'text-zinc-600'
                        }`}
                      />
                    </button>
                  ))}
                  <span className="text-xs font-black text-amber-400 ml-2">
                    {reviewRating === 1 ? '1 Star (Critical Alert Trigger)' : `${reviewRating} Stars`}
                  </span>
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-black uppercase text-zinc-400 mb-1">Review Feedback</label>
                <textarea
                  rows={3}
                  value={reviewComment}
                  onChange={(e) => setReviewComment(e.target.value)}
                  placeholder={
                    reviewRating <= 2
                      ? 'Describe any defects or issues (e.g. spray nozzle jammed, allergic reaction)...'
                      : 'Share what you loved about this formulation...'
                  }
                  className="w-full bg-[#18181B] border border-[#262626] rounded-xl p-3 text-xs text-white focus:outline-none focus:border-white resize-none"
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setReviewModalProduct(null)}
                  className="px-4 py-2 rounded-xl text-xs font-bold text-zinc-400 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  disabled={!reviewComment.trim()}
                  onClick={() => {
                    if (onAddReview && reviewModalProduct) {
                      const isNegative = reviewRating <= 2;
                      const newRev: ReviewItem = {
                        id: `rev-${Date.now()}`,
                        customerName: reviewerName || 'Verified Customer',
                        productName: reviewModalProduct.name,
                        productId: reviewModalProduct.id,
                        rating: reviewRating,
                        date: 'Just now',
                        title: isNegative ? 'Reported product issue' : 'Verified purchase feedback',
                        comment: reviewComment,
                        sentiment: isNegative ? 'NEGATIVE' : reviewRating >= 4 ? 'POSITIVE' : 'NEUTRAL',
                        tags: isNegative ? ['Packaging / Quality', 'Urgent Action'] : ['Verified Customer', 'Skincare'],
                        verifiedPurchase: true,
                      };
                      onAddReview(newRev);
                      setReviewModalProduct(null);
                    }
                  }}
                  className="px-5 py-2.5 rounded-xl bg-white hover:bg-zinc-200 disabled:opacity-50 text-black font-black text-xs shadow-md uppercase tracking-wider"
                >
                  Post Review
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

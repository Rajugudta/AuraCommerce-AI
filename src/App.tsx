import React, { useState } from 'react';
import { Header } from './components/common/Header';
import { ToastContainer } from './components/common/ToastContainer';
import { OverviewTab } from './components/dashboard/OverviewTab';
import { MerchantGrowthAgent } from './components/agents/MerchantGrowthAgent';
import { OfferGenerator } from './components/agents/OfferGenerator';
import { ReviewIntelligence } from './components/agents/ReviewIntelligence';
import { ReportGenerator } from './components/agents/ReportGenerator';
import { ProductCatalog } from './components/products/ProductCatalog';
import { ConversationLogs } from './components/conversations/ConversationLogs';
import { SettingsView } from './components/settings/SettingsView';
import { CustomerStorefront } from './components/storefront/CustomerStorefront';
import { HackathonPitchDeck } from './components/presentation/HackathonPitchDeck';

import { 
  mockProducts, 
  mockMetrics, 
  mockPromoOffers, 
  mockReviews, 
  mockConversations, 
  mockRecommendations 
} from './data/mockData';
import { 
  Product, 
  PromoCampaignOffer, 
  ReviewItem, 
  CartItem, 
  StoreMetrics, 
  AppMode, 
  DashboardTab, 
  GrowthRecommendation,
  ToastNotification
} from './types';
import { apiService } from './services/api';
import { dbService } from './services/db';
import { 
  Activity, 
  Bot, 
  Tag, 
  MessageSquare, 
  FileText, 
  Layers, 
  MessageSquareText, 
  Settings 
} from 'lucide-react';

export default function App() {
  // App Mode: 'merchant' | 'storefront' | 'pitch' | 'architecture'
  const [appMode, setAppMode] = useState<AppMode>('merchant');
  const [activeTab, setActiveTab] = useState<DashboardTab>('overview');
  
  // Dark/Light Theme with persistence
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem('auracommerce_theme');
      if (saved) return saved === 'dark';
      return window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches ? false : true;
    } catch {
      return true;
    }
  });

  // Sync theme with document element
  React.useEffect(() => {
    const root = document.documentElement;
    if (isDarkMode) {
      root.classList.add('dark');
      root.classList.remove('light');
      root.setAttribute('data-theme', 'dark');
      root.style.colorScheme = 'dark';
    } else {
      root.classList.add('light');
      root.classList.remove('dark');
      root.setAttribute('data-theme', 'light');
      root.style.colorScheme = 'light';
    }
    try {
      localStorage.setItem('auracommerce_theme', isDarkMode ? 'dark' : 'light');
    } catch (e) {
      console.warn('Could not save theme preference:', e);
    }
  }, [isDarkMode]);

  // App State
  const [products, setProducts] = useState<Product[]>(mockProducts);
  const [metrics, setMetrics] = useState<StoreMetrics>(mockMetrics);
  const [offers, setOffers] = useState<PromoCampaignOffer[]>(mockPromoOffers);
  const [reviews, setReviews] = useState<ReviewItem[]>(mockReviews);
  const [conversations, setConversations] = useState(mockConversations);
  const [recommendations, setRecommendations] = useState<GrowthRecommendation[]>(mockRecommendations);
  const [isDiagnosing, setIsDiagnosing] = useState(false);
  const [isDbLoaded, setIsDbLoaded] = useState(false);

  // Initialize and Subscribe to Firestore Database
  React.useEffect(() => {
    let unsubscribeProducts: () => void = () => {};
    let unsubscribeReviews: () => void = () => {};
    let unsubscribeOffers: () => void = () => {};

    const initDb = async () => {
      try {
        await dbService.seedInitialDataIfEmpty();

        const [initialProducts, initialReviews, initialOffers, initialMetrics, initialRecs, initialConvs] = await Promise.all([
          dbService.getProducts(),
          dbService.getReviews(),
          dbService.getOffers(),
          dbService.getMetrics(),
          dbService.getRecommendations(),
          dbService.getConversations(),
        ]);

        if (initialProducts.length > 0) setProducts(initialProducts);
        if (initialReviews.length > 0) setReviews(initialReviews);
        if (initialOffers.length > 0) setOffers(initialOffers);
        if (initialMetrics) setMetrics(initialMetrics);
        if (initialRecs.length > 0) setRecommendations(initialRecs);
        if (initialConvs.length > 0) setConversations(initialConvs);

        unsubscribeProducts = dbService.subscribeProducts((liveProducts) => {
          if (liveProducts.length > 0) setProducts(liveProducts);
        });

        unsubscribeReviews = dbService.subscribeReviews((liveReviews) => {
          if (liveReviews.length > 0) setReviews(liveReviews);
        });

        unsubscribeOffers = dbService.subscribeOffers((liveOffers) => {
          if (liveOffers.length > 0) setOffers(liveOffers);
        });

        setIsDbLoaded(true);
      } catch (err) {
        console.warn('Firestore initialization fallback to local dataset:', err);
        setIsDbLoaded(true);
      }
    };

    initDb();

    return () => {
      unsubscribeProducts();
      unsubscribeReviews();
      unsubscribeOffers();
    };
  }, []);

  // Global Notification & Toast State
  const [notifications, setNotifications] = useState<ToastNotification[]>([
    {
      id: 'notif-init-rec',
      type: 'recommendation',
      title: 'AI Growth Recommendation',
      message: 'Autonomous bundle offer generated for Vitamin C Elixir + SunShield SPF 50.',
      timestamp: '2 mins ago',
      priority: 'HIGH',
      actionLabel: 'Deploy Strategy',
      meta: {
        lift: '+32.4% GMV',
        targetTab: 'growth-agent',
      },
    },
    {
      id: 'notif-init-rev',
      type: 'critical_review',
      title: 'Critical Review Alert (1★)',
      message: 'Simran K. reported clogged spray nozzle on Damask Rose Hydrating Mist.',
      timestamp: '14 mins ago',
      priority: 'CRITICAL',
      actionLabel: 'Inspect & AI Reply',
      meta: {
        rating: 1,
        targetTab: 'review-intelligence',
      },
    },
  ]);

  const [activeToasts, setActiveToasts] = useState<ToastNotification[]>([]);

  // Toast Dispatcher Helper
  const addToast = (toastData: Omit<ToastNotification, 'id' | 'timestamp'>) => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`;
    const newToast: ToastNotification = {
      ...toastData,
      id,
      timestamp: 'Just now',
      read: false,
    };

    setActiveToasts((prev) => [newToast, ...prev.slice(0, 3)]); // Keep max 4 visible
    setNotifications((prev) => [newToast, ...prev]);
  };

  const dismissToast = (id: string) => {
    setActiveToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const clearAllNotifications = () => {
    setNotifications([]);
    setActiveToasts([]);
  };

  // Specific Alert Dispatchers
  const notifyRecommendation = (rec: GrowthRecommendation) => {
    addToast({
      type: 'recommendation',
      title: `💡 AI Recommendation: ${rec.title.slice(0, 32)}...`,
      message: `${rec.details.slice(0, 110)}... (Expected Lift: ${rec.expectedLift})`,
      priority: rec.priority || 'HIGH',
      actionLabel: 'Review & Deploy',
      meta: {
        recommendation: rec,
        lift: rec.expectedLift,
        targetTab: 'growth-agent',
      },
      onAction: () => {
        setAppMode('merchant');
        setActiveTab('growth-agent');
        handleDeployRecommendation(rec);
      },
    });
  };

  const notifyCriticalReview = (rev: ReviewItem) => {
    addToast({
      type: 'critical_review',
      title: `🚨 Critical Review Alert (${rev.rating}★)`,
      message: `"${rev.comment.slice(0, 95)}..." from ${rev.customerName} on ${rev.productName}.`,
      priority: 'CRITICAL',
      actionLabel: 'Inspect & AI Reply',
      meta: {
        review: rev,
        rating: rev.rating,
        targetTab: 'review-intelligence',
      },
      onAction: () => {
        setAppMode('merchant');
        setActiveTab('review-intelligence');
      },
    });
  };

  // Test Simulation Alerts for Reviewers & Judges
  const handleTriggerTestRecommendation = () => {
    const sampleRec: GrowthRecommendation = {
      id: `rec-sim-${Date.now()}`,
      title: 'Pair Radiance Elixir with Ceramides Night Cream',
      expectedLift: '+38.5% AOV Lift',
      confidence: 96,
      priority: 'HIGH',
      implementationAction: 'CREATE_BUNDLE_OFFER',
      details: 'High correlation in shopper intent queries for anti-aging routines with dry skin triggers.',
    };
    notifyRecommendation(sampleRec);
  };

  const handleTriggerTestCriticalReview = () => {
    const sampleReview: ReviewItem = {
      id: `rev-sim-${Date.now()}`,
      customerName: 'Pooja Varma',
      productName: 'Damask Rose Hydrating Face Mist',
      productId: 'prod-4',
      rating: 1,
      date: 'Just now',
      title: 'Nozzle jammed after 2 weeks of use',
      comment: 'The mist formula is soothing, but the spray nozzle completely stopped dispensing micro-mist after 2 weeks!',
      sentiment: 'NEGATIVE',
      tags: ['Packaging Defect', 'Urgent Action'],
      verifiedPurchase: true,
      aiReply: 'Dear Pooja, our QA team has flagged this nozzle issue and is sending a complimentary replacement unit with upgraded atomiser.',
    };
    setReviews((prev) => [sampleReview, ...prev]);
    notifyCriticalReview(sampleReview);
  };

  const [cart, setCart] = useState<CartItem[]>([
    { product: mockProducts[0], quantity: 1 },
    { product: mockProducts[5], quantity: 1 },
  ]);

  // Growth diagnosis trigger
  const handleTriggerDiagnosis = async () => {
    setIsDiagnosing(true);
    try {
      const result = await apiService.runGrowthDiagnosis({
        metrics,
        products,
      });
      if (result && Array.isArray(result.actionableRecommendations) && result.actionableRecommendations.length > 0) {
        setRecommendations(result.actionableRecommendations);
        await dbService.saveRecommendations(result.actionableRecommendations);
        // Alert merchant about highest priority new recommendation
        const topRec = result.actionableRecommendations[0];
        notifyRecommendation(topRec);
      }
    } catch (err) {
      console.warn('Diagnosis error, keeping local recommendations:', err);
    } finally {
      setIsDiagnosing(false);
    }
  };

  // Deploy Growth Action
  const handleDeployRecommendation = async (rec: GrowthRecommendation) => {
    setRecommendations((prev) =>
      prev.map((r) => (r.title === rec.title ? { ...r, applied: true } : r))
    );
    if (rec.implementationAction === 'CREATE_BUNDLE_OFFER' || rec.implementationAction === 'PRICE_OPTIMIZATION') {
      const newOffer: PromoCampaignOffer = {
        id: `offer-auto-${Date.now()}`,
        code: 'GROWTH' + Math.floor(Math.random() * 90 + 10),
        type: 'BUNDLE_PERK',
        title: rec.title,
        discountValue: '15% OFF',
        minOrderValue: 1999,
        suggestedProducts: ['prod-1', 'prod-2'],
        projectedConversionRate: '28.5%',
        estimatedRevenueLift: rec.expectedLift,
        status: 'ACTIVE',
        redeemedCount: 0,
      };
      setOffers((prev) => [newOffer, ...prev]);
      await dbService.saveOffer(newOffer);
      addToast({
        type: 'success',
        title: 'Strategy Deployed Live',
        message: `Autonomous Campaign "${rec.title}" is now active in Live Storefront.`,
        priority: 'MEDIUM',
        actionLabel: 'View in Storefront',
        onAction: () => setAppMode('storefront'),
      });
    }
  };

  // Product CRUD
  const handleAddProduct = async (newProd: Product) => {
    setProducts((prev) => [newProd, ...prev]);
    await dbService.saveProduct(newProd);
    addToast({
      type: 'success',
      title: 'Product Added to Catalog',
      message: `${newProd.name} added successfully and persisted to Firestore.`,
      priority: 'LOW',
    });
  };

  const handleUpdateProduct = async (updatedProd: Product) => {
    setProducts((prev) => prev.map((p) => (p.id === updatedProd.id ? updatedProd : p)));
    await dbService.saveProduct(updatedProd);
  };

  const handleDeleteProduct = async (productId: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== productId));
    await dbService.deleteProduct(productId);
  };

  // Offer actions
  const handleToggleOfferStatus = async (offerId: string) => {
    const target = offers.find((o) => o.id === offerId);
    if (!target) return;
    const newStatus = target.status === 'ACTIVE' ? 'PAUSED' : 'ACTIVE';
    setOffers((prev) =>
      prev.map((o) =>
        o.id === offerId ? { ...o, status: newStatus } : o
      )
    );
    await dbService.updateOfferStatus(offerId, newStatus);
  };

  const handleAddOffers = async (newOffers: PromoCampaignOffer[]) => {
    setOffers((prev) => [...newOffers, ...prev]);
    for (const off of newOffers) {
      await dbService.saveOffer(off);
    }
    addToast({
      type: 'success',
      title: `${newOffers.length} AI Campaign(s) Launched`,
      message: 'Dynamic Razorpay promotional rules persisted to Firestore.',
      priority: 'MEDIUM',
    });
  };

  // Review actions
  const handleAddReview = async (newReview: ReviewItem) => {
    setReviews((prev) => [newReview, ...prev]);
    await dbService.saveReview(newReview);
    
    // Global notification trigger logic for merchant alerts
    if (newReview.rating <= 2 || newReview.sentiment === 'NEGATIVE') {
      notifyCriticalReview(newReview);
    } else {
      addToast({
        type: 'info',
        title: `New Review Received (${newReview.rating}★)`,
        message: `${newReview.customerName} submitted feedback for ${newReview.productName}.`,
        priority: 'LOW',
        actionLabel: 'Inspect Feedback',
        onAction: () => {
          setAppMode('merchant');
          setActiveTab('review-intelligence');
        },
      });
    }
  };

  // Cart actions
  const handleAddToCart = (product: Product, quantity = 1) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { product, quantity }];
    });
  };

  const handleUpdateCartQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      handleRemoveFromCart(productId);
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const handleRemoveFromCart = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  const handleOrderSuccess = async (orderValue: number, customerName: string) => {
    const updatedMetrics: StoreMetrics = {
      ...metrics,
      totalGmv: (metrics?.totalGmv ?? 2480500) + orderValue,
      aiAttributedGmv: (metrics?.aiAttributedGmv ?? 765400) + orderValue,
      totalOrders: (metrics?.totalOrders ?? 874) + 1,
    };
    setMetrics(updatedMetrics);
    await dbService.updateMetrics(updatedMetrics);

    addToast({
      type: 'success',
      title: '🎉 Razorpay Order Completed',
      message: `Received payment of ₹${orderValue.toLocaleString('en-IN')} from ${customerName}.`,
      priority: 'HIGH',
      actionLabel: 'View Sales Report',
      onAction: () => {
        setAppMode('merchant');
        setActiveTab('sales-reports');
      },
    });
  };

  const activeOffers = offers.filter((o) => o.status === 'ACTIVE');

  // Merchant Tabs configuration
  const merchantTabs: Array<{ id: DashboardTab; label: string; icon: React.ReactNode; badge?: string }> = [
    { id: 'overview', label: 'Growth Cockpit', icon: <Activity className="w-4 h-4" /> },
    { id: 'growth-agent', label: 'AI Growth Copilot', icon: <Bot className="w-4 h-4" />, badge: 'AI' },
    { id: 'offer-generator', label: 'Dynamic Offers', icon: <Tag className="w-4 h-4" /> },
    { id: 'review-intelligence', label: 'Review AI & Sentiment', icon: <MessageSquare className="w-4 h-4" /> },
    { id: 'products', label: 'SKU Catalog & Margins', icon: <Layers className="w-4 h-4" /> },
    { id: 'conversations', label: 'Live Shopper Transcripts', icon: <MessageSquareText className="w-4 h-4" /> },
    { id: 'sales-reports', label: 'Executive Briefings', icon: <FileText className="w-4 h-4" /> },
    { id: 'settings', label: 'Guardrails & Keys', icon: <Settings className="w-4 h-4" /> },
  ];

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-[#EDEDED] flex flex-col font-sans selection:bg-indigo-600 selection:text-white">
      {/* Top Main Navigation Header with Notification Center */}
      <Header
        currentMode={appMode}
        onModeChange={setAppMode}
        metrics={metrics}
        isDarkMode={isDarkMode}
        onToggleDarkMode={() => setIsDarkMode(!isDarkMode)}
        cartCount={cart.reduce((a, b) => a + b.quantity, 0)}
        notifications={notifications}
        onDismissNotification={(id) => {
          setNotifications((prev) => prev.filter((n) => n.id !== id));
          dismissToast(id);
        }}
        onClearAllNotifications={clearAllNotifications}
        onNavigateTab={(tab) => {
          setAppMode('merchant');
          setActiveTab(tab);
        }}
        onTriggerTestRecommendation={handleTriggerTestRecommendation}
        onTriggerTestCriticalReview={handleTriggerTestCriticalReview}
      />

      {/* Global Floating Toast Alert Container */}
      <ToastContainer
        toasts={activeToasts}
        onDismiss={dismissToast}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8 space-y-6">
        {/* Pitch Deck View */}
        {(appMode === 'pitch' || appMode === 'architecture') && <HackathonPitchDeck />}

        {/* Customer Live Storefront View */}
        {appMode === 'storefront' && (
          <CustomerStorefront
            products={products}
            activeOffers={activeOffers}
            cart={cart}
            onAddToCart={handleAddToCart}
            onUpdateCartQuantity={handleUpdateCartQuantity}
            onRemoveFromCart={handleRemoveFromCart}
            onClearCart={handleClearCart}
            onOrderSuccess={handleOrderSuccess}
            onAddReview={handleAddReview}
          />
        )}

        {/* Merchant Admin View */}
        {appMode === 'merchant' && (
          <div className="space-y-6">
            {/* Merchant Sub-navigation Tabs */}
            <div className="overflow-x-auto pb-1 -mx-4 px-4 sm:mx-0 sm:px-0">
              <nav className="flex items-center gap-1.5 p-1 rounded-xl bg-[#121212] border border-[#262626] w-max min-w-full sm:min-w-0" id="merchant-subtabs-nav">
                {merchantTabs.map((tab) => {
                  const isActive = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      id={`tab-${tab.id}`}
                      onClick={() => setActiveTab(tab.id)}
                      className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-bold tracking-tight whitespace-nowrap transition-all ${
                        isActive
                          ? 'bg-white text-black shadow-md shadow-white/10'
                          : 'text-zinc-400 hover:text-zinc-100 hover:bg-[#18181B]'
                      }`}
                    >
                      {tab.icon}
                      <span>{tab.label}</span>
                      {tab.badge && (
                        <span className={`px-1.5 py-0.2 rounded text-[9px] font-black uppercase ${
                          isActive ? 'bg-indigo-600 text-white' : 'bg-indigo-500/20 text-indigo-300'
                        }`}>
                          {tab.badge}
                        </span>
                      )}
                    </button>
                  );
                })}
              </nav>
            </div>

            {/* Active Tab View */}
            {activeTab === 'overview' && (
              <OverviewTab
                metrics={metrics}
                onNavigateTab={setActiveTab}
                recommendations={recommendations}
                onTriggerDiagnosis={handleTriggerDiagnosis}
                onDeployRecommendation={handleDeployRecommendation}
                isDiagnosing={isDiagnosing}
              />
            )}

            {activeTab === 'growth-agent' && (
              <MerchantGrowthAgent
                products={products}
                metrics={metrics}
                recommendations={recommendations}
                onDeployRecommendation={handleDeployRecommendation}
                onRefreshDiagnosis={handleTriggerDiagnosis}
                isDiagnosing={isDiagnosing}
              />
            )}

            {activeTab === 'offer-generator' && (
              <OfferGenerator
                products={products}
                offers={offers}
                onToggleOfferStatus={handleToggleOfferStatus}
                onAddOffers={handleAddOffers}
              />
            )}

            {activeTab === 'review-intelligence' && (
              <ReviewIntelligence
                reviews={reviews}
                onAddReview={handleAddReview}
              />
            )}

            {activeTab === 'products' && (
              <ProductCatalog
                products={products}
                onAddProduct={handleAddProduct}
                onUpdateProduct={handleUpdateProduct}
                onDeleteProduct={handleDeleteProduct}
              />
            )}

            {activeTab === 'conversations' && (
              <ConversationLogs conversations={conversations} />
            )}

            {activeTab === 'sales-reports' && (
              <ReportGenerator
                metrics={metrics}
                products={products}
              />
            )}

            {activeTab === 'settings' && <SettingsView />}
          </div>
        )}
      </main>

      {/* Global Compact Footer */}
      <footer className="border-t border-[#262626] bg-[#121212] py-4 px-6 text-center text-xs text-zinc-400 flex flex-col sm:flex-row items-center justify-between gap-2">
        <span className="font-bold text-zinc-300">AuraCommerce AI • Razorpay Buildathon 2026</span>
        <div className="flex items-center gap-4 text-[11px] text-zinc-400">
          <span>Track: <strong className="text-white font-bold">AI Growth & Agentic Commerce</strong></span>
          <span>•</span>
          <span>Engine: <strong className="text-indigo-400 font-bold">Gemini 3.7 Flash</strong></span>
        </div>
      </footer>
    </div>
  );
}

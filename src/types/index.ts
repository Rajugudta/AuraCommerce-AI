export type AppMode = 'merchant' | 'storefront' | 'pitch' | 'architecture';

export type DashboardTab = 
  | 'overview' 
  | 'growth-agent' 
  | 'offer-generator' 
  | 'review-intelligence' 
  | 'sales-reports' 
  | 'products' 
  | 'conversations' 
  | 'settings';

export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  originalPrice?: number;
  costPrice: number;
  stock: number;
  salesVelocity: 'FAST' | 'NORMAL' | 'SLOW';
  rating: number;
  reviewCount: number;
  description: string;
  ingredientsOrSpecs?: string[];
  tags: string[];
  imageUrl: string;
  crossSellIds?: string[];
  isFeatured?: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
  appliedDiscount?: number;
}

export interface AppliedOffer {
  code: string;
  title: string;
  discountPercentage?: number;
  discountAmount?: number;
  description: string;
}

export interface CustomerMessage {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: string;
  recommendedProductIds?: string[];
  suggestedOffer?: {
    code?: string;
    discount?: string;
    title?: string;
    triggerReason?: string;
  };
}

export interface ConversationLog {
  id: string;
  customerName: string;
  customerAvatar?: string;
  startedAt: string;
  lastMessage: string;
  messageCount: number;
  intent: 'INQUIRY' | 'PRODUCT_SEARCH' | 'CHECKOUT_INTENT' | 'DISCOUNT_REQUEST' | 'SUPPORT';
  sentiment: 'POSITIVE' | 'NEUTRAL' | 'NEGATIVE';
  status: 'CONVERTED' | 'CART_ACTIVE' | 'BROWSING' | 'RESOLVED';
  orderValue?: number;
  messages: CustomerMessage[];
}

export interface GrowthRecommendation {
  id?: string;
  title: string;
  expectedLift: string;
  confidence: number;
  priority: 'CRITICAL' | 'HIGH' | 'MEDIUM';
  implementationAction: 'CREATE_BUNDLE_OFFER' | 'PRICE_OPTIMIZATION' | 'RESTOCK_ALERT' | 'CAMPAIGN_TRIGGER';
  details: string;
  applied?: boolean;
}

export interface PromoCampaignOffer {
  id: string;
  code: string;
  type: 'PERCENTAGE_DISCOUNT' | 'BUNDLE_PERK' | 'TIERED_SPEND' | 'FREE_GIFT';
  discountValue: string;
  title: string;
  minOrderValue: number;
  suggestedProducts: string[];
  projectedConversionRate: string;
  estimatedRevenueLift: string;
  status: 'ACTIVE' | 'DRAFT' | 'PAUSED';
  redeemedCount?: number;
}

export interface ReviewItem {
  id: string;
  customerName: string;
  productName: string;
  productId: string;
  rating: number;
  date: string;
  title: string;
  comment: string;
  sentiment: 'POSITIVE' | 'NEUTRAL' | 'NEGATIVE';
  tags: string[];
  aiReply?: string;
  verifiedPurchase: boolean;
}

export interface ReviewAnalysisResult {
  overallSentimentScore: number;
  sentimentBreakdown: { positive: number; neutral: number; negative: number };
  topStrengths: string[];
  criticalIssues: string[];
  actionableFixes: Array<{
    department: string;
    suggestion: string;
    priority: 'HIGH' | 'MEDIUM' | 'LOW';
  }>;
  aiGeneratedReviewReplies?: Array<{
    reviewId: string;
    reply: string;
  }>;
}

export interface SalesReportData {
  reportTitle: string;
  executiveSummary: string;
  kpiHighlights: Array<{
    metric: string;
    value: string;
    change: string;
    status: 'POSITIVE' | 'NEUTRAL' | 'NEGATIVE';
  }>;
  agentPerformanceAnalysis: string;
  riskFactors: string[];
  strategicForecastNext30Days: string;
}

export interface StoreMetrics {
  totalGmv: number;
  totalOrders: number;
  averageOrderValue: number;
  aiAttributedGmv: number;
  aiConversionRate: number;
  organicConversionRate: number;
  activeShopperSessions: number;
  activeCampaignsCount: number;
}

export interface OrderRecord {
  id: string;
  customerName: string;
  customerPhone: string;
  customerEmail?: string;
  items: Array<{
    productId: string;
    productName: string;
    price: number;
    quantity: number;
  }>;
  subtotal: number;
  discountApplied?: number;
  discountCode?: string;
  totalAmount: number;
  razorpayPaymentId: string;
  razorpayOrderId: string;
  razorpaySignature?: string;
  paymentMethod: string;
  status: 'PAID' | 'PENDING' | 'REFUNDED';
  createdAt: string;
}

export interface ToastNotification {
  id: string;
  type: 'recommendation' | 'critical_review' | 'success' | 'alert' | 'info';
  title: string;
  message: string;
  timestamp: string;
  read?: boolean;
  priority?: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW';
  actionLabel?: string;
  onAction?: () => void;
  meta?: {
    recommendation?: GrowthRecommendation;
    review?: ReviewItem;
    targetTab?: DashboardTab;
    lift?: string;
    rating?: number;
  };
}

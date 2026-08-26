import {
  collection,
  doc,
  getDocs,
  setDoc,
  updateDoc,
  deleteDoc,
  onSnapshot,
  query,
  orderBy,
  limit,
  serverTimestamp,
  getDoc,
} from 'firebase/firestore';
import { db } from './firebase';
import {
  Product,
  PromoCampaignOffer,
  ReviewItem,
  StoreMetrics,
  GrowthRecommendation,
  ConversationLog,
  OrderRecord,
} from '../types';
import {
  INITIAL_PRODUCTS,
  INITIAL_OFFERS,
  INITIAL_REVIEWS,
  INITIAL_METRICS,
  INITIAL_RECOMMENDATIONS,
  INITIAL_CONVERSATIONS,
} from '../data/mockData';

const PRODUCTS_COL = 'products';
const OFFERS_COL = 'offers';
const REVIEWS_COL = 'reviews';
const METRICS_COL = 'metrics';
const RECOMMENDATIONS_COL = 'recommendations';
const CONVERSATIONS_COL = 'conversations';
const ORDERS_COL = 'orders';

export const dbService = {
  // 1. Initial Firestore Seeder
  async seedInitialDataIfEmpty(): Promise<boolean> {
    try {
      const prodSnap = await getDocs(collection(db, PRODUCTS_COL));
      if (prodSnap.empty) {
        console.log('Firestore is empty. Seeding initial realistic AuraBotanica merchant data...');

        // Seed products
        for (const prod of INITIAL_PRODUCTS) {
          await setDoc(doc(db, PRODUCTS_COL, prod.id), prod);
        }

        // Seed offers
        for (const off of INITIAL_OFFERS) {
          await setDoc(doc(db, OFFERS_COL, off.id), off);
        }

        // Seed reviews
        for (const rev of INITIAL_REVIEWS) {
          await setDoc(doc(db, REVIEWS_COL, rev.id), rev);
        }

        // Seed metrics
        await setDoc(doc(db, METRICS_COL, 'store-overview'), INITIAL_METRICS);

        // Seed recommendations
        for (let i = 0; i < INITIAL_RECOMMENDATIONS.length; i++) {
          const rec = INITIAL_RECOMMENDATIONS[i];
          const recId = rec.id || `rec-${i + 1}`;
          await setDoc(doc(db, RECOMMENDATIONS_COL, recId), { ...rec, id: recId });
        }

        // Seed conversations
        for (const conv of INITIAL_CONVERSATIONS) {
          await setDoc(doc(db, CONVERSATIONS_COL, conv.id), conv);
        }

        console.log('Firestore successfully seeded with rich AuraBotanica merchant data.');
        return true;
      }
      return false;
    } catch (err) {
      console.warn('Firestore seeding error (using local memory fallback if offline):', err);
      return false;
    }
  },

  // 2. Products
  async getProducts(): Promise<Product[]> {
    try {
      const snap = await getDocs(collection(db, PRODUCTS_COL));
      if (!snap.empty) {
        return snap.docs.map((d) => d.data() as Product);
      }
      return INITIAL_PRODUCTS;
    } catch (err) {
      console.warn('Failed to fetch products from Firestore:', err);
      return INITIAL_PRODUCTS;
    }
  },

  subscribeProducts(callback: (products: Product[]) => void) {
    try {
      return onSnapshot(collection(db, PRODUCTS_COL), (snap) => {
        if (!snap.empty) {
          callback(snap.docs.map((d) => d.data() as Product));
        }
      }, (err) => {
        console.warn('Products live subscription error:', err);
      });
    } catch (e) {
      console.warn('Could not establish products live subscription:', e);
      return () => {};
    }
  },

  async saveProduct(product: Product): Promise<void> {
    try {
      await setDoc(doc(db, PRODUCTS_COL, product.id), product);
    } catch (err) {
      console.error('Failed to save product in Firestore:', err);
    }
  },

  async deleteProduct(productId: string): Promise<void> {
    try {
      await deleteDoc(doc(db, PRODUCTS_COL, productId));
    } catch (err) {
      console.error('Failed to delete product in Firestore:', err);
    }
  },

  // 3. Reviews
  async getReviews(): Promise<ReviewItem[]> {
    try {
      const snap = await getDocs(collection(db, REVIEWS_COL));
      if (!snap.empty) {
        return snap.docs.map((d) => d.data() as ReviewItem);
      }
      return INITIAL_REVIEWS;
    } catch (err) {
      console.warn('Failed to fetch reviews from Firestore:', err);
      return INITIAL_REVIEWS;
    }
  },

  subscribeReviews(callback: (reviews: ReviewItem[]) => void) {
    try {
      return onSnapshot(collection(db, REVIEWS_COL), (snap) => {
        if (!snap.empty) {
          callback(snap.docs.map((d) => d.data() as ReviewItem));
        }
      }, (err) => {
        console.warn('Reviews live subscription error:', err);
      });
    } catch (e) {
      console.warn('Could not establish reviews live subscription:', e);
      return () => {};
    }
  },

  async saveReview(review: ReviewItem): Promise<void> {
    try {
      await setDoc(doc(db, REVIEWS_COL, review.id), review);
    } catch (err) {
      console.error('Failed to save review in Firestore:', err);
    }
  },

  async updateReviewReply(reviewId: string, reply: string): Promise<void> {
    try {
      await updateDoc(doc(db, REVIEWS_COL, reviewId), { aiReply: reply });
    } catch (err) {
      console.error('Failed to update review reply in Firestore:', err);
    }
  },

  // 4. Offers & Campaigns
  async getOffers(): Promise<PromoCampaignOffer[]> {
    try {
      const snap = await getDocs(collection(db, OFFERS_COL));
      if (!snap.empty) {
        return snap.docs.map((d) => d.data() as PromoCampaignOffer);
      }
      return INITIAL_OFFERS;
    } catch (err) {
      console.warn('Failed to fetch offers from Firestore:', err);
      return INITIAL_OFFERS;
    }
  },

  subscribeOffers(callback: (offers: PromoCampaignOffer[]) => void) {
    try {
      return onSnapshot(collection(db, OFFERS_COL), (snap) => {
        if (!snap.empty) {
          callback(snap.docs.map((d) => d.data() as PromoCampaignOffer));
        }
      }, (err) => {
        console.warn('Offers live subscription error:', err);
      });
    } catch (e) {
      console.warn('Could not establish offers live subscription:', e);
      return () => {};
    }
  },

  async saveOffer(offer: PromoCampaignOffer): Promise<void> {
    try {
      await setDoc(doc(db, OFFERS_COL, offer.id), offer);
    } catch (err) {
      console.error('Failed to save offer in Firestore:', err);
    }
  },

  async updateOfferStatus(offerId: string, status: 'ACTIVE' | 'DRAFT' | 'PAUSED'): Promise<void> {
    try {
      await updateDoc(doc(db, OFFERS_COL, offerId), { status });
    } catch (err) {
      console.error('Failed to update offer status:', err);
    }
  },

  // 5. Store Metrics
  async getMetrics(): Promise<StoreMetrics> {
    try {
      const snap = await getDoc(doc(db, METRICS_COL, 'store-overview'));
      if (snap.exists()) {
        return snap.data() as StoreMetrics;
      }
      return INITIAL_METRICS;
    } catch (err) {
      console.warn('Failed to fetch metrics from Firestore:', err);
      return INITIAL_METRICS;
    }
  },

  async updateMetrics(metrics: StoreMetrics): Promise<void> {
    try {
      await setDoc(doc(db, METRICS_COL, 'store-overview'), metrics, { merge: true });
    } catch (err) {
      console.error('Failed to update metrics in Firestore:', err);
    }
  },

  // 6. Growth Recommendations
  async getRecommendations(): Promise<GrowthRecommendation[]> {
    try {
      const snap = await getDocs(collection(db, RECOMMENDATIONS_COL));
      if (!snap.empty) {
        return snap.docs.map((d) => d.data() as GrowthRecommendation);
      }
      return INITIAL_RECOMMENDATIONS;
    } catch (err) {
      console.warn('Failed to fetch recommendations from Firestore:', err);
      return INITIAL_RECOMMENDATIONS;
    }
  },

  async saveRecommendations(recs: GrowthRecommendation[]): Promise<void> {
    try {
      for (let i = 0; i < recs.length; i++) {
        const rec = recs[i];
        const id = rec.id || `rec-${Date.now()}-${i}`;
        await setDoc(doc(db, RECOMMENDATIONS_COL, id), { ...rec, id });
      }
    } catch (err) {
      console.error('Failed to save recommendations to Firestore:', err);
    }
  },

  // 7. Orders & Payments
  async getOrders(): Promise<OrderRecord[]> {
    try {
      const q = query(collection(db, ORDERS_COL), orderBy('createdAt', 'desc'), limit(50));
      const snap = await getDocs(q);
      if (!snap.empty) {
        return snap.docs.map((d) => d.data() as OrderRecord);
      }
      return [];
    } catch (err) {
      console.warn('Failed to fetch orders from Firestore:', err);
      return [];
    }
  },

  async saveOrder(order: OrderRecord): Promise<void> {
    try {
      await setDoc(doc(db, ORDERS_COL, order.id), order);
    } catch (err) {
      console.error('Failed to save order in Firestore:', err);
    }
  },

  // 8. Conversations
  async getConversations(): Promise<ConversationLog[]> {
    try {
      const snap = await getDocs(collection(db, CONVERSATIONS_COL));
      if (!snap.empty) {
        return snap.docs.map((d) => d.data() as ConversationLog);
      }
      return INITIAL_CONVERSATIONS;
    } catch (err) {
      console.warn('Failed to fetch conversations from Firestore:', err);
      return INITIAL_CONVERSATIONS;
    }
  },

  async saveConversation(conv: ConversationLog): Promise<void> {
    try {
      await setDoc(doc(db, CONVERSATIONS_COL, conv.id), conv);
    } catch (err) {
      console.error('Failed to save conversation in Firestore:', err);
    }
  },
};

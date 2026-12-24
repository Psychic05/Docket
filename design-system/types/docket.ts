export const DOCKET_CATEGORIES = [
  'Laptops',
  'Audio',
  'Smartphones',
  'Monitors',
  'Kitchen',
  'Home',
  'Wearables',
  'Tools & Gear',
] as const;

export type DocketCategory = (typeof DOCKET_CATEGORIES)[number];

export type ReviewerTier = 1 | 2 | 3;

export const TIER_META: Record<ReviewerTier, { short: string; title: string; desc: string }> = {
  1: {
    short: 'Tier 1 · Casual',
    title: 'Tier 1: Casual / Hands-Off',
    desc: 'You prefer products that work reliably out of the box with strong warranties and zero DIY.',
  },
  2: {
    short: 'Tier 2 · DIYer',
    title: 'Tier 2: Everyday DIYer',
    desc: 'You are comfortable with quick screw-and-swap fixes like RAM, SSDs, batteries, and filters.',
  },
  3: {
    short: 'Tier 3 · Tinkerer',
    title: 'Tier 3: Tinkerer / Pro',
    desc: 'You own precision or diagnostic tools and value deep repairability, parts availability, and low bricking risk.',
  },
};

export type ScreenRoute =
  | { name: 'home' }
  | { name: 'search'; query: string; category?: string }
  | { name: 'product'; productId: string }
  | { name: 'compare' }
  | { name: 'profile'; tab?: 'reviews' | 'saved' | 'settings' };

export type SpecVerdict = 'Matches' | 'Overstated' | 'Exceeds';

export interface ClaimedSpec {
  id: string;
  label: string;
  claimed: string;
  reality: string;
  verdict: SpecVerdict;
  ownerReports: number;
  /** Optional numeric values to scale ComparisonBars proportionally. */
  claimedValue?: number;
  foundValue?: number;
  /** True when a lower numeric value is better (e.g., weight, heat-up time). */
  lowerIsBetter?: boolean;
}

export interface ProductProblem {
  id: string;
  title: string;
  timeframe: string;
  partCost: string;
  difficulty: 'Easy DIY' | 'Pro Shop' | 'Glued / Unfixable';
  summary: string;
}

export interface FailureTimeline {
  m0to6: number;   // % of reported issues
  m6to18: number;
  m18plus: number;
}

export interface ProductMetric {
  label: string;
  score: number; // out of 10
  summary: string;
}

export interface ProductVariant {
  id: string;
  name: string;
  sku: string;
  price: number;
  notes?: string;
}

export interface ReviewReply {
  id: string;
  author: string;
  handle: string;
  tier: ReviewerTier;
  date: string;
  body: string;
}

export interface ProductReview {
  id: string;
  productId: string;
  variantName: string;
  author: string;
  handle: string;
  tier: ReviewerTier;
  ownershipDuration: string;
  date: string;
  scores: {
    monetaryRepairValue: number;
    fixSpeed: number;
    repairSafety: number;
    repairSimplicity: number;
  };
  pro: string;
  con: string;
  body: string;
  claimedNotes?: Array<{ spec: string; verdict: SpecVerdict; note?: string }>;
  photosCount: number;
  issueFaced?: string;
  repairDifficulty?: 'No repairs yet' | 'Easy DIY' | 'Pro Shop' | 'Glued / Unfixable';
  repairCost?: string;
  workload?: 'Light use' | 'Daily commute' | 'Heavy workload';
  isSetupError?: boolean;
  replies: ReviewReply[];
}

export interface Product {
  id: string;
  name: string;
  brand: string;
  category: DocketCategory;
  releaseYear: number;
  price: number;
  verifiedOwners: number;
  topPro: string;
  topCon: string;
  trueCostPerYear: string;
  trueCostPerYearNum?: number;
  estPartsCost?: number;
  estLifespanYears?: number;
  warrantyNote: string;
  fixableByTier?: ReviewerTier;
  variantTraps?: Record<string, string[]>;
  defaultTraps?: string[];
  failureTimeline?: FailureTimeline;
  commonProblems?: ProductProblem[];
  imageTint: string;
  imageGlyph: string;
  imageUrl?: string;
  variants: ProductVariant[];
  metrics: ProductMetric[];
  specs: ClaimedSpec[];
}

export interface UserProfile {
  loggedIn: boolean;
  name: string;
  handle: string;
  email: string;
  tier: ReviewerTier | null;
  bookmarkedIds: string[];
  savedComparisons: Array<{ id: string; title: string; productIds: string[]; savedAt: string }>;
}

export type ActiveDialog =
  | null
  | { type: 'auth'; mode: 'login' | 'signup'; pendingAction?: () => void }
  | { type: 'onboarding' }
  | { type: 'add-product'; initialName?: string }
  | { type: 'add-variant'; productId: string }
  | { type: 'review'; productId: string; variantName?: string; editReviewId?: string }
  | { type: 'report-product'; productId: string }
  | { type: 'report-review'; productId: string; reviewId: string }
  | { type: 'reply'; productId: string; reviewId: string };

import { ClaimedSpec, Product, ProductMetric, ProductReview, SpecVerdict } from '@docket/types/docket';

const METRIC_DEFS: Array<{
  key: keyof ProductReview['scores'];
  label: string;
  emptySummary: string;
}> = [
  { key: 'repairSafety', label: 'Repair Safety', emptySummary: 'No reviews yet — be the first to rate' },
  { key: 'fixSpeed', label: 'Fix Speed', emptySummary: 'No reviews yet — be the first to rate' },
  { key: 'repairSimplicity', label: 'Repair Simplicity', emptySummary: 'No reviews yet — be the first to rate' },
  { key: 'monetaryRepairValue', label: 'Monetary Repair Value', emptySummary: 'No reviews yet — be the first to rate' },
];

export interface ComputedProductMetrics {
  metrics: ProductMetric[];
  reviewCount: number;
  hasReviews: boolean;
}

function durationWeight(dur: string): number {
  if (dur.includes('2+')) return 24;
  if (dur.includes('1–2')) return 15;
  if (dur.includes('6–12')) return 9;
  if (dur.includes('3–6')) return 4;
  return 2;
}

/**
 * Averages the 4 metric scores across a product's reviews for display in
 * the Longevity & Durability section. Falls back to the product's seeded
 * metrics if the product has no matching reviews yet.
 */
export function computeProductMetrics(
  product: Product,
  reviews: ProductReview[],
  options?: { excludeSetupErrors?: boolean }
): ComputedProductMetrics {
  const valid = options?.excludeSetupErrors
    ? reviews.filter(r => !r.isSetupError)
    : reviews;

  if (valid.length === 0) {
    return {
      reviewCount: 0,
      hasReviews: false,
      metrics: METRIC_DEFS.map(def => {
        const existing = product.metrics.find(m => m.label === def.label);
        return {
          label: def.label,
          score: existing?.score ?? 0,
          summary: existing?.summary || def.emptySummary,
        };
      }),
    };
  }

  const metrics: ProductMetric[] = METRIC_DEFS.map(def => {
    const sum = valid.reduce((acc, r) => acc + r.scores[def.key], 0);
    const avg = Math.round((sum / valid.length) * 10) / 10;
    const existing = product.metrics.find(m => m.label === def.label);
    return {
      label: def.label,
      score: avg,
      summary:
        existing?.summary ||
        `Avg from ${valid.length} ${valid.length === 1 ? 'review' : 'reviews'}`,
    };
  });

  return {
    reviewCount: valid.length,
    hasReviews: true,
    metrics,
  };
}

/**
 * Picks the highest-signal Pro and Con deterministically from reviews.
 * Ranks by: repeated mentions first, then photo-verified reviews, then longer ownership.
 * Falls back to product.topPro / product.topCon if there are no reviews yet.
 */
export function computeTopProsCons(
  product: Product,
  reviews: ProductReview[],
  options?: { excludeSetupErrors?: boolean }
): { topPro: string; topCon: string } {
  const valid = options?.excludeSetupErrors
    ? reviews.filter(r => !r.isSetupError)
    : reviews;

  if (valid.length === 0) {
    return { topPro: product.topPro, topCon: product.topCon };
  }

  const pickBest = (field: 'pro' | 'con', fallback: string): string => {
    const buckets = new Map<string, { text: string; score: number }>();
    for (const r of valid) {
      const text = r[field]?.trim();
      if (!text) continue;
      const key = text.toLowerCase();
      const weight = 10 + (r.photosCount > 0 ? 5 : 0) + durationWeight(r.ownershipDuration) * 0.25;
      const prev = buckets.get(key);
      if (prev) {
        prev.score += weight;
      } else {
        buckets.set(key, { text, score: weight });
      }
    }
    let best: { text: string; score: number } | null = null;
    for (const entry of buckets.values()) {
      if (!best || entry.score > best.score) best = entry;
    }
    return best ? best.text : fallback;
  };

  return {
    topPro: pickBest('pro', product.topPro),
    topCon: pickBest('con', product.topCon),
  };
}

/**
 * Tallies review `claimedNotes` verdicts per spec deterministically.
 * Updates each spec's `ownerReports` and majority `verdict` when reviews
 * include verdicts for that spec, keeping numeric bar lengths intact.
 */
export function computeProductSpecs(
  product: Product,
  reviews: ProductReview[],
  options?: { excludeSetupErrors?: boolean }
): ClaimedSpec[] {
  const valid = options?.excludeSetupErrors
    ? reviews.filter(r => !r.isSetupError)
    : reviews;

  if (valid.length === 0) return product.specs;

  return product.specs.map(spec => {
    const counts: Record<SpecVerdict, number> = {
      Matches: 0,
      Overstated: 0,
      Exceeds: 0,
    };
    let reportCount = 0;

    for (const r of valid) {
      if (!r.claimedNotes) continue;
      for (const note of r.claimedNotes) {
        if (note.spec.toLowerCase() === spec.label.toLowerCase()) {
          counts[note.verdict] += 1;
          reportCount += 1;
        }
      }
    }

    if (reportCount === 0) return spec;

    // Pick majority verdict; ties keep the existing seeded verdict as tie-breaker
    let verdict: SpecVerdict = spec.verdict;
    let bestCount = counts[spec.verdict];
    (['Overstated', 'Exceeds', 'Matches'] as SpecVerdict[]).forEach(v => {
      if (counts[v] > bestCount) {
        verdict = v;
        bestCount = counts[v];
      }
    });

    return {
      ...spec,
      verdict,
      ownerReports: reportCount,
    };
  });
}

import React, { useEffect, useState } from 'react';
import { HelpCircle, PenLine } from 'lucide-react';
import { Product, ProductReview, ReviewerTier, ScreenRoute, TIER_META } from '@docket/types/docket';
import {
  Breadcrumb,
  Badge,
  Button,
  ButtonGroup,
  ComparisonBars,
  EmptyState,
  Filters,
  IconButton,
  InfoCard,
  Metrics,
  OwnershipFilter,
  ProductInfo,
  ReviewCard,
  Table,
} from '@docket/components';
import {
  computeProductMetrics,
  computeProductSpecs,
  computeTierDisagreement,
  computeTopProsCons,
} from '../lib/metrics';
import './Screens.css';

interface ProductScreenProps {
  product: Product;
  reviews: ProductReview[];
  viewerTier: ReviewerTier | null;
  isCompared: boolean;
  isBookmarked: boolean;
  onNavigate: (r: ScreenRoute) => void;
  onToggleCompare: () => void;
  onToggleBookmark: () => void;
  onWriteReview: (variantName: string) => void;
  onAddVariant: () => void;
  onStartOnboarding: () => void;
  onReportSpec: () => void;
  onReportReview: (reviewId: string) => void;
  onReplyReview: (reviewId: string) => void;
}

function durationMonths(dur: string): number {
  if (dur.includes('2+')) return 24;
  if (dur.includes('1–2')) return 15;
  if (dur.includes('6–12')) return 9;
  if (dur.includes('3–6')) return 4;
  return 2;
}

export const ProductScreen: React.FC<ProductScreenProps> = ({
  product,
  reviews,
  viewerTier,
  isCompared,
  onNavigate,
  onToggleCompare,
  onWriteReview,
  onAddVariant,
  onStartOnboarding,
  onReportReview,
  onReplyReview,
}) => {
  const [selectedVariantId, setSelectedVariantId] = useState(product.variants[0]?.id || '');
  const [tierFilter, setTierFilter] = useState<string>(viewerTier ? String(viewerTier) : 'all');
  const [similarOnly, setSimilarOnly] = useState(false);
  const [ownershipFilter, setOwnershipFilter] = useState<OwnershipFilter>('any');
  const [photosOnly, setPhotosOnly] = useState(false);
  const [hideNoviceErrors, setHideNoviceErrors] = useState(true);
  const [showTierHelp, setShowTierHelp] = useState(false);

  useEffect(() => {
    setTierFilter(viewerTier ? String(viewerTier) : 'all');
    setSelectedVariantId(product.variants[0]?.id || '');
  }, [viewerTier, product.id, product.variants]);

  const activeVariant = product.variants.find(v => v.id === selectedVariantId) || product.variants[0];

  const filteredReviews = reviews.filter(r => {
    if (similarOnly && viewerTier && r.tier !== viewerTier) return false;
    if (!similarOnly && tierFilter !== 'all' && String(r.tier) !== tierFilter) return false;
    if (ownershipFilter === '6m' && durationMonths(r.ownershipDuration) < 6) return false;
    if (ownershipFilter === '1y' && durationMonths(r.ownershipDuration) < 12) return false;
    if (photosOnly && r.photosCount === 0) return false;
    if (hideNoviceErrors && r.isSetupError) return false;
    return true;
  });

  const ownerCount = product.verifiedOwners;
  const metricOpts = { excludeSetupErrors: hideNoviceErrors };
  const { metrics: averagedMetrics, reviewCount: metricReviewCount, hasReviews } =
    computeProductMetrics(product, reviews, metricOpts);
  const { topPro: derivedTopPro, topCon: derivedTopCon } =
    computeTopProsCons(product, reviews, metricOpts);
  const derivedSpecs = computeProductSpecs(product, reviews, metricOpts);
  const tierDisagreement = computeTierDisagreement(reviews, metricOpts);
  const productWithDerived: Product = {
    ...product,
    topPro: derivedTopPro,
    topCon: derivedTopCon,
    specs: derivedSpecs,
  };

  return (
    <div className="page-container dk-product-top">
      <Breadcrumb
        items={[
          { label: 'Home', onClick: () => onNavigate({ name: 'home' }) },
          { label: product.category, onClick: () => onNavigate({ name: 'search', query: '', category: product.category }) },
          { label: product.name, active: true },
        ]}
      />

      {/* Custom Product Info Component (Figma 855:7017) */}
      <div className="dk-product-overview">
        <ProductInfo
          product={productWithDerived}
          activeVariant={activeVariant}
          selectedVariantId={selectedVariantId}
          viewerTier={viewerTier}
          isCompared={isCompared}
          onSelectVariant={setSelectedVariantId}
          onAddVariant={onAddVariant}
          onToggleCompare={onToggleCompare}
        />
      </div>

      {/* Equal 2-Column Specs & Longevity Cards */}
      <div className="dk-product-split">
        <section className="dk-section" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div className="dk-section__head">
            <h2 className="t-h6">Specs: Claimed vs. Reality</h2>
            <span className="t-caption">n = {ownerCount}</span>
          </div>

          <Table
            rowKey={s => s.id}
            rows={derivedSpecs}
            columns={[
              {
                key: 'category',
                header: 'CATEGORY',
                render: s => {
                  const catColor =
                    s.verdict === 'Overstated'
                      ? 'var(--text-error)'
                      : 'var(--text-success)';
                  return <span style={{ color: catColor }}>{s.label}</span>;
                },
              },
              {
                key: 'claimed',
                header: 'CLAIMED',
                render: s => <span style={{ color: 'var(--text-caption)' }}>{s.claimed}</span>,
              },
              {
                key: 'bars',
                header: 'DIFF',
                render: s => (
                  <ComparisonBars
                    claimedValue={s.claimedValue}
                    foundValue={s.foundValue}
                    verdict={s.verdict}
                    label={s.label}
                    lowerIsBetter={s.lowerIsBetter}
                  />
                ),
              },
              {
                key: 'found',
                header: 'FOUND',
                render: s => <span style={{ color: 'var(--text-heading)' }}>{s.reality}</span>,
              },
            ]}
          />
        </section>

        <section className="dk-section" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div className="dk-section__head">
            <h2 className="t-h6">Longevity & Durability</h2>
            <span className="t-caption">
              {hasReviews ? `avg · n = ${metricReviewCount}` : 'n = 0'}
            </span>
          </div>
          <Metrics metrics={averagedMetrics} />
        </section>
      </div>

      {/* Verified Owner Reviews */}
      <section className="dk-section" style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
        <div className="dk-section__head" style={{ flexWrap: 'wrap', gap: 16 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
            <h2 className="t-h6">Verified Owner Reviews</h2>
            <Button
              variant="fill"
              iconLeft={<PenLine size={16} />}
              onClick={() => onWriteReview(activeVariant?.name || '')}
            >
              Write a Review
            </Button>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
            <ButtonGroup
              value={tierFilter}
              onChange={val => {
                setSimilarOnly(false);
                setTierFilter(val);
              }}
              options={[
                { value: 'all', label: 'All Logs' },
                { value: '1', label: viewerTier === 1 ? 'Your Tier' : 'Tier 1' },
                { value: '2', label: viewerTier === 2 ? 'Your Tier' : 'Tier 2' },
                { value: '3', label: viewerTier === 3 ? 'Your Tier' : 'Tier 3' },
              ]}
            />
            <IconButton
              variant="transparent"
              active={showTierHelp}
              aria-label="What do reviewer tiers mean?"
              title="What do reviewer tiers mean?"
              onClick={() => setShowTierHelp(s => !s)}
            >
              <HelpCircle size={18} />
            </IconButton>
          </div>
        </div>

        {/* Review Filters Component (Figma 856:8910 Type=Reviews) */}
        <Filters
          type="reviews"
          similarOnly={similarOnly}
          onSimilarOnlyChange={checked => {
            if (checked && !viewerTier) {
              onStartOnboarding();
              return;
            }
            setSimilarOnly(checked);
          }}
          photosOnly={photosOnly}
          onPhotosOnlyChange={setPhotosOnly}
          hideNoviceErrors={hideNoviceErrors}
          onHideNoviceErrorsChange={setHideNoviceErrors}
          ownership={ownershipFilter}
          onOwnershipChange={setOwnershipFilter}
        />

        {showTierHelp && (
          <InfoCard
            inline
            type="info"
            tone="info"
            title="How Reviewer Skill Tiers work"
            onDismiss={() => setShowTierHelp(false)}
          >
            <span className="t-body-sm">
              {TIER_META[1].short}: {TIER_META[1].desc}
            </span>
            <span className="t-body-sm">
              {TIER_META[2].short}: {TIER_META[2].desc}
            </span>
            <span className="t-body-sm">
              {TIER_META[3].short}: {TIER_META[3].desc}
            </span>
            {!viewerTier && (
              <div style={{ marginTop: 4 }}>
                <Button variant="outline" onClick={onStartOnboarding}>
                  Take 30s Tier Quiz
                </Button>
              </div>
            )}
          </InfoCard>
        )}

        {tierDisagreement && (
          <InfoCard
            inline
            type="info"
            tone={tierDisagreement.hasDisagreement ? 'warning' : 'success'}
            title={
              tierDisagreement.hasDisagreement
                ? 'Tier Disagreement Detected'
                : 'Strong Agreement Across Tiers'
            }
            pillLabel={`${tierDisagreement.maxSpread.toFixed(1)} pt max gap`}
          >
            <span className="t-body-sm" style={{ color: 'var(--text-body)' }}>
              {tierDisagreement.hasDisagreement
                ? `Largest split on ${tierDisagreement.widestMetricLabel}: Tier ${tierDisagreement.widestLowTier} averages ${tierDisagreement.widestLowScore.toFixed(1)}/10 vs. Tier ${tierDisagreement.widestHighTier} at ${tierDisagreement.widestHighScore.toFixed(1)}/10.`
                : `Reviewers across ${tierDisagreement.tierCount} tiers rate this product consistently (widest gap: ${tierDisagreement.widestMetricLabel}, ${tierDisagreement.maxSpread.toFixed(1)} pts).`}
            </span>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 4 }}>
              {tierDisagreement.tiers.map(t => {
                const isSelected = !similarOnly && tierFilter === String(t.tier);
                return (
                  <button
                    key={t.tier}
                    type="button"
                    onClick={() => {
                      setSimilarOnly(false);
                      setTierFilter(isSelected ? 'all' : String(t.tier));
                    }}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 8,
                      padding: '8px 12px',
                      borderRadius: 'var(--radius-lg)',
                      border: `var(--border-width-md) solid ${isSelected ? 'var(--border-action)' : 'var(--border-default)'}`,
                      background: 'var(--surface-default-primary)',
                      cursor: 'pointer',
                    }}
                  >
                    <span className="t-body-sm" style={{ color: 'var(--text-heading)' }}>
                      {TIER_META[t.tier].short}
                    </span>
                    <Badge tone={t.overallAvg >= 8 ? 'success' : t.overallAvg >= 6.5 ? 'warning' : 'error'}>
                      {t.overallAvg.toFixed(1)}/10
                    </Badge>
                    <span className="t-caption">n = {t.count}</span>
                  </button>
                );
              })}
            </div>
          </InfoCard>
        )}

        {filteredReviews.length === 0 ? (
          <EmptyState
            type="compact"
            title="No owner logs for this filter yet"
            description="Try relaxing your filters or be the first verified owner to log durability metrics."
            action={
              <Button variant="outline" onClick={() => onWriteReview(activeVariant?.name || '')}>
                Write the first review
              </Button>
            }
          />
        ) : (
          <div className="dk-grid-2">
            {filteredReviews.map(rev => (
              <ReviewCard
                key={rev.id}
                review={rev}
                viewerTier={viewerTier}
                onReply={() => onReplyReview(rev.id)}
                onReport={() => onReportReview(rev.id)}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

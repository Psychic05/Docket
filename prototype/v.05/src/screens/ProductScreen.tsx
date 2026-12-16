import React, { useEffect, useState } from 'react';
import { HelpCircle, PenLine } from 'lucide-react';
import { Product, ProductReview, ReviewerTier, ScreenRoute, TIER_META } from '@docket/types/docket';
import {
  Breadcrumb,
  Button,
  ButtonGroup,
  ComparisonBars,
  EmptyState,
  IconButton,
  InfoCard,
  Metrics,
  ProductInfo,
  ReviewCard,
  SwitchLabel,
  Table,
} from '@docket/components';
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
  const [ownershipFilter, setOwnershipFilter] = useState<'all' | '6m' | '1y'>('all');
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

  return (
    <div className="page-container dk-product-top">
      <Breadcrumb
        items={[
          { label: 'Home', onClick: () => onNavigate({ name: 'home' }) },
          { label: product.category, onClick: () => onNavigate({ name: 'search', query: '', category: product.category }) },
          { label: product.name, active: true },
        ]}
      />

      {/* Custom Product Info Component (Figma 847:6791) */}
      <ProductInfo
        product={product}
        activeVariant={activeVariant}
        selectedVariantId={selectedVariantId}
        viewerTier={viewerTier}
        isCompared={isCompared}
        onSelectVariant={setSelectedVariantId}
        onAddVariant={onAddVariant}
        onToggleCompare={onToggleCompare}
      />

      {/* Equal 2-Column Specs & Longevity Cards */}
      <div className="dk-product-split">
        <section className="dk-section" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h2 className="t-h6">Specs: Claimed vs. Reality</h2>
            <span className="t-caption">n = {ownerCount}</span>
          </div>

          <Table
            rowKey={s => s.id}
            rows={product.specs}
            columns={[
              {
                key: 'category',
                header: 'CATEGORY',
                render: s => {
                  const catColor =
                    s.verdict === 'Overstated'
                      ? 'var(--text-error)'
                      : 'var(--text-success)';
                  return <span style={{ fontWeight: 500, color: catColor }}>{s.label}</span>;
                },
              },
              {
                key: 'claimed',
                header: 'CLAIMED',
                render: s => <span style={{ color: 'var(--text-caption)' }}>{s.claimed}</span>,
              },
              {
                key: 'found',
                header: 'FOUND',
                render: s => <span style={{ color: 'var(--text-heading)' }}>{s.reality}</span>,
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
                  />
                ),
              },
            ]}
          />
        </section>

        <section className="dk-section" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h2 className="t-h6">Longevity & Durability</h2>
            <span className="t-caption">n = {ownerCount}</span>
          </div>
          <Metrics metrics={product.metrics} />
        </section>
      </div>

      {/* Verified Owner Reviews */}
      <section className="dk-section" style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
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
            <IconButton
              variant="transparent"
              active={showTierHelp}
              aria-label="What do reviewer tiers mean?"
              title="What do reviewer tiers mean?"
              onClick={() => setShowTierHelp(s => !s)}
            >
              <HelpCircle size={18} />
            </IconButton>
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
          </div>
        </div>

        {/* Review Filters Row: Similar to you · Ownership duration · Photos only · Hide novice errors */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16, flexWrap: 'wrap', padding: '10px 12px', background: 'var(--surface-default-secondary)', border: '2px solid var(--border-default)', borderRadius: 'var(--radius-lg)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 18, flexWrap: 'wrap' }}>
            <SwitchLabel
              checked={similarOnly}
              onChange={checked => {
                if (checked && !viewerTier) {
                  onStartOnboarding();
                  return;
                }
                setSimilarOnly(checked);
              }}
              label="Similar to you"
            />
            <SwitchLabel
              checked={photosOnly}
              onChange={setPhotosOnly}
              label="Photos only"
            />
            <SwitchLabel
              checked={hideNoviceErrors}
              onChange={setHideNoviceErrors}
              label="Hide novice errors"
            />
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span className="t-caption">Ownership:</span>
            <ButtonGroup
              value={ownershipFilter}
              onChange={v => setOwnershipFilter(v as 'all' | '6m' | '1y')}
              options={[
                { value: 'all', label: 'Any' },
                { value: '6m', label: '6+ mo' },
                { value: '1y', label: '1+ yr' },
              ]}
            />
          </div>
        </div>

        {showTierHelp && (
          <InfoCard
            inline
            type="info"
            tone="info"
            title="How Reviewer Skill Tiers work"
            onDismiss={() => setShowTierHelp(false)}
          >
            <span className="t-body-sm">
              <strong>{TIER_META[1].short}:</strong> {TIER_META[1].desc}
            </span>
            <span className="t-body-sm">
              <strong>{TIER_META[2].short}:</strong> {TIER_META[2].desc}
            </span>
            <span className="t-body-sm">
              <strong>{TIER_META[3].short}:</strong> {TIER_META[3].desc}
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

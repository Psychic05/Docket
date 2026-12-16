import React, { useEffect, useState } from 'react';
import { HelpCircle, PenLine, Plus } from 'lucide-react';
import { Product, ProductReview, ReviewerTier, ScreenRoute, TIER_META } from '@docket/types/docket';
import {
  AvatarGroup,
  Breadcrumb,
  Button,
  ButtonGroup,
  Dropdown,
  EmptyState,
  IconButton,
  InfoCard,
  Metrics,
  ReviewCard,
  Table,
  Thumbnail,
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
  const [showTierHelp, setShowTierHelp] = useState(false);

  useEffect(() => {
    setTierFilter(viewerTier ? String(viewerTier) : 'all');
    setSelectedVariantId(product.variants[0]?.id || '');
  }, [viewerTier, product.id, product.variants]);

  const activeVariant = product.variants.find(v => v.id === selectedVariantId) || product.variants[0];
  const filteredReviews = tierFilter === 'all'
    ? reviews
    : reviews.filter(r => String(r.tier) === tierFilter);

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

      {/* Product Header matching v5 Figma */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
        <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
          <div style={{ width: 64 }}>
            <Thumbnail aspectRatio="1:1" src={product.imageUrl} alt={product.name} glyph={product.imageGlyph} tint={product.imageTint} />
          </div>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 14, flexWrap: 'wrap' }}>
            <h1 className="t-h4">{product.name}</h1>
            <span className="t-body-lg" style={{ color: 'var(--text-body)' }}>
              ${(activeVariant?.price || product.price).toLocaleString()}
            </span>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 4 }}>
          <span style={{ fontSize: 12, color: 'var(--text-success)', fontWeight: 500 }}>
            {ownerCount} verified owners
          </span>
          <AvatarGroup
            maxVisible={6}
            items={[
              { name: 'Maya K', initials: 'MK' },
              { name: 'Hannah L', initials: 'HL' },
              { name: 'Marco V', initials: 'MV' },
              { name: 'Priya N', initials: 'PN' },
              { name: 'Daniel B', initials: 'DB' },
              { name: 'Tariq Z', initials: 'TZ' },
              { name: 'Alex C', initials: 'AC' },
              { name: 'Sam R', initials: 'SR' },
              { name: 'Jordan P', initials: 'JP' },
              { name: 'Elena W', initials: 'EW' },
              { name: 'Chris M', initials: 'CM' },
              { name: 'Nora T', initials: 'NT' },
              { name: 'Leo G', initials: 'LG' },
              { name: 'Aisha H', initials: 'AH' },
              { name: 'Ben S', initials: 'BS' },
            ]}
          />
        </div>
      </div>

      {/* Variant Row (Dropdown + Add Variant + Compare) */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
          <span className="t-body-sm" style={{ color: 'var(--text-caption)' }}>Variant:</span>
          <div style={{ minWidth: 280 }}>
            <Dropdown
              value={selectedVariantId}
              onChange={setSelectedVariantId}
              options={product.variants.map(v => ({ value: v.id, label: v.name }))}
            />
          </div>
          <Button variant="secondary" onClick={onAddVariant}>
            <Plus size={13} /> Add Variant
          </Button>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Button variant={isCompared ? 'fill' : 'outline'} onClick={onToggleCompare}>
            {isCompared ? 'In Compare' : 'Compare'}
          </Button>
        </div>
      </div>

      {/* Equal 2-Column Specs & Longevity Cards (exact v5 Figma) */}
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

      {/* Verified Owner Reviews (2-column ReviewCard grid) */}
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
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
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
              onChange={setTierFilter}
              options={[
                { value: 'all', label: 'All Logs' },
                { value: '1', label: viewerTier === 1 ? 'Your Tier' : 'Tier 1' },
                { value: '2', label: viewerTier === 2 ? 'Your Tier' : 'Tier 2' },
                { value: '3', label: viewerTier === 3 ? 'Your Tier' : 'Tier 3' },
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
            description="Be the first verified owner to log durability metrics."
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

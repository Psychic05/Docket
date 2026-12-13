import React, { useState } from 'react';
import { Flag, PenLine, Plus } from 'lucide-react';
import { Product, ProductReview, ReviewerTier, ScreenRoute } from '../types/docket';
import { Button, ButtonGroup, Tag } from '../components/ui/DocketPrimitives';
import { Metrics } from '../components/custom/Metrics';
import { ReviewCard } from '../components/custom/ReviewCard';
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
  onReportSpec,
  onReportReview,
  onReplyReview,
}) => {
  const [selectedVariantId, setSelectedVariantId] = useState(product.variants[0]?.id || '');
  const [tierFilter, setTierFilter] = useState<string>('all');

  const activeVariant = product.variants.find(v => v.id === selectedVariantId) || product.variants[0];
  const filteredReviews = tierFilter === 'all'
    ? reviews
    : reviews.filter(r => String(r.tier) === tierFilter);

  const ownerCount = 120 + reviews.length * 14;

  return (
    <div className="page-container dk-product-top">
      <nav className="dk-breadcrumb" aria-label="Breadcrumb">
        <button type="button" onClick={() => onNavigate({ name: 'home' })}>Home</button>
        <span>›</span>
        <button type="button" onClick={() => onNavigate({ name: 'search', query: '', category: product.category })}>
          {product.category}
        </button>
        <span>›</span>
        <span style={{ color: 'var(--text-heading)' }}>{product.name}</span>
      </nav>

      {/* Product Header matching v5 Figma */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
        <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
          <div
            style={{
              width: 64, height: 64, borderRadius: 'var(--radius-md)',
              border: '1px solid var(--border-default)', background: product.imageTint,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontFamily: 'var(--font-heading)', fontWeight: 500, fontSize: 16,
            }}
          >
            {product.imageGlyph}
          </div>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 14, flexWrap: 'wrap' }}>
            <h1 className="t-h3">{product.name}</h1>
            <span className="t-body-lg" style={{ color: 'var(--text-body)' }}>
              ${(activeVariant?.price || product.price).toLocaleString()}
            </span>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 4 }}>
          <span style={{ fontSize: 12, color: 'var(--text-success)', fontWeight: 500 }}>
            {ownerCount} verified owners
          </span>
          <div className="dk-avatar-group">
            {['MK', 'HL', 'MV', 'PN', 'DB', 'TZ', '+9'].map((ini, idx) => (
              <span key={idx} className="dk-avatar-group__item">{ini}</span>
            ))}
          </div>
        </div>
      </div>

      {/* Variant Row matching v5 Figma (Button Group + More Variants + Actions) */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
          <span className="t-body-sm" style={{ color: 'var(--text-caption)' }}>Variant:</span>
          <ButtonGroup
            value={selectedVariantId}
            onChange={setSelectedVariantId}
            options={product.variants.slice(0, 3).map(v => ({ value: v.id, label: v.name }))}
          />
          <Button variant="secondary" size="sm" onClick={onAddVariant}>
            <Plus size={13} /> Add Variant
          </Button>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Button variant={isCompared ? 'fill' : 'outline'} size="sm" onClick={onToggleCompare}>
            {isCompared ? 'In Compare' : 'Compare'}
          </Button>
          <Button variant="fill" size="sm" onClick={() => onWriteReview(activeVariant?.name || '')}>
            <PenLine size={13} /> Write a Review
          </Button>
        </div>
      </div>

      {/* Equal 2-Column Specs & Longevity Cards (exact v5 Figma) */}
      <div className="dk-product-split">
        <section className="dk-section" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h2 className="t-h6">Specs: Claimed vs. Reality</h2>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <span className="t-caption">n = {ownerCount}</span>
              <Button variant="transparent" size="sm" onClick={onReportSpec} style={{ color: 'var(--text-caption)', padding: '0 4px' }}>
                <Flag size={12} /> Report
              </Button>
            </div>
          </div>

          <table className="dk-spec-table">
            <thead>
              <tr>
                <th>CATEGORY</th>
                <th>CLAIMED</th>
                <th>FOUND</th>
              </tr>
            </thead>
            <tbody>
              {product.specs.map(s => {
                const catColor =
                  s.verdict === 'Overstated'
                    ? 'var(--text-error)'
                    : s.verdict === 'Matches'
                    ? 'var(--text-success)'
                    : 'var(--text-warning)';
                return (
                  <tr key={s.id}>
                    <td style={{ fontWeight: 500, color: catColor }}>{s.label}</td>
                    <td style={{ color: 'var(--text-caption)' }}>{s.claimed}</td>
                    <td style={{ color: 'var(--text-heading)' }}>{s.reality}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </section>

        <section className="dk-section" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h2 className="t-h6">Longevity & Durability</h2>
            <span className="t-caption">n = {ownerCount}</span>
          </div>
          <Metrics metrics={product.metrics} />
        </section>
      </div>

      {/* Verified Owner Reviews (2-column ReviewCard grid matching v5 Figma) */}
      <section className="dk-section" style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
          <h2 className="t-h6">Verified Owner Reviews</h2>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {[
              ['all', 'All Logs'],
              ['1', 'Tier 1'],
              ['2', 'Tier 2'],
              ['3', 'Tier 3'],
            ].map(([val, label]) => (
              <Tag key={val} label={label} selected={tierFilter === val} onClick={() => setTierFilter(val)} />
            ))}
          </div>
        </div>

        {filteredReviews.length === 0 ? (
          <div className="dk-empty dk-empty--compact">
            <span className="t-body-md" style={{ fontWeight: 500 }}>No owner logs for this filter yet</span>
            <Button variant="outline" size="sm" onClick={() => onWriteReview(activeVariant?.name || '')}>
              Write the first review
            </Button>
          </div>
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

import React, { useState } from 'react';
import { Product, ProductVariant, ReviewerTier, TIER_META } from '../../types/docket';
import { AvatarGroup, Badge, Button, ButtonGroup, Dropdown, Thumbnail } from '../ui';
import './CustomComponents.css';

/**
 * Docket `Product Info` (Figma: 855:7017 — Custom Component)
 *
 * 1:1 Figma layout (vertical stack, 32px gap):
 * - Row 1: Thumbnail (112×112) + Product Name + Verified Reviews + AvatarGroup | Variant Dropdown (+ Add Variant) + Compare
 * - Row 2: 3-column bordered KPI strip (Upfront Cost | True Cost | Easily Fixable by)
 * - Row 3: Full-width horizontal Pros & Cons (2 equal columns)
 * - Row 4: Full-width Traps + red Badge(s)
 * - Row 5: Full-width Breakage Timeline + ButtonGroup + inline detail
 */
export interface ProductInfoProps {
  product: Product;
  activeVariant: ProductVariant;
  selectedVariantId: string;
  viewerTier: ReviewerTier | null;
  isCompared: boolean;
  onSelectVariant: (variantId: string) => void;
  onAddVariant: () => void;
  onToggleCompare: () => void;
}

export const ProductInfo: React.FC<ProductInfoProps> = ({
  product,
  activeVariant,
  selectedVariantId,
  viewerTier,
  isCompared,
  onSelectVariant,
  onAddVariant,
  onToggleCompare,
}) => {
  const problems = product.commonProblems || [];
  const [selectedProblemId, setSelectedProblemId] = useState<string>(problems[0]?.id || '');

  const activeProblem = problems.find(p => p.id === selectedProblemId) || problems[0];
  const upfront = activeVariant?.price || product.price;

  const fixableTier: ReviewerTier = product.fixableByTier ?? 2;
  const tierMatch = viewerTier !== null && viewerTier <= fixableTier;
  const fixableLabel =
    viewerTier !== null && viewerTier === fixableTier
      ? `${TIER_META[fixableTier].short} · Your Tier`
      : TIER_META[fixableTier].short;

  const traps =
    (activeVariant && product.variantTraps?.[activeVariant.id]) ||
    product.defaultTraps ||
    [];

  return (
    <section className="dk-prod-info" aria-label="Product overview and ownership intelligence">
      {/* Row 1: Identity + Reviews + Avatars | Variant + Add Variant + Compare */}
      <div className="dk-prod-info__row1">
        <div className="dk-prod-info__identity">
          <div className="dk-prod-info__thumb">
            <Thumbnail
              aspectRatio="1:1"
              src={product.imageUrl}
              alt={product.name}
              glyph={product.imageGlyph}
              tint={product.imageTint}
            />
          </div>
          <div className="dk-prod-info__title-col">
            <h1 className="t-h6">{product.name}</h1>
            <div className="dk-prod-info__reviews-stack">
              <span className="t-body-md" style={{ color: 'var(--text-heading)' }}>
                {product.verifiedOwners === 0
                  ? 'No verified reviews yet'
                  : `${product.verifiedOwners} verified ${product.verifiedOwners === 1 ? 'review' : 'reviews'}`}
              </span>
              {product.verifiedOwners > 0 && (
                <AvatarGroup
                  maxVisible={Math.min(product.verifiedOwners, 8)}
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
                  ].slice(0, Math.min(product.verifiedOwners, 10))}
                />
              )}
            </div>
          </div>
        </div>

        <div className="dk-prod-info__controls">
          <div className="dk-prod-info__variant-dropdown">
            <Dropdown
              label="Variant"
              value={selectedVariantId}
              onChange={val => {
                if (val === '__add_variant__') {
                  onAddVariant();
                  return;
                }
                onSelectVariant(val);
              }}
              options={[
                ...product.variants.map(v => ({ value: v.id, label: v.name })),
                { value: '__add_variant__', label: '+ Add Variant' },
              ]}
            />
          </div>
          <Button variant={isCompared ? 'fill' : 'outline'} onClick={onToggleCompare}>
            {isCompared ? 'In Compare' : 'Compare'}
          </Button>
        </div>
      </div>

      {/* Row 2: 3-Column Bordered KPI Strip */}
      <div className="dk-prod-info__kpi-strip">
        <div className="dk-prod-info__kpi-cell">
          <span className="t-body-md" style={{ color: 'var(--text-body)' }}>
            Upfront Cost
          </span>
          <span className="t-h6" style={{ color: 'var(--text-heading)' }}>
            ${upfront.toLocaleString()}
          </span>
        </div>

        <div className="dk-prod-info__kpi-cell">
          <span className="t-body-md" style={{ color: 'var(--text-body)' }}>
            True Cost
          </span>
          <span className="t-h6" style={{ color: 'var(--text-heading)' }}>
            {product.trueCostPerYear}
          </span>
        </div>

        <div className="dk-prod-info__kpi-cell">
          <span className="t-body-md" style={{ color: 'var(--text-body)' }}>
            Easily Fixable by
          </span>
          <Badge tone={tierMatch || fixableTier >= 2 ? 'success' : 'warning'}>
            {fixableLabel}
          </Badge>
        </div>
      </div>

      {/* Row 3: 2-Column Bordered Pros & Cons Strip (Figma 938:13913) */}
      {(product.topPro || product.topCon) && (
        <div className="dk-prod-info__proscons-strip">
          <div className="dk-prod-info__kpi-cell">
            <span className="t-body-md" style={{ color: 'var(--text-heading)' }}>
              Pros
            </span>
            <span className="t-body-md" style={{ color: 'var(--text-heading)' }}>
              {product.topPro}
            </span>
          </div>
          <div className="dk-prod-info__kpi-cell">
            <span className="t-body-md" style={{ color: 'var(--text-heading)' }}>
              Cons
            </span>
            <span className="t-body-md" style={{ color: 'var(--text-heading)' }}>
              {product.topCon}
            </span>
          </div>
        </div>
      )}

      {/* Row 4: Full-Width Traps Badge (no heading label — Figma 855:7013) */}
      {traps.length > 0 && (
        <div className="dk-prod-info__traps-list">
          {traps.map(t => (
            <Badge
              key={t}
              tone="error"
              style={{ width: '100%', height: 'auto', padding: '4px 8px', textAlign: 'left', justifyContent: 'flex-start', alignItems: 'flex-start' }}
            >
              {t}
            </Badge>
          ))}
        </div>
      )}

      {/* Row 5: Borderless Breakage Timeline (Figma 867:237) */}
      {problems.length > 0 && activeProblem && (
        <div className="dk-prod-info__section">
          <span className="t-body-md" style={{ color: 'var(--text-body)' }}>
            Breakage Timeline
          </span>
          <div className="dk-prod-info__timeline-stack">
            <ButtonGroup
              value={activeProblem.id}
              onChange={setSelectedProblemId}
              options={problems.map((pr, idx) => ({
                value: pr.id,
                label: pr.title || `Problem ${idx + 1}`,
              }))}
            />
            <div className="dk-prod-info__triage-inline">
              <Badge tone={activeProblem.difficulty === 'Easy DIY' ? 'success' : activeProblem.difficulty === 'Pro Shop' ? 'warning' : 'error'}>
                {activeProblem.difficulty}
              </Badge>
              <span className="t-body-sm" style={{ color: 'var(--text-heading)' }}>
                {activeProblem.partCost}
              </span>
              <span className="t-caption">({activeProblem.timeframe})</span>
              <span className="t-body-sm" style={{ color: 'var(--text-body)' }}>
                — {activeProblem.summary}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

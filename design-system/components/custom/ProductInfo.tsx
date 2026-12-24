import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import { Product, ProductVariant, ReviewerTier, TIER_META } from '../../types/docket';
import { AvatarGroup, Badge, Button, ButtonGroup, Dropdown, ProsCons, Thumbnail } from '../ui';
import './CustomComponents.css';

/**
 * Docket `Product Info` (Figma: 855:7017 — Custom Component)
 *
 * 1:1 Figma layout (vertical stack, 40px gap, borderless/flat):
 * - Row 1: Thumbnail (100×100) + Product Name + Upfront/True Cost | Variant Dropdown (+ Add Variant) | Compare Button
 * - Row 2: Number of reviews + AvatarGroup (max 8) | Easily Fixable by + Badge | Pros&Cons (padding="none")
 * - Row 3: Traps + red Badge(s) | Breakage Timeline + ButtonGroup (Problem 1 | Problem 2 | Problem 3) + inline detail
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
  const tierMatch = viewerTier !== null && viewerTier >= fixableTier;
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
      {/* Row 1: Identity + Costs | Variant Dropdown | Compare */}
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
            <h1 className="t-h5">{product.name}</h1>
            <div className="dk-prod-info__costs">
              <span className="t-body-md" style={{ color: 'var(--text-heading)' }}>
                Upfront Cost: ${upfront.toLocaleString()}
              </span>
              <span className="t-body-md" style={{ color: 'var(--text-heading)' }}>
                True Cost: {product.trueCostPerYear}
              </span>
            </div>
          </div>
        </div>

        <div className="dk-prod-info__variant-col">
          <div className="dk-prod-info__variant-dropdown">
            <Dropdown
              label="Variant"
              value={selectedVariantId}
              onChange={onSelectVariant}
              options={product.variants.map(v => ({ value: v.id, label: v.name }))}
            />
          </div>
          <Button variant="secondary" onClick={onAddVariant} style={{ alignSelf: 'flex-end' }}>
            <Plus size={14} /> Add Variant
          </Button>
        </div>

        <div className="dk-prod-info__compare-col">
          <Button variant={isCompared ? 'fill' : 'outline'} onClick={onToggleCompare}>
            {isCompared ? 'In Compare' : 'Compare'}
          </Button>
        </div>
      </div>

      {/* Row 2: Number of reviews + AvatarGroup | Easily Fixable by | Pros&Cons */}
      <div className="dk-prod-info__row2">
        <div className="dk-prod-info__reviews-col">
          <span className="t-body-md" style={{ color: 'var(--text-heading)' }}>
            {product.verifiedOwners} verified reviews
          </span>
          <AvatarGroup
            maxVisible={8}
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
            ]}
          />
        </div>

        <div className="dk-prod-info__fixable-col">
          <span className="t-body-md" style={{ color: 'var(--text-body)' }}>
            Easily Fixable by
          </span>
          <Badge tone={tierMatch || fixableTier <= 2 ? 'success' : 'warning'}>
            {fixableLabel}
          </Badge>
        </div>

        <div className="dk-prod-info__proscons-col">
          <ProsCons pro={product.topPro} con={product.topCon} padding="none" />
        </div>
      </div>

      {/* Row 3: Traps | Breakage Timeline + Problem 1 / 2 / 3 */}
      <div className="dk-prod-info__row3">
        <div className="dk-prod-info__traps-col">
          <span className="t-body-md" style={{ color: 'var(--text-body)' }}>
            Traps
          </span>
          {traps.length === 0 ? (
            <span className="t-caption">No variant traps flagged</span>
          ) : (
            <div className="dk-prod-info__traps-list">
              {traps.map(t => (
                <Badge key={t} tone="error" style={{ width: '100%', height: 'auto', padding: '4px 8px', textAlign: 'left', alignItems: 'flex-start' }}>
                  {t}
                </Badge>
              ))}
            </div>
          )}
        </div>

        {problems.length > 0 && activeProblem && (
          <div className="dk-prod-info__timeline-col">
            <span className="t-body-md" style={{ color: 'var(--text-body)', whiteSpace: 'nowrap' }}>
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
      </div>
    </section>
  );
};

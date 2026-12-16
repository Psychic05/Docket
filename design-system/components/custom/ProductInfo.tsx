import React, { useState } from 'react';
import { AlertTriangle, Plus } from 'lucide-react';
import { Product, ProductVariant, ReviewerTier, TIER_META } from '../../types/docket';
import { AvatarGroup, Badge, Button, ButtonGroup, Dropdown, ProsCons, Thumbnail } from '../ui';
import './CustomComponents.css';

/**
 * Docket `Product Info` (Figma: 847:6791 — Custom Component)
 *
 * Consolidates the Product Page header & decision intelligence:
 * - Thumbnail (100×100), Product Name, Upfront Cost + True Cost/yr + stacked TCO bar
 * - Verified owner count + AvatarGroup
 * - Variant Dropdown + Add Variant + Compare CTA
 * - Pros & Cons, Easily Fixable By Tier badge, Breakage Timeline, Variant Traps,
 *   and interactive Common Problems (Problem 1 / 2 / 3) 60s triage switcher.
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
  const partsCost = product.estPartsCost ?? Math.round(upfront * 0.14);
  const totalTco = Math.max(1, upfront + partsCost);
  const upfrontPct = Math.round((upfront / totalTco) * 100);
  const partsPct = 100 - upfrontPct;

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

  const timeline = product.failureTimeline || { m0to6: 15, m6to18: 45, m18plus: 40 };

  return (
    <section className="dk-prod-info" aria-label="Product overview and ownership intelligence">
      {/* Row 1: Identity, Price + True Cost, Verified Owners */}
      <div className="dk-prod-info__top">
        <div className="dk-prod-info__identity">
          <div style={{ width: 100, flexShrink: 0 }}>
            <Thumbnail
              aspectRatio="1:1"
              src={product.imageUrl}
              alt={product.name}
              glyph={product.imageGlyph}
              tint={product.imageTint}
            />
          </div>
          <div className="dk-prod-info__title-col">
            <h1 className="t-h4">{product.name}</h1>
            <div className="dk-prod-info__costs">
              <span className="t-body-lg" style={{ color: 'var(--text-heading)', fontWeight: 500 }}>
                ${upfront.toLocaleString()} <span className="t-caption">upfront</span>
              </span>
              <span className="t-body-md" style={{ color: 'var(--text-action)', fontWeight: 500 }}>
                {product.trueCostPerYear} <span className="t-caption">true cost</span>
              </span>
            </div>
            {/* Stacked TCO Bar */}
            <div className="dk-tco-bar-wrap" title={`Upfront $${upfront} + Est. parts/consumables $${partsCost} over ${product.estLifespanYears || 5} yrs`}>
              <div className="dk-tco-bar">
                <div className="dk-tco-bar__upfront" style={{ width: `${upfrontPct}%` }} />
                <div className="dk-tco-bar__parts" style={{ width: `${partsPct}%` }} />
              </div>
              <span className="t-caption">
                Upfront ${upfront.toLocaleString()} + Est. parts ${partsCost.toLocaleString()} · {product.warrantyNote}
              </span>
            </div>
          </div>
        </div>

        <div className="dk-prod-info__owners">
          <span style={{ fontSize: 12, color: 'var(--text-success)', fontWeight: 500 }}>
            {product.verifiedOwners} verified owners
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
          <Button variant={isCompared ? 'fill' : 'outline'} onClick={onToggleCompare}>
            {isCompared ? 'In Compare' : 'Compare'}
          </Button>
        </div>
      </div>

      {/* Row 2: Variant selector + Pros/Cons */}
      <div className="dk-prod-info__mid">
        <div className="dk-prod-info__variant-row">
          <div style={{ minWidth: 280, flex: '1 1 280px', maxWidth: 360 }}>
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

        <div style={{ flex: '1 1 320px' }}>
          <ProsCons pro={product.topPro} con={product.topCon} padding="none" />
        </div>
      </div>

      {/* Row 3: Easily Fixable By · Breakage Timeline · Variant Traps */}
      <div className="dk-prod-info__signals">
        <div className="dk-prod-info__signal-box">
          <span className="t-body-sm" style={{ fontWeight: 500, color: 'var(--text-heading)' }}>
            Easily Fixable by
          </span>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
            <Badge tone={tierMatch || fixableTier <= 2 ? 'success' : 'warning'}>
              {fixableLabel}
            </Badge>
            <span className="t-caption">{TIER_META[fixableTier].desc}</span>
          </div>
        </div>

        <div className="dk-prod-info__signal-box">
          <span className="t-body-sm" style={{ fontWeight: 500, color: 'var(--text-heading)' }}>
            Breakage Timeline
          </span>
          <div className="dk-timeline-bar" aria-label="When owner-reported failures occur">
            <div className="dk-timeline-bar__seg dk-timeline-bar__seg--early" style={{ width: `${timeline.m0to6}%` }} title={`0–6 mo: ${timeline.m0to6}%`} />
            <div className="dk-timeline-bar__seg dk-timeline-bar__seg--mid" style={{ width: `${timeline.m6to18}%` }} title={`6–18 mo: ${timeline.m6to18}%`} />
            <div className="dk-timeline-bar__seg dk-timeline-bar__seg--late" style={{ width: `${timeline.m18plus}%` }} title={`18+ mo: ${timeline.m18plus}%`} />
          </div>
          <div className="dk-timeline-legend">
            <span className="t-caption">0–6 mo: <strong>{timeline.m0to6}%</strong></span>
            <span className="t-caption">6–18 mo: <strong>{timeline.m6to18}%</strong></span>
            <span className="t-caption">18+ mo: <strong>{timeline.m18plus}%</strong></span>
          </div>
        </div>

        <div className="dk-prod-info__signal-box">
          <span className="t-body-sm" style={{ fontWeight: 500, color: 'var(--text-heading)', display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            <AlertTriangle size={14} color="var(--icon-error)" />
            Traps {activeVariant ? `(${activeVariant.sku})` : ''}
          </span>
          {traps.length === 0 ? (
            <span className="t-caption">No variant-specific ownership traps flagged yet.</span>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              {traps.map(t => (
                <Badge key={t} tone="error" style={{ justifyContent: 'flex-start', textAlign: 'left', height: 'auto', padding: '4px 8px' }}>
                  {t}
                </Badge>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Row 4: Common Problems / 60s Break Triage (ButtonGroup: Problem 1 / 2 / 3) */}
      {problems.length > 0 && activeProblem && (
        <div className="dk-prod-info__triage">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap' }}>
            <span className="t-body-sm" style={{ fontWeight: 500, color: 'var(--text-heading)' }}>
              Common Issues & Repair Triage
            </span>
            <ButtonGroup
              value={activeProblem.id}
              onChange={setSelectedProblemId}
              options={problems.map((pr, idx) => ({
                value: pr.id,
                label: pr.title || `Problem ${idx + 1}`,
              }))}
            />
          </div>
          <div className="dk-prod-info__triage-detail">
            <Badge tone={activeProblem.difficulty === 'Easy DIY' ? 'success' : activeProblem.difficulty === 'Pro Shop' ? 'warning' : 'error'}>
              {activeProblem.difficulty}
            </Badge>
            <span className="t-body-sm" style={{ color: 'var(--text-heading)', fontWeight: 500 }}>
              {activeProblem.partCost}
            </span>
            <span className="t-caption">Typical window: {activeProblem.timeframe}</span>
            <span className="t-body-sm" style={{ color: 'var(--text-body)' }}>
              — {activeProblem.summary}
            </span>
          </div>
        </div>
      )}
    </section>
  );
};

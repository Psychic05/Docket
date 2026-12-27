import React, { useEffect, useRef, useState } from 'react';
import { Flag } from 'lucide-react';
import { ProductReview, ReviewerTier, TIER_META } from '../../types/docket';
import { Button, Badge, ProsCons, Thumbnail } from '../ui';
import { ProfileBar, ProfileBarTier } from './ProfileBar';
import './CustomComponents.css';

/**
 * Docket `Review Card` (Figma: 459:12302 — COMPONENT_SET)
 *
 * Usage:
 * - Used exclusively on Product Pages to display firsthand verified owner reviews.
 * - Composes `ProfileBar` (`type="transparent"`), `ProsCons` (`padding="none"`), optional `Thumbnail` (`1:1`),
 *   and `Button` (`variant="outline"`).
 */
export interface ReviewCardProps {
  review: ProductReview;
  viewerTier: ReviewerTier | null;
  productName?: string;
  onOpenProduct?: () => void;
  onUpdate?: () => void;
  onReply: () => void;
  onReport: () => void;
}

export const ReviewCard: React.FC<ReviewCardProps> = ({
  review,
  viewerTier,
  productName,
  onOpenProduct,
  onUpdate,
  onReply,
  onReport,
}) => {
  const [expanded, setExpanded] = useState(false);
  const [isOverflowing, setIsOverflowing] = useState(false);
  const bodyRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const el = bodyRef.current;
    if (!el || expanded) return;
    const check = () => {
      setIsOverflowing(el.scrollHeight > el.clientHeight + 2);
    };
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, [review.body, expanded]);

  const tierDiff = viewerTier ? Math.abs(viewerTier - review.tier) : 0;
  const barTier: ProfileBarTier = tierDiff === 0 ? 'same' : tierDiff === 1 ? 'one-diff' : 'two-diff';
  const tierLabel =
    viewerTier === null
      ? TIER_META[review.tier].short
      : tierDiff === 0
      ? `${TIER_META[review.tier].short} · Same Tier`
      : tierDiff === 1
      ? `${TIER_META[review.tier].short} · 1 Tier Diff`
      : `${TIER_META[review.tier].short} · 2 Tier Diff`;

  const initials = review.author
    .split(' ')
    .map(p => p[0])
    .join('')
    .slice(0, 2);

  return (
    <article className="dk-rcard">
      {productName && (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
          {onOpenProduct ? (
            <button
              type="button"
              className="dk-footer__link"
              style={{ color: 'var(--text-action)', fontSize: 12 }}
              onClick={onOpenProduct}
            >
              {productName}
            </button>
          ) : (
            <span style={{ fontSize: 12, color: 'var(--text-heading)' }}>{productName}</span>
          )}
          <span className="t-caption">{review.date}</span>
        </div>
      )}
      <ProfileBar
        handle={review.handle}
        initials={initials}
        subtitle={`${review.variantName} · ${review.date}`}
        tier={barTier}
        type="transparent"
        tierLabel={tierLabel}
      />

      {/* Figma Review Card Frame 7: Owned for + Repairs/Costs + Right Badge */}
      <div className="dk-rcard__meta-row">
        <div className="dk-rcard__meta-stack">
          <span className="t-body-sm" style={{ color: 'var(--text-body)' }}>
            Owned for: {review.ownershipDuration}
          </span>
          <span className="t-body-sm" style={{ color: 'var(--text-body)' }}>
            {review.repairDifficulty && review.repairDifficulty !== 'No repairs yet'
              ? `${review.issueFaced ? `${review.issueFaced} · ` : ''}${review.repairDifficulty}${review.repairCost ? ` (${review.repairCost})` : ''}`
              : 'No repairs needed yet'}
          </span>
        </div>
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          {review.workload && <Badge tone="neutral">{review.workload}</Badge>}
          {review.isSetupError && <Badge tone="warning">Novice setup issue</Badge>}
        </div>
      </div>

      <ProsCons pro={review.pro} con={review.con} padding="none" />

      <div className="dk-rcard__body-box">
        <p ref={bodyRef} className={`dk-rcard__body ${expanded ? '' : 'is-clamped'}`}>{review.body}</p>
        {(isOverflowing || expanded) && (
          <button
            type="button"
            className="dk-footer__link"
            style={{ color: 'var(--text-action)', fontSize: 12 }}
            onClick={() => setExpanded(e => !e)}
          >
            {expanded ? 'Show less' : 'Read full review'}
          </button>
        )}
      </div>

      {review.photosCount > 0 && (
        <div className="dk-rcard__thumbs">
          {Array.from({ length: Math.min(review.photosCount, 3) }).map((_, i) => (
            <Thumbnail key={i} aspectRatio="1:1" alt={`Owner photo ${i + 1}`} glyph={`Photo ${i + 1}`} />
          ))}
        </div>
      )}

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Button variant="transparent" onClick={onReply}>
            Reply
          </Button>
          {onUpdate && (
            <Button variant="secondary" onClick={onUpdate}>
              Update Review
            </Button>
          )}
        </div>
        <button
          type="button"
          className="dk-footer__link"
          style={{ display: 'inline-flex', alignItems: 'center', gap: 5, fontSize: 12, color: 'var(--text-caption)' }}
          onClick={onReport}
        >
          <Flag size={13} />
          Report
        </button>
      </div>

      {review.replies.length > 0 && (
        <div className="dk-rcard__replies">
          {review.replies.map(rep => {
            const repTierDiff = viewerTier ? Math.abs(viewerTier - rep.tier) : 0;
            const repBarTier: ProfileBarTier =
              repTierDiff === 0 ? 'same' : repTierDiff === 1 ? 'one-diff' : 'two-diff';
            const repInitials = rep.author
              .split(' ')
              .map(p => p[0])
              .join('')
              .slice(0, 2);
            return (
              <div key={rep.id} className="dk-reply-item">
                <ProfileBar
                  handle={rep.handle}
                  initials={repInitials}
                  subtitle={rep.date}
                  tier={repBarTier}
                  type="transparent"
                  tierLabel={TIER_META[rep.tier].short}
                />
                <p className="t-body-md dk-reply-item__body">{rep.body}</p>
              </div>
            );
          })}
        </div>
      )}
    </article>
  );
};

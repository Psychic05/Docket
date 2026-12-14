import React, { useState } from 'react';
import { Flag } from 'lucide-react';
import { ProductReview, ReviewerTier, TIER_META } from '../../types/docket';
import { AvatarLabel, Badge, Button, ProsCons } from '../ui';
import './CustomComponents.css';

export interface ReviewCardProps {
  review: ProductReview;
  viewerTier: ReviewerTier | null;
  onReply: () => void;
  onReport: () => void;
}

export const ReviewCard: React.FC<ReviewCardProps> = ({ review, viewerTier, onReply, onReport }) => {
  const [expanded, setExpanded] = useState(false);

  const tierDiff = viewerTier ? Math.abs(viewerTier - review.tier) : 0;
  const tierTone = tierDiff === 0 ? 'success' : tierDiff === 1 ? 'warning' : 'error';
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
      {/* Figma .profile-bar (559:3604) */}
      <div className="dk-rcard__profile-bar">
        <AvatarLabel
          name={review.handle}
          subtitle={`${review.variantName} · ${review.ownershipDuration}`}
          initials={initials}
        />
        <Badge tone={tierTone}>{tierLabel}</Badge>
      </div>

      {/* Figma ProsCons with Lg Padding (561:3810) */}
      <ProsCons pro={review.pro} con={review.con} padding="lg" />

      {/* Figma Review Body Box */}
      <div className="dk-rcard__body-box">
        <p className={`dk-rcard__body ${expanded ? '' : 'is-clamped'}`}>{review.body}</p>
        {review.body.length > 160 && (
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
            <div key={i} className="dk-rcard__thumb">
              Photo {i + 1}
            </div>
          ))}
        </div>
      )}

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
        <Button variant="outline" onClick={onReply}>
          Reply
        </Button>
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
          {review.replies.map(rep => (
            <div key={rep.id} className="dk-reply-item">
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span style={{ fontWeight: 500, fontSize: 12, color: 'var(--text-heading)' }}>{rep.handle}</span>
                <span className="t-caption">{rep.date}</span>
              </div>
              <p className="t-body-sm">{rep.body}</p>
            </div>
          ))}
        </div>
      )}
    </article>
  );
};

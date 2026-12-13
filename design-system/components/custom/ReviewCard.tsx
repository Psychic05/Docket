import React, { useState } from 'react';
import { Flag } from 'lucide-react';
import { ProductReview, ReviewerTier } from '../../types/docket';
import { TIER_META } from '../../data/mockData';
import { Badge, Button } from '../ui/DocketPrimitives';
import './CustomComponents.css';

interface ReviewCardProps {
  review: ProductReview;
  viewerTier: ReviewerTier | null;
  onReply: () => void;
  onReport: () => void;
}

export const ReviewCard: React.FC<ReviewCardProps> = ({ review, viewerTier, onReply, onReport }) => {
  const [expanded, setExpanded] = useState(false);

  const tierDiff = viewerTier ? Math.abs(viewerTier - review.tier) : null;
  const tierTone =
    tierDiff === 0 ? 'success' : tierDiff === 1 ? 'warning' : tierDiff === 2 ? 'error' : 'success';

  return (
    <article className="dk-rcard">
      {/* Bordered .profile-bar matching v5 Figma */}
      <div className="dk-rcard__profile-bar">
        <div className="dk-rcard__author">
          <span className="dk-avatar-circle">
            {review.author.split(' ').map(w => w[0]).join('').slice(0, 2)}
          </span>
          <div>
            <div style={{ fontWeight: 500, color: 'var(--text-heading)', fontSize: 13 }}>{review.handle}</div>
            <div className="t-caption">{review.author} · {review.ownershipDuration}</div>
          </div>
        </div>
        <Badge tone={tierTone}>{TIER_META[review.tier].short}</Badge>
      </div>

      {/* Bordered Pros/Cons box matching v5 Figma */}
      <div className="dk-rcard__box">
        <div className="dk-pro-line">{review.pro}</div>
        <div className="dk-con-line">{review.con}</div>
      </div>

      {/* Bordered Review body box matching v5 Figma */}
      <div className="dk-rcard__box">
        <p className={`dk-rcard__body ${!expanded ? 'is-clamped' : ''}`}>{review.body}</p>
        {review.body.length > 170 && (
          <Button variant="transparent" size="sm" onClick={() => setExpanded(e => !e)} style={{ alignSelf: 'flex-start', paddingLeft: 0 }}>
            {expanded ? 'Show less' : 'Read more'}
          </Button>
        )}
      </div>

      {review.photosCount > 0 && (
        <div className="dk-rcard__thumbs">
          {Array.from({ length: Math.min(3, review.photosCount) }).map((_, i) => (
            <div key={i} className="dk-rcard__thumb">Photo {i + 1}</div>
          ))}
        </div>
      )}

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
        <Button variant="outline" size="sm" onClick={onReply}>
          Reply{review.replies.length > 0 ? ` (${review.replies.length})` : ''}
        </Button>
        <Button variant="transparent" size="sm" onClick={onReport} style={{ color: 'var(--text-caption)' }}>
          <Flag size={13} /> Report
        </Button>
      </div>

      {review.replies.length > 0 && (
        <div className="dk-rcard__replies">
          {review.replies.map(rep => (
            <div key={rep.id} className="dk-reply-item">
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span style={{ fontSize: 12, fontWeight: 500, color: 'var(--text-heading)' }}>{rep.handle}</span>
                <span className="t-caption">{TIER_META[rep.tier].short} · {rep.date}</span>
              </div>
              <p className="t-body-sm">{rep.body}</p>
            </div>
          ))}
        </div>
      )}
    </article>
  );
};

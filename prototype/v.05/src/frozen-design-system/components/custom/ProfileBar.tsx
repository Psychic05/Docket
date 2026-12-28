import React from 'react';
import { AvatarLabel, Badge, BadgeTone } from '../ui';
import './CustomComponents.css';

/**
 * Docket `Profile-bar` (Figma: 559:3674 — COMPONENT_SET, Page 746:8236)
 *
 * Usage:
 * - Standalone reviewer identity & tier-comparison bar used inside `ReviewCard`
 *   and wherever reviewer tier context is displayed.
 * - Composed strictly from atomic `AvatarLabel` + `Badge` (`type="pill"`).
 *
 * Variants:
 * - `tier`: `'same'` (Success pill) | `'one-diff'` (Warning pill) | `'two-diff'` (Error pill) | `'skeleton'`
 * - `type`: `'fill'` (white surface + 2px border) | `'transparent'` (borderless, transparent background)
 * - `orientation`: `'row'` (horizontal) | `'column'` (vertical stack, used inside ProfileInfo Row)
 */
export type ProfileBarTier = 'same' | 'one-diff' | 'two-diff' | 'skeleton';
export type ProfileBarType = 'fill' | 'transparent';
export type ProfileBarOrientation = 'row' | 'column';

export interface ProfileBarProps {
  handle: string;
  initials?: string;
  subtitle?: string;
  tier?: ProfileBarTier;
  type?: ProfileBarType;
  orientation?: ProfileBarOrientation;
  tierLabel?: string;
}

const TIER_TO_TONE: Record<Exclude<ProfileBarTier, 'skeleton'>, BadgeTone> = {
  same: 'success',
  'one-diff': 'warning',
  'two-diff': 'error',
};

export const ProfileBar: React.FC<ProfileBarProps> = ({
  handle,
  initials,
  subtitle,
  tier = 'same',
  type = 'fill',
  orientation = 'row',
  tierLabel = 'Tier 1 · Everyday DIYer',
}) => {
  const typeClass = type === 'transparent' ? 'dk-rcard__profile-bar--transparent' : '';
  const orientClass = orientation === 'column' ? 'dk-rcard__profile-bar--column' : '';

  if (tier === 'skeleton') {
    return (
      <div className={`dk-rcard__profile-bar ${typeClass} ${orientClass} dk-profile-bar--skeleton`.trim()} aria-hidden="true">
        <div className="dk-profile-bar__skel-left">
          <span className="dk-profile-bar__skel-avatar" />
          <span className="dk-profile-bar__skel-name" />
        </div>
        <span className="dk-profile-bar__skel-badge" />
      </div>
    );
  }

  return (
    <div className={`dk-rcard__profile-bar ${typeClass} ${orientClass}`.trim()}>
      <AvatarLabel name={handle} subtitle={subtitle} initials={initials} />
      <Badge type="pill" tone={TIER_TO_TONE[tier]}>
        {tierLabel}
      </Badge>
    </div>
  );
};

import React from 'react';
import { Flag, Settings } from 'lucide-react';
import { Button, IconButton } from '../ui';
import { ProfileBar, ProfileBarTier } from './ProfileBar';
import './CustomComponents.css';

/**
 * Docket `Profile Info` (Figma: 824:18655 — COMPONENT_SET, Page 824:18311)
 *
 * Variants (2):
 * - `type="row"` (824:18653): Horizontal header bar with `ProfileBar` (`orientation="column"`),
 *   4-row reviewer standing stats, and stacked Settings / Flag / Log Out actions.
 * - `type="column"` (824:18654): Vertical card with `ProfileBar` (`orientation="row"`),
 *   4-row reviewer standing stats, and horizontal Settings / Flag / Log Out actions.
 */
export interface ProfileInfoStat {
  label: string;
  value: string;
}

export interface ProfileInfoProps {
  type?: 'row' | 'column';
  handle: string;
  caption?: string;
  initials?: string;
  tier?: ProfileBarTier;
  tierLabel?: string;
  stats?: ProfileInfoStat[];
  onSettings?: () => void;
  onFlag?: () => void;
  onLogOut?: () => void;
}

const DEFAULT_STATS: ProfileInfoStat[] = [
  { label: 'Verified Reviews', value: '18' },
  { label: 'Helpful Votes', value: '412 (Top 5%)' },
  { label: 'Owned Products', value: '9 tracked' },
  { label: 'Avg. Ownership', value: '2.4 years' },
];

export const ProfileInfo: React.FC<ProfileInfoProps> = ({
  type = 'row',
  handle,
  caption,
  initials,
  tier = 'same',
  tierLabel = 'Tier 1 · Everyday DIYer',
  stats = DEFAULT_STATS,
  onSettings,
  onFlag,
  onLogOut,
}) => {
  const isRow = type === 'row';

  return (
    <section className={`dk-profile-info dk-profile-info--${type}`}>
      <ProfileBar
        handle={handle}
        subtitle={caption}
        initials={initials}
        tier={tier}
        type="transparent"
        orientation={isRow ? 'column' : 'row'}
        tierLabel={tierLabel}
      />

      <div className="dk-profile-info__stats">
        {stats.map(st => (
          <div key={st.label} className="dk-profile-info__stat-row">
            <span className="dk-profile-info__stat-label">{st.label}</span>
            <span className="dk-profile-info__stat-val">{st.value}</span>
          </div>
        ))}
      </div>

      <div className="dk-profile-info__actions">
        {onSettings && (
          <IconButton variant="secondary" aria-label="Profile settings" onClick={onSettings}>
            <Settings size={20} />
          </IconButton>
        )}
        {onFlag && (
          <IconButton variant="secondary" aria-label="Calibration or report" onClick={onFlag}>
            <Flag size={20} />
          </IconButton>
        )}
        {onLogOut && (
          <Button variant="outline" onClick={onLogOut}>
            Log Out
          </Button>
        )}
      </div>
    </section>
  );
};

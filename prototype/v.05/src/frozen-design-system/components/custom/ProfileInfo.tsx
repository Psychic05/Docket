import React from 'react';
import { Flag, Settings } from 'lucide-react';
import { Button, IconButton } from '../ui';
import { ProfileBar, ProfileBarTier } from './ProfileBar';
import './CustomComponents.css';

/**
 * Docket `Profile Info` (Figma: 824:18655 — COMPONENT_SET, Page 824:18311)
 *
 * Variants (2):
 * - `type="row"` (824:18653): 3-column bar — Left: `ProfileBar` (`orientation="column"`) + stacked
 *   `Retake Quiz` & `Log Out` Outline buttons; Middle: 4-row stats; Right: stacked Settings & Flag IconButtons.
 * - `type="column"` (824:18654): Vertical card — Top: `ProfileBar` (`orientation="row"`);
 *   Middle: 4-row stats; Bottom: horizontal Settings, Flag, Retake Quiz, Log Out actions.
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
  onRetakeQuiz?: () => void;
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
  onRetakeQuiz,
  onLogOut,
}) => {
  const isRow = type === 'row';

  if (isRow) {
    return (
      <section className="dk-profile-info dk-profile-info--row">
        <div className="dk-profile-info__identity">
          <ProfileBar
            handle={handle}
            subtitle={caption}
            initials={initials}
            tier={tier}
            type="transparent"
            orientation="column"
            tierLabel={tierLabel}
          />
          {(onRetakeQuiz || onLogOut) && (
            <div className="dk-profile-info__row-btns">
              {onRetakeQuiz && (
                <Button variant="outline" fullWidth onClick={onRetakeQuiz}>
                  Retake Quiz
                </Button>
              )}
              {onLogOut && (
                <Button variant="outline" fullWidth onClick={onLogOut}>
                  Log Out
                </Button>
              )}
            </div>
          )}
        </div>

        <div className="dk-profile-info__stats">
          {stats.map(st => (
            <div key={st.label} className="dk-profile-info__stat-row">
              <span className="dk-profile-info__stat-label">{st.label}</span>
              <span className="dk-profile-info__stat-val">{st.value}</span>
            </div>
          ))}
        </div>

        {(onSettings || onFlag) && (
          <div className="dk-profile-info__icons">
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
          </div>
        )}
      </section>
    );
  }

  return (
    <section className="dk-profile-info dk-profile-info--column">
      <ProfileBar
        handle={handle}
        subtitle={caption}
        initials={initials}
        tier={tier}
        type="transparent"
        orientation="row"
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
        {onRetakeQuiz && (
          <Button variant="outline" onClick={onRetakeQuiz}>
            Retake Quiz
          </Button>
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

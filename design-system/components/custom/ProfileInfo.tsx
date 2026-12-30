import React from 'react';
import { Flag, Settings } from 'lucide-react';
import { Button, IconButton } from '../ui';
import { ProfileBar, ProfileBarTier } from './ProfileBar';
import './CustomComponents.css';

/**
 * Docket `Profile Info` (Figma: 824:18655 — COMPONENT_SET, Page 824:18311)
 *
 * Modular Surface Tiles layout (borderless `surface/default-secondary` shell with
 * 4 borderless `surface/default-primary` stat tiles):
 * - `type="row"` (824:18653): Top header row (`Profile-bar` + `Retake Quiz` Transparent button on left;
 *   `Settings`, `Flag`, `Log Out` Transparent button on right) + 4-column stat tiles row underneath.
 * - `type="column"` (824:18654): Top `Profile-bar`, right-aligned `Retake Quiz`, stacked stat tiles,
 *   bottom row with `Settings` & `Flag` on left and `Log Out` on right.
 */
export interface ProfileInfoStat {
  label: string;
  value: string;
  sub?: string;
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
  { label: 'Verified Reviews', value: '18', sub: '100% owner logs' },
  { label: 'Helpful Votes', value: '412', sub: 'Top 5% contributor' },
  { label: 'Owned Products', value: '9', sub: 'Tracked in garage' },
  { label: 'Avg. Ownership', value: '2.4 yrs', sub: 'Across 3 categories' },
];

export const ProfileInfo: React.FC<ProfileInfoProps> = ({
  type = 'row',
  handle,
  caption,
  initials,
  tier = 'same',
  tierLabel = 'Tier 2 · DIYer',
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
        <div className="dk-profile-info__header">
          <div className="dk-profile-info__identity-row">
            <ProfileBar
              handle={handle}
              subtitle={caption}
              initials={initials}
              tier={tier}
              type="transparent"
              orientation="row"
              tierLabel={tierLabel}
            />
            {onRetakeQuiz && (
              <Button variant="transparent" onClick={onRetakeQuiz}>
                Retake Quiz
              </Button>
            )}
          </div>

          {(onSettings || onFlag || onLogOut) && (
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
                <Button variant="transparent" onClick={onLogOut}>
                  Log Out
                </Button>
              )}
            </div>
          )}
        </div>

        <div className="dk-profile-info__tiles">
          {stats.map(st => (
            <div key={st.label} className="dk-profile-info__tile">
              <span className="dk-profile-info__tile-label">{st.label}</span>
              <span className="dk-profile-info__tile-val">{st.value}</span>
              {st.sub && <span className="dk-profile-info__tile-sub">{st.sub}</span>}
            </div>
          ))}
        </div>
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

      {onRetakeQuiz && (
        <div className="dk-profile-info__col-retake">
          <Button variant="transparent" onClick={onRetakeQuiz}>
            Retake Quiz
          </Button>
        </div>
      )}

      <div className="dk-profile-info__tiles dk-profile-info__tiles--column">
        {stats.map(st => (
          <div key={st.label} className="dk-profile-info__tile">
            <span className="dk-profile-info__tile-label">{st.label}</span>
            <span className="dk-profile-info__tile-val">{st.value}</span>
            {st.sub && <span className="dk-profile-info__tile-sub">{st.sub}</span>}
          </div>
        ))}
      </div>

      {(onSettings || onFlag || onLogOut) && (
        <div className="dk-profile-info__col-footer">
          <div className="dk-profile-info__col-icons">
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
          {onLogOut && (
            <Button variant="transparent" onClick={onLogOut}>
              Log Out
            </Button>
          )}
        </div>
      )}
    </section>
  );
};

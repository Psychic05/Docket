import React from 'react';
import { SpecVerdict } from '../../types/docket';
import './DocketPrimitives.css';

/**
 * Docket `Comparison Bars` (Figma: 845:108 — composes 2 × `.comparison-bar` 845:88)
 *
 * Usage:
 * - Visualizes Claimed vs. Found numeric specs side-by-side (16px wide × 32px max height, 8px gap, 2px radius).
 * - Left bar = Claimed (`Type=Default`), Right bar = Found (`Type=More` green for Matches/Exceeds, `Type=Less` red for Overstated).
 */
export interface ComparisonBarsProps {
  claimedValue?: number;
  foundValue?: number;
  verdict: SpecVerdict;
  label?: string;
}

export const ComparisonBars: React.FC<ComparisonBarsProps> = ({
  claimedValue,
  foundValue,
  verdict,
  label,
}) => {
  let claimedPct = 100;
  let foundPct = verdict === 'Overstated' ? 58 : verdict === 'Exceeds' ? 100 : 96;

  if (typeof claimedValue === 'number' && typeof foundValue === 'number' && claimedValue > 0 && foundValue > 0) {
    const maxVal = Math.max(claimedValue, foundValue);
    claimedPct = Math.max(22, Math.round((claimedValue / maxVal) * 100));
    foundPct = Math.max(22, Math.round((foundValue / maxVal) * 100));
  } else if (verdict === 'Exceeds') {
    claimedPct = 82;
    foundPct = 100;
  }

  const foundTone = verdict === 'Overstated' ? 'less' : 'more';

  return (
    <div
      className="dk-comp-bars"
      role="img"
      aria-label={label ? `${label}: ${verdict}` : `Claimed vs Found: ${verdict}`}
      title={`Claimed vs. Found (${verdict})`}
    >
      <span
        className="dk-comp-bar dk-comp-bar--default"
        style={{ height: `${claimedPct}%` }}
      />
      <span
        className={`dk-comp-bar dk-comp-bar--${foundTone}`}
        style={{ height: `${foundPct}%` }}
      />
    </div>
  );
};

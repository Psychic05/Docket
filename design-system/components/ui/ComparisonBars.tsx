import React from 'react';
import { SpecVerdict } from '../../types/docket';
import './DocketPrimitives.css';

/**
 * Docket `Comparison Bars` (Figma: 845:108 — composes 2 × `.comparison-bar` 845:88)
 *
 * Usage:
 * - Visualizes Claimed vs. Found numeric specs side-by-side (16px wide × 32px max height, 8px gap, 2px radius).
 * - Equal sides → both `default` (grey).
 * - Better side → `more` (green), worse side → `less` (red).
 * - When `lowerIsBetter` is true (e.g., weight, heat-up time), the smaller numeric value is treated as better.
 */
export interface ComparisonBarsProps {
  claimedValue?: number;
  foundValue?: number;
  verdict: SpecVerdict;
  label?: string;
  lowerIsBetter?: boolean;
}

export const ComparisonBars: React.FC<ComparisonBarsProps> = ({
  claimedValue,
  foundValue,
  verdict,
  label,
  lowerIsBetter = false,
}) => {
  const hasNumeric =
    typeof claimedValue === 'number' &&
    typeof foundValue === 'number' &&
    claimedValue > 0 &&
    foundValue > 0;

  let claimedPct = 100;
  let foundPct = 100;

  if (hasNumeric) {
    const maxVal = Math.max(claimedValue, foundValue);
    claimedPct = Math.max(22, Math.round((claimedValue / maxVal) * 100));
    foundPct = Math.max(22, Math.round((foundValue / maxVal) * 100));
  } else if (verdict === 'Overstated') {
    claimedPct = 100;
    foundPct = 58;
  } else if (verdict === 'Exceeds') {
    claimedPct = 82;
    foundPct = 100;
  }

  let claimedTone: 'default' | 'more' | 'less' = 'default';
  let foundTone: 'default' | 'more' | 'less' = 'default';

  const isEqual = hasNumeric
    ? Math.abs(foundValue - claimedValue) < 1e-9
    : verdict === 'Matches';

  if (!isEqual) {
    let foundIsBetter: boolean;
    if (hasNumeric && lowerIsBetter) {
      foundIsBetter = foundValue < claimedValue;
    } else if (hasNumeric && claimedValue !== foundValue) {
      foundIsBetter = foundValue > claimedValue;
    } else {
      foundIsBetter = verdict === 'Exceeds';
    }

    claimedTone = foundIsBetter ? 'less' : 'more';
    foundTone = foundIsBetter ? 'more' : 'less';
  }

  return (
    <div
      className="dk-comp-bars"
      role="img"
      aria-label={label ? `${label}: ${verdict}` : `Claimed vs Found: ${verdict}`}
      title={`Claimed vs. Found (${verdict})`}
    >
      <span
        className={`dk-comp-bar dk-comp-bar--${claimedTone}`}
        style={{ height: `${claimedPct}%` }}
      />
      <span
        className={`dk-comp-bar dk-comp-bar--${foundTone}`}
        style={{ height: `${foundPct}%` }}
      />
    </div>
  );
};

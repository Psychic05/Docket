import React from 'react';
import { DOCKET_CATEGORIES } from '../../types/docket';
import { Button, ButtonGroup, Dropdown, Field, Label, SwitchLabel } from '../ui';
import './CustomComponents.css';

export type MetricThreshold = 'any' | '6' | '8';

export interface FilterMetricValues {
  monetaryRepairValue: MetricThreshold;
  fixSpeed: MetricThreshold;
  repairSafety: MetricThreshold;
  repairSimplicity: MetricThreshold;
}

export type FixableTierFilter = 'any' | '1' | '2' | '3';
export type OwnershipFilter = 'any' | '6m' | '1y';

export interface SearchFiltersProps {
  type?: 'search';
  category: string;
  onCategoryChange: (category: string) => void;
  categories?: string[];
  minPrice: number;
  maxPrice: number;
  priceBounds?: [number, number];
  onPriceChange: (min: number, max: number) => void;
  minTrueCost?: number;
  maxTrueCost?: number;
  trueCostBounds?: [number, number];
  onTrueCostChange?: (min: number, max: number) => void;
  fixableTier?: FixableTierFilter;
  onFixableTierChange?: (tier: FixableTierFilter) => void;
  metrics: FilterMetricValues;
  onMetricChange: (key: keyof FilterMetricValues, value: MetricThreshold) => void;
  onReset: () => void;
}

export interface ReviewFiltersProps {
  type: 'reviews' | 'reviews-vertical';
  similarOnly: boolean;
  onSimilarOnlyChange: (v: boolean) => void;
  similarDisabled?: boolean;
  photosOnly: boolean;
  onPhotosOnlyChange: (v: boolean) => void;
  hideNoviceErrors: boolean;
  onHideNoviceErrorsChange: (v: boolean) => void;
  ownership: OwnershipFilter;
  onOwnershipChange: (v: OwnershipFilter) => void;
}

export type FiltersProps = SearchFiltersProps | ReviewFiltersProps;

const METRIC_FIELDS: Array<{ key: keyof FilterMetricValues; label: string; hint: string }> = [
  { key: 'monetaryRepairValue', label: 'Monetary Repair Value', hint: 'Repair cost relative to replacement cost' },
  { key: 'fixSpeed', label: 'Fix Speed', hint: 'Time and effort required for common repairs' },
  { key: 'repairSafety', label: 'Repair Safety', hint: 'Risk of bricking or damaging the device' },
  { key: 'repairSimplicity', label: 'Repair Simplicity', hint: 'Tooling and skill complexity required' },
];

interface DualRangeControlProps {
  label: string;
  minVal: number;
  maxVal: number;
  bounds: [number, number];
  step: number;
  ariaPrefix: string;
  onChange: (min: number, max: number) => void;
}

const DualRangeControl: React.FC<DualRangeControlProps> = ({
  label,
  minVal,
  maxVal,
  bounds,
  step,
  ariaPrefix,
  onChange,
}) => {
  const [boundMin, boundMax] = bounds;
  const clampedMin = Math.max(boundMin, Math.min(minVal, maxVal));
  const clampedMax = Math.min(boundMax, Math.max(maxVal, clampedMin));
  const span = Math.max(1, boundMax - boundMin);
  const leftPct = ((clampedMin - boundMin) / span) * 100;
  const rightPct = 100 - ((clampedMax - boundMin) / span) * 100;

  return (
    <div className="dk-filters__price">
      <Label>{label}</Label>
      <div className="dk-filters__price-inputs">
        <Field
          value={clampedMin > boundMin ? String(clampedMin) : ''}
          placeholder="Min"
          inputMode="numeric"
          aria-label={`Minimum ${ariaPrefix}`}
          onChange={v => {
            const num = parseInt(v.replace(/[^0-9]/g, ''), 10);
            onChange(Number.isNaN(num) ? boundMin : Math.min(num, clampedMax), clampedMax);
          }}
        />
        <Field
          value={clampedMax < boundMax ? String(clampedMax) : ''}
          placeholder="Max"
          inputMode="numeric"
          aria-label={`Maximum ${ariaPrefix}`}
          onChange={v => {
            const num = parseInt(v.replace(/[^0-9]/g, ''), 10);
            onChange(clampedMin, Number.isNaN(num) ? boundMax : Math.max(num, clampedMin));
          }}
        />
      </div>

      {/* .price-slider (Figma: 773:8713) */}
      <div className="dk-price-slider">
        <div className="dk-price-slider__track">
          <div
            className="dk-price-slider__range"
            style={{ left: `${leftPct}%`, right: `${rightPct}%` }}
          />
        </div>
        <input
          type="range"
          min={boundMin}
          max={boundMax}
          step={step}
          value={clampedMin}
          aria-label={`Minimum ${ariaPrefix} slider`}
          className="dk-price-slider__input"
          onChange={e => onChange(Math.min(Number(e.target.value), clampedMax - step), clampedMax)}
        />
        <input
          type="range"
          min={boundMin}
          max={boundMax}
          step={step}
          value={clampedMax}
          aria-label={`Maximum ${ariaPrefix} slider`}
          className="dk-price-slider__input"
          onChange={e => onChange(clampedMin, Math.max(Number(e.target.value), clampedMin + step))}
        />
      </div>
    </div>
  );
};

/**
 * Docket `Filters` (Figma: 856:8909 — COMPONENT_SET, Page 770:8321)
 *
 * Variants (3):
 * - `type="search"` (773:8866): Left sidebar with Category, Upfront Cost slider, True Cost slider,
 *   4 durability `.filter-metric` controls, and Fixable By Tier `.filter-metric`.
 * - `type="reviews"` (856:8910): Horizontal borderless bar with 3 SwitchLabels
 *   (`Similar to you`, `Photos only`, `Hide novice errors`) + `"Owned for"` + ButtonGroup (`Any | 6+ mo | 1+ yr`).
 * - `type="reviews-vertical"` (856:9170): Vertical stacked variant for narrow containers/mobile.
 */
export const Filters: React.FC<FiltersProps> = props => {
  if (props.type === 'reviews' || props.type === 'reviews-vertical') {
    const isVertical = props.type === 'reviews-vertical';
    return (
      <div
        className={`dk-review-filters ${isVertical ? 'dk-review-filters--vertical' : ''}`}
        aria-label="Review Filters"
      >
        <div className="dk-review-filters__switches">
          <SwitchLabel
            checked={props.similarOnly}
            onChange={props.onSimilarOnlyChange}
            disabled={props.similarDisabled}
            label="Similar to you"
          />
          <SwitchLabel
            checked={props.photosOnly}
            onChange={props.onPhotosOnlyChange}
            label="Photos only"
          />
          <SwitchLabel
            checked={props.hideNoviceErrors}
            onChange={props.onHideNoviceErrorsChange}
            label="Hide novice errors"
          />
        </div>

        <div className="dk-review-filters__owned">
          <span className="t-body-md" style={{ color: 'var(--text-body)', whiteSpace: 'nowrap' }}>
            Owned for
          </span>
          <ButtonGroup
            value={props.ownership}
            onChange={v => props.onOwnershipChange(v as OwnershipFilter)}
            options={[
              { value: 'any', label: 'Any' },
              { value: '6m', label: '6+ mo' },
              { value: '1y', label: '1+ yr' },
            ]}
          />
        </div>
      </div>
    );
  }

  const {
    category,
    onCategoryChange,
    categories = ['All', ...DOCKET_CATEGORIES],
    minPrice,
    maxPrice,
    priceBounds = [0, 3000],
    onPriceChange,
    minTrueCost = 0,
    maxTrueCost = 600,
    trueCostBounds = [0, 600],
    onTrueCostChange,
    fixableTier = 'any',
    onFixableTierChange,
    metrics,
    onMetricChange,
    onReset,
  } = props as SearchFiltersProps;

  return (
    <aside className="dk-filters" aria-label="Product Filters">
      <div className="dk-filters__header">
        <h2 className="t-h6">Filters</h2>
        <Button variant="transparent" onClick={onReset}>
          Reset Filters
        </Button>
      </div>

      <Dropdown
        value={category}
        placeholder="Category"
        onChange={onCategoryChange}
        options={categories.map(c => ({ value: c, label: c }))}
      />

      <DualRangeControl
        label="Upfront Cost"
        minVal={minPrice}
        maxVal={maxPrice}
        bounds={priceBounds}
        step={50}
        ariaPrefix="upfront cost"
        onChange={onPriceChange}
      />

      {onTrueCostChange && (
        <DualRangeControl
          label="True Cost"
          minVal={minTrueCost}
          maxVal={maxTrueCost}
          bounds={trueCostBounds}
          step={25}
          ariaPrefix="true cost per year"
          onChange={onTrueCostChange}
        />
      )}

      <div className="dk-filters__metrics">
        {METRIC_FIELDS.map(m => (
          <div key={m.key} className="dk-filter-metric" title={m.hint}>
            <Label showInfo>{m.label}</Label>
            <ButtonGroup
              value={metrics[m.key]}
              onChange={v => onMetricChange(m.key, v as MetricThreshold)}
              options={[
                { value: 'any', label: 'Any' },
                { value: '6', label: '6+' },
                { value: '8', label: '8+' },
              ]}
            />
          </div>
        ))}

        {onFixableTierChange && (
          <div className="dk-filter-metric" title="Show products maintainable at or below your repair skill tier">
            <Label showInfo>Fixable By Tier</Label>
            <ButtonGroup
              value={fixableTier}
              onChange={v => onFixableTierChange(v as FixableTierFilter)}
              options={[
                { value: 'any', label: 'Any' },
                { value: '1', label: 'T1' },
                { value: '2', label: 'T2' },
                { value: '3', label: 'T3' },
              ]}
            />
          </div>
        )}
      </div>
    </aside>
  );
};

import React from 'react';
import { DOCKET_CATEGORIES } from '../../types/docket';
import { Button, ButtonGroup, Dropdown, Field, Label } from '../ui';
import './CustomComponents.css';

export type MetricThreshold = 'any' | '6' | '8';

export interface FilterMetricValues {
  monetaryRepairValue: MetricThreshold;
  fixSpeed: MetricThreshold;
  repairSafety: MetricThreshold;
  repairSimplicity: MetricThreshold;
}

export type FixableTierFilter = 'any' | '1' | '2' | '3';

export interface FiltersProps {
  category: string;
  onCategoryChange: (category: string) => void;
  categories?: string[];
  minPrice: number;
  maxPrice: number;
  priceBounds?: [number, number];
  onPriceChange: (min: number, max: number) => void;
  maxTrueCost?: number | null;
  onMaxTrueCostChange?: (val: number | null) => void;
  fixableTier?: FixableTierFilter;
  onFixableTierChange?: (tier: FixableTierFilter) => void;
  metrics: FilterMetricValues;
  onMetricChange: (key: keyof FilterMetricValues, value: MetricThreshold) => void;
  onReset: () => void;
}

const METRIC_FIELDS: Array<{ key: keyof FilterMetricValues; label: string; hint: string }> = [
  { key: 'monetaryRepairValue', label: 'Monetary Repair Value', hint: 'Repair cost relative to replacement cost' },
  { key: 'fixSpeed', label: 'Fix Speed', hint: 'Time and effort required for common repairs' },
  { key: 'repairSafety', label: 'Repair Safety', hint: 'Risk of bricking or damaging the device' },
  { key: 'repairSimplicity', label: 'Repair Simplicity', hint: 'Tooling and skill complexity required' },
];

/**
 * Docket `Filters` (Figma: 773:8866 — COMPONENT, Page 770:8321)
 *
 * Composes:
 * - Header: "Filters" (H6) + "Reset Filters" (`Button` transparent)
 * - `Dropdown` (Category)
 * - Price range: `Field` (Min/Max) + dual-thumb `.price-slider`
 * - 4 × `.filter-metric`: `Label` (with info icon) + `ButtonGroup` (`Any | 6+ | 8+`)
 */
export const Filters: React.FC<FiltersProps> = ({
  category,
  onCategoryChange,
  categories = ['All', ...DOCKET_CATEGORIES],
  minPrice,
  maxPrice,
  priceBounds = [0, 3000],
  onPriceChange,
  maxTrueCost = null,
  onMaxTrueCostChange,
  fixableTier = 'any',
  onFixableTierChange,
  metrics,
  onMetricChange,
  onReset,
}) => {
  const [boundMin, boundMax] = priceBounds;
  const clampedMin = Math.max(boundMin, Math.min(minPrice, maxPrice));
  const clampedMax = Math.min(boundMax, Math.max(maxPrice, clampedMin));
  const span = Math.max(1, boundMax - boundMin);
  const leftPct = ((clampedMin - boundMin) / span) * 100;
  const rightPct = 100 - ((clampedMax - boundMin) / span) * 100;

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

      <div className="dk-filters__price">
        <Label>Price</Label>
        <div className="dk-filters__price-inputs">
          <Field
            value={clampedMin > boundMin ? String(clampedMin) : ''}
            placeholder="Min"
            inputMode="numeric"
            aria-label="Minimum price"
            onChange={v => {
              const num = parseInt(v.replace(/[^0-9]/g, ''), 10);
              onPriceChange(Number.isNaN(num) ? boundMin : Math.min(num, clampedMax), clampedMax);
            }}
          />
          <Field
            value={clampedMax < boundMax ? String(clampedMax) : ''}
            placeholder="Max"
            inputMode="numeric"
            aria-label="Maximum price"
            onChange={v => {
              const num = parseInt(v.replace(/[^0-9]/g, ''), 10);
              onPriceChange(clampedMin, Number.isNaN(num) ? boundMax : Math.max(num, clampedMin));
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
            step={50}
            value={clampedMin}
            aria-label="Minimum price slider"
            className="dk-price-slider__input"
            onChange={e => onPriceChange(Math.min(Number(e.target.value), clampedMax - 50), clampedMax)}
          />
          <input
            type="range"
            min={boundMin}
            max={boundMax}
            step={50}
            value={clampedMax}
            aria-label="Maximum price slider"
            className="dk-price-slider__input"
            onChange={e => onPriceChange(clampedMin, Math.max(Number(e.target.value), clampedMin + 50))}
          />
        </div>
      </div>

      {onMaxTrueCostChange && (
        <div className="dk-filter-metric">
          <Label showInfo>Max True Cost / Yr ($)</Label>
          <Field
            value={maxTrueCost ? String(maxTrueCost) : ''}
            placeholder="e.g. 200"
            inputMode="numeric"
            aria-label="Maximum true cost per year"
            onChange={v => {
              const num = parseInt(v.replace(/[^0-9]/g, ''), 10);
              onMaxTrueCostChange(Number.isNaN(num) ? null : num);
            }}
          />
        </div>
      )}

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
      </div>
    </aside>
  );
};

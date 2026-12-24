import React, { useEffect, useState } from 'react';
import { Plus } from 'lucide-react';
import { Product, ProductReview, ScreenRoute } from '@docket/types/docket';
import {
  Breadcrumb,
  Button,
  Dropdown,
  EmptyState,
  FilterMetricValues,
  Filters,
  FixableTierFilter,
  ProductCard,
  Tag,
} from '@docket/components';
import './Screens.css';

interface SearchScreenProps {
  query: string;
  initialCategory?: string;
  products: Product[];
  reviews: ProductReview[];
  compareIds: string[];
  bookmarkedIds: string[];
  onNavigate: (r: ScreenRoute) => void;
  onToggleCompare: (id: string) => void;
  onToggleBookmark: (id: string) => void;
  onAddProduct: (initialName?: string) => void;
}

const DEFAULT_METRICS: FilterMetricValues = {
  monetaryRepairValue: 'any',
  fixSpeed: 'any',
  repairSafety: 'any',
  repairSimplicity: 'any',
};

const METRIC_TO_PRODUCT_LABEL: Record<keyof FilterMetricValues, { productLabel: string; displayLabel: string }> = {
  monetaryRepairValue: { productLabel: 'Monetary Repair Value', displayLabel: 'Monetary Repair Value' },
  fixSpeed: { productLabel: 'Fix Speed', displayLabel: 'Fix Speed' },
  repairSafety: { productLabel: 'Repair Safety', displayLabel: 'Repair Safety' },
  repairSimplicity: { productLabel: 'Repair Simplicity', displayLabel: 'Repair Simplicity' },
};

export const SearchScreen: React.FC<SearchScreenProps> = ({
  query,
  initialCategory,
  products,
  reviews,
  compareIds,
  bookmarkedIds,
  onNavigate,
  onToggleCompare,
  onToggleBookmark,
  onAddProduct,
}) => {
  const [category, setCategory] = useState<string>(initialCategory || '');
  const [minPrice, setMinPrice] = useState<number>(0);
  const [maxPrice, setMaxPrice] = useState<number>(3000);
  const [minTrueCost, setMinTrueCost] = useState<number>(0);
  const [maxTrueCost, setMaxTrueCost] = useState<number>(600);
  const [fixableTier, setFixableTier] = useState<FixableTierFilter>('any');
  const [metrics, setMetrics] = useState<FilterMetricValues>(DEFAULT_METRICS);
  const [sortBy, setSortBy] = useState<'verified' | 'repairable' | 'price'>('verified');

  useEffect(() => {
    setCategory(initialCategory || '');
  }, [initialCategory]);

  const handleReset = () => {
    setCategory('');
    setMinPrice(0);
    setMaxPrice(3000);
    setMinTrueCost(0);
    setMaxTrueCost(600);
    setFixableTier('any');
    setMetrics(DEFAULT_METRICS);
    onNavigate({ name: 'search', query: '' });
  };

  const q = query.trim().toLowerCase();
  const filtered = products
    .filter(p => {
      const matchesQ =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.variants.some(v => v.sku.toLowerCase().includes(q) || v.name.toLowerCase().includes(q));
      const matchesCat = !category || category === 'All' || p.category === category;
      const matchesPrice = p.price >= minPrice && p.price <= maxPrice;
      const tc = p.trueCostPerYearNum ?? 0;
      const matchesTrueCost = (minTrueCost === 0 && maxTrueCost === 600) || (tc >= minTrueCost && tc <= maxTrueCost);
      const matchesTier = fixableTier === 'any' || (p.fixableByTier ?? 2) <= Number(fixableTier);
      const matchesMetrics = (Object.keys(metrics) as Array<keyof FilterMetricValues>).every(key => {
        const threshold = metrics[key];
        if (threshold === 'any') return true;
        const minScore = Number(threshold);
        const mapped = p.metrics.find(m => m.label === METRIC_TO_PRODUCT_LABEL[key].productLabel);
        return mapped ? mapped.score >= minScore : true;
      });
      return matchesQ && matchesCat && matchesPrice && matchesTrueCost && matchesTier && matchesMetrics;
    })
    .sort((a, b) => {
      if (sortBy === 'price') return a.price - b.price;
      if (sortBy === 'repairable') {
        const aRep = a.metrics.find(m => m.label === 'Repair Simplicity')?.score ?? 0;
        const bRep = b.metrics.find(m => m.label === 'Repair Simplicity')?.score ?? 0;
        return bRep - aRep;
      }
      return b.verifiedOwners - a.verifiedOwners;
    });

  const activeMetricChips = (Object.keys(metrics) as Array<keyof FilterMetricValues>).filter(
    k => metrics[k] !== 'any'
  );
  const hasPriceFilter = minPrice > 0 || maxPrice < 3000;
  const hasTrueCostFilter = minTrueCost > 0 || maxTrueCost < 600;
  const hasActiveFilters =
    (!!category && category !== 'All') ||
    hasPriceFilter ||
    hasTrueCostFilter ||
    fixableTier !== 'any' ||
    activeMetricChips.length > 0;

  return (
    <div className="page-container" style={{ paddingTop: 20 }}>
      <Breadcrumb
        items={[
          { label: 'Home', onClick: () => onNavigate({ name: 'home' }) },
          { label: 'Search Results', active: true },
        ]}
      />

      <div className="dk-search-layout">
        <Filters
          category={category}
          onCategoryChange={setCategory}
          minPrice={minPrice}
          maxPrice={maxPrice}
          priceBounds={[0, 3000]}
          onPriceChange={(min, max) => {
            setMinPrice(min);
            setMaxPrice(max);
          }}
          minTrueCost={minTrueCost}
          maxTrueCost={maxTrueCost}
          trueCostBounds={[0, 600]}
          onTrueCostChange={(min, max) => {
            setMinTrueCost(min);
            setMaxTrueCost(max);
          }}
          fixableTier={fixableTier}
          onFixableTierChange={setFixableTier}
          metrics={metrics}
          onMetricChange={(key, val) => setMetrics(prev => ({ ...prev, [key]: val }))}
          onReset={handleReset}
        />

        {/* Right Results Column */}
        <section style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 12 }}>
            <div>
              <h1 className="t-h4">{query ? `Results for "${query}"` : 'Browse All Dossiers'}</h1>
              <span className="t-caption">Showing {filtered.length} verified dossiers matching your filters</span>
            </div>
            <div style={{ width: 220 }}>
              <Dropdown
                value={sortBy}
                onChange={v => setSortBy(v as 'verified' | 'repairable' | 'price')}
                options={[
                  { value: 'verified', label: 'Sort: Most Verified' },
                  { value: 'repairable', label: 'Sort: Most Repairable' },
                  { value: 'price', label: 'Sort: Lowest Price' },
                ]}
              />
            </div>
          </div>

          {/* Active filter chips */}
          {hasActiveFilters && (
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {category && category !== 'All' && (
                <Tag label={category} selected onClick={() => setCategory('')} />
              )}
              {hasPriceFilter && (
                <Tag
                  label={`$${minPrice.toLocaleString()} – $${maxPrice.toLocaleString()}`}
                  selected
                  onClick={() => { setMinPrice(0); setMaxPrice(3000); }}
                />
              )}
              {hasTrueCostFilter && (
                <Tag
                  label={`True Cost $${minTrueCost} – $${maxTrueCost}/yr`}
                  selected
                  onClick={() => { setMinTrueCost(0); setMaxTrueCost(600); }}
                />
              )}
              {fixableTier !== 'any' && (
                <Tag
                  label={`Fixable by Tier ${fixableTier}`}
                  selected
                  onClick={() => setFixableTier('any')}
                />
              )}
              {activeMetricChips.map(key => (
                <Tag
                  key={key}
                  label={`${METRIC_TO_PRODUCT_LABEL[key].displayLabel} ${metrics[key]}+`}
                  selected
                  onClick={() => setMetrics(prev => ({ ...prev, [key]: 'any' }))}
                />
              ))}
            </div>
          )}

          {filtered.length === 0 ? (
            <EmptyState
              type="page"
              title="No matching products on Docket"
              description={`Couldn't find "${query || 'this item'}"? Add it to Docket so owners can start verifying specs.`}
              secondaryAction={
                <Button variant="outline" onClick={handleReset}>
                  Clear Search
                </Button>
              }
              action={
                <Button variant="fill" iconLeft={<Plus size={16} />} onClick={() => onAddProduct(query)}>
                  Add "{query || 'this product'}"
                </Button>
              }
            />
          ) : (
            <>
              <div className="dk-list-stack">
                {filtered.map(p => (
                  <ProductCard
                    key={p.id}
                    product={p}
                    format="list"
                    isCompared={compareIds.includes(p.id)}
                    isBookmarked={bookmarkedIds.includes(p.id)}
                    reviewCount={reviews.filter(r => r.productId === p.id).length}
                    onOpen={() => onNavigate({ name: 'product', productId: p.id })}
                    onToggleCompare={() => onToggleCompare(p.id)}
                    onToggleBookmark={() => onToggleBookmark(p.id)}
                  />
                ))}
              </div>

              <EmptyState
                type="compact"
                title="Don't see your exact model?"
                description="Add it to Docket in under a minute."
                action={
                  <Button variant="outline" iconLeft={<Plus size={16} />} onClick={() => onAddProduct(query)}>
                    Add this item
                  </Button>
                }
              />
            </>
          )}
        </section>
      </div>
    </div>
  );
};

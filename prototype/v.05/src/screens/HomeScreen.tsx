import React, { useState } from 'react';
import { LayoutGrid, List, Search } from 'lucide-react';
import { DOCKET_CATEGORIES, Product, ProductReview, ScreenRoute } from '@docket/types/docket';
import { Button, ButtonGroup, Dropdown, EmptyState, Field, Link, ProductCard, TabBar } from '@docket/components';
import './Screens.css';

interface HomeScreenProps {
  products: Product[];
  reviews: ProductReview[];
  compareIds: string[];
  bookmarkedIds: string[];
  onNavigate: (r: ScreenRoute) => void;
  onToggleCompare: (id: string) => void;
  onToggleBookmark: (id: string) => void;
}

const CATEGORIES = ['All', ...DOCKET_CATEGORIES] as const;

const FAMOUS_TABS = [
  { value: 'All', label: 'All' },
  { value: 'Laptops', label: 'Laptops' },
  { value: 'Audio', label: 'Audio' },
  { value: 'Kitchen', label: 'Kitchen' },
  { value: 'Home', label: 'Home' },
];

export const HomeScreen: React.FC<HomeScreenProps> = ({
  products,
  reviews,
  compareIds,
  bookmarkedIds,
  onNavigate,
  onToggleCompare,
  onToggleBookmark,
}) => {
  const [query, setQuery] = useState('');
  const [selectedCat, setSelectedCat] = useState<string>('');
  const [activeTab, setActiveTab] = useState<string>('All');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const activeCategory = activeTab !== 'All' ? activeTab : selectedCat;
  const visibleProducts = (!activeCategory || activeCategory === 'All'
    ? products
    : products.filter(p => p.category === activeCategory)
  ).slice(0, 4);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    onNavigate({
      name: 'search',
      query: query.trim(),
      category: !selectedCat || selectedCat === 'All' ? undefined : selectedCat,
    });
  };

  const showcaseProduct = products[0];

  return (
    <div className="page-container">
      <section className="dk-hero">
        <div className="dk-hero__left">
          <h1 className="t-h1">Buy Once, Buy Right</h1>
          <p className="t-body-lg" style={{ color: 'var(--text-caption)', maxWidth: 520 }}>
            Real owner durability logs, Claimed vs. Reality spec checks, and True Cost / Year — calibrated to your repair comfort level.
          </p>

          <form className="dk-hero__search" onSubmit={handleSearch}>
            <div className="dk-hero__cat">
              <Dropdown
                value={selectedCat}
                placeholder="Category"
                onChange={setSelectedCat}
                options={CATEGORIES.map(c => ({ value: c, label: c }))}
              />
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <Field
                value={query}
                onChange={setQuery}
                placeholder="Search anything, be conversational"
                leadingIcon={<Search size={16} />}
              />
            </div>
            <Button type="submit" variant="fill">Search</Button>
          </form>
        </div>

        {showcaseProduct && (
          <div className="dk-hero__showcase" aria-label="How to read a Docket product card">
            <div style={{ width: 248, flexShrink: 0 }}>
              <ProductCard
                product={showcaseProduct}
                format="grid"
                isCompared={compareIds.includes(showcaseProduct.id)}
                isBookmarked={bookmarkedIds.includes(showcaseProduct.id)}
                reviewCount={reviews.filter(r => r.productId === showcaseProduct.id).length}
                onOpen={() => onNavigate({ name: 'product', productId: showcaseProduct.id })}
                onToggleCompare={() => onToggleCompare(showcaseProduct.id)}
                onToggleBookmark={() => onToggleBookmark(showcaseProduct.id)}
              />
            </div>
            <div className="dk-hero__annotations">
              <div className="dk-hero__callout">
                <span className="t-body-sm" style={{ fontWeight: 500, color: 'var(--text-heading)' }}>True Cost / Year</span>
                <span className="t-caption">Upfront price + parts divided by real owner lifespan.</span>
              </div>
              <div className="dk-hero__callout">
                <span className="t-body-sm" style={{ fontWeight: 500, color: 'var(--text-success)' }}>Owner Pros &amp; Red Dealbreakers</span>
                <span className="t-caption">Top strengths and recurring failure traps surfaced upfront.</span>
              </div>
              <div className="dk-hero__callout">
                <span className="t-body-sm" style={{ fontWeight: 500, color: 'var(--text-heading)' }}>Verified Sample Size (n=)</span>
                <span className="t-caption">Always shows how many real owners back the numbers.</span>
              </div>
            </div>
          </div>
        )}
      </section>

      <section style={{ display: 'flex', flexDirection: 'column', gap: 18, marginTop: 12 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16 }}>
          <h2 className="t-h4" style={{ fontWeight: 500 }}>Trending Products</h2>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <ButtonGroup
              value={viewMode}
              onChange={val => setViewMode(val as 'grid' | 'list')}
              options={[
                { value: 'grid', label: 'Grid', icon: <LayoutGrid size={16} /> },
                { value: 'list', label: 'List', icon: <List size={16} /> },
              ]}
            />
            <Link
              variant="action"
              href="#browse"
              onClick={e => {
                e.preventDefault();
                onNavigate({ name: 'search', query: '' });
              }}
            >
              Browse all
            </Link>
          </div>
        </div>

        <TabBar
          value={activeTab}
          onChange={setActiveTab}
          tabs={FAMOUS_TABS}
        />

        {visibleProducts.length === 0 ? (
          <EmptyState
            type="compact"
            title={`No trending ${activeCategory} yet`}
            description="Browse the full catalog or switch to All categories."
            action={<Button variant="outline" onClick={() => { setActiveTab('All'); setSelectedCat(''); }}>Show All</Button>}
          />
        ) : (
          <div className={viewMode === 'grid' ? 'dk-grid-4' : 'dk-list-stack'}>
            {visibleProducts.map(p => (
              <ProductCard
                key={p.id}
                product={p}
                format={viewMode}
                isCompared={compareIds.includes(p.id)}
                isBookmarked={bookmarkedIds.includes(p.id)}
                reviewCount={reviews.filter(r => r.productId === p.id).length}
                onOpen={() => onNavigate({ name: 'product', productId: p.id })}
                onToggleCompare={() => onToggleCompare(p.id)}
                onToggleBookmark={() => onToggleBookmark(p.id)}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

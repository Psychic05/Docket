import React, { useState } from 'react';
import { LayoutGrid, List, Search } from 'lucide-react';
import { Product, ProductReview, ScreenRoute } from '@docket/types/docket';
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

const CATEGORIES = [
  'All',
  'Laptops',
  'Audio',
  'Smartphones',
  'Monitors',
  'Kitchen',
  'Home',
  'Wearables',
  'Tools & Gear',
] as const;

const FAMOUS_TABS = [
  { value: 'All', label: 'All' },
  { value: 'Laptops', label: 'Laptops' },
  { value: 'Audio', label: 'Audio' },
  { value: 'Smartphones', label: 'Smartphones' },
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

  return (
    <div className="page-container">
      <section className="dk-hero">
        <h1 className="t-h1">Buy Once, Buy Right</h1>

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

import React, { useState } from 'react';
import { Search } from 'lucide-react';
import { Product, ProductReview, ScreenRoute } from '@docket/types/docket';
import { Button, Field, Link, ProductCard, Tag } from '@docket/components';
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

const CATEGORIES = ['All', 'Laptops', 'Audio', 'Kitchen', 'Home'] as const;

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
  const [selectedCat, setSelectedCat] = useState<string>('All');

  const visibleProducts = (selectedCat === 'All'
    ? products
    : products.filter(p => p.category === selectedCat)
  ).slice(0, 5);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    onNavigate({ name: 'search', query: query.trim(), category: selectedCat === 'All' ? undefined : selectedCat });
  };

  return (
    <div className="page-container">
      <section className="dk-hero">
        <h1 className="t-h1">Buy Once, Buy Right</h1>
        <p className="t-body-lg" style={{ color: 'var(--text-heading)' }}>
          Docket of Owner Reviews
        </p>

        <form className="dk-hero__search" onSubmit={handleSearch}>
          <div style={{ flex: 1 }}>
            <Field
              value={query}
              onChange={setQuery}
              placeholder="Search laptops, headphones, espresso machines..."
              leadingIcon={<Search size={16} />}
            />
          </div>
          <Button type="submit" variant="fill">Search</Button>
        </form>

        <div className="dk-hero__tags">
          {CATEGORIES.map(cat => (
            <Tag
              key={cat}
              label={cat}
              selected={selectedCat === cat}
              onClick={() => setSelectedCat(cat)}
            />
          ))}
        </div>
      </section>

      <section style={{ display: 'flex', flexDirection: 'column', gap: 18, marginTop: 12 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <h2 className="t-h4" style={{ fontWeight: 500 }}>Trending Products</h2>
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

        <div className="dk-grid-5">
          {visibleProducts.map(p => (
            <ProductCard
              key={p.id}
              product={p}
              format="grid"
              isCompared={compareIds.includes(p.id)}
              isBookmarked={bookmarkedIds.includes(p.id)}
              reviewCount={reviews.filter(r => r.productId === p.id).length}
              onOpen={() => onNavigate({ name: 'product', productId: p.id })}
              onToggleCompare={() => onToggleCompare(p.id)}
              onToggleBookmark={() => onToggleBookmark(p.id)}
            />
          ))}
        </div>
      </section>
    </div>
  );
};

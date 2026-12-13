import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import { Product, ProductReview, ScreenRoute } from '../types/docket';
import { Button, Tag } from '../components/ui/DocketPrimitives';
import { ProductCard } from '../components/custom/ProductCard';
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
  const [verifiedOnly, setVerifiedOnly] = useState(false);
  const [selectedCats, setSelectedCats] = useState<string[]>(initialCategory ? [initialCategory] : []);
  const [priceRange, setPriceRange] = useState<'any' | 'under1200' | '1200to1800'>('any');
  const [sortBy, setSortBy] = useState<'verified' | 'score' | 'price'>('verified');

  const toggleCat = (cat: string) => {
    setSelectedCats(prev => (prev.includes(cat) ? prev.filter(c => c !== cat) : [...prev, cat]));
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
      const matchesCat = selectedCats.length === 0 || selectedCats.includes(p.category);
      const matchesPrice =
        priceRange === 'any' ||
        (priceRange === 'under1200' && p.price <= 1200) ||
        (priceRange === '1200to1800' && p.price > 1200 && p.price <= 1800);
      const matchesVerified = !verifiedOnly || p.docketScore >= 80;
      return matchesQ && matchesCat && matchesPrice && matchesVerified;
    })
    .sort((a, b) => (sortBy === 'price' ? a.price - b.price : b.docketScore - a.docketScore));

  return (
    <div className="page-container" style={{ paddingTop: 20 }}>
      <nav className="dk-breadcrumb" aria-label="Breadcrumb">
        <button type="button" onClick={() => onNavigate({ name: 'home' })}>Home</button>
        <span>›</span>
        <span style={{ color: 'var(--text-heading)' }}>Search Results</span>
      </nav>

      <div className="dk-search-layout">
        {/* Left white bordered Filters card matching v5 Figma */}
        <aside className="dk-sidebar">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h2 className="t-h6">Filters</h2>
            <Button
              variant="transparent"
              size="sm"
              onClick={() => {
                setVerifiedOnly(false);
                setSelectedCats([]);
                setPriceRange('any');
                onNavigate({ name: 'search', query: '' });
              }}
            >
              Reset
            </Button>
          </div>

          <div
            className="dk-switch"
            role="switch"
            aria-checked={verifiedOnly}
            tabIndex={0}
            onClick={() => setVerifiedOnly(v => !v)}
            onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') setVerifiedOnly(v => !v); }}
          >
            <span className={`dk-switch__track ${verifiedOnly ? 'is-on' : ''}`}>
              <span className="dk-switch__thumb" />
            </span>
            <span>12+ month verified only</span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <span className="t-caption" style={{ textTransform: 'uppercase', letterSpacing: '0.04em' }}>Category</span>
            {['Laptops', 'Audio', 'Kitchen', 'Home'].map(cat => (
              <label key={cat} className="dk-choice">
                <input type="checkbox" checked={selectedCats.includes(cat)} onChange={() => toggleCat(cat)} />
                <span>{cat}</span>
              </label>
            ))}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <span className="t-caption" style={{ textTransform: 'uppercase', letterSpacing: '0.04em' }}>Price Range</span>
            {[
              ['under1200', 'Under $1,200'],
              ['1200to1800', '$1,200 – $1,800'],
              ['any', 'Any price'],
            ].map(([val, label]) => (
              <label key={val} className="dk-choice">
                <input
                  type="radio"
                  name="price-range"
                  checked={priceRange === val}
                  onChange={() => setPriceRange(val as 'any' | 'under1200' | '1200to1800')}
                />
                <span>{label}</span>
              </label>
            ))}
          </div>
        </aside>

        {/* Right Results Column */}
        <section style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 12 }}>
            <div>
              <h1 className="t-h4">{query ? `Results for "${query}"` : 'Browse All Dossiers'}</h1>
              <span className="t-caption">Showing {filtered.length} verified dossiers matching your filters</span>
            </div>
            <select
              className="dk-select"
              style={{ width: 196, height: 36 }}
              value={sortBy}
              onChange={e => setSortBy(e.target.value as 'verified' | 'score' | 'price')}
              aria-label="Sort results"
            >
              <option value="verified">Sort: Most Verified</option>
              <option value="score">Sort: Highest Score</option>
              <option value="price">Sort: Lowest Price</option>
            </select>
          </div>

          {/* Active filter chips */}
          {(selectedCats.length > 0 || priceRange !== 'any' || verifiedOnly) && (
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {selectedCats.map(c => (
                <Tag key={c} label={c} selected onClick={() => toggleCat(c)} />
              ))}
              {priceRange !== 'any' && (
                <Tag label={priceRange === 'under1200' ? 'Under $1,200' : '$1,200 – $1,800'} selected onClick={() => setPriceRange('any')} />
              )}
              {verifiedOnly && (
                <Tag label="12+ mo verified" selected onClick={() => setVerifiedOnly(false)} />
              )}
            </div>
          )}

          {filtered.length === 0 ? (
            <div className="dk-empty">
              <h2 className="t-h6">No matching products on Docket</h2>
              <p className="t-body-sm" style={{ color: 'var(--text-caption)', maxWidth: 400 }}>
                Couldn't find "{query || 'this item'}"? Add it to Docket so owners can start verifying specs.
              </p>
              <Button variant="fill" onClick={() => onAddProduct(query)}>
                <Plus size={14} /> Add "{query || 'this product'}"
              </Button>
            </div>
          ) : (
            <>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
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

              <div className="dk-empty dk-empty--compact" style={{ flexDirection: 'row', justifyContent: 'space-between', textAlign: 'left' }}>
                <div>
                  <div style={{ fontWeight: 500, color: 'var(--text-heading)', fontSize: 14 }}>Don't see your exact model?</div>
                  <div className="t-caption">Add it to Docket in under a minute.</div>
                </div>
                <Button variant="outline" size="sm" onClick={() => onAddProduct(query)}>
                  <Plus size={14} /> Add this item
                </Button>
              </div>
            </>
          )}
        </section>
      </div>
    </div>
  );
};

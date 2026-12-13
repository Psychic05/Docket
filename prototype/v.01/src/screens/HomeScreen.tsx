import React, { useState } from 'react';
import { ArrowRight, Search } from 'lucide-react';
import { Product, ProductReview, ScreenRoute } from '../types/docket';
import { Button, Tag } from '../components/ui/DocketPrimitives';
import { ProductCard } from '../components/custom/ProductCard';
import './Screens.css';

interface HomeScreenProps {
  products: Product[]; reviews: ProductReview[]; compareIds: string[]; bookmarkedIds: string[];
  onNavigate: (r: ScreenRoute) => void; onToggleCompare: (id: string) => void; onToggleBookmark: (id: string) => void;
}

const CATEGORIES = ['All', 'Laptops', 'Audio', 'Kitchen', 'Home'] as const;

export const HomeScreen: React.FC<HomeScreenProps> = ({ products, reviews, compareIds, bookmarkedIds, onNavigate, onToggleCompare, onToggleBookmark }) => {
  const [query, setQuery] = useState('');
  const [selectedCat, setSelectedCat] = useState<string>('All');
  const visibleProducts = selectedCat === 'All' ? products : products.filter(p => p.category === selectedCat);
  const handleSearch = (e: React.FormEvent) => { e.preventDefault(); onNavigate({ name: 'search', query: query.trim(), category: selectedCat === 'All' ? undefined : selectedCat }); };

  return (
    <div className="page-container">
      <section className="dk-hero">
        <h1 className="t-h2">Buy Once, Buy Right</h1>
        <p className="t-body-md" style={{ maxWidth: 520, color: 'var(--text-caption)' }}>
          Firsthand longevity logs, claimed-vs-reality spec checks, and real repairability scores from owners who actually keep their gear.
        </p>
        <form className="dk-hero__search" onSubmit={handleSearch}>
          <input className="dk-input" value={query} onChange={e => setQuery(e.target.value)} placeholder="Search laptops, headphones, espresso machines..." />
          <Button type="submit" variant="fill"><Search size={15} />Search</Button>
        </form>
        <div className="dk-hero__tags">
          {CATEGORIES.map(cat => <Tag key={cat} label={cat} selected={selectedCat === cat} onClick={() => setSelectedCat(cat)} />)}
        </div>
      </section>
      <section style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <h2 className="t-h5">{selectedCat === 'All' ? 'Trending Products' : `Trending in ${selectedCat}`}</h2>
          <Button variant="transparent" size="sm" onClick={() => onNavigate({ name: 'search', query: '' })}>Browse all <ArrowRight size={14} /></Button>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(236px, 1fr))', gap: 16 }}>
          {visibleProducts.map(p => (
            <ProductCard key={p.id} product={p} format="grid" isCompared={compareIds.includes(p.id)} isBookmarked={bookmarkedIds.includes(p.id)} reviewCount={reviews.filter(r => r.productId === p.id).length} onOpen={() => onNavigate({ name: 'product', productId: p.id })} onToggleCompare={() => onToggleCompare(p.id)} onToggleBookmark={() => onToggleBookmark(p.id)} />
          ))}
        </div>
      </section>
    </div>
  );
};

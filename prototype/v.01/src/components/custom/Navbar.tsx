import React, { useState } from 'react';
import { Plus, Search } from 'lucide-react';
import { ScreenRoute, UserProfile } from '../../types/docket';
import { TIER_META } from '../../data/mockData';
import { Badge, Button } from '../ui/DocketPrimitives';
import './CustomComponents.css';

interface NavbarProps {
  route: ScreenRoute;
  user: UserProfile;
  compareCount: number;
  searchInputRef: React.RefObject<HTMLInputElement>;
  onNavigate: (r: ScreenRoute) => void;
  onOpenAuth: (mode: 'login' | 'signup') => void;
  onAddProduct: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ route, user, compareCount, searchInputRef, onNavigate, onOpenAuth, onAddProduct }) => {
  const [query, setQuery] = useState(route.name === 'search' ? route.query : '');
  const handleSubmit = (e: React.FormEvent) => { e.preventDefault(); onNavigate({ name: 'search', query: query.trim() }); };
  return (
    <header className="dk-nav">
      <div className="dk-nav__inner">
        <button type="button" className="dk-nav__brand" onClick={() => onNavigate({ name: 'home' })}>
          <span className="dk-nav__logo-mark">D</span><span>Docket</span>
        </button>
        {route.name !== 'home' && (
          <form className="dk-nav__search" onSubmit={handleSubmit}>
            <input ref={searchInputRef} className="dk-input" style={{ height: 36 }} value={query} onChange={e => setQuery(e.target.value)} placeholder="Search products, brands, or SKUs..." />
            <Button type="submit" variant="secondary" size="sm"><Search size={14} /></Button>
          </form>
        )}
        <nav className="dk-nav__actions">
          <Button variant="transparent" onClick={() => onNavigate({ name: 'compare' })}>Compare{compareCount > 0 ? ` (${compareCount})` : ''}</Button>
          <Button variant="secondary" size="sm" onClick={onAddProduct}><Plus size={14} />Add Product</Button>
          {!user.loggedIn ? (
            <>
              <Button variant="outline" onClick={() => onOpenAuth('login')}>Log In</Button>
              <Button variant="fill" onClick={() => onOpenAuth('signup')}>Sign Up</Button>
            </>
          ) : (
            <button type="button" className="dk-avatar-btn" onClick={() => onNavigate({ name: 'profile' })}>
              <span className="dk-avatar-circle">{user.name.slice(0, 2).toUpperCase()}</span>
              <span>{user.handle}</span>
              {user.tier && <Badge>{TIER_META[user.tier].short.split(' · ')[0]}</Badge>}
            </button>
          )}
        </nav>
      </div>
    </header>
  );
};

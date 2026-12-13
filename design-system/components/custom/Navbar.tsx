import React, { useState } from 'react';
import { Menu, Plus, Search } from 'lucide-react';
import { ScreenRoute, UserProfile } from '../../types/docket';
import { TIER_META } from '../../data/mockData';
import { Badge, Button, IconButton } from '../ui/DocketPrimitives';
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

export const Navbar: React.FC<NavbarProps> = ({
  route,
  user,
  compareCount,
  searchInputRef,
  onNavigate,
  onOpenAuth,
  onAddProduct,
}) => {
  const [query, setQuery] = useState(route.name === 'search' ? route.query : '');
  const [menuOpen, setMenuOpen] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onNavigate({ name: 'search', query: query.trim() });
  };

  return (
    <header className="dk-nav">
      <div className="dk-nav__inner">
        {/* Left: blue hamburger menu + Docket wordmark (exact v5 Figma) */}
        <div className="dk-nav__left" style={{ position: 'relative' }}>
          <IconButton
            variant="transparent"
            aria-label="Open menu"
            onClick={() => setMenuOpen(o => !o)}
            style={{ color: 'var(--icon-action)', width: 32, height: 32 }}
          >
            <Menu size={18} />
          </IconButton>
          <button type="button" className="dk-nav__brand" onClick={() => onNavigate({ name: 'home' })}>
            Docket
          </button>

          {menuOpen && (
            <div
              style={{
                position: 'absolute',
                top: 46,
                left: 0,
                width: 210,
                background: 'var(--surface-page)',
                border: '2px solid var(--border-default)',
                borderRadius: 'var(--radius-lg)',
                padding: 8,
                display: 'flex',
                flexDirection: 'column',
                gap: 4,
                zIndex: 600,
              }}
            >
              <Button variant="transparent" fullWidth style={{ justifyContent: 'flex-start' }} onClick={() => { setMenuOpen(false); onNavigate({ name: 'home' }); }}>
                Home
              </Button>
              <Button variant="transparent" fullWidth style={{ justifyContent: 'flex-start' }} onClick={() => { setMenuOpen(false); onNavigate({ name: 'search', query: '' }); }}>
                Browse Products
              </Button>
              <Button variant="transparent" fullWidth style={{ justifyContent: 'flex-start' }} onClick={() => { setMenuOpen(false); onNavigate({ name: 'compare' }); }}>
                Compare Models
              </Button>
              <Button variant="transparent" fullWidth style={{ justifyContent: 'flex-start' }} onClick={() => { setMenuOpen(false); onAddProduct(); }}>
                <Plus size={14} /> Add Product
              </Button>
            </div>
          )}
        </div>

        {/* Center: compact Search bar on non-Home pages (exact v5 Figma) */}
        <div>
          {route.name !== 'home' && (
            <form className="dk-nav__search" onSubmit={handleSubmit}>
              <Search size={15} color="var(--icon-caption)" />
              <input
                ref={searchInputRef}
                value={query}
                onChange={e => setQuery(e.target.value)}
                placeholder="Search"
                aria-label="Search Docket"
              />
            </form>
          )}
        </div>

        {/* Right: Compare | Sign Up | Log In (Guest) or Compare | + Add Product | Avatar (Logged In) */}
        <nav className="dk-nav__actions" aria-label="Main navigation">
          <Button variant="transparent" onClick={() => onNavigate({ name: 'compare' })}>
            Compare{compareCount > 0 ? ` (${compareCount})` : ''}
          </Button>

          {!user.loggedIn ? (
            <>
              <Button variant="transparent" onClick={() => onOpenAuth('signup')}>
                Sign Up
              </Button>
              <Button variant="fill" onClick={() => onOpenAuth('login')}>
                Log In
              </Button>
            </>
          ) : (
            <>
              <Button variant="outline" size="sm" onClick={onAddProduct}>
                <Plus size={14} /> Add Product
              </Button>
              <button
                type="button"
                className="dk-avatar-btn"
                onClick={() => onNavigate({ name: 'profile' })}
              >
                <span className="dk-avatar-circle" style={{ width: 24, height: 24 }}>
                  {user.name.slice(0, 2).toUpperCase()}
                </span>
                <span>{user.handle}</span>
                {user.tier && <Badge>{TIER_META[user.tier].short.split(' · ')[0]}</Badge>}
              </button>
            </>
          )}
        </nav>
      </div>
    </header>
  );
};

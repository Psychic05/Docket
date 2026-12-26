import React, { useEffect, useRef, useState } from 'react';
import { Moon, Search, Sun, User } from 'lucide-react';
import { DOCKET_CATEGORIES, ScreenRoute, TIER_META, UserProfile } from '../../types/docket';
import { Button, Dropdown, IconButton, Menu } from '../ui';
import './CustomComponents.css';

const NAV_CATEGORIES = [
  { value: '', label: 'All Categories' },
  ...DOCKET_CATEGORIES.map(c => ({ value: c, label: c })),
];

export interface NavbarProps {
  route: ScreenRoute;
  user: UserProfile;
  compareCount: number;
  searchInputRef?: React.RefObject<HTMLInputElement>;
  /** Explicit Figma variant override (auto-inferred from route when omitted). */
  variant?: 'default' | 'home' | 'onboarding';
  onNavigate: (r: ScreenRoute) => void;
  onOpenAuth: (mode: 'login' | 'signup') => void;
  onStartOnboarding?: () => void;
  onAddProduct: () => void;
}

/**
 * Docket `Navbar` (Figma: 430:2048 — COMPONENT_SET)
 *
 * Variants (5):
 * - Type=Default × Status=Guest (430:2049): Hamburger Menu + Docket | compact Search | Compare, Sign Up, Log In
 * - Type=Default × Status=Logged In (430:2217): Hamburger Menu + Docket | compact Search | Compare, User IconButton
 * - Type=Default × Status=Onboarding (548:3345): Docket | Exit to Home
 * - Type=Home × Status=Guest (627:5659): Hamburger Menu + Docket | Compare, Sign Up, Log In
 * - Type=Home × Status=Logged In (627:5685): Hamburger Menu + Docket | Compare, User IconButton
 */
export const Navbar: React.FC<NavbarProps> = ({
  route,
  user,
  compareCount,
  searchInputRef,
  variant,
  onNavigate,
  onOpenAuth,
  onStartOnboarding,
  onAddProduct,
}) => {
  const [query, setQuery] = useState(route.name === 'search' ? route.query : '');
  const [category, setCategory] = useState(route.name === 'search' ? route.category || '' : '');
  const [searchKbFocus, setSearchKbFocus] = useState(false);
  const pointerDownRef = useRef(false);
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof window === 'undefined') return 'light';
    const saved = window.localStorage.getItem('docket-theme');
    if (saved === 'dark' || saved === 'light') return saved;
    return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
  });

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      window.localStorage.setItem('docket-theme', theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  const toggleTheme = () => setTheme(prev => (prev === 'dark' ? 'light' : 'dark'));

  useEffect(() => {
    if (route.name === 'search') {
      setQuery(route.query);
      setCategory(route.category || '');
    } else if (route.name === 'home') {
      setQuery('');
      setCategory('');
    }
  }, [route]);

  const resolvedVariant = variant ?? (route.name === 'home' ? 'home' : 'default');
  const isOnboarding = resolvedVariant === 'onboarding';
  const showSearch = resolvedVariant === 'default';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onNavigate({ name: 'search', query: query.trim(), category: category || undefined });
  };

  const menuItems = [
    { value: 'home', label: 'Home' },
    { value: 'browse', label: 'Browse Products' },
    { value: 'compare', label: 'Compare Models' },
    { value: 'add-product', label: 'Add Product' },
  ];

  const handleMenuSelect = (val: string) => {
    if (val === 'home') onNavigate({ name: 'home' });
    else if (val === 'browse') onNavigate({ name: 'search', query: '' });
    else if (val === 'compare') onNavigate({ name: 'compare' });
    else if (val === 'add-product') onAddProduct();
  };

  return (
    <header className="dk-nav">
      <div className={`dk-nav__inner ${isOnboarding ? 'dk-nav__inner--onboarding' : ''}`}>
        {/* Left: Menu (Type=Default) + Docket wordmark (Onboarding omits Menu) */}
        <div className="dk-nav__left">
          {!isOnboarding && <Menu type="default" items={menuItems} onSelect={handleMenuSelect} />}
          <button
            type="button"
            className="dk-nav__brand"
            onClick={() => onNavigate({ name: 'home' })}
          >
            Docket
          </button>
        </div>

        {/* Center: Category Dropdown + Search field on Default screens (omitted on Home & Onboarding) */}
        {!isOnboarding && (
          <div className="dk-nav__center">
            {showSearch && (
              <div className="dk-nav__search-group">
                <div className="dk-nav__category">
                  <Dropdown
                    value={category}
                    onChange={val => {
                      setCategory(val);
                      onNavigate({ name: 'search', query: query.trim(), category: val || undefined });
                    }}
                    placeholder="Category"
                    options={NAV_CATEGORIES}
                  />
                </div>
                <form
                  className={`dk-nav__search ${searchKbFocus ? 'is-kb-focus' : ''}`}
                  onSubmit={handleSubmit}
                  onMouseDown={() => {
                    pointerDownRef.current = true;
                  }}
                >
                  <Search size={18} className="dk-nav__search-icon" />
                  <input
                    ref={searchInputRef}
                    value={query}
                    onChange={e => setQuery(e.target.value)}
                    onFocus={() => {
                      setSearchKbFocus(!pointerDownRef.current);
                      pointerDownRef.current = false;
                    }}
                    onBlur={() => setSearchKbFocus(false)}
                    placeholder="Search"
                    aria-label="Search Docket"
                  />
                </form>
              </div>
            )}
          </div>
        )}

        {/* Right: Theme Toggle + Onboarding/Guest/Logged-In actions (Figma 321:2424) */}
        <nav className="dk-nav__actions" aria-label="Main navigation">
          <IconButton
            variant="transparent"
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            onClick={toggleTheme}
          >
            {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
          </IconButton>

          {isOnboarding ? (
            <Button variant="transparent" onClick={() => onNavigate({ name: 'home' })}>
              Exit to Home
            </Button>
          ) : (
            <>
              {!user.loggedIn && resolvedVariant === 'home' && onStartOnboarding && (
                <Button variant="transparent" onClick={onStartOnboarding}>
                  {user.tier ? TIER_META[user.tier].short : 'Find My Tier'}
                </Button>
              )}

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
                <IconButton
                  variant="transparent"
                  aria-label={`Profile (${user.handle})`}
                  onClick={() => onNavigate({ name: 'profile' })}
                >
                  <User size={20} />
                </IconButton>
              )}
            </>
          )}
        </nav>
      </div>
    </header>
  );
};

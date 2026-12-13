import React, { useState } from 'react';
import { Product, ProductReview, ScreenRoute, UserProfile } from '../types/docket';
import { TIER_META } from '../data/mockData';
import { Badge, Button, ButtonGroup, Input, ProgressBar, Tag } from '../components/ui/DocketPrimitives';
import { ProductCard } from '../components/custom/ProductCard';
import './Screens.css';

interface ProfileScreenProps {
  user: UserProfile;
  products: Product[];
  reviews: ProductReview[];
  compareIds: string[];
  onUpdateProfile: (patch: Partial<UserProfile>) => void;
  onStartOnboarding: () => void;
  onLogOut: () => void;
  onNavigate: (r: ScreenRoute) => void;
  onLoadComparison: (productIds: string[]) => void;
  onToggleCompare: (id: string) => void;
  onToggleBookmark: (id: string) => void;
}

export const ProfileScreen: React.FC<ProfileScreenProps> = ({
  user,
  products,
  reviews,
  compareIds,
  onUpdateProfile,
  onStartOnboarding,
  onLogOut,
  onNavigate,
  onLoadComparison,
  onToggleCompare,
  onToggleBookmark,
}) => {
  const [tab, setTab] = useState<'reviews' | 'saved' | 'comparisons' | 'settings'>('reviews');
  const [sortMode, setSortMode] = useState<'recent' | 'helpful'>('recent');
  const [catFilter, setCatFilter] = useState<string | null>(null);
  const [editName, setEditName] = useState(user.name);
  const [editHandle, setEditHandle] = useState(user.handle);

  const myReviews = reviews.filter(r => r.handle === user.handle);
  const reviewedProducts = products.filter(p =>
    myReviews.some(r => r.productId === p.id) || (myReviews.length === 0 && ['framework-13', 'thinkpad-x1-g12', 'sony-wh1000xm5'].includes(p.id))
  ).filter(p => !catFilter || p.category === catFilter);

  const bookmarkedProducts = products.filter(p => user.bookmarkedIds.includes(p.id));

  return (
    <div className="page-container dk-profile-layout">
      {/* Left Rail: 3 Stacked White Cards matching v5 Figma */}
      <aside style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        {/* Card 1: Profile Summary */}
        <div className="dk-section" style={{ padding: 18, display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span className="dk-avatar-circle" style={{ width: 36, height: 36, fontSize: 13 }}>
              {user.name.slice(0, 2).toUpperCase()}
            </span>
            <div>
              <div style={{ fontWeight: 500, color: 'var(--text-heading)', fontSize: 15 }}>{user.name}</div>
              <div className="t-caption">{user.handle} · San Jose, CA</div>
            </div>
          </div>

          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            <Badge tone="success">Verified Owner</Badge>
            <Badge>{user.tier ? TIER_META[user.tier].short : 'Tier Uncalibrated'}</Badge>
          </div>

          <p className="t-body-sm" style={{ color: 'var(--text-body)' }}>
            Long-term hardware owner tracking hinge wear, battery decay, and repairability across laptops, audio, and kitchen gear.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <Button variant="fill" fullWidth onClick={() => onNavigate({ name: 'product', productId: products[0].id })}>
              Write a review
            </Button>
            <Button variant="outline" fullWidth onClick={() => setTab('settings')}>
              Edit profile
            </Button>
          </div>
        </div>

        {/* Card 2: Reviewer Standing */}
        <div className="dk-section" style={{ padding: 18, display: 'flex', flexDirection: 'column', gap: 10 }}>
          <h2 className="t-h6">Reviewer Standing</h2>
          {[
            ['Verified Reviews', String(Math.max(3, myReviews.length))],
            ['Helpful Votes', '412 (Top 5%)'],
            ['Owned Products', `${reviewedProducts.length} tracked`],
            ['Avg. Ownership', '2.1 years'],
          ].map(([k, v]) => (
            <div key={k} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13 }}>
              <span style={{ color: 'var(--text-caption)' }}>{k}</span>
              <span style={{ color: 'var(--text-heading)', fontWeight: 500 }}>{v}</span>
            </div>
          ))}
          <div style={{ marginTop: 4 }}>
            <ProgressBar label={user.tier ? `Tier ${user.tier} Calibrated · 72%` : 'Onboarding · 0%'} percent={user.tier ? 72 : 10} />
          </div>
          <Button variant="transparent" size="sm" onClick={onStartOnboarding} style={{ alignSelf: 'flex-start', paddingLeft: 0 }}>
            {user.tier ? 'Retake Onboarding Quiz' : 'Start Onboarding Quiz'}
          </Button>
        </div>

        {/* Card 3: Filter by Category */}
        <div className="dk-section" style={{ padding: 18, display: 'flex', flexDirection: 'column', gap: 12 }}>
          <h2 className="t-h6">Filter by Category</h2>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {['Laptops', 'Audio', 'Kitchen', 'Home'].map(cat => (
              <Tag key={cat} label={cat} selected={catFilter === cat} onClick={() => setCatFilter(catFilter === cat ? null : cat)} />
            ))}
          </div>
          <Button variant="transparent" size="sm" onClick={onLogOut} style={{ alignSelf: 'flex-start', paddingLeft: 0, color: 'var(--text-error)' }}>
            Log Out
          </Button>
        </div>
      </aside>

      {/* Right Main Area */}
      <section style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
          <div className="dk-tabs">
            <button type="button" className={`dk-tab ${tab === 'reviews' ? 'is-active' : ''}`} onClick={() => setTab('reviews')}>
              Your Reviews ({Math.max(myReviews.length, reviewedProducts.length)})
            </button>
            <button type="button" className={`dk-tab ${tab === 'saved' ? 'is-active' : ''}`} onClick={() => setTab('saved')}>
              Saved ({bookmarkedProducts.length})
            </button>
            <button type="button" className={`dk-tab ${tab === 'comparisons' ? 'is-active' : ''}`} onClick={() => setTab('comparisons')}>
              Comparisons ({user.savedComparisons.length})
            </button>
            <button type="button" className={`dk-tab ${tab === 'settings' ? 'is-active' : ''}`} onClick={() => setTab('settings')}>
              Edit Profile
            </button>
          </div>

          {tab === 'reviews' && (
            <ButtonGroup
              value={sortMode}
              onChange={v => setSortMode(v as 'recent' | 'helpful')}
              options={[
                { value: 'recent', label: 'Recent' },
                { value: 'helpful', label: 'Helpful' },
              ]}
            />
          )}
        </div>

        {tab === 'reviews' && (
          <>
            <h2 className="t-h5">Your Reviews</h2>
            <div className="dk-grid-3">
              {reviewedProducts.map(p => (
                <ProductCard
                  key={p.id}
                  product={p}
                  format="grid"
                  isCompared={compareIds.includes(p.id)}
                  isBookmarked={user.bookmarkedIds.includes(p.id)}
                  reviewCount={reviews.filter(r => r.productId === p.id).length}
                  onOpen={() => onNavigate({ name: 'product', productId: p.id })}
                  onToggleCompare={() => onToggleCompare(p.id)}
                  onToggleBookmark={() => onToggleBookmark(p.id)}
                />
              ))}
            </div>

            <div style={{ marginTop: 8, display: 'flex', flexDirection: 'column', gap: 12 }}>
              <h2 className="t-h5">Drafts</h2>
              <div className="dk-section" style={{ padding: 18, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <div style={{ fontWeight: 500, color: 'var(--text-heading)' }}>No drafts</div>
                  <div className="t-caption">Start a review!</div>
                </div>
                <Button variant="outline" size="sm" onClick={() => onNavigate({ name: 'product', productId: products[0].id })}>
                  New draft
                </Button>
              </div>
            </div>
          </>
        )}

        {tab === 'saved' && (
          bookmarkedProducts.length === 0 ? (
            <div className="dk-empty">
              <h2 className="t-h6">No bookmarked products yet</h2>
              <Button variant="outline" size="sm" onClick={() => onNavigate({ name: 'home' })}>Browse Products</Button>
            </div>
          ) : (
            <div className="dk-grid-3">
              {bookmarkedProducts.map(p => (
                <ProductCard
                  key={p.id}
                  product={p}
                  format="grid"
                  isCompared={compareIds.includes(p.id)}
                  isBookmarked={true}
                  reviewCount={reviews.filter(r => r.productId === p.id).length}
                  onOpen={() => onNavigate({ name: 'product', productId: p.id })}
                  onToggleCompare={() => onToggleCompare(p.id)}
                  onToggleBookmark={() => onToggleBookmark(p.id)}
                />
              ))}
            </div>
          )
        )}

        {tab === 'comparisons' && (
          user.savedComparisons.length === 0 ? (
            <div className="dk-empty">
              <h2 className="t-h6">No saved comparisons yet</h2>
              <p className="t-body-sm" style={{ color: 'var(--text-caption)' }}>
                Click Save on the Compare Float or Compare page to keep comparisons here.
              </p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {user.savedComparisons.map(sc => (
                <div key={sc.id} className="dk-section" style={{ padding: 16, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <div style={{ fontWeight: 500, color: 'var(--text-heading)' }}>{sc.title}</div>
                    <div className="t-caption">{sc.productIds.length} products · Saved {sc.savedAt}</div>
                  </div>
                  <Button variant="outline" size="sm" onClick={() => onLoadComparison(sc.productIds)}>Open Compare</Button>
                </div>
              ))}
            </div>
          )
        )}

        {tab === 'settings' && (
          <div className="dk-section" style={{ display: 'flex', flexDirection: 'column', gap: 14, maxWidth: 460 }}>
            <h2 className="t-h6">Edit Profile & Account Settings</h2>
            <Input label="Display name" value={editName} onChange={setEditName} />
            <Input label="Username handle" value={editHandle} onChange={setEditHandle} />
            <div>
              <Button
                variant="fill"
                onClick={() => {
                  onUpdateProfile({
                    name: editName.trim() || user.name,
                    handle: editHandle.startsWith('@') ? editHandle : `@${editHandle}`,
                  });
                  setTab('reviews');
                }}
              >
                Save Changes
              </Button>
            </div>
          </div>
        )}
      </section>
    </div>
  );
};
